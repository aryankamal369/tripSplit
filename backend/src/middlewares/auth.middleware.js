const jwt = require('jsonwebtoken')

const authMiddleware = (req, res, next)=>{
    const token = req.cookies.token 
    
    if(!token){
        return res.status(401).json({
            success: false,
            message: 'Authentication required. Token not found.'
        })
    }
    
    try{
        const isValidToken = jwt.verify(token, process.env.JWT_SECRET)
        req.user = isValidToken
        next();
    }catch(error){
        return res.status(401).json({
            success: false,
            message: 'Unauthorized: Invalid token'
        })
    }

}

module.exports = {authMiddleware}