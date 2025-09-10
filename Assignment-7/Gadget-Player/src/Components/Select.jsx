import React from 'react'
import SingleSelect from './SingleSelect'

export default function Select({isActive,countCard,handlaDelete,toggleHandle}) {
  return (
    <div className={`${isActive.cart?'hidden': 'block'}`}>
      <h1 className='font-extrabold' > Select ({countCard.length}/6)</h1>
      {
        countCard.map((data,indx) => <SingleSelect key={indx} handlaDelete={handlaDelete} paseData = {data}></SingleSelect>)
      }
       <button id='connect' className={`${isActive.cart?'btn  ':'btn bg-[#dcf228]'}`} onClick={()=> toggleHandle('true')}>Available</button>
    </div>
  )
}