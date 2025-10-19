import mongoose from "mongoose"

export const connectDB= async ()=>{

    try{
        const connet=await mongoose.connect(process.env.MONGO_URI);
        console.log("mongo Connected"+(connet.connection.host));
        
    }
    catch(err){
        console.log(err);
        process.exit(1)  // this means faiure
        
    }
}