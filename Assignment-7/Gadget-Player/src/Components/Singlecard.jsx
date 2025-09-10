/* eslint-disable react/prop-types */
import { data } from 'autoprefixer'
import React from 'react'
import { toast } from 'react-toastify';


export default function Singlecard({datapase,amount,handleCount,handleDecreaseCoin}) {

    const {img,name,price,country,battingcategory,ballingcategory,rating}= datapase
  return (
    <div>
      <div className="card bg-base-100 shadow-xl  " >
            <figure className='p-4'> <img className='rounded-xl' src={img} alt="Shoes" /> </figure>
            <div className="px-4 space-y-3">
               <div className='flex items-center gap-3 text-lg font-extrabold'>
               <i className="fa-solid border rounded-full p-2 fa-user"></i>
               <h2>{name}</h2>
               </div>
              <div className='flex justify-between'>
                <div className='flex items-center gap-3'>
                <i className="fa-solid fa-flag text-gray-500"></i>
                <h2>{country}</h2>
                </div>
                <span className='border px-2 py-1 rounded-md'>All Rounder</span>
              </div>
                <hr />
                <div className='flex justify-between'>
                <p className='font-bold'>Ratting</p>
                <p className='font-bold flex items-center gap-2'>{rating}<i className="fa-solid fa-star"></i></p>
                </div>
                <div className='flex justify-between'>
                    <p className='font-semibold'>{ballingcategory}</p>
                    <p className='text-gray-500'>{battingcategory}</p>
                </div>
               <div className='flex justify-between items-center pb-3'>
               <h3>Price : {price}</h3>
               <button 
                onClick={()=>
                 { if(amount<price){
                  toast.warning('price is low !',{
                    position:'top-center',
                    autoClose:1200
                  })
                }else{
                handleCount(datapase)
                handleDecreaseCoin(price)
              }
                 }}
               className="px-3 py-2 border rounded-lg bg-gray-200 hover:bg-[#dcf228] focus:outline-none focus:ring-2 transition-transform transform active:scale-95">Choose Player </button>
               </div>
               
            </div>
        </div>
    </div>
  )
}