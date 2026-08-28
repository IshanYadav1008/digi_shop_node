const mongoose = require("mongoose");

const mongoURL = process.env.MONGODB_URL;

const connectDB = async () => {
  try {
    await mongoose.connect(mongoURL);
    console.log("✅ Connected to MongoDB Server");
  } catch (err) {
    console.error("❌ MongoDB Connection Error:", err.message);
    process.exit(1);
  }
};

mongoose.connection.on("disconnected", () => {
  console.log("⚠️ MongoDB Disconnected");
});

mongoose.connection.on("reconnected", () => {
  console.log("✅ MongoDB Reconnected");
});

module.exports = connectDB;