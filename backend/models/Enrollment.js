const mongoose = require('mongoose');

const EnrollmentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  progress: { type: Number, default: 0 },
  progressIndex: { type: Number, default: -1 },
  status: { type: String, enum: ['Enrolled', 'In Progress', 'Completed'], default: 'Enrolled' }
}, { timestamps: true });

// A user can apply to a specific course only once
EnrollmentSchema.index({ user: 1, course: 1 }, { unique: true });

module.exports = mongoose.model('Enrollment', EnrollmentSchema);
