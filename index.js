const express = require('express')
const app = express()
 const mongoose = require('mongoose')
require('dotenv').config()
const port = process.env.PORT || 2000
 const task = require('./routes/task')
const db = process.env.MONGO_URI
const authToken = require("./middleware/authentication")
const StudentRouter = require("./routes/StudentRouter")
const notfound = require('./utils/notfound')

// Middleware
app.use(express.json())

// Routes
  app.use('/api/v1', task)
  app.use('/api/v1/student', authToken, StudentRouter)
  app.get("/", (req, res)=>{
    res.status(200).json({success:true, message:"server is live now "})
})
app.use(notfound)


  // app.post("/api/v1/testing", authToken, (req, res) => {
  //   res.send("Pass authentication two")
  // })

const start = async () => {
try {
    await mongoose.connect(db)
    app.listen(port, () => {
        console.log(`Server is running on port ${port}`)
    })
} catch (error) {
    console.log(error)
}}
start()

