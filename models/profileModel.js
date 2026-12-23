const mongoose=require('mongoose')

const profileSchema=new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"users",
        required:true
    },
    fullName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    phone:{
        type:String,
        required:true
    },
    bio:{
        type:String,
        default:""
    },
    //path of uploaded image (eg: uploads/Image-123456.jpg)
    profileImage:{
        type:String,
        default:""
    }
},{timestamps:true})

const profiles=mongoose.model("profiles",profileSchema)
module.exports=profiles
