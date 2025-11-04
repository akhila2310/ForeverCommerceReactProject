import React from 'react'
import yourimg from '../Asset/Images/header_img (1).png'

function Banner() {
  return (
    <div class="px-12">
<div className="w-full flex flex-col md:flex-row items-center border border-gray-300">
<div className="m-0">
<div className="w-full flex flex-col md:flex-row items-center">
      <div className="flex-1 flex flex-col justify-center items-start px-10 py-16 bg-white mt-8">
        <div className="flex items-center space-x-3 mb-3">
          <span className="w-10 h-[1px] bg-gray-400"></span>
          <span className="text-xs font-medium tracking-widest text-gray-600 uppercase">
            Our Bestsellers
          </span>
        </div>
        <h1 className="text-5xl md:text-6xl font-serif font-semibold text-gray-700 leading-tight mb-6">
          Latest Arrivals
        </h1>
        <div className="flex items-center space-x-3 cursor-pointer group">
          <span className="text-sm font-medium text-gray-700 uppercase group-hover:text-black">
            Shop Now
          </span>
          <span className="w-10 h-[1px] bg-gray-400 group-hover:bg-black"></span>
        </div>
      </div>
      <div className="flex-1 bg-pink-100 flex justify-center items-center">
        <img src= {yourimg} alt="Model" className="object-cover h-full w-full md:w-auto" />
      </div>
    </div>
    </div>
</div>
</div>



);
}


export default Banner

