const mongoose = require('mongoose')
const { isEmail } = require('validator')

const Schema = mongoose.Schema
const studentSchema = new Schema({
    fullName:{
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        validate: [isEmail, "please provide a valid email"]
    },
    age: {
        type: Number,
        required: true,
    },
    matricNo: {
        type: String,
        required: true
    },

    level:{
        type: Number,
        required: true,
        enum: ["100", "200", "300", "400"]

    },

    Department:{
        type: String,
        required: true
    },

    gender: {
        type: String,
        required: true,
        enum: ["Male", "Female", "Other"]
    },
    course: {
        type: String,
        required: true,
        enum: ["Mathematics", "Science", "Computer science", "Government", "English"]
    },
    gpa: {
        type: Number,
        required: true,
    }

}, { timestamps: true })

module.exports = mongoose.model('Student', studentSchema)