const express = require('express');
const router  = express.Router();
const { requireAuth, attachUser } = require('../middleware/authMiddleware');
const { syncUser, getMe } = require('../controllers/authController');

router.post('/sync', requireAuth, attachUser, syncUser);
router.get('/me',   requireAuth, attachUser, getMe);

module.exports = router;
