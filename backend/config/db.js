// db.js
const mongoose = require('mongoose');
require('dotenv').config();

const blogConnection = mongoose.createConnection(process.env.BLOG_MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const loginConnection = mongoose.createConnection(process.env.LOGIN_MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

blogConnection.on('connected', () => {
  console.log('✅ Connected to Blog DB');
});

loginConnection.on('connected', () => {
  console.log('✅ Connected to Login DB');
});

module.exports = {
  blogConnection,
  loginConnection,
};
