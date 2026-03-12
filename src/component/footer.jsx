import React from 'react'
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { CiAt } from "react-icons/ci";
import { TiSocialLinkedin } from "react-icons/ti";

export default function Footer() {
  return (
    <div className='max-w-7xl mx-auto py-14  '>
      <div className="bg-white  justify-between m-5 gap-10 md:flex text-center ">
        <div>
          <h1 className="font-medium mb-7">Useful Links</h1>
          <ul className="text-gray-500 space-y-1">
            <li>Blog</li>
            <li>Privacy</li>
            <li>Terms</li>
            <li>FAQs</li>
            <li>Security</li>
            <li>Contact</li>
          </ul>
        </div>


        <div className="pt-14  ">
          <ul className="text-gray-500 space-y-1 ">
            <li>Partner</li>
            <li>Franchise</li>
            <li>Seller</li>
            <li>Warehouse</li>
            <li>Deliver</li>
            <li>Resources</li>
          </ul>
        </div>


        <div className="pt-14">
          <ul className="text-gray-500 space-y-1">
            <li>Recipes</li>
            <li>Bistro</li>
            <li>District</li>
          </ul>
        </div>


        <div>
          <div className="flex items-center justify-between mb-7">
            <h3 className="font-medium">Categories</h3>
            <p className="text-green-500 cursor-pointer">See All</p>
          </div>
          <ul className="text-gray-500 space-y-1">
            <li>Vegetables & Fruits</li>
            <li>Cold Drinks & Juices</li>
            <li>Bakery & Biscuits</li>
            <li>Dry Fruits, Masala & Oil</li>
            <li>Paan Corner</li>
            <li>Personal Care</li>
            <li>Kitchen & Dining</li>
            <li>Stationery Needs</li>
            <li>Print Store</li>
          </ul>
        </div>


        <div className="pt-14">
          <ul className="text-gray-500 space-y-1">
            <li>Dairy & Breakfast</li>
            <li>Instant & Frozen Food</li>
            <li>Sweet Tooth</li>
            <li>Sauces & Spreads</li>
            <li>Organic & Premium</li>
            <li>Pet Care</li>
            <li>Fashion & Accessories</li>
            <li>Books</li>
            <li>E-Gift Cards</li>
          </ul>
        </div>

      </div>


      <div className="flex flex-wrap max-w-6xl mx-auto justify-between px-12 text-gray-500  ">
        <div>  
        <p className='flex flex-col'>© Blink Commerce Private Limited, 2016–2025</p>
        </div>
        <div className="flex flex-wrap items-center gap-4  ">
          <h2 className="">Download app</h2>
          <div className="flex gap-3 h-[30px] ">
            <img src="https://blinkit.com/d61019073b700ca49d22.png"
              alt="Play Store"
              className="h-full"
            />
            <img
              src="https://blinkit.com/8ed033800ea38f24c4f0.png"
              alt="App Store"
              className="h-full"
            />
          
          </div>
          <div className='flex flex-row gap-3'>
          <div className="w-[30px] h-[30px] rounded-2xl bg-black flex items-center justify-center">
            <FaFacebookF className="text-white text-[18px]" />
          </div>

          <div className="w-[30px] h-[30px] rounded-2xl bg-black flex items-center justify-center">
            <FaXTwitter className="text-white text-[18px]" />
          </div>

          <div className="w-[30px] h-[30px] rounded-2xl bg-black flex items-center justify-center">
            <FaInstagram className="text-white text-[18px]" />
          </div>

          <div className="w-[30px] h-[30px] rounded-2xl bg-black flex items-center justify-center">
            <TiSocialLinkedin className="text-white text-[18px]" />
          </div>

          <div className="w-[30px] h-[30px] rounded-3xl bg-black flex items-center justify-center">
            <CiAt className="text-white text-[18px]" />
          </div>
          
          </div>
        </div>
      </div>
      <div className='pt-8 text-gray-500 text-center md:text-left'>
        <p>“Blinkit” is owned &amp; managed by "Blink Commerce Private Limited" and is not related, linked or interconnected in whatsoever manner or nature, to “GROFFR.COM” which is a real estate services business operated by “Redstone Consultancy Services Private Limited”.</p>
      </div>

    </div>
  )
}
