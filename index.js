//import all packages
//loads .env file contents in to process.env
require('dotenv').config()
const express=require('express')
const cors=require('cors')
const routes=require('./routes/allRoutes')
const errorMiddleware=require('./middlewares/errorMiddleware')
require('./config/db')

//create server using express
const server=express()

//enable cors in server
server.use(cors())

//parse json to js content
server.use(express.json())

//serve uploaded images from uploads folder
server.use('/uploads',express.static('./uploads'))

//default route
server.get('/',(req,res)=>{
    res.status(200).send(`<h1>Profile API server started and waiting for client request</h1>`)
})

//use routes in server
server.use(routes)

//route not found
server.use((req,res)=>{
    res.status(404).json({
        success:false,
        message:`Route ${req.originalUrl} not found`,
        data:null
    })
})

//centralized error middleware (should be last)
server.use(errorMiddleware)

//setup port number
const PORT=process.env.PORT || 4000

//start server to listen client request
server.listen(PORT,()=>{
    console.log(`Server started at port ${PORT}`);
})
