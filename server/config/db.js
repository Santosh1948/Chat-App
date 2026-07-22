const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.warn(`Local/Configured MongoDB connection failed: ${error.message}`);
    console.log('⚡ Attempting to start embedded In-Memory MongoDB server for instant local dev...');
    try {
      const { MongoMemoryServer } = require('mongodb-memory-server');
      const mongoServer = await MongoMemoryServer.create();
      const mongoUri = mongoServer.getUri();
      const conn = await mongoose.connect(mongoUri);
      console.log(`✅ In-Memory MongoDB Connected successfully: ${conn.connection.host}`);
    } catch (fallbackErr) {
      console.error('❌ Failed to connect to MongoDB:', fallbackErr.message);
      console.error('Please start MongoDB locally or update MONGODB_URI in server/.env with a valid MongoDB Atlas connection string.');
      process.exit(1);
    }
  }
};

module.exports = connectDB;
