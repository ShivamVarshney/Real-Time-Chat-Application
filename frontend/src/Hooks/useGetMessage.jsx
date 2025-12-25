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
        dispatch(setMessages(res.data.messages))
      } catch (error) {
        console.log("GET MESSAGE ERROR:", error.response?.data || error.message);
         dispatch(setMessages([])); 
      }
    };

    fetchMessage();
  }, [selectedUser]); // 👈 VERY IMPORTANT

}

export default useGetMessage;
