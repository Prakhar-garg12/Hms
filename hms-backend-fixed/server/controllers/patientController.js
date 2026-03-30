const Doctor       = require('../models/Doctor');
const Appointment  = require('../models/Appointment');
const Prescription = require('../models/Prescription');
const Report       = require('../models/Report');
const User         = require('../models/User');
const { asyncHandler } = require('../middleware/errorMiddleware');
const { successResponse, errorResponse } = require('../utils/response');
const { uploadToCloudinary } = require('../config/cloudinary');

const getDoctors = asyncHandler(async (req, res) => {
  const { specialty, search } = req.query;
  const filter = { approved: true };
  if (specialty) filter.specialization = specialty;
  let doctors = await Doctor.find(filter).populate('userId', 'name email image').sort({ rating: -1 });
  if (search) {
    const q = search.toLowerCase();
    doctors = doctors.filter(d => d.userId?.name?.toLowerCase().includes(q) || d.specialization?.toLowerCase().includes(q));
  }
  return successResponse(res, doctors);
});

const getDoctorById = asyncHandler(async (req, res) => {
  const doctor = await Doctor.findById(req.params.id).populate('userId', 'name email image');
  if (!doctor) return errorResponse(res, 'Doctor not found', 404);
  return successResponse(res, doctor);
});

const bookAppointment = asyncHandler(async (req, res) => {
  const { doctorId, date, time, type, reason } = req.body;
  if (!doctorId || !date || !time) return errorResponse(res, 'Required: doctorId, date, time');
  const patient = await User.findOne({ clerkId: req.auth.userId });
  if (!patient) return errorResponse(res, 'Patient not found. Please sync user.', 404);
  const doctor = await Doctor.findById(doctorId);
  if (!doctor) return errorResponse(res, 'Doctor not found', 404);
  if (!doctor.approved) return errorResponse(res, 'Doctor is not approved yet');
  const conflict = await Appointment.findOne({ doctorId, date, time, status: { $in: ['pending', 'confirmed'] } });
  if (conflict) return errorResponse(res, 'This slot is already booked. Please choose another time.');
  const appointment = await Appointment.create({ patientId: patient._id, doctorId, date, time, type: type || 'In-Person', reason: reason || '', fees: doctor.fees, status: 'pending', paymentStatus: 'unpaid' });
  return successResponse(res, appointment, 'Appointment booked successfully', 201);
});

const getMyAppointments = asyncHandler(async (req, res) => {
  const patient = await User.findOne({ clerkId: req.auth.userId });
  if (!patient) return errorResponse(res, 'Patient not found', 404);
  const { status } = req.query;
  const filter = { patientId: patient._id };
  if (status) filter.status = status;
  const appointments = await Appointment.find(filter)
    .populate({ path: 'doctorId', populate: { path: 'userId', select: 'name image' } })
    .sort({ createdAt: -1 });
  return successResponse(res, appointments);
});

const cancelAppointment = asyncHandler(async (req, res) => {
  const patient = await User.findOne({ clerkId: req.auth.userId });
  const appointment = await Appointment.findOne({ _id: req.params.id, patientId: patient._id });
  if (!appointment) return errorResponse(res, 'Appointment not found', 404);
  if (['completed', 'cancelled'].includes(appointment.status)) return errorResponse(res, 'Cannot cancel this appointment');
  appointment.status = 'cancelled';
  await appointment.save();
  return successResponse(res, appointment, 'Appointment cancelled');
});

const getMyPrescriptions = asyncHandler(async (req, res) => {
  const patient = await User.findOne({ clerkId: req.auth.userId });
  if (!patient) return errorResponse(res, 'Patient not found', 404);
  const prescriptions = await Prescription.find({ patientId: patient._id })
    .populate({ path: 'doctorId', populate: { path: 'userId', select: 'name image' } })
    .sort({ createdAt: -1 });
  return successResponse(res, prescriptions);
});

const uploadReport = asyncHandler(async (req, res) => {
  if (!req.file) return errorResponse(res, 'No file uploaded');
  const patient = await User.findOne({ clerkId: req.auth.userId });
  if (!patient) return errorResponse(res, 'Patient not found', 404);
  const result = await uploadToCloudinary(req.file.buffer, 'hms/reports', { resource_type: 'auto' });
  const { name, type } = req.body;
  const report = await Report.create({ patientId: patient._id, name: name || req.file.originalname, type: type || 'Lab Report', fileUrl: result.secure_url, publicId: result.public_id, size: (req.file.size / 1024 / 1024).toFixed(2) + ' MB' });
  return successResponse(res, report, 'Report uploaded', 201);
});

const getMyReports = asyncHandler(async (req, res) => {
  const patient = await User.findOne({ clerkId: req.auth.userId });
  if (!patient) return errorResponse(res, 'Patient not found', 404);
  const reports = await Report.find({ patientId: patient._id }).sort({ createdAt: -1 });
  return successResponse(res, reports);
});

const updateProfile = asyncHandler(async (req, res) => {
  const { phone, dob, gender, address, bloodGroup, emergencyContact, allergies, conditions } = req.body;
  const user = await User.findOneAndUpdate({ clerkId: req.auth.userId }, { phone, dob, gender, address, bloodGroup, emergencyContact, allergies, conditions }, { new: true });
  if (!user) return errorResponse(res, 'User not found', 404);
  return successResponse(res, user, 'Profile updated');
});

module.exports = { getDoctors, getDoctorById, bookAppointment, getMyAppointments, cancelAppointment, getMyPrescriptions, uploadReport, getMyReports, updateProfile };
