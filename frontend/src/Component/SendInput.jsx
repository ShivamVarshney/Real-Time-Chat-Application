import React from "react";
import{ IoSend }from 'react-icons/io5'
function SendInput() {
  return (
    <form className="px-4 py-3  absolute w-full ">
  <div className="relative">
    <input
      type="text"
      placeholder="Send a message..."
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
