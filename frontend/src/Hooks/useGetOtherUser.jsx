import { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { setOtherUsers } from "../Redux/userSlice";

function useGetOtherUser() {
  const dispatch=useDispatch()
      
  useEffect(() => {
    const fetchUser = async () => {
        axios.defaults.withCredentials=true
      try {
        const res = await axios.get(
          `/api/v1/user`,{
            withCredentials:true
          }
        );
console.log(res)

// store
dispatch(setOtherUsers(res.data))
        
      } catch (error) {
        console.log(error)
      }
    };

    fetchUser();
  }, []);

  
}

export default useGetOtherUser;
