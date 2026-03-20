const mongoose = require('mongoose');

const CourseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  tags: [{ type: String }], // e.g. ['Web Dev', 'React', 'AI']
  hype: { type: String, default: "High Demand" },
  companies: [{ type: String }],
  ctc: { type: String },
  curriculum: [{
    title: { type: String, required: true },
    description: { type: String },
    order: { type: Number, required: true } // Step 1, Step 2, etc.
  }],
}, { timestamps: true });

module.exports = mongoose.model('Course', CourseSchema);
