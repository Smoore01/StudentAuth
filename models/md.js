const mongoose = require('mongoose')
const { isEmail } = require('validator')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const Schema = mongoose.Schema



const taskSchema = new Schema({
    firstname: {
        type: String,
        required: true,
    },
    lastname: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        validate: [isEmail, "please provide a valid email"]
    },
    password: {
        type: String,
        required: true,
        minlength: [6, "minimum password length is 6 characters"]
    }
}, { timestamps: true })

taskSchema.pre("save", async function(next) {
    const salt = await bcrypt.genSalt()
    this.password = await bcrypt.hash(this.password, salt)
    next()
})

taskSchema.methods.comparePassword = async function(userPassword) {
    const isCorrect = await bcrypt.compare(userPassword, this.password)
    return isCorrect
}

taskSchema.methods.generateToken = function() {
    return jwt.sign(
{
    userId: this._id,
    firstname: this.firstname,
    lastname: this.lastname,
 },
process.env.jwt_secret,
{expiresIn: '1d'}
 )
}



module.exports = mongoose.model('Task', taskSchema)
