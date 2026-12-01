const userModel = require('../models/user.model')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const register = async (userData)=>{
    const {username, email, password} = userData;

    if(!username || !email || !password){
        throw new Error('All fields are required')
    }

    const normalizedEmail = email.trim().toLowerCase()

    const user = await userModel.findOne({
        $or: [
            {username},
            {email: normalizedEmail}
        ]
    })

    if (user) {
        throw new Error('Username or email already exists')
    }

    const hashPassword = await bcrypt.hash(password, 10)

    const newUser = await userModel.create({
        username: username,
        email: normalizedEmail,
        password: hashPassword
    })

    if (!process.env.JWT_SECRET) {
        throw new Error('JWT_SECRET is not configured')
    }

    const token = jwt.sign(
        {userId: newUser._id},
        process.env.JWT_SECRET,
        {expiresIn: '7d'}
    )

    return {
        user: {
            id: newUser._id,
            username: newUser.username,
            email: newUser.email
        },
        token
    }
}


// login 
const login = async (userData)=>{
    const { email, password} = userData;

    if (!email || !password) {
        throw new Error('Email and password are required')
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = await userModel.findOne({
        email: normalizedEmail
    })

    if(!user){
        throw new Error('Invalid credential')
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)

    if(!isPasswordValid){
        throw new Error('Invalid credentials')
    }

    if (!process.env.JWT_SECRET) {
        throw new Error('JWT_SECRET is not configured')
    }

    const token = jwt.sign(
        { userId: user._id },
        process.env.JWT_SECRET,
        {expiresIn: '7d'}
    )

    return {
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        },
        token
    }
}

module.exports = {register, login}