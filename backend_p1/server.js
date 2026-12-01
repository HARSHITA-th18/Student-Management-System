// env -- app_expres-- handle req body, connect to mongo
//  -- register endpoints --server starts
require('dotenv').config();

const express = require('express');
const connectDB = require('./config/db');
const app = express();

// Import routes, = each route = designated requests
const authRoutes = require('./routes/authRoutes');
const studentRoutes = require('./routes/studentRoutes');
const courseRoutes = require('./routes/courseRoutes');
const facultyRoutes = require('./routes/facultyRoutes');

// Middleware = allowing route , controller to access data (req.body)
app.use(express.json());
// Connect to Mongodb=fn call
connectDB();

// Test route
app.get('/', (req, res) => {
  res.send('Student Management api is running!');
});

// Register routes : rotes connection to express
app.use('/auth', authRoutes);
app.use('/students', studentRoutes); //handled by student router
app.use('/courses', courseRoutes);
app.use('/faculty', facultyRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// we used app to not use express multiple time ?
