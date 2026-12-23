const multer=require('multer')
const path=require('path')
const CustomError=require('../utils/customError')

//where to store the file and in which name
const storage=multer.diskStorage({
    destination:(req,file,callback)=>{
        callback(null,'./uploads')
    },
    filename:(req,file,callback)=>{
        callback(null,`Image-${Date.now()}-${file.originalname.split(" ").join("")}`)
    }
})

//allow only jpg and png images
const fileFilter=(req,file,callback)=>{
    const allowedTypes=["image/jpeg","image/jpg","image/png"]
    const allowedExtensions=[".jpg",".jpeg",".png"]
    const extension=path.extname(file.originalname).toLowerCase()
    if(allowedTypes.includes(file.mimetype) && allowedExtensions.includes(extension)){
        callback(null,true)
    }else{
        callback(new CustomError("Only jpg and png images are allowed",400),false)
    }
}

const multerMiddleware=multer({
    storage,
    fileFilter,
    limits:{fileSize:2*1024*1024} //2MB
})

module.exports=multerMiddleware
