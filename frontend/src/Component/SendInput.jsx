import axios from "axios";
import React, { useRef, useState } from "react";
import{ IoSend }from 'react-icons/io5'
import { useDispatch, useSelector } from "react-redux";
import { setMessages } from "../Redux/messageSlice";

function SendInput() {
  
  const [message,setMessage]=useState("")
  const dispatch=useDispatch()
  const {selectedUser, authUser}=useSelector(store=>store.user)
  const {messages}=useSelector(store=>store.message)
  const onSubmitHandler=async(e)=>{
    e.preventDefault()
    try {
      const res=await axios.post(`/api/v1/message/send/${selectedUser?._id}`,{message},{
        headers:{
          'Content-Type':'application/json'
        },
        withCredentials:true
      })
      console.log(res)
      // ensure the message stored locally has correct senderId (some responses may embed differently)
      const created = res?.data?.newMessage || {};
      if (!created.senderId && authUser?._id) created.senderId = String(authUser._id);
      // normalize senderId if it's an object like {_id: '...'}
      if (created.senderId && typeof created.senderId === 'object' && created.senderId._id) {
        created.senderId = String(created.senderId._id);
      }
      dispatch(setMessages([...messages, created]))
    } catch (error) {
      console.log(error)
    }
  setMessage("")
    
  }
  return (
    <form className="px-4 py-3  absolute w-full " onSubmit={onSubmitHandler}>
  <div className="relative">
    <input
      type="text"
      placeholder="Send a message..."
      value={message}
      onChange={(e)=>setMessage(e.target.value)}
      className="w-full p-3 pr-10 text-sm rounded-lg
                 bg-gray-600 text-white border border-zinc-600"
    />

    <button
      type="submit"
      className="absolute inset-y-0 end-0 flex items-center pr-4"
    >
      <IoSend className="cursor-pointer text-white" />
    </button>
  </div>
</form>

  );
}

export default SendInput;
