import React from 'react';
import logo from '../Assest/logo.png'

const Navbar = ({updateTaka}) => {
  return (
    <nav className=" text-black backdrop-blur-lg  sticky top-0 z-50 shadow-md">
      <div className="px-4 py-4 flex justify-between items-center">
        <div> <img className='h-14' src={logo} alt="" /></div>
        <div className="flex space-x-6 list-none">
         <div className='hidden md:block'>
         <div className='flex space-x-5 '>
         <li><a className="font-medium hover:text-gray-400">Home</a></li>
          <li><a className="font-medium hover:text-gray-400">Fixture</a></li>
          <li><a className="font-medium hover:text-gray-400">Teams</a></li>
          <li><a className="font-medium hover:text-gray-400">Schedules</a></li>
         </div>
         </div>
          <li className='space-x-3'>
            <a className=" bg-slate-400 rounded-md py-1 font-bold border-gray-400 px-3">
             {updateTaka}  coins
              <i className="ml-2 fa-solid fa-coins text-orange-300"></i>
            </a></li>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
