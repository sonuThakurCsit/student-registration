const Student = require("./models/Student");
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// MongoDB connection (cached for serverless)
let isConnected = false;
async function connectDB() {
  if (isConnected || mongoose.connection.readyState === 1) return;
  await mongoose.connect(process.env.MONGO_URI);
  isConnected = true;
}

app.get("/", (req, res) => {
  res.send("Backend Server is Running");
});

app.post("/api/students", async (req, res) => {
  try {
    await connectDB();
    const { name, email, phone, course, city } = req.body;

    const newStudent = new Student({
      name,
      email,
      phone,
      course,
      city,
    });

    const savedStudent = await newStudent.save();

    res.status(201).json({
      message: "Student Registered Successfully!",
      student: savedStudent,
    });
  } catch (error) {
    res.status(500).json({
      message: "Student Registration Failed",
      error: error.message,
    });
  }
});

app.get("/api/students", async (req, res) => {
  try {
    await connectDB();
    const students = await Student.find();

    res.status(200).json({
      message: "Students Fetched Successfully!",
      students: students,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to Fetch Students",
      error: error.message,
    });
  }
});

if (require.main === module) {
  connectDB().then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  });
}

module.exports = app;