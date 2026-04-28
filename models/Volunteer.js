const mongoose = require('mongoose');

const volunteerSchema = new mongoose.Schema({
  identifier: { type: String, required: true, trim: true, lowercase: true },
  task:       { type: mongoose.Schema.Types.ObjectId, ref: 'Task', required: true },
  status:     { type: String, enum: ['subscribed', 'dismissed'], default: 'subscribed' }
}, { timestamps: true });

// One volunteer can only sign up to the same task once
volunteerSchema.index({ identifier: 1, task: 1 }, { unique: true });

module.exports = mongoose.model('Volunteer', volunteerSchema);
