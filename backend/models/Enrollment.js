const mongoose = require('mongoose');

const EnrollmentSchema = new mongoose.Schema({
  userName: { type: String, required: true },
  courses: [{
    course: { type: String, required: true },
    progress: { type: Number, default: 0 },
    progressIndex: { type: Number, default: -1 },
    status: { type: String, enum: ['Enrolled', 'In Progress', 'Completed'], default: 'Enrolled' },
    enrolledAt: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

module.exports = mongoose.model('Enrollment', EnrollmentSchema);
