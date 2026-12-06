const Student = require("./models/Student");
require("dotenv").config();

const express = require("express");

const cors = require("cors");

const mongoose = require("mongoose");

const app = express();

const PORT = process.env.PORT || 5000;

//middleware
app.use(cors());
app.use(express.json());

//get api
app.get("/", (req, res) => {
  res.send("Backend Server is Running");
});

//mongodb connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully!");

    //start server
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.log("MongoDB Connection Failed:", error.message);
  });

app.post("/api/students", async (req, res) => {
  try {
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

//get api - get all students
app.get("/api/students", async (req, res) => {
  try {
    const students = await Student.find();

    res.status(201).json({
      message: "Students Fetched Succesfully!",
      students: students,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to Fetch Students",
      error: error.message,
    });
  }
});
