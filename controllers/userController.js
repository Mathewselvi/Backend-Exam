const users=require('../models/userModel')
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')
const CustomError=require('../utils/customError')

//register
exports.registerController=async(req,res,next)=>{
    console.log("Inside register controller");
    try{
        const {username,email,password}=req.body || {}
        //check all fields are filled
        if(!username || !email || !password){
            return next(new CustomError("Please fill all the fields",400))
        }
        //check email is already in db
        const existingUser=await users.findOne({email})
        if(existingUser){
            return next(new CustomError("User already exists...Please login",400))
        }
        //if not, encrypt password and add user to db
        const encryptedPassword=await bcrypt.hash(password,10)
        const newUser=await users.create({
            username,email,password:encryptedPassword
        })
        res.status(201).json({
            success:true,
            message:"User registered successfully",
            data:{
                _id:newUser._id,
                username:newUser.username,
                email:newUser.email
            }
        })
    }catch(error){
        next(error)
    }
}

//login
exports.loginController=async(req,res,next)=>{
    console.log("Inside login controller");
    try{
        const {email,password}=req.body || {}
        if(!email || !password){
            return next(new CustomError("Email and password are required",400))
        }
        //check email is in db
        const existingUser=await users.findOne({email})
        if(!existingUser){
            return next(new CustomError("Invalid email or password",401))
        }
        //check password
        const isPasswordMatch=await bcrypt.compare(password,existingUser.password)
        if(!isPasswordMatch){
            return next(new CustomError("Invalid email or password",401))
        }
        //generate token
        const token=jwt.sign({userId:existingUser._id,userMail:existingUser.email},process.env.JWTSECRET,{expiresIn:"1d"})
        res.status(200).json({
            success:true,
            message:"Login successful",
            data:{
                user:{
                    _id:existingUser._id,
                    username:existingUser.username,
                    email:existingUser.email
                },
                token
            }
        })
    }catch(error){
        next(error)
    }
}
