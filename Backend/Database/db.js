import mongoose from "mongoose"

const connectDB=async()=>{
 await mongoose.connect(process.env.MONGO_URI).then(()=>{
    console.log("MongoDB CONNECTED")
 }).catch((error)=>{
    console.log("Mongodb not connected",error)
 })
}
export default connectDB