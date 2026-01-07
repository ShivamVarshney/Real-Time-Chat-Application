import React from "react";
import Message from "./Message";
import useGetMessage from "../Hooks/useGetMessage";
import { useSelector } from "react-redux";
import useGetRealTimeMessage from "../Hooks/useGetRealTimeMessage";

function Messages() {
  useGetRealTimeMessage()
  useGetMessage()

  const { messages } = useSelector((store) => store.message);

  if (!messages) return null;

  return (
    <div className="px-4 flex-1 overflow-auto py-2 h-[500px]">
      {
        messages.map((message)=>{
          return (
            <Message key={message._id} message={message}/>
          )
        })
      }
    </div>
  );
}

export default Messages;

