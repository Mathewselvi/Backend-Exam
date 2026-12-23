const fs=require('fs')
const profiles=require('../models/profileModel')
const CustomError=require('../utils/customError')

//remove image from uploads folder
const removeImage=(imagePath)=>{
    if(imagePath && fs.existsSync(imagePath)){
        fs.unlinkSync(imagePath)
    }
}

//create profile
exports.createProfileController=async(req,res,next)=>{
    console.log("Inside create profile controller");
    try{
        const {fullName,phone,bio}=req.body || {}
        const userId=req.userId
        const email=req.payload
        if(!fullName || !phone){
            return next(new CustomError("Full name and phone number are required",400))
        }
        //one user can create only one profile
        const existingProfile=await profiles.findOne({userId})
        if(existingProfile){
            return next(new CustomError("Profile already exists for this user",400))
        }
        //store file path in db
        const profileImage=req.file?`uploads/${req.file.filename}`:""
        const newProfile=await profiles.create({
            userId,fullName,email,phone,bio,profileImage
        })
        res.status(201).json({
            success:true,
            message:"Profile created successfully",
            data:newProfile
        })
    }catch(error){
        next(error)
    }
}

//get all profiles
exports.getAllProfilesController=async(req,res,next)=>{
    console.log("Inside get all profiles controller");
    try{
        const allProfiles=await profiles.find()
        res.status(200).json({
            success:true,
            message:"Profiles fetched successfully",
            data:allProfiles
        })
    }catch(error){
        next(error)
    }
}

//get single profile
exports.getProfileController=async(req,res,next)=>{
    console.log("Inside get profile controller");
    try{
        const {id}=req.params
        const profile=await profiles.findById(id)
        if(!profile){
            return next(new CustomError("Profile not found",404))
        }
        res.status(200).json({
            success:true,
            message:"Profile fetched successfully",
            data:profile
        })
    }catch(error){
        next(error)
    }
}

//update profile
exports.updateProfileController=async(req,res,next)=>{
    console.log("Inside update profile controller");
    try{
        const {id}=req.params
        const {fullName,phone,bio}=req.body || {}
        const profile=await profiles.findById(id)
        if(!profile){
            return next(new CustomError("Profile not found",404))
        }
        //only the owner can update the profile
        if(profile.userId.toString()!==req.userId){
            return next(new CustomError("You are not authorized to update this profile",401))
        }
        const oldImage=profile.profileImage
        if(fullName) profile.fullName=fullName
        if(phone) profile.phone=phone
        if(bio!==undefined) profile.bio=bio
        //if new image uploaded, update the path
        if(req.file){
            profile.profileImage=`uploads/${req.file.filename}`
        }
        const updatedProfile=await profile.save()
        //delete old image after new one is saved
        if(req.file){
            removeImage(oldImage)
        }
        res.status(200).json({
            success:true,
            message:"Profile updated successfully",
            data:updatedProfile
        })
    }catch(error){
        next(error)
    }
}

//delete profile
exports.deleteProfileController=async(req,res,next)=>{
    console.log("Inside delete profile controller");
    try{
        const {id}=req.params
        const profile=await profiles.findById(id)
        if(!profile){
            return next(new CustomError("Profile not found",404))
        }
        //only the owner can delete the profile
        if(profile.userId.toString()!==req.userId){
            return next(new CustomError("You are not authorized to delete this profile",401))
        }
        await profiles.findByIdAndDelete(id)
        removeImage(profile.profileImage)
        res.status(200).json({
            success:true,
            message:"Profile deleted successfully",
            data:profile
        })
    }catch(error){
        next(error)
    }
}
