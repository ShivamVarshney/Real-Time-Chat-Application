import React from "react";
import Message from "./Message";
import useGetMessage from "../Hooks/useGetMessage";
function Messages() {
  useGetMessage();
  return (
    <div className="px-4 flex-1 overflow-auto py-2 h-[500px]">
      <Message />
      <Message />
      <Message />
      <Message />
      <Message />
      <Message />
      <Message />
      <Message />
      <Message />
      <Message />
      <Message />
      <Message />
    </div>
  );
}

export default Messages;
