import React from "react";

import { useDispatch, useSelector } from "react-redux";
//import { setSelectedUser } from "../Redux/userSlice";

function OtherUser(props) {
   const fallback ='https://up.yimg.com/ib/th/id/OIP.xrZIEhpJrAdGTbuBh8JHOQHaJy?pid=Api&rs=1&c=1&qlt=95&w=85&h=112';
  const user = props.user;
  // const dispatch = useDispatch();
  // const {selectedUser}=useSelector(store=>store.user)

  // const selectedUserHandler = (user) => {
  //   dispatch(setSelectedUser(user));
  // };
  return (
    <div className="px-1 py-1">
      {/* User Card */}
      <div
        // onClick={() => selectedUserHandler(user)}
        className=" flex items-center gap-3 px-4 py-2
                    
                   border border-white/30
                   bg-gray-600
                   backdrop-blur-md
                   hover:bg-white
                  
                   
                   transition cursor-pointer"
      >
        {/* Avatar */}
       
        <div className="relative w-10 h-10 shrink-0">
         
          <img
            src={user?.profilePhoto || fallback}
            alt="Profile"
            className="w-10 h-10 rounded-full object-cover"
            onError={(e) => {
              e.currentTarget.onerror = null; // infinite loop se bachata hai
              e.currentTarget.src = fallback;
            }}
          />
          {/* Online dot */}
          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-gray-800"></span>
        </div>

        {/* Name */}
        <span className="text-sm font-medium   hover:text-black">
          {user?.fullName}
        </span>
      </div>
    </div>
  );
}

export default OtherUser;

//{`${selectedUser?._id === user?._id ? 'bg-zinc-200':''}
