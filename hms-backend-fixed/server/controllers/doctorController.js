const Doctor      = require('../models/Doctor');
const Appointment = require('../models/Appointment');
const Prescription = require('../models/Prescription');
const User        = require('../models/User');
const { asyncHandler } = require('../middleware/errorMiddleware');
const { successResponse, errorResponse } = require('../utils/response');
const { uploadToCloudinary } = require('../config/cloudinary');

// GET /api/doctor/dashboard
const getDashboard = asyncHandler(async (req, res) => {
  const doctor = await Doctor.findOne({ clerkId: req.auth.userId });
  if (!doctor) return errorResponse(res, 'Doctor profile not found', 404);
  const todayStr = new Date().toISOString().split('T')[0];
  const [todayAppts, totalPatients, pending] = await Promise.all([
    Appointment.countDocuments({ doctorId: doctor._id, date: todayStr }),
    Appointment.distinct('patientId', { doctorId: doctor._id, status: 'completed' }),
    Appointment.countDocuments({ doctorId: doctor._id, status: 'pending' }),
  ]);
  const recentAppointments = await Appointment.find({ doctorId: doctor._id })
    .populate('patientId', 'name email image')
    .sort({ createdAt: -1 }).limit(5);
  return successResponse(res, { doctor, stats: { todayAppointments: todayAppts, totalPatients: totalPatients.length, pendingReports: pending, rating: doctor.rating }, recentAppointments });
});

// GET /api/doctor/appointments
const getAppointments = asyncHandler(async (req, res) => {
  const doctor = await Doctor.findOne({ clerkId: req.auth.userId });
  if (!doctor) return errorResponse(res, 'Doctor profile not found', 404);
  const { status } = req.query;
  const filter = { doctorId: doctor._id };
  if (status) filter.status = status;
  const appointments = await Appointment.find(filter)
    .populate('patientId', 'name email image phone bloodGroup')
    .sort({ date: -1, time: 1 });
  return successResponse(res, appointments);
});

// PATCH /api/doctor/appointment/:id
const updateAppointment = asyncHandler(async (req, res) => {
  const { status, notes } = req.body;
  const doctor = await Doctor.findOne({ clerkId: req.auth.userId });
  if (!doctor) return errorResponse(res, 'Doctor not found', 404);
  const appointment = await Appointment.findOne({ _id: req.params.id, doctorId: doctor._id });
  if (!appointment) return errorResponse(res, 'Appointment not found', 404);
  if (status) appointment.status = status;
  if (notes)  appointment.notes  = notes;
  await appointment.save();
  return successResponse(res, appointment, 'Appointment updated');
});

// POST /api/doctor/prescription
const addPrescription = asyncHandler(async (req, res) => {
  const { appointmentId, patientId, diagnosis, medicines, notes } = req.body;
  if (!appointmentId || !patientId || !diagnosis || !medicines?.length)
    return errorResponse(res, 'Required: appointmentId, patientId, diagnosis, medicines');
  const doctor = await Doctor.findOne({ clerkId: req.auth.userId });
  if (!doctor) return errorResponse(res, 'Doctor not found', 404);

  let reportImageUrl = '';
  if (req.file) {
    const result = await uploadToCloudinary(req.file.buffer, 'hms/prescriptions', { resource_type: 'auto' });
    reportImageUrl = result.secure_url;
  }

  const parsedMedicines = typeof medicines === 'string' ? JSON.parse(medicines) : medicines;
  const prescription = await Prescription.create({ appointmentId, doctorId: doctor._id, patientId, diagnosis, medicines: parsedMedicines, notes: notes || '', reportImage: reportImageUrl });
  await Appointment.findByIdAndUpdate(appointmentId, { status: 'completed' });
  return successResponse(res, prescription, 'Prescription added', 201);
});

// PATCH /api/doctor/profile
const updateProfile = asyncHandler(async (req, res) => {
  const { specialization, experience, fees, education, about, languages, phone } = req.body;
  const doctor = await Doctor.findOne({ clerkId: req.auth.userId });
  if (!doctor) return errorResponse(res, 'Doctor profile not found', 404);

  if (req.file) {
    const result = await uploadToCloudinary(req.file.buffer, 'hms/doctors', { transformation: [{ width: 400, height: 400, crop: 'fill' }] });
    doctor.image = result.secure_url;
  }
  if (specialization) doctor.specialization = specialization;
  if (experience)     doctor.experience     = experience;
  if (fees)           doctor.fees           = fees;
  if (education)      doctor.education      = education;
  if (about)          doctor.about          = about;
  if (languages)      doctor.languages      = languages;
  await doctor.save();
  if (phone) await User.findOneAndUpdate({ clerkId: req.auth.userId }, { phone });
  return successResponse(res, doctor, 'Profile updated');
});

// PATCH /api/doctor/availability
const updateAvailability = asyncHandler(async (req, res) => {
  const { availableSlots } = req.body;
  if (!availableSlots) return errorResponse(res, 'availableSlots is required');
  const doctor = await Doctor.findOneAndUpdate({ clerkId: req.auth.userId }, { availableSlots }, { new: true });
  if (!doctor) return errorResponse(res, 'Doctor not found', 404);
  return successResponse(res, doctor, 'Availability updated');
});

module.exports = { getDashboard, getAppointments, updateAppointment, addPrescription, updateProfile, updateAvailability };
