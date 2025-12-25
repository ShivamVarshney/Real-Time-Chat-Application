import React from 'react'
import OtherUser from './OtherUser'
import useGetOtherUser from '../Hooks/useGetOtherUser';
import { useSelector } from 'react-redux';
function MultipleOtherUser() {
  
  // my custom hooks
    useGetOtherUser();
    const {OtherUsers}=useSelector(store=>store.user)
    
    if(!OtherUsers){// early return in react
      return
    }
  return (
    <div className=' h-[500px] overflow-y-auto'>
      {
        OtherUsers?.map((user)=>{
          return  (
            <OtherUser key={user._id} user={user}/>
          )
        })
      }
        
    </div>
  )
}

export default MultipleOtherUser