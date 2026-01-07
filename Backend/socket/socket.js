import { Server } from "socket.io";

export let io = null;
const userSocketMap = {}; // { userId -> socketId }

export const getReceiverSocketId = (receiverId) => {
  return userSocketMap[receiverId];
};

export const getSocketId = (userId) => {
  return userSocketMap[userId];
};

export default function initSocket(server) {
  io = new Server(server, {
    cors: {
      origin: "http://localhost:5173",
      methods: ["GET", "POST"],
      credentials: true,
    },
  });

  io.on("connection", (socket) => {
    console.log("user connected:", socket.id);

    const userId = socket.handshake.query?.userId ?? socket.handshake.auth?.userId;
    if (userId !== undefined && userId !== null) {
      userSocketMap[userId] = socket.id;
    }

    io.emit("getOnlineUsers", Object.keys(userSocketMap)); // send online users to frontend

    socket.on("disconnect", () => {
      console.log("user disconnected:", socket.id);
      if (userId !== undefined && userId !== null) {
        delete userSocketMap[userId];
      }
      io.emit("getOnlineUsers", Object.keys(userSocketMap));
    });
  });

  return io;
}
