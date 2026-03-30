const User = require('../models/User');
const Doctor = require('../models/Doctor');
const Appointment = require('../models/Appointment');
const { asyncHandler } = require('../middleware/errorMiddleware');
const { successResponse, errorResponse } = require('../utils/response');
const { cloudinary, uploadToCloudinary } = require('../config/cloudinary');

// GET /api/admin/dashboard
const getDashboard = asyncHandler(async (req, res) => {
  const [totalDoctors, totalPatients, totalAppointments, revenueData] = await Promise.all([
    Doctor.countDocuments({ approved: true }),
    User.countDocuments({ role: 'patient' }),
    Appointment.countDocuments(),
    Appointment.aggregate([
      { $match: { paymentStatus: 'paid' } },
      { $group: { _id: null, total: { $sum: '$fees' } } },
    ]),
  ]);
  const todayStr = new Date().toISOString().split('T')[0];
  const todayAppointments = await Appointment.countDocuments({ date: todayStr });
  return successResponse(res, { totalDoctors, totalPatients, totalAppointments, todayAppointments, totalRevenue: revenueData[0]?.total || 0 });
});

// POST /api/admin/add-doctor
const addDoctor = asyncHandler(async (req, res) => {
  const { clerkId, name, email, specialization, experience, fees, education, about, languages } = req.body;
  if (!clerkId || !name || !email || !specialization || !fees)
    return errorResponse(res, 'Required fields: clerkId, name, email, specialization, fees');

  let imageUrl = '';
  if (req.file) {
    const result = await uploadToCloudinary(req.file.buffer, 'hms/doctors', { transformation: [{ width: 400, height: 400, crop: 'fill' }] });
    imageUrl = result.secure_url;
  }

  let user = await User.findOne({ clerkId });
  if (!user) {
    user = await User.create({ clerkId, name, email, role: 'doctor', image: imageUrl });
  } else {
    user.role = 'doctor';
    if (imageUrl) user.image = imageUrl;
    await user.save();
  }

  const existing = await Doctor.findOne({ clerkId });
  if (existing) return errorResponse(res, 'Doctor profile already exists for this user');

  const doctor = await Doctor.create({ userId: user._id, clerkId, specialization, experience: experience || 0, fees, education: education || '', about: about || '', languages: languages || 'English', image: imageUrl || user.image || '', approved: true });
  return successResponse(res, { user, doctor }, 'Doctor added successfully', 201);
});

// DELETE /api/admin/doctor/:id
const deleteDoctor = asyncHandler(async (req, res) => {
  const doctor = await Doctor.findById(req.params.id);
  if (!doctor) return errorResponse(res, 'Doctor not found', 404);
  if (doctor.image) {
    const parts = doctor.image.split('/');
    const publicId = parts.slice(-2).join('/').split('.')[0];
    await cloudinary.uploader.destroy(publicId).catch(() => {});
  }
  await Doctor.findByIdAndDelete(req.params.id);
  await User.findByIdAndUpdate(doctor.userId, { role: 'patient' });
  return successResponse(res, {}, 'Doctor removed successfully');
});

// GET /api/admin/appointments
const getAllAppointments = asyncHandler(async (req, res) => {
  const { status, page = 1, limit = 20 } = req.query;
  const filter = status ? { status } : {};
  const appointments = await Appointment.find(filter)
    .populate('patientId', 'name email image')
    .populate({ path: 'doctorId', populate: { path: 'userId', select: 'name email' } })
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(Number(limit));
  const total = await Appointment.countDocuments(filter);
  return successResponse(res, { appointments, total, page: Number(page), pages: Math.ceil(total / limit) });
});

// GET /api/admin/users
const getAllUsers = asyncHandler(async (req, res) => {
  const { role } = req.query;
  const filter = role ? { role } : {};
  const users = await User.find(filter).sort({ createdAt: -1 });
  return successResponse(res, users);
});

// PATCH /api/admin/approve-doctor
const approveDoctor = asyncHandler(async (req, res) => {
  const { doctorId, approved } = req.body;
  const doctor = await Doctor.findByIdAndUpdate(doctorId, { approved }, { new: true });
  if (!doctor) return errorResponse(res, 'Doctor not found', 404);
  return successResponse(res, doctor, `Doctor ${approved ? 'approved' : 'rejected'}`);
});

// PATCH /api/admin/user/:id/status
const toggleUserStatus = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return errorResponse(res, 'User not found', 404);
  user.isActive = !user.isActive;
  await user.save();
  return successResponse(res, user, `User ${user.isActive ? 'activated' : 'deactivated'}`);
});

module.exports = { getDashboard, addDoctor, deleteDoctor, getAllAppointments, getAllUsers, approveDoctor, toggleUserStatus };
