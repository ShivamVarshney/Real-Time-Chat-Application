import { Conversation } from "../models/conversation.model.js"
import {Message} from '../models/message.model.js'
import {getReceiverSocketId,io} from '../socket/socket.js'
export const sendMessage = async (req, res) => {
  try {
    const senderId = req.userId;        // ✅ string
    const receiverId = req.params.id; 
    const {message}=req.body // ✅ string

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

    await conversation.save()

    // Socket IO

    const receiverSocketId=getReceiverSocketId(receiverId)
    if(receiverSocketId){
      io.to(receiverSocketId).emit("newMessage",newMessage)   // one way communication means only sender and receiver 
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
