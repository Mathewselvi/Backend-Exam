//import all packages
//loads .env file contents in to process.env
require('dotenv').config()
const express=require('express')
const cors=require('cors')
require('./config/db')

//create server using express
const server=express()

//enable cors in server
server.use(cors())

//parse json to js content
server.use(express.json())

//default route
server.get('/',(req,res)=>{
    res.status(200).send(`<h1>Profile API server started and waiting for client request</h1>`)
})

//setup port number
const PORT=process.env.PORT || 4000

//start server to listen client request
server.listen(PORT,()=>{
    console.log(`Server started at port ${PORT}`);
})
