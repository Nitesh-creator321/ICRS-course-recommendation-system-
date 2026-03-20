const express = require('express');
const router = express.Router();
const { getCourses, getCourseById, createInitialCourses } = require('../controllers/courseController');

router.route('/').get(getCourses);
router.route('/seed').post(createInitialCourses); // Helpful for adding initial course objects
router.route('/:id').get(getCourseById);

module.exports = router;
