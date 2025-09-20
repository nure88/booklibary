import React from 'react'
import img from "./img/img.jpg"

function Nav() {
  return (
   <nav className="bg-gray-400 w-screen flex flex-col sm:flex-row justify-between items-center lg:p-4 px-2 py-3">
      {/* Logo */}
      <div className="flex items-center mb-2 sm:mb-0">
        <img src={img} alt="logo" className="w-10 h-10 lg:h-20 lg:w-20 rounded-full"/>
      </div>

      {/* Menu */}
      <ul className="flex  items-center gap-3 sm:gap-7">
        <li className="bg-green-400 px-2 rounded text-white">Home</li>
        <li className="bg-green-400 px-2 rounded text-white">About</li>
        <li className="bg-green-400 px-2 rounded text-white">Product</li>
      </ul>
   </nav>
  )
}

export default Nav
