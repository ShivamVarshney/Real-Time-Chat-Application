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
      // normalize senderId if nested or object
      if (created.senderId && typeof created.senderId === "object" && created.senderId._id) {
        created.senderId = String(created.senderId._id);
      }
      if (created.senderId && typeof created.senderId !== "string") {
        created.senderId = String(created.senderId);
      }
      dispatch(setMessages([...messages, created]));
    });
  }, [socket,setMessages,messages]);
};

export default useGetRealTimeMessage;
