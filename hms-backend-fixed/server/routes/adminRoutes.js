const express = require('express');
const router  = express.Router();
const { requireAuth, attachUser } = require('../middleware/authMiddleware');
const { requireAdmin } = require('../middleware/roleMiddleware');
const { uploadDoctorImage } = require('../config/cloudinary');
const { getDashboard, addDoctor, deleteDoctor, getAllAppointments, getAllUsers, approveDoctor, toggleUserStatus } = require('../controllers/adminController');

router.use(requireAuth, attachUser, requireAdmin);

router.get('/dashboard',getDashboard);
router.post('/add-doctor',uploadDoctorImage.single('image'), addDoctor);
router.delete('/doctor/:id',deleteDoctor);
router.get('/appointments',getAllAppointments);
router.get('/users',getAllUsers);
router.patch('/approve-doctor',approveDoctor);
router.patch('/user/:id/status',toggleUserStatus);

module.exports = router;
