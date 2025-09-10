/* eslint-disable react/prop-types */

import  bannerImage from '../Assest/bg-shadow.png'
import bannerimg from '../Assest/banner-main.png'
import {toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function Banner({ammoutPase}) {
  return (
  <div className='bg-cover mt-3 bg-no-repeat rounded-3xl  h-full text-center space-y-3 image'  style={{ 
    backgroundImage:`url(${bannerImage})`, 
    paddingBottom: '20px', 
    backgroundColor:'black'
  }}>
   <div className='flex justify-center image'>
   <img className='mt-10' src={bannerimg} />
   </div>
   <div className='space-y-2 '>
   <h1 className='md:text-3xl font-bold w-2/3 mx-auto text-white'>Assemble Your Ultimate Dream 11 Cricket Team</h1>
   <p className='text-gray-200'>Beyond Boundaries Beyond Limits</p>
    <button onClick={()=> {ammoutPase(150000); toast.success('Credit Added to your Account!',
    {position:'top-center',autoClose:1500}
    )}}  className='btn  font-bold bg-[#dcf228]'>Clain Free Cradit</button>
   </div>
  </div>
  )
}
