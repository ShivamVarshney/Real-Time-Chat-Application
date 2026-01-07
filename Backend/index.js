import express from 'express';
import http from 'http';
import userRoute from './routes/user.routs.js'
import messageRoute from './routes/message.js'
import dotenv from "dotenv"
import connectDB from './Database/db.js';
import cookieParser from 'cookie-parser';
import cors from 'cors'
import initSocket from './socket/socket.js'

dotenv.config()

const app = express();
const PORT = process.env.PORT || 4000

app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(cookieParser())

const corsOption = {
    origin: 'http://localhost:5173',
    credentials: true
}
app.use(cors(corsOption))

app.use("/api/v1/user", userRoute)
app.use("/api/v1/message", messageRoute)

const server = http.createServer(app)

const io = initSocket(server)

server.listen(PORT, () => {
    console.log(`Server is running at port ${PORT}`)
    connectDB();
})
