const mongoose = require('mongoose');

//student schema
const studentSchema = new mongoose.Schema(
    {
        name:{
            type:String,
            required:true,
            trim:true
        },

        email:{
            type:String,
            required:true,
            unique:true,
            lowercase:true,
            trim:true
        },

        phone:{
            type:String,
            required:true
        },

        course:{
            type:String,
            required:true
        },

        city:{
            type:String,
            required:true
        }
    },
    {
        timestamps:true
    }
);

//student model
const Student = mongoose.model("Student", studentSchema);

module.exports = Student;