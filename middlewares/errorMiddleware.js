//centralized error handling middleware
const errorMiddleware=(err,req,res,next)=>{
    console.log("Inside Error Middleware");
    console.log(err.message);

    let statusCode=err.statusCode || 500
    let message=err.message || "Internal Server Error"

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
