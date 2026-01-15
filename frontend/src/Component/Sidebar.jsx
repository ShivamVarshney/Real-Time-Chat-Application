import React, { useState } from 'react'
import { BiSearchAlt2 } from 'react-icons/bi'
import toast from 'react-hot-toast'
import MultipleOtherUser from './MultipleOtherUser'
import axios from 'axios'
import{ useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {  setAuthUser, setOtherUsers} from '../Redux/userSlice'

function Sidebar() {
  const [search,setSearch]=useState("")
  const {OtherUsers} = useSelector(store=>store.user)
  const navigate=useNavigate()
  const diaspatch=useDispatch()
  const LogOutHandler=async()=>{
    try {
      const res=await axios.get(`/api/v1/user/logOut`)
      navigate('/login')
      toast.success("Logged out Successfully")
      diaspatch(setAuthUser(null))
    } catch (error) {
      console.log(error)
    }
  }

  // search bar ka
  const searchSubmitHandler=(e)=>{
    e.preventDefault()
    
    const conversationUser=OtherUsers?.filter((user)=>user.fullName.toLowerCase().includes(search.toLowerCase()))
    if(conversationUser.length >0){
      diaspatch(setOtherUsers(conversationUser))
    }
    else{
         toast.error("User not found")
    }
  }
  return (
    <div className="p-3 border-r  flex flex-col border-slate-500 h-[610px] py-2 w-[300px]">
      <form className="flex items-center  " onSubmit={searchSubmitHandler}>
        <input
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
          type="text"
          placeholder="Search..."
          className="input input-bordered w-full  bg-white py-2"
        />
        <button
          type="submit"
          className="btn btn-square bg-zinc-500 hover:bg-zinc-600 py-2 px-1  cursor-pointer"
        >
          <BiSearchAlt2 size={22} />
        </button>
      </form>
      <MultipleOtherUser/>
      {/* {Button} */}
     <div className='mt-2 flex justify-center'>
       <button className='bg-white px-2 py-1 rounded-lg cursor-pointer' onClick={LogOutHandler}>Logout</button>
     </div>
    </div>
  )
}

export default Sidebar
