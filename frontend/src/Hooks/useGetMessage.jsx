import axios from "axios";
import { useEffect } from "react";
import { useSelector } from "react-redux";

function useGetMessage() {
  const { selectedUser } = useSelector((store) => store.user);

  useEffect(() => {
    // 🛑 jab tak user select na ho
    if (!selectedUser?._id) return;

    const fetchMessage = async () => {
      try {
        axios.defaults.withCredentials = true;

        const res = await axios.get(
          `/api/v1/message/${selectedUser._id}`
        );

        console.log("MESSAGES:", res.data);
      } catch (error) {
        console.log("GET MESSAGE ERROR:", error.response?.data || error.message);
      }
    };

    fetchMessage();
  }, [selectedUser]); // 👈 VERY IMPORTANT

}

export default useGetMessage;
