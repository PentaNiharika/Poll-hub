const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();
const { seedData } = require('./utils/seedData');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/polls', require('./routes/polls'));



const PORT = process.env.PORT || 5000;
app.listen(PORT, async() => {
  console.log(`MERN Polling Server running on port ${PORT}`);

console.log("thisdebug")
  // Database connection
await mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('Connected to MongoDB Atlas');
    // Seed data if database is empty
    // await seedData();
  })
  .catch(err => console.error('MongoDB connection error:', err));



});