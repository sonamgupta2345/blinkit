import React from 'react'
import { FaSearch, FaCaretDown } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { IoPersonCircleSharp } from "react-icons/io5";

export default function Header() {
  return (
    
     <header className="w-full bg-white shadow-sm border-b border-gray-100 p-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-4 justify-between">
        
  
        <div className="hidden md:flex items-center gap-1">
          <a href="#">
            <span className="text-amber-300 font-bold text-4xl">blink</span>
            <span className="text-green-400 font-bold text-4xl">it</span>
          </a>
        </div>

      <div className='flex items-center justify-between w-full '> 
        <div className="flex flex-col text-center md:text-left">
          <h2 className="font-semibold text-lg">Delivery in 11 minutes</h2>
          <p className="flex items-center justify-center md:justify-start gap-1 text-sm text-gray-600">
            94, Kishan Nagar, Sodala, Jaipur
            <FaCaretDown />
          </p>
         
        </div>
        <div>
           <span>
            < IoPersonCircleSharp className='w-8 h-8 ' />
          </span>
        </div>
          </div>
        

      
        <div className="bg-gray-200 w-full md:w-[350px] rounded-xl flex items-center px-4 py-2 gap-2">
          <FaSearch className="text-xl text-gray-600" />
          <input
            className="bg-transparent w-full outline-none text-sm"
            type="text"
            placeholder="Enter text..."
          />
        </div>

        
        <div className="text-gray-600 hidden md:block cursor-pointer font-semibold">
          Login
        </div>

        
       <div className="hidden sm:flex bg-gray-300 w-full md:w-auto fixed md:static bottom-0 left-0 justify-center gap-2 items-center text-white py-3 px-2 md:rounded-2xl ">
  <FaCartShopping />
  <p className="font-bold">My Cart</p>
</div>



      </div>
    </header>
    
  )
}
