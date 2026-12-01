const express= require('express');
const router= express.Router();
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const{
    getAllCourses,
    getCourseById,
    createCourse,
    updateCourse,
    deleteCourse
}=require('../controllers/courseController');
router.use(auth);
router.get('/', auth, authorize('student', 'faculty', 'admin'), getAllCourses);
router.get('/:id', auth, authorize('student', 'faculty', 'admin'), getCourseById);
router.post('/', auth, authorize('admin', 'faculty'), createCourse);
router.put('/:id', auth, authorize('admin', 'faculty'), updateCourse);

router.delete('/:id', auth, authorize('admin'), deleteCourse);
module.exports=router;