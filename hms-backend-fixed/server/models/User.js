const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  clerkId: { type: String, required: true, unique: true },
  name:    { type: String, required: true },
  email:   { type: String, required: true, unique: true },
  role:    { type: String, enum: ['admin', 'doctor', 'patient'], default: 'patient' },
  image:   { type: String, default: '' },
  phone:   { type: String, default: '' },
  dob:     { type: String, default: '' },
  gender:  { type: String, default: '' },
  address: { type: String, default: '' },
  bloodGroup:    { type: String, default: '' },
  emergencyContact: { type: String, default: '' },
  allergies: { type: String, default: 'None' },
  conditions: { type: String, default: 'None' },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
