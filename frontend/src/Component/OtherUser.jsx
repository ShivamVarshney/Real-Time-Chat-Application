import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedUser } from "../Redux/userSlice";

function OtherUser({ user }) {
  const fallback =
    "https://up.yimg.com/ib/th/id/OIP.xrZIEhpJrAdGTbuBh8JHOQHaJy?pid=Api&rs=1&c=1&qlt=95&w=85&h=112";

  const dispatch = useDispatch();
  const { selectedUser, onlineUsers } = useSelector((store) => store.user);

  // check user online or not
  const isOnline = (onlineUsers || []).includes(user?._id);

  const selectedUserHandler = (user) => {
    dispatch(setSelectedUser(user));
  };

  return (
    <div className="px-1 py-1">
      {/* User Card */}
      <div
        onClick={() => selectedUserHandler(user)}
        className={`flex items-center gap-3 px-4 py-2 cursor-pointer transition
          ${
            selectedUser?._id === user?._id
              ? "bg-zinc-200 text-black"
              : "bg-gray-600 text-white"
          }
          hover:bg-white hover:text-black
        `}
      >
        {/* Avatar */}
        <div className="relative w-10 h-10 shrink-0">
          <img
            src={user?.profilePhoto || fallback}
            alt="Profile"
            className="w-10 h-10 rounded-full object-cover"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = fallback;
            }}
          />

          {/* Online Dot */}
          {isOnline && (
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-gray-800"></span>
          )}
        </div>

        {/* User Name */}
        <span className="text-sm font-medium">{user?.fullName}</span>
      </div>
    </div>
  );
}

export default OtherUser;
