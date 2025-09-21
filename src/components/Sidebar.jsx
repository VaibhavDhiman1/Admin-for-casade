import React from 'react';
import { NavLink } from 'react-router-dom';
import { assets } from '../assets/assets'; 

const Sidebar = ({ isSidebarOpen, setIsSidebarOpen }) => {
    const activeLink = "bg-blue-100 border-blue-500 text-blue-700";
    const normalLink = "border-transparent";

    return (
        <>
            {/* Overlay for mobile */}
            <div 
                onClick={() => setIsSidebarOpen(false)} 
                className={`fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden transition-opacity ${isSidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            ></div>

            {/* Sidebar */}
            <div className={`fixed inset-y-0 left-0 z-30 w-64 min-h-screen border-r-2 border-gray-200 bg-white transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out md:static md:w-[18%] md:translate-x-0`}>
                <div className='flex flex-col gap-4 pt-8 pl-4 pr-4 md:pl-[15%] md:pr-0'>
                    {/* You can add a close button for mobile if you want */}
                    <button onClick={() => setIsSidebarOpen(false)} className="md:hidden self-end mb-4">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                    <NavLink to="/dashboard" onClick={() => setIsSidebarOpen(false)} className={({isActive}) => `flex items-center gap-3 border-r-4 px-3 py-2 ${isActive ? activeLink : normalLink}`}>
                        <img className='w-5 h-5' src={assets.dashboard_icon} alt="" />
                        <p>Dashboard</p>
                    </NavLink>
                    <NavLink to="/users" onClick={() => setIsSidebarOpen(false)} className={({isActive}) => `flex items-center gap-3 border-r-4 px-3 py-2 ${isActive ? activeLink : normalLink}`}>
                        <img className='w-5 h-5' src={assets.users_icon} alt="" />
                        <p>Users</p>
                    </NavLink>
                    <NavLink to="/testimonials" onClick={() => setIsSidebarOpen(false)} className={({isActive}) => `flex items-center gap-3 border-r-4 px-3 py-2 ${isActive ? activeLink : normalLink}`}>
                        <img className='w-5 h-5' src={assets.testimonial_icon} alt="" />
                        <p>Testimonials</p>
                    </NavLink>
                    <NavLink to="/comments" onClick={() => setIsSidebarOpen(false)} className={({isActive}) => `flex items-center gap-3 border-r-4 px-3 py-2 ${isActive ? activeLink : normalLink}`}>
                        <img className='w-5 h-5' src={assets.comment_icon} alt="" />
                        <p>Comments</p>
                    </NavLink>
                    <NavLink to="/materials" onClick={() => setIsSidebarOpen(false)} className={({isActive}) => `flex items-center gap-3 border-r-4 px-3 py-2 ${isActive ? activeLink : normalLink}`}>
                        <img className='w-5 h-5' src={assets.materials_icon} alt="" />
                        <p>Materials</p>
                    </NavLink>
                </div>
            </div>
        </>
    );
};

export default Sidebar;