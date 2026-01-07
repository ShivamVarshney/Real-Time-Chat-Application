import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setMessages } from "../Redux/messageSlice";

const useGetRealTimeMessage = () => {
  const { socket } = useSelector((store) => store.socket);
  const {messages}=useSelector((store) => store.message);
  const dispatch = useDispatch();
  useEffect(() => {
    socket?.on("newMessage", (newMessage) => {
      const created = { ...newMessage };
      // normalize senderId and receiverId to string
      if (created.senderId && typeof created.senderId === "object" && created.senderId._id) {
        created.senderId = String(created.senderId._id);
      }
      if (created.senderId && typeof created.senderId !== "string") {
        created.senderId = String(created.senderId);
      }
      if (created.receiverId && typeof created.receiverId === "object" && created.receiverId._id) {
        created.receiverId = String(created.receiverId._id);
      }
      if (created.receiverId && typeof created.receiverId !== "string") {
        created.receiverId = String(created.receiverId);
      }
      dispatch(setMessages([...messages, created]));
    });
  }, [socket,setMessages,messages]);
};

export default useGetRealTimeMessage;
