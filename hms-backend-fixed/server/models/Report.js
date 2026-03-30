const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  patientId:  { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name:       { type: String, required: true },
  type:       { type: String, default: 'Lab Report' },
  fileUrl:    { type: String, required: true },
  publicId:   { type: String, default: '' },
  size:       { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Report', reportSchema);
