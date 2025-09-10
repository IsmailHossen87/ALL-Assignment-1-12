import React from 'react'

export default function SingleSelect({paseData,handlaDelete}) {
    const {img,name,category,id} = paseData
  return (
    <div className='flex justify-between  border p-3 rounded-md mb-3'>
       <div className='flex gap-4'>
            <img className='w-11 rounded-full bg-cover' src={img} alt="" />
              <div>
                 <h3 className='font-bold'>{name}</h3>
                 <h4 className='font-semibold'>{category}</h4>
              </div>
        </div>
        <button onClick={()=>handlaDelete(paseData)}><i className="fa-solid border p-4 rounded-full bg-gray-400 fa-trash text-red-500"></i></button>
    </div>
  )
}
