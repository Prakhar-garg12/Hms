const express = require('express');
const router  = express.Router();
const { requireAuth, attachUser } = require('../middleware/authMiddleware');
const { requirePatient } = require('../middleware/roleMiddleware');
const { uploadReport } = require('../config/cloudinary');
const { getDoctors, getDoctorById, bookAppointment, getMyAppointments, cancelAppointment, getMyPrescriptions, uploadReport: uploadReportCtrl, getMyReports, updateProfile } = require('../controllers/patientController');

// Public routes (no role check)
router.get('/doctors',     requireAuth, attachUser, getDoctors);
router.get('/doctors/:id', requireAuth, attachUser, getDoctorById);

// Protected patient routes
router.use(requireAuth, attachUser, requirePatient);

router.post('/book-appointment',          bookAppointment);
router.get('/appointments',               getMyAppointments);
router.patch('/appointment/:id/cancel',   cancelAppointment);
router.get('/prescriptions',              getMyPrescriptions);
router.post('/upload-report',             uploadReport.single('file'), uploadReportCtrl);
router.get('/reports',                    getMyReports);
router.patch('/profile',                  updateProfile);

module.exports = router;
