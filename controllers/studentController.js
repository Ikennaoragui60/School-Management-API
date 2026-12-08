
const fs = require("fs")

const Student = require("../models/student")
const bcrypt = require("bcryptjs")
const Course = require("../models/course")
const cloudinary = require("../helpers/cloudinary")
const createStudent = async (req, res) => {
    try {
        const { firstName, lastName, email, phoneNumber, password, profilePicture} = req.body
        if (!password || password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters" })
        }
        const hashedPassword = await bcrypt.hash(password, 10)
const checkUser  =await  Student.findOne({email})
console.log(checkUser)

if(checkUser){
    return res.status(400).json({
        message: "Student with this email alrady exists"
    })
}
const checkPhone  =await  Student.findOne({phoneNumber})
if(checkPhone){
    return res.status(400).json({
        message: "Student with this phone number alrady exists"
    })
}

const uploadedpicture = await cloudinary.uploader.upload(req.file.path).then((result)=>{return result} ).catch((err)=>{
    console.log("unable to upload to cloudinary  due to: ",err)
});

console.log(uploadedpicture)

        const student = await Student.create({ firstName, lastName, email, phoneNumber, password: hashedPassword,profilePicture:uploadedpicture.secure_url,profilePictureId:uploadedpicture. public_id})

     
        student.password = undefined
        res.status(201).json({ message: "Student registered", data: student })
fs.unlink(req.file.path,(err)=>{if(err){console.log(err)}})

    } catch (err) {
        if (err.code === 11000) return res.status(409).json({ message: "Email already exists" })
        if (err.name === "ValidationError") return res.status(400).json({ message: err.message })
        res.status(500).json({ message: err.message })
    }
}

const registerCourse = async (req, res) => {
    try {
        const { studentId, courseId } = req.params

        const student = await Student.findById(studentId)
        if (!student) return res.status(404).json({ message: "Student not found" })

        const course = await Course.findById(courseId)
        if (!course) return res.status(404).json({ message: "Course not found" })

        if (student.courses.some((c) => c.equals(courseId))) {
            return res.status(409).json({ message: "Student already registered for this course" })
        }

        student.courses.push(courseId)
        course.students.push(studentId)
        await student.save()
        await course.save()

        await student.populate("courses", "title code description")
        student.password = undefined
        res.status(200).json({ message: "Course registered successfully", data: student })
    } catch (err) {
        if (err.name === "CastError") return res.status(400).json({ message: "Invalid ID" })
        res.status(500).json({ message: err.message })
    }
}

const getStudent = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id).populate("courses", "title code description")
        if (!student) return res.status(404).json({ message: "Student not found" })
        res.status(200).json({ data: student })
    } catch (err) {
        if (err.name === "CastError") return res.status(400).json({ message: "Invalid ID" })
        res.status(500).json({ message: err.message })
    }
}

const getAllStudent = async(req,res)=>{
    try {

        const data = await Student.find()

        if(data.length <1){
return res.status(404).json({message: "No students found"})
        }
        
        res.status(200).json({
            message:'Students succesfully retrieved',
            data
        })
    } catch (error) {
            res.status(500).json({ message: err.message })
    }
}

module.exports = { createStudent, registerCourse, getStudent ,getAllStudent}