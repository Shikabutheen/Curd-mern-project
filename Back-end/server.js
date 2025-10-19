import express from 'express'
import dotenv from 'dotenv'
import {connectDB} from './config/db.js'

import path from 'path'

import cors from 'cors'
import productroute from './router/Productroute.js'

  
dotenv.config()
const app=express()
 app.use(cors())
app.use(express.json())
app.use("/api/products",productroute)

// useing deploying 
const __dirname=path.resolve()
if(process.env.NODE_ENV =="production"){
    app.use(express.static(path.join(__dirname,"/Froent-end/dist")))

    app.get("*",(req,res)=>{
        res.sendFile(path.resolve(__dirname,"Froend-end","dist","index.html"))
    })
} // afther this delete the node_modules  then type in backend json pakage 


const PORT =process.env.PORT || 5000


app.listen(PORT,()=>{
    connectDB()
    console.log("server is runing....",PORT);
    
})


