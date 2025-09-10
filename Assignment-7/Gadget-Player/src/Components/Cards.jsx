import React, { useEffect, useState } from 'react'
import Singlecard from './Singlecard'

export default function Cards({isActive,amount,handleCount,handleDecreaseCoin}) {
    const [cards,setCards] = useState([])
    useEffect(()=>{
        fetch('AllData.json')
        .then(res => res.json())
        .then(data => setCards(data))
    },[])
  return (
    <section className={`${isActive.cart?'block  mt-6': 'hidden'}`}>
      <h1 className="text-2xl font-bold">Available</h1>
      <div className='grid md:grid-cols-3 gap-4'>
     {
        cards.map(card => <Singlecard key={card.id} 
          handleDecreaseCoin={handleDecreaseCoin}
          handleCount={handleCount}
          amount={amount}
          datapase ={card}></Singlecard>)
     }
    </div>
    </section>
  )
}