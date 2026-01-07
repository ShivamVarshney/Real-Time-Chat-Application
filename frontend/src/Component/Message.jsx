import React, { useEffect, useRef } from "react";
import { useSelector } from "react-redux";

const Message = ({ message }) => {
  const scroll = useRef(null);
  const { authUser, selectedUser } = useSelector((store) => store.user);
  

  useEffect(() => {
    scroll.current?.scrollIntoView({ behavior: "smooth" });
  }, [message]);

  // Normalize sender/receiver ids (handle object or string shapes)
  const senderId = message?.senderId?._id ?? message?.senderId;
  const receiverId = message?.receiverId?._id ?? message?.receiverId;
  const authId = String(authUser?._id ?? "");
  const selectedId = String(selectedUser?._id ?? "");

  // Robust determination of whether the current user is the sender.
  // Priority: explicit sender match -> receiver match -> fallbacks for swapped/missing fields.
  let isSender = false;
  if (senderId) {
    isSender = String(senderId) === authId;
  } else if (receiverId) {
    // if sender missing, deduce by receiver: if receiver is selectedUser, auth must have sent it
    isSender = String(receiverId) === selectedId;
  }

  // additional fallbacks
  if (!isSender) {
    if (receiverId && String(receiverId) === authId) isSender = false;
    if (senderId && String(senderId) === selectedId) isSender = false;
    if (receiverId && String(receiverId) === selectedId) isSender = true;
  }

  // debug: log ids to help diagnose rendering side issues
  // eslint-disable-next-line no-console
  console.log(
    "MessageDebug -> authUserId:", authId,
    "selectedUserId:", selectedId,
    "senderId:", senderId,
    "receiverId:", receiverId,
    "isSender:", isSender
  );
   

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
