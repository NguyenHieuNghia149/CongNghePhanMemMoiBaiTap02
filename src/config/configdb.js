const mongoose = require('mongoose');
const config = require('./config.json');

const env = process.env.NODE_ENV || 'development';
const { uri } = config[env] || {};

async function connectDB() {
  try {
    await mongoose.connect(uri, { autoIndex: true });
    console.log('MongoDB connection established successfully.');
  } catch (error) {
    console.error('Unable to connect to MongoDB:', error);
  }
}

module.exports = connectDB;
