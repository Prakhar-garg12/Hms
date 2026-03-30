const stripe      = require('stripe')(process.env.STRIPE_SECRET_KEY);
const Appointment = require('../models/Appointment');
const Doctor      = require('../models/Doctor');
const User        = require('../models/User');
const { asyncHandler } = require('../middleware/errorMiddleware');
const { successResponse, errorResponse } = require('../utils/response');

// POST /api/payment/create-checkout-session
const createCheckoutSession = asyncHandler(async (req, res) => {
  const { appointmentId } = req.body;
  if (!appointmentId) return errorResponse(res, 'appointmentId is required');

  const appointment = await Appointment.findById(appointmentId)
    .populate({ path: 'doctorId', populate: { path: 'userId', select: 'name' } });

  if (!appointment) return errorResponse(res, 'Appointment not found', 404);
  if (appointment.paymentStatus === 'paid') return errorResponse(res, 'Already paid');

  const doctorName = appointment.doctorId?.userId?.name || 'Doctor';
  const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    mode: 'payment',
    line_items: [{
      price_data: {
        currency: 'inr',
        product_data: {
          name: `Consultation — ${doctorName}`,
          description: `Date: ${appointment.date} | Time: ${appointment.time} | Type: ${appointment.type}`,
        },
        unit_amount: appointment.fees * 100, // paise
      },
      quantity: 1,
    }],
    metadata: { appointmentId: appointment._id.toString() },
    success_url: `${frontendUrl}/patient/appointments?payment=success`,
    cancel_url:  `${frontendUrl}/patient/book?payment=cancelled`,
  });

  // Store payment intent id
  appointment.paymentIntentId = session.id;
  await appointment.save();

  return successResponse(res, { sessionId: session.id, url: session.url }, 'Checkout session created');
});

// POST /api/payment/webhook  (raw body required)
const handleWebhook = async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error('Webhook signature error:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const appointmentId = session.metadata?.appointmentId;

    if (appointmentId) {
      await Appointment.findByIdAndUpdate(appointmentId, {
        paymentStatus: 'paid',
        status: 'confirmed',
        paymentIntentId: session.payment_intent || session.id,
      });
      console.log(`✅ Payment confirmed for appointment: ${appointmentId}`);
    }
  }

  if (event.type === 'checkout.session.expired') {
    const session = event.data.object;
    const appointmentId = session.metadata?.appointmentId;
    if (appointmentId) {
      await Appointment.findByIdAndUpdate(appointmentId, { status: 'cancelled' });
    }
  }

  res.json({ received: true });
};

// GET /api/payment/status/:appointmentId
const getPaymentStatus = asyncHandler(async (req, res) => {
  const appointment = await Appointment.findById(req.params.appointmentId).select('paymentStatus status fees');
  if (!appointment) return errorResponse(res, 'Appointment not found', 404);
  return successResponse(res, { paymentStatus: appointment.paymentStatus, status: appointment.status, fees: appointment.fees });
});

module.exports = { createCheckoutSession, handleWebhook, getPaymentStatus };
