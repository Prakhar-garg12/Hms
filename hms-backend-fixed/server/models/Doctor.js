const mongoose = require('mongoose');

const slotSchema = new mongoose.Schema({
  day:   { type: String, required: true },
  times: [{ type: String }],
  isActive: { type: Boolean, default: true },
});

const doctorSchema = new mongoose.Schema({
  userId:         { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  clerkId:        { type: String, required: true },
  specialization: { type: String, required: true },
  experience:     { type: Number, default: 0 },
  fees:           { type: Number, required: true },
  education:      { type: String, default: '' },
  about:          { type: String, default: '' },
  languages:      { type: String, default: 'English' },
  image:          { type: String, default: '' },
  rating:         { type: Number, default: 0 },
  totalPatients:  { type: Number, default: 0 },
  approved:       { type: Boolean, default: false },
  availableSlots: [slotSchema],
}, { timestamps: true });

module.exports = mongoose.model('Doctor', doctorSchema);
