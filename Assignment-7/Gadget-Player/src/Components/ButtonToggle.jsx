import React from 'react'

export default function ButtonToggle({toggleHandle,isActive,countCard}) {
  return (
    <div>
      <div className="gap-3 flex justify-end mt-2 md:mt-5">
          <button id='connect' className={`${isActive.cart?'btn bg-[#dcf228] ':'btn '}`} onClick={()=> toggleHandle('true')}>Available</button>
          <button className={`${isActive.cart?'btn ':'btn bg-[#dcf228] '}`} onClick={()=> toggleHandle('about')}>Select({countCard.length})</button>
          </div>
    </div>
  )
}
