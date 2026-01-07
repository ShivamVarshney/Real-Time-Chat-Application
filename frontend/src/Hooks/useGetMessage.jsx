import axios from "axios";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setMessages } from "../Redux/messageSlice";

function useGetMessage() {
  const { selectedUser } = useSelector((store) => store.user);
  const dispatch=useDispatch()
  useEffect(() => {
    // 🛑 jab tak user select na ho
    if (!selectedUser?._id) return;

    const fetchMessage = async () => {
      try {
        axios.defaults.withCredentials = true;

        const res = await axios.get(
          `/api/v1/message/${selectedUser?._id}`
        );

        console.log("MESSAGES:", res);
        // normalize message ids to strings so UI comparisons are consistent
        const normalized = (res.data.messages || []).map((m) => ({
          ...m,
          senderId: m?.senderId?._id ? String(m.senderId._id) : String(m.senderId),
          receiverId: m?.receiverId?._id ? String(m.receiverId._id) : String(m.receiverId),
        }));
        dispatch(setMessages(normalized))
      } catch (error) {
        console.log("GET MESSAGE ERROR:", error.response?.data || error.message);
         dispatch(setMessages([])); 
      }
    };

    fetchMessage();
  }, [selectedUser]); // 👈 VERY IMPORTANT

}

export default useGetMessage;
