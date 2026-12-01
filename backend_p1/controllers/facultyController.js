
const Faculty = require('../model/faculty');
const bcrypt = require('bcryptjs');
const Student = require('../model/students');

//  Get all faculty members
const getAllFaculty = async (req, res) => {
    try {
        const faculty = await Faculty.find();
        res.status(200).json(faculty);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get one faculty member by id
const getFacultyById = async (req, res) => {
    try {
        const faculty = await Faculty.findById(req.params.id);
        if (!faculty) {
            return res.status(404).json({ message: 'Faculty member not found'
            });
        }
        res.status(200).json(faculty);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

//  Create a faculty member


const createFaculty = async (req, res) => {
    try {
        const {
            name,
            email,
            password,
            employeeId,
            specialization,
            department,
            experience,
            role
        } = req.body;

        // Check required fields
        if (!name || !email || !password || !employeeId ||
            !specialization || !department || experience === undefined) {
            return res.status(400).json({
                message: 'Please provide all required fields'
            });
        }

        // Normalize email
        const normalizedEmail = email.trim().toLowerCase();

        // Check whether email already exists
        const existingStudent = await require('../model/students')
            .findOne({ email: normalizedEmail });

        const existingFaculty = await Faculty.findOne({
            email: normalizedEmail
        });

        if (existingStudent || existingFaculty) {
            return res.status(400).json({
                message: 'Email already exists'
            });
        }

        // Hash password
        const passwordHash = await bcrypt.hash(password, 10);

        // Create faculty
        const faculty = await Faculty.create({
            name,
            email: normalizedEmail,
            password: passwordHash,
            employeeId,
            specialization,
            department,
            experience,
            role
        });

        // Send response without password
        res.status(201).json({
            message: 'Faculty created successfully',
            faculty: {
                id: faculty._id,
                name: faculty.name,
                email: faculty.email,
                employeeId: faculty.employeeId,
                specialization: faculty.specialization,
                department: faculty.department,
                experience: faculty.experience,
                role: faculty.role
            }
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};


// Update a faculty member


const updateFaculty = async (req, res) => {
    try {
        const {
            name,
            email,
            password,
            employeeId,
            specialization,
            department,
            experience,
            role
        } = req.body;

        const updates = {};

        if (name !== undefined) updates.name = name;
        if (email !== undefined) {
            const normalizedEmail = email.trim().toLowerCase();

            const existingStudent = await Student.findOne({
                email: normalizedEmail
            });

            const existingFaculty = await Faculty.findOne({
                email: normalizedEmail,
                _id: { $ne: req.params.id }
            });

            if (existingStudent || existingFaculty) {
                return res.status(400).json({
                    message: 'Email already exists'
                });
            }

            updates.email = normalizedEmail;
        }

        if (password !== undefined) {
            if (password.length < 6) {
                return res.status(400).json({
                    message: 'Password must be at least 6 characters long'
                });
            }

            updates.password = await bcrypt.hash(password, 10);
        }

        if (employeeId !== undefined) updates.employeeId = employeeId;
        if (specialization !== undefined) updates.specialization = specialization;
        if (department !== undefined) updates.department = department;
        if (experience !== undefined) updates.experience = experience;
        if (role !== undefined) updates.role = role;

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: 'No fields provided for update'
            });
        }

        const faculty = await Faculty.findByIdAndUpdate(
            req.params.id,
            updates,
            { new: true, runValidators: true }
        ).select('-password');

        if (!faculty) {
            return res.status(404).json({
                message: 'Faculty member not found'
            });
        }

        res.status(200).json({
            message: 'Faculty updated successfully',
            faculty
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};


// Delete a faculty member
const deleteFaculty = async (req, res) => {
    try {
        const faculty = await Faculty.findByIdAndDelete(
            req.params.id
        );
        if (!faculty) {
            return res.status(404).json({  message: 'Faculty member not found'
      });
        }
        res.status(200).json({  message: 'Faculty member deleted successfully'
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = {
    getAllFaculty,getFacultyById, createFaculty,
    updateFaculty,deleteFaculty
};
