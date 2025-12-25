import express from 'express';
import userRoute from './routes/user.routs.js'
import messageRoute from './routes/message.js'
import dotenv from "dotenv"
import connectDB from './Database/db.js';
import cookieParser from 'cookie-parser';
import cors from 'cors'
const app=express()
dotenv.config()

const PORT= process.env.PORT || 3000 

// app.get("/",(req,res)=>{
//     res.send("working")
// })

app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.use(cookieParser())

const corsOption={
    origin:'http://localhost:5173',
    credentials:true
}
app.use(cors(corsOption))

app.use("/api/v1/user",userRoute)
app.use("/api/v1/message",messageRoute)

app.listen(PORT,()=>{
    console.log(`Server is running at port${PORT}`)
    connectDB();
})
