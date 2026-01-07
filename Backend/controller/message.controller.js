import { Conversation } from "../models/conversation.model.js"
import {Message} from '../models/message.model.js'
import {getReceiverSocketId,getSocketId,io} from '../socket/socket.js'
export const sendMessage = async (req, res) => {
  try {
    const senderId = req.userId;        // ✅ string
    const receiverId = req.params.id; 
    const {message}=req.body // ✅ string
    if (typeof message !== 'string' || message.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Message text is required'
      })
    }

    //console.log("senderId:", senderId);
   // console.log("receiverId:", receiverId);

    let conversation = await Conversation.findOne({
      participants: { $all: [senderId, receiverId] }
    });

    if (!conversation) {
      conversation = await Conversation.create({
        participants: [senderId, receiverId] // ✅ ONLY STRINGS
      });
    }
    const newMessage= await Message.create({
      senderId,
      receiverId,
      message
    })
    if(newMessage){
      conversation.messages.push(newMessage._id)
    }

    // await conversation.save()
    // await newMessage.save()

    Promise.all([conversation.save(),newMessage.save()])

    // Socket IO

    const receiverSocketId=getReceiverSocketId(receiverId)
    const senderSocketId=getSocketId(senderId)
    console.log('receiverSocketId:', receiverSocketId, 'senderSocketId:', senderSocketId)
    if(receiverSocketId){
      io.to(receiverSocketId).emit("newMessage",newMessage)
    }
    // also emit to sender socket (helps ensure sender UI updates via socket and aids debugging)
    if(senderSocketId){
      io.to(senderSocketId).emit("newMessage",newMessage)
    }
    res.status(201).json({
      newMessage
     });

  } catch (error) {
    console.error("ERROR:", error);
    res.status(500).json({ success: false });
  }
};



export const getMessage = async (req, res) => {
    try {
        const receiverId = req.params.id;
        const senderId = req.userId;
       // console.log("receiver",receiverId)
        //console.log("sender",senderId)

        const conversation = await Conversation.findOne({
            participants: { $all: [senderId, receiverId] }
        })
        .populate("messages");  // <-- FIXED
        //console.log(conversation)

        if (!conversation) {
            return res.status(200).json({
                success: true,
                messages: []
            });
        }

        return res.status(200).json({
            success: true,
            messages: conversation.messages
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error", success:false });
    }
};
