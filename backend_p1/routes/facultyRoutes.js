const express=require('express');
const router=express.Router();
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const{
    getAllFaculty,
    getFacultyById,
    createFaculty,
    updateFaculty,
    deleteFaculty
}=require('../controllers/facultyController');
router.use(auth);
router.get('/', auth, authorize('admin'), getAllFaculty);

router.get('/:id', auth, authorize('admin'), getFacultyById);

router.post('/', auth, authorize('admin'), createFaculty);

router.put('/:id', auth, authorize('admin'), updateFaculty);

router.delete('/:id', auth, authorize('admin'), deleteFaculty);
module.exports=router;
