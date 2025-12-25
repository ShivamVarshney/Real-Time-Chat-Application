import React, { useEffect, useRef } from "react";
import { useSelector } from "react-redux";

const Message = ({ message }) => {
  const scroll = useRef();
  const { authUser, selectedUser } = useSelector((store) => store.user);

  useEffect(() => {
    scroll.current?.scrollIntoView({ behavior: "smooth" });
  }, [message]);

  const isSender = authUser?._id === message?.senderId;

  return (
    <div
      ref={scroll}
      className={`flex mb-4 ${
        isSender ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`flex items-end gap-2 max-w-[75%] ${
          isSender ? "flex-row-reverse" : "flex-row"
        }`}
      >
        {/* Profile Photo (ALWAYS FIRST) */}
        <img
          src={isSender ? authUser?.profilePhoto : selectedUser?.profilePhoto}
          alt="profile"
          className="w-10 h-10 rounded-full object-cover shrink-0"
        />

        {/* Message Bubble */}
        <div>
          <div
            className={`flex mb-1 ${
              isSender ? "justify-end" : "justify-start"
            }`}
          >
            <span className="text-xs  ">12:45</span>
          </div>

          <div
            className={`px-4 py-2 rounded-2xl text-sm text-blue-700 bg-amber-400 ${
              isSender
                ? "bg-blue-600 text-white rounded-br-sm"
                : "bg-gray-200 text-black rounded-bl-sm"
            }`}
          >
            {message?.message}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Message;
