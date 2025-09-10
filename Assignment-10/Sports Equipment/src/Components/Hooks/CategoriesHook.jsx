import { useEffect, useState } from 'react';

const CategoriesHook = () => {
    const [data,setData] = useState()
    // console.log(data)
    useEffect(()=>{
      fetch('https://sponrts-quipments.vercel.app/sportsAll')
      .then(res => res.json())
      .then(data =>{
        setData(data)
      })
    },[data])
    return [data]
};
export default CategoriesHook;