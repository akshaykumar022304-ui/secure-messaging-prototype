const mongoose = require("mongoose");

const connectDB = async () => {
  try {

   
    
    const conn = await mongoose.connect(process.env.MONGO_URL);

    console.log("MongoDB Connected:", conn.connection.host);
  } catch (error) {
    console.error("Database connection failed:", error.message);

    // Exit the process if DB fails to connect
    process.exit(1);
  }
};

module.exports = connectDB;