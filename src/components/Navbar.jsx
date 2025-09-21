import React from 'react'
import { assets } from '../assets/assets'

const Navbar = ({ setToken, setIsSidebarOpen }) => {
  return (
    <div className='flex items-center py-2 px-4 sm:px-6 justify-between bg-white'>
      <div className="flex items-center gap-4">
        {/* Hamburger Icon for Mobile */}
        <button onClick={() => setIsSidebarOpen(true)} className="md:hidden">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <img className='w-[max(30%,100px)]' src="Horizontal_1.svg" alt="" />
      </div>
      <button onClick={() => setToken('')} className='bg-gray-600 text-white px-5 py-2 sm:px-7 sm:py-2 rounded-full text-xs sm:text-sm '>Logout</button>
    </div>
  )
}

export default Navbar