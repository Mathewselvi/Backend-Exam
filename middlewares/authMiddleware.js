const jwt=require('jsonwebtoken')
const CustomError=require('../utils/customError')

const authMiddleware=(req,res,next)=>{
    console.log("Inside Authentication Middleware");
    const authHeader=req.headers['authorization']
    //check token is present in header
    if(!authHeader || !authHeader.startsWith("Bearer ")){
        return next(new CustomError("Authorization failed...Token missing",401))
    }
    const token=authHeader.split(" ")[1]
    try{
        const jwtResponse=jwt.verify(token,process.env.JWTSECRET)
        req.payload=jwtResponse.userMail
        req.userId=jwtResponse.userId
        next()
    }catch(error){
        next(new CustomError("Invalid token...Please login",401))
    }
}

module.exports=authMiddleware
