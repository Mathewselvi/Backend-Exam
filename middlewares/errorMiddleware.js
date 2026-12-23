const fs=require('fs')
const multer=require('multer')

//centralized error handling middleware
const errorMiddleware=(err,req,res,next)=>{
    console.log("Inside Error Middleware");
    console.log(err.message);

    //if request failed after file upload, remove that file
    if(req.file && fs.existsSync(req.file.path)){
        fs.unlinkSync(req.file.path)
    }

    let statusCode=err.statusCode || 500
    let message=err.message || "Internal Server Error"

    //multer errors
    if(err instanceof multer.MulterError){
        statusCode=400
        if(err.code==="LIMIT_FILE_SIZE"){
            message="Image size should be less than 2MB"
        }
    }

    //invalid mongodb id
    if(err.name==="CastError"){
        statusCode=400
        message="Invalid id"
    }

    //mongoose validation error
    if(err.name==="ValidationError"){
        statusCode=400
    }

    //duplicate value for unique field
    if(err.code===11000){
        statusCode=400
        message="Email already exists"
    }

    //invalid json in request body
    if(err.type==="entity.parse.failed"){
        statusCode=400
        message="Invalid JSON data"
    }

    res.status(statusCode).json({
        success:false,
        message,
        data:null
    })
}

module.exports=errorMiddleware
