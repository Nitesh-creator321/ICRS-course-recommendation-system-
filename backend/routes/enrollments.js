const express = require('express');
const router = express.Router();
const { applyToCourse, getMyCourses, checkEnrollmentStatus, markModuleComplete, getAllUserEnrollments } = require('../controllers/enrollmentController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').post(protect, applyToCourse).get(protect, getMyCourses);
router.route('/users').get(protect, getAllUserEnrollments);
router.route('/:courseId/status').get(protect, checkEnrollmentStatus);
router.route('/:courseId/complete-module').post(protect, markModuleComplete);

module.exports = router;
