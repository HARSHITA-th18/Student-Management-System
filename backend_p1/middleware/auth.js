
const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
    try {
        // 1. Get token from request headers
        const authHeader = req.headers.authorization;

        // 2. Check whether token exists
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                message: 'Access denied. No token provided.'
            });
        }

        // 3. Extract token (remove "Bearer ")
        const token = authHeader.split(' ')[1];

        // 4. Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // 5. Store decoded user information in request
        req.user = decoded;

        // 6. Move to the next middleware or controller
        next();

    } catch (error) {
        return res.status(401).json({
            message: 'Invalid or expired token'
        });
    }
};

module.exports = auth;
