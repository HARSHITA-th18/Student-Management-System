const Student = require('../model/students');
const Faculty = require('../model/faculty');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
// Registration of student
const registerStudent = async (req, res) => {
    try {
        const {
            //extracting the values :
            // testinng data will pick these values and store 
            name, email,
            password, phone,
            DOB, gender,
            address, enrollmentNumber,
            department, semester,
            admissionDate
        } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Please provide all required fields"
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                message: "Password must be at least 6 characters long"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();
        //trim: removes the extra space
        // lower : all letters to the lower case
        const existingStudent = await Student.findOne({
            email: normalizedEmail
        }); // co -existing or same email

        const existingFaculty = await Faculty.findOne({
            email: normalizedEmail
        });

        if (existingStudent || existingFaculty) {
            return res.status(400).json({
                message: "Email already exists"
            });
        }

        const passwordHash = await bcrypt.hash(password, 10);//cost factor 

        const newStudent = new Student({
            name,
            email: normalizedEmail,
            password: passwordHash,
            phone, DOB,
            gender, address,
            enrollmentNumber, department,
            semester, admissionDate
        });

        await newStudent.save();// save to the student to database

        return res.status(201).json({
            message: "Student registered successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};



// Student Login
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: 'Email and password are required'
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        // First search in Student collection
        let user = await Student.findOne({
            email: normalizedEmail
        }).select('+password');

        let role = 'student';

        // If not found, search in Faculty collection
        if (!user) {
            user = await Faculty.findOne({
                email: normalizedEmail
            }).select('+password');

            if (user) {
                role = user.role;
            }
        }

        // Check whether user exists
        if (!user) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        // Verify password
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        // Generate JWT
        const token = jwt.sign(
            {
                id: user._id,
                role: role
            },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        res.status(200).json({
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: role
            }
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};;

// Get Current Logged-in Student
const getCurrentUser = async (req, res) => {
    try {
        let user;

        if (req.user.role === 'student') {
            user = await Student.findById(req.user.id);
        } else {
            user = await Faculty.findById(req.user.id);
        }

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        res.status(200).json({
            message: 'User fetched successfully',
            user
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};



const changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({
                message: 'Please provide current and new passwords'
            });
        }

        if (newPassword.length < 6) {
            return res.status(400).json({
                message: 'New password must be at least 6 characters'
            });
        }

        // Find the logged-in user
        const Model = req.user.role === 'student' ? Student : Faculty;

        const user = await Model.findById(req.user.id).select('+password');

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        // Verify current password
        const isMatch = await bcrypt.compare(
            currentPassword,
            user.password
        );

        if (!isMatch) {
            return res.status(400).json({
                message: 'Current password is incorrect'
            });
        }

        // Hash new password
        user.password = await bcrypt.hash(newPassword, 10);

        await user.save();

        return res.status(200).json({
            message: 'Password changed successfully'
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};


// Update Current Logged-in Student

// Update Current Logged-in User
const updateCurrentUser = async (req, res) => {
    try {
        const { name, phone, DOB, gender, address,
                specialization, department, experience } = req.body;

        const updates = {};

        // Common field
        if (name !== undefined) updates.name = name;

        // Student-specific fields
        if (req.user.role === 'student') {
            if (phone !== undefined) updates.phone = phone;
            if (DOB !== undefined) updates.DOB = DOB;
            if (gender !== undefined) updates.gender = gender;
            if (address !== undefined) updates.address = address;
        }

        // Faculty/Admin-specific fields
        else {
            if (specialization !== undefined) updates.specialization = specialization;
            if (department !== undefined) updates.department = department;
            if (experience !== undefined) updates.experience = experience;
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: 'Please provide valid fields to update'
            });
        }

        // Select model according to logged-in user's role
        const Model = req.user.role === 'student' ? Student : Faculty;

        const updatedUser = await Model.findByIdAndUpdate(
            req.user.id,
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedUser) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        return res.status(200).json({
            message: 'Profile updated successfully',
            user: updatedUser
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};
;


module.exports = {
    registerStudent, loginUser,
    getCurrentUser, updateCurrentUser, changePassword
};

