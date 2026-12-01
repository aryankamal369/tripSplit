const {register, login} = require('../services/auth.service')

const registerController = async (req, res)=>{
    try{
        const {username, email, password} = req.body;

        const result = await register({username, email, password})

        res.cookie("token", result.token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict'
        })

        return res.status(201).json({
            message: 'User registered successfully',
            user: result.user
        })

    }catch(error){
        return res.status(400).json({
            success: false,
            message: error.message
        })
    }
}


const loginController = async (req, res)=>{
    try{
        const {email, password} = req.body;

        const result = await login({email, password})

        res.cookie("token", result.token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict'
        })

        return res.status(200).json({
            success: true,
            message: 'User login successfully',
            user: result.user
        })

    }catch(error){
        return res.status(400).json({
            success: false,
            message: error.message
        })
    }
}

module.exports = {registerController, loginController}