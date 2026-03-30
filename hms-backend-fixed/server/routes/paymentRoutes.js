const express = require('express');
const router  = express.Router();
const { requireAuth, attachUser } = require('../middleware/authMiddleware');
const { createCheckoutSession, handleWebhook, getPaymentStatus } = require('../controllers/paymentController');

// Webhook needs raw body — registered before express.json() in index.js
router.post('/webhook', express.raw({ type: 'application/json' }), handleWebhook);

router.post('/create-checkout-session', requireAuth, attachUser, createCheckoutSession);
router.get('/status/:appointmentId',    requireAuth, attachUser, getPaymentStatus);

module.exports = router;
