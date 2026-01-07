import React, { useEffect, useRef } from "react";
import { useSelector } from "react-redux";

const Message = ({ message }) => {
  const scroll = useRef(null);
  const { authUser, selectedUser } = useSelector((store) => store.user);
  

  useEffect(() => {
    scroll.current?.scrollIntoView({ behavior: "smooth" });
  }, [message]);

  // 🔥 sender check (VERY IMPORTANT)
  // message.senderId may be a string or an object {_id: string}
  const messageSenderId = message?.senderId?._id ?? message?.senderId;
  // debug to verify values while testing
  // eslint-disable-next-line no-console
  console.log("Message render ids -> auth:", authUser?._id, "msgSender:", messageSenderId);
  const isSender = String(authUser?._id) === String(messageSenderId);
   

  return (
    <div
      ref={scroll}
      className={`flex mb-4 ${
        isSender ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`flex items-end gap-2 max-w-[75%] ${
          isSender ? "flex-row-reverse" : ""
        }`}
      >
        {/* AVATAR */}
        <div className="w-10 h-10 shrink-0">
          <img
            src={
              isSender
                ? authUser?.profilePhoto
                : selectedUser?.profilePhoto
            }
            alt="profile"
            className="w-10 h-10 rounded-full object-cover"
          />
        </div>

        {/* MESSAGE + TIME */}
        <div>
          <span
            className={`text-xs text-gray-300 mb-1 block ${
              isSender ? "text-right" : "text-left"
            }`}
          >
            12:45
          </span>

          <div
            className={`px-4 py-2 text-white break-words max-w-xs ${
              isSender
                ? "bg-green-600 rounded-2xl rounded-br-sm"
                : "bg-gray-700 rounded-2xl rounded-bl-sm"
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
