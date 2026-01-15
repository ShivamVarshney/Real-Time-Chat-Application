import React, { useEffect } from "react";
import SendInput from "./SendInput";
import Messages from "./Messages";
import { useDispatch, useSelector } from "react-redux";
import {setSelectedUser} from '../Redux/userSlice'

function MessageContainer() {
  const { selectedUser, authUser, onlineUsers } = useSelector((store) => store.user);
  const isOnline = (onlineUsers || []).includes(selectedUser?._id);
  const dispatch=useDispatch()
  // useEffect(()=>{
  //   return () => dispatch(setSelectedUser(null))
  // },[])
  return (
    <>
    {
      selectedUser !== null ? (
        <div className="w-[550px]  relative h-[510px] mb-8">
      <div className=" hover:text-gray-900">
        {/* User Card */}
        <div
          className="flex items-center gap-3 px-4 py-2
                   
                   border border-white/30
                   bg-white/10
                   backdrop-blur-md
                   hover:bg-white hover:text-gray-900
                   transition cursor-pointer"
        >
          {/* Avatar */}
          <div className="relative w-10 h-10 shrink-0">
            <img
              src={selectedUser?.profilePhoto ? selectedUser?.profilePhoto :"https://up.yimg.com/ib/th/id/OIP.xrZIEhpJrAdGTbuBh8JHOQHaJy?pid=Api&rs=1&c=1&qlt=95&w=85&h=112"}
              alt="userProfile"
              className="w-10 h-10 rounded-full object-cover"
            />
            {/* Online dot */}
            {isOnline && (
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-gray-800"></span>
          )}
          </div>

          {/* Name */}
          <span className="text-sm font-medium text-white hover:text-gray-900">
           {selectedUser?.fullName}
          </span>
        </div>
      </div>
      <Messages/>
      <SendInput className='mb-5'/>
        
    </div>
      ):(
        <div className="w-[550px]  flex relative h-[510px] mb-8 justify-center items-center text-4xl " >
          <h1 >Hi,{authUser?.fullName}</h1>
          <h1>Lets conversation start</h1>
        </div>
      )
    }
    </>
  );
}

export default MessageContainer;
