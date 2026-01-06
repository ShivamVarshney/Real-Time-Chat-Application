import React from 'react'
import {Link, useNavigate} from 'react-router-dom'
import { useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { useDispatch } from 'react-redux'
import { setAuthUser } from '../Redux/userSlice'
function Login() {
  const navigate=useNavigate()
  const dispatch=useDispatch()
  const[user,setUser]=useState({
      
      userName:"",
      password:"",
     
    })
    const onSubmitHandler=async(e)=>{
      
      e.preventDefault()
     // console.log(user)

      try {
        const res=await axios.post(`/api/v1/user/login`,user,{
          headers:{
           "Content-Type":"application/json"
          },
          withCredentials:true
        })
        // console.log(res)
        if(res.data.success){
         navigate('/')
          toast.success(`Welcome back ${user.fullName}`)
          dispatch(setAuthUser(res.data))
        }
      } catch (error) {
        console.log(error)
        toast.error('!Login failed')
      }
      setUser({
        
      userName:"",
      password:"",
     
      })
     
    }
    
  return (
   <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md p-6 bg-gray-400 rounded-xl 
        bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10 
        border border-gray-200 shadow-lg">

        <h1 className="text-3xl font-bold text-center mb-6">
         Login
        </h1>

        <form className="space-y-4" onSubmit={onSubmitHandler}>

           <div>
            <label className="label">
              <span className="label-text">UserName</span>
            </label>
            <input
            value={user.userName}
            onChange={(e)=>setUser({...user,userName:e.target.value})}
              type="text"
              placeholder="username"
              className="input input-bordered w-full bg-white"
            />
          </div>

           

          {/* Password */}
          <div>
            <label className="label">
              <span className="label-text">Password</span>
            </label>
            <input
            value={user.password}
            onChange={(e)=>setUser({...user,password:e.target.value})}
              type="password"
              placeholder="password"
              className="input input-bordered w-full bg-white"
            />
          </div>

           
          
       <div className="text-center mt-4  px-2 py-2">
        <Link
    to="/register"
    className="text-sm text-blue-600 font-medium hover:underline text-center"
  >
    Don't have an account?<span>Register</span>
  </Link>
  
  </div>
 <div className="text-center mt-4  px-2 py-2 bg-slate-700 hover:bg-blue-700  cursor-pointer">
  <button className="btn btn-primary btn-block btn-sm" type='submit'>
    Login
  </button>
</div>

        </form>
      </div>
    </div>
  )
}

export default Login