const Student = require("../models/student")

const createPortal = async (req, res) => {
    const {userId} = req.user
    req.body.createdby = userId
    try {
        const student = await Student.create(req.body)
        res.status(201).json({success: true, student})
    } catch (error) {
        res.json({error})
    }
}


const getStudent = async (req, res) => {
    
    const {userId} = req.user
    try {
        const student = await Student.find({createdby: userId})
        res.status(200).json({success: true, student})
    } catch (error) {
        res.json({error})
    }
}

const getSingleStudent = async (req, res) => {
    
    const {StudentId} = req.params
    const {userId} = req.user
    try {
        const student = await Student.findOne({createdby: userId, _id: StudentId})
        res.status(200).json({success: true, student})
    } catch (error) {
        res.json({error})
    }
}

const updateStudent = async (req, res) => {
    const {StudentId} = req.params
    const {userId} = req.user
    try {
        const student = await Student.findOneAndUpdate(
            {createdby: userId, _id: StudentId},
            req.body,
            {new: true, runValidators: true}
        )
        res.status(200).json({success: true, student})
    } catch (error) {
        res.json({error})
    }
}

const deleteStudent = async (req, res) => {
    const {StudentId} = req.params
    const {userId} = req.user
    try {
        await Student.findOneAndDelete({createdby: userId, _id: StudentId})
        res.status(200).json({success: true, msg: "Student portal deleted"})
    } catch (error) {
        res.json({error})
    }
}




module.exports = {createPortal, getStudent, getSingleStudent, updateStudent, deleteStudent}