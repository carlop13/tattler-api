// index.js
const express = require('express');
const connectDB = require('./config/db');

// Connect to the database
connectDB();

const app = express();

// Middleware for Express to understand JSON
app.use(express.json());

// Define the routes
app.use('/api/restaurants', require('./routes/restaurants'));

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));