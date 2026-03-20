const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');

const checkEnrollmentStatus = async (req, res) => {
  try {
    const enrollment = await Enrollment.findOne({ user: req.user._id, course: req.params.courseId });
    if (enrollment) {
      res.json({ enrolled: true, enrollment });
    } else {
      res.json({ enrolled: false });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const applyToCourse = async (req, res) => {
  try {
    const { courseId } = req.body;
    const exists = await Enrollment.findOne({ user: req.user._id, course: courseId });
    if (exists) {
      return res.status(400).json({ message: 'Already enrolled in this course' });
    }
    const enrollment = await Enrollment.create({ user: req.user._id, course: courseId });
    res.status(201).json(enrollment);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getMyCourses = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ user: req.user._id }).populate('course');
    res.json(enrollments);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const markModuleComplete = async (req, res) => {
  try {
    const enrollment = await Enrollment.findOne({ user: req.user._id, course: req.params.courseId });
    if (!enrollment) return res.status(404).json({ message: 'Enrollment not found' });
    
    const course = await Course.findById(req.params.courseId);
    
    if (enrollment.progressIndex < course.curriculum.length - 1) {
      enrollment.progressIndex += 1;
      
      const totalNodes = course.curriculum.length;
      enrollment.progress = Math.round(((enrollment.progressIndex + 1) / totalNodes) * 100);
      
      if (enrollment.progress === 100) {
        enrollment.status = 'Completed';
      } else {
        enrollment.status = 'In Progress';
      }
      
      await enrollment.save();
    }
    res.json(enrollment);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

module.exports = { applyToCourse, getMyCourses, checkEnrollmentStatus, markModuleComplete };
