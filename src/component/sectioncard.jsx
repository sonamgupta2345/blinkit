import React from 'react'
import { CiClock1 } from "react-icons/ci";
export default function Sectioncard({ data }) {
  
    return (
   <div className="bg-white shadow-md rounded-xl p-3
                w-full h-full
                 overflow-hidden flex flex-col">
  <img
    src={data.images[0]}
    alt=""
    className="w-full h-[120px] sm:h-[140px]
               object-cover rounded-lg"
  />

  <div className="mt-2 flex flex-col gap-1 flex-1">
    <h3 className="text-sm font-medium line-clamp-2">
      {data.name}
    </h3>

    <p className="text-xs text-gray-500">
      {data.inventory}
    </p>

    <div className="mt-auto flex items-center justify-between">
      <span className="font-semibold">₹500</span>
      <button className="border border-green-400 px-2 py-1 text-xs rounded">
        ADD
      </button>
    </div>
  </div>
</div>

    )    
    
}
