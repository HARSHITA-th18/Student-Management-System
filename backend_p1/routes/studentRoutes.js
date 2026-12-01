//get postman-- server -- student routes --
//  student controller -- student mode-- response to post
// route --> controller 
const express=require('express');
const router=express.Router();
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');
//controller fn imported 
const{
    getAllStudents, getStudentById,
    createStudent,updateStudent,
    deleteStudent
}
=require('../controllers/studentController');
router.use(auth);
router.get('/', auth, authorize('admin', 'faculty'), getAllStudents);
router.get('/:id', auth, authorize('admin', 'faculty'), getStudentById);// getby id controller function runs
router.post('/', auth, authorize('admin'), createStudent);
router.put('/:id', auth, authorize('admin'), updateStudent);
router.delete('/:id', auth, authorize('admin'), deleteStudent);


module.exports=router;



//routes tell the express , which function to run
 //route directs that request to the getAllStudents controller function.//controller runs 
// the route decides which controller function handles a request; 
// the controller contains the logic that carries it out.