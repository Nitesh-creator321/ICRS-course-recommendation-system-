const User = require('../models/User');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');

const checkEnrollmentStatus = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const course = await Course.findById(req.params.courseId);
    if (!user || !course) return res.json({ enrolled: false });

    const enrollmentDoc = await Enrollment.findOne({ userName: user.name });
    if (!enrollmentDoc) return res.json({ enrolled: false });

    const enrollment = enrollmentDoc.courses.find(e => e.course === course.title);
    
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
    const user = await User.findById(req.user._id);
    const course = await Course.findById(courseId);
    
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    let enrollmentDoc = await Enrollment.findOne({ userName: user.name });
    if (!enrollmentDoc) {
      enrollmentDoc = new Enrollment({ userName: user.name, courses: [] });
    }

    const exists = enrollmentDoc.courses.find(e => e.course === course.title);
    if (exists) {
      return res.status(400).json({ message: 'Already enrolled in this course' });
    }
    
    const newEnrollment = {
      course: course.title,
      progress: 0,
      progressIndex: -1,
      status: 'Enrolled',
      enrolledAt: new Date()
    };
    
    enrollmentDoc.courses.push(newEnrollment);
    await enrollmentDoc.save();
    
    const savedEnrollment = enrollmentDoc.courses[enrollmentDoc.courses.length - 1];
    res.status(201).json(savedEnrollment);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getMyCourses = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const enrollmentDoc = await Enrollment.findOne({ userName: user.name });
    const formattedEnrollments = [];

    if (enrollmentDoc) {
      for (const e of enrollmentDoc.courses) {
        const courseDoc = await Course.findOne({ title: e.course });
        if (courseDoc) {
          formattedEnrollments.push({
            ...e.toObject(),
            course: courseDoc
          });
        }
      }
    }
    
    res.json(formattedEnrollments);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const markModuleComplete = async (req, res) => {
  try {
    const { nodeIndex } = req.body;
    const user = await User.findById(req.user._id);
    const course = await Course.findById(req.params.courseId);
    
    if (!user || !course) return res.status(404).json({ message: 'User or Course not found' });

    const enrollmentDoc = await Enrollment.findOne({ userName: user.name });
    if (!enrollmentDoc) return res.status(404).json({ message: 'Enrollment not found' });

    const enrollment = enrollmentDoc.courses.find(e => e.course === course.title);
    if (!enrollment) return res.status(404).json({ message: 'Course enrollment not found' });
    
    let currentIndex = enrollment.progressIndex;
    if (currentIndex === -1) currentIndex = 0;
    
    const targetIndex = nodeIndex !== undefined ? parseInt(nodeIndex, 10) + 1 : currentIndex + 1;
    
    if (targetIndex > enrollment.progressIndex && targetIndex <= course.curriculum.length) {
      enrollment.progressIndex = targetIndex;
      
      const totalNodes = course.curriculum.length;
      enrollment.progress = Math.round((enrollment.progressIndex / totalNodes) * 100);
      
      if (enrollment.progress >= 100) {
        enrollment.progress = 100;
        enrollment.status = 'Completed';
      } else {
        enrollment.status = 'In Progress';
      }
      
      await enrollmentDoc.save();
    }
    res.json(enrollment);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const getAllUserEnrollments = async (req, res) => {
  try {
    const users = await User.find({}).select('-password').lean();
    const enrollments = await Enrollment.find({}).lean();
    
    const usersWithEnrollments = users.map(u => {
      const uEnrollments = enrollments.find(e => e.userName === u.name);
      return {
        ...u,
        enrollments: uEnrollments ? uEnrollments.courses : []
      };
    });
    
    res.json(usersWithEnrollments);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { applyToCourse, getMyCourses, checkEnrollmentStatus, markModuleComplete, getAllUserEnrollments };
