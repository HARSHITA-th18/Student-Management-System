
const Course = require('../model/course');

// Get all courses
const getAllCourses = async (req, res) => {
    try {
        const courses = await Course.find();
        res.status(200).json(courses);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get one course by id
const getCourseById = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);

        if (!course) {
            return res.status(404).json({message: 'Course not found'
            });
        }
        res.status(200).json(course);
         // server send the same ()inside
         // wht data to send
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Create a course
const createCourse = async (req, res) => {
    try {
     const course = await Course.create(req.body);
        res.status(201).json(course);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Update a course
const updateCourse = async (req, res) => {
    try {
        const course = await Course.findByIdAndUpdate(
            req.params.id, req.body,
            { new: true, runValidators: true }
        );

        if (!course) {
            return res.status(404).json({message: 'Course not found'
            });
        }

        res.status(200).json(course);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

//  Delete a course
const deleteCourse = async (req, res) => {
    try {
        const course = await Course.findByIdAndDelete(
         req.params.id
        );

        if (!course) {
            return res.status(404).json({  message: 'Course not found'
            });
        }

        res.status(200).json({
            message: 'Course deleted successfully'
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = {
    getAllCourses,getCourseById,
    createCourse,
    updateCourse,
    deleteCourse
};
