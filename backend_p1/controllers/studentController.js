

const Student = require('../model/students');
const bcrypt = require('bcryptjs');

//  Get all students
const getAllStudents = async (req, res) => {
    try {
        const students = await Student.find(); 
        //no conditions to use find  so oreturns all 
        // fetch student from the mongo 
        // //(student == mongo model )
        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

//  Get one student by id
const getStudentById = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id); // extract id
        if (!student) {
            return res.status(404).json({
          message: 'Student not found'
            });
        }
        res.status(200).json(student);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

//  Create a student
const createStudent = async (req, res) => {
    try {
        const { password, ...studentData } = req.body;
        const passwordHash = await bcrypt.hash(password, 10);
        const student = await Student.create({
            ...studentData,
            password: passwordHash
        });
        res.status(200).json(student); // data back to client 
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

//  Update a student
const updateStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id, req.body, 
            // extract id from url and new data sent by the user 
            // return the updated document data
            //schema validator == a int 
            { new: true, runValidators: true }
        );
        if (!student) {
            return res.status(404).json({ message: 'Student not found'
            });
        }
        res.status(200).json(student);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Delete a student
const deleteStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(
            req.params.id
        );
        if (!student) {
            return res.status(404).json({ message: 'Student not found'
            });
        }
        res.status(200).json({  message: 'Student deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {getAllStudents, getStudentById,
    createStudent,updateStudent,
    deleteStudent
};
