const express = require('express');
const router  = express.Router();
const { requireAuth, attachUser } = require('../middleware/authMiddleware');
const { requireDoctor } = require('../middleware/roleMiddleware');
const { uploadDoctorImage, uploadReport } = require('../config/cloudinary');
const { getDashboard, getAppointments, updateAppointment, addPrescription, updateProfile, updateAvailability } = require('../controllers/doctorController');

router.use(requireAuth, attachUser, requireDoctor);

router.get('/dashboard',              getDashboard);
router.get('/appointments',           getAppointments);
router.patch('/appointment/:id',      updateAppointment);
router.post('/prescription',          uploadReport.single('reportImage'), addPrescription);
router.patch('/profile',              uploadDoctorImage.single('image'), updateProfile);
router.patch('/availability',         updateAvailability);

module.exports = router;
