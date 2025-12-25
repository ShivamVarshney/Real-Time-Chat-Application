import React from 'react'

const Message = () => {
  return (
    <div className="flex justify-end mb-4">
      {/* Message container */}
      <div className="flex items-end gap-2 max-w-[75%]">

        {/* Message bubble */}
        <div>
          {/* Header */}
          <div className="flex items-center justify-end gap-2 mb-1">
            
            <span className="text-xs text-gray-400 text-white">
              12:45
            </span>
          </div>

          {/* Bubble */}
          <div className="bg-blue-600 text-white px-4 py-2 rounded-2xl rounded-br-sm">
            You were the Chosen One!
          </div>

          {/* Footer */}
          
        </div>

        {/* Avatar */}
        <div className="w-10 h-10 shrink-0">
           <img
            src="https://up.yimg.com/ib/th/id/OIP.xrZIEhpJrAdGTbuBh8JHOQHaJy?pid=Api&rs=1&c=1&qlt=95&w=85&h=112"
            alt="userProfile"
            className="w-10 h-10 rounded-full object-cover "
          />
        </div>

      </div>
    </div>
  );
}
export default Message;