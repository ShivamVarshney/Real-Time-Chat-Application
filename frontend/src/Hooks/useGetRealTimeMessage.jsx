import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setMessages } from "../Redux/messageSlice";
import { getSocketClient } from "../socketClient";

const useGetRealTimeMessage = () => {
  // socket client stored outside redux to avoid non-serializable state
  const socket = getSocketClient();
  const { messages } = useSelector((store) => store.message);
  const { authUser, selectedUser } = useSelector((store) => store.user);
  const dispatch = useDispatch();
  useEffect(() => {
    const s = getSocketClient();
    if (!s) return;

    const handler = (newMessage) => {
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
      // only append if this message belongs to the currently open conversation
      const authId = String(authUser?._id ?? "");
      const selectedId = String(selectedUser?._id ?? "");
      const belongsToOpenConversation = (
        (created.senderId === authId && created.receiverId === selectedId) ||
        (created.senderId === selectedId && created.receiverId === authId)
      );

      if (belongsToOpenConversation) {
        dispatch(setMessages([...messages, created]));
      }
    };

    s.on("newMessage", handler);
    return () => s.off && s.off("newMessage", handler);
  }, [dispatch, messages, authUser, selectedUser]);
};

export default useGetRealTimeMessage;
