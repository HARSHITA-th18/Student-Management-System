
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

const {
    registerStudent,
    loginUser,
    getCurrentUser,
    updateCurrentUser,
    changePassword
} = require('../controllers/authController');

router.post('/register', registerStudent);
router.post('/login', loginUser);

router.get('/me', auth, getCurrentUser);
router.put('/me', auth, updateCurrentUser);

// Change password (protected route)
router.put('/change-password', auth, changePassword);

module.exports = router;
