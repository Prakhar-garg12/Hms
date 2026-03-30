const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  patientId:       { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  doctorId:        { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
  date:            { type: String, required: true },
  time:            { type: String, required: true },
  type:            { type: String, enum: ['In-Person', 'Video'], default: 'In-Person' },
  reason:          { type: String, default: '' },
  status:          { type: String, enum: ['pending', 'confirmed', 'rejected', 'completed', 'cancelled'], default: 'pending' },
  paymentStatus:   { type: String, enum: ['unpaid', 'paid', 'refunded'], default: 'unpaid' },
  paymentIntentId: { type: String, default: '' },
  fees:            { type: Number, required: true },
  notes:           { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Appointment', appointmentSchema);
