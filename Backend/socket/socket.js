import { Server } from "socket.io";

export default function initSocket(server) {
  const io = new Server(server, {
    cors: {
      origin: "http://localhost:5173",
      methods: ["GET", "POST"],
      credentials: true,
    },
  });
  export const getReceiverSocketId=(receiverId)=>{
    return userSocketMap[receiverId]
  }

  const userSocketMap={}       // {userId->socketId} show active or inactive user

  io.on("connection", (socket) => {
    console.log("user connected:", socket.id);

    const userId=socket.handshake.query.userId
    if(userId !==undefined){
      userSocketMap[userId]=socket.id
    }

    io.emit('getOnlineUsers',Object.keys(userSocketMap)) // backend ka data frontend mae bhejega
    socket.on("disconnect", () => {
      console.log("user disconnected:", socket.id);
      delete userSocketMap[userId];
      io.emit('getOnlineUsers',Object.keys(userSocketMap))
    });

    
  });

  return io;
}
