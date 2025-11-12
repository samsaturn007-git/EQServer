const mongoose = require("mongoose");

const connectDB = (url) => {
  return mongoose.connect(url, {
    ssl: true,
    tls: true,
    tlsAllowInvalidCertificates: false,
    serverSelectionTimeoutMS: 30000, // Increased to 30 seconds
    socketTimeoutMS: 45000,
    connectTimeoutMS: 30000,
  });
};

module.exports = connectDB;
