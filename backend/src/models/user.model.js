const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        unique: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true,
        trim: true
    },
    upiId: {
        type: String,
        trim: true
    }
}, {
    timestamps: true
})

const userModel = mongoose.model('User', userSchema)

module.exports = userModel