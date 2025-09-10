import { useState } from "react"
import Banner from "./Components/Banner"
import Navbar from "./Components/Navbar"
import Cards from "./Components/Cards"
import ButtonToggle from "./Components/ButtonToggle"
import Select from "./Components/Select"
import Footer from "./Components/Footer"
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
const [amount,setAmount] = useState(0)
const ammoutPase = taka => {
  setAmount(amount + taka)
}
const handleDecreaseCoin = (price) =>{
        setAmount(amount - price)
}
// Toggle section the coad 
const [isActive,setisActive] = useState({cart:true,status:'cart'})
const toggleHandle = (status) =>{
    if(status == 'true'){
      setisActive({cart:true,status:'cart'})
    }else{
      setisActive({cart:false,status:'select'})
    }
}
const [countCard,setCountCard] = useState([])
const handleCount = count =>{
  const exitdata = countCard.find(data => data.id == count.id)
  if(exitdata){
    toast.error('Player already Selected!',{
      position:'top-center',
      autoClose:2000,
    })
  }else{
    if(countCard.length < 6){
      toast.success('Congrates! This player is now your Squad!',{
        position:'top-center',
        autoClose:1500
      })
      setCountCard([...countCard,count])
    }else{
      toast.error('Already 6 Player Added!',{
        position:'top-center',
        autoClose:2000,
      })
    }
 
  }
}
// Delete selected card
const handlaDelete =pasedata =>{
  const deletePlayer = countCard.filter(card => card.id !== pasedata.id)
  setCountCard(deletePlayer);
  console.log(deletePlayer)
  toast.warning('Removed the Player!',{
    position:'top-center',
    autoClose:1000,
  })
}
  return (
    <>
      <div className="container mx-auto md:px-3 px-2">
        <ToastContainer></ToastContainer>
          {/* Navbar section */}
          <Navbar 
          updateTaka={amount}
          ></Navbar>
          {/* Banner */}
          <Banner ammoutPase={ammoutPase}></Banner>
          {/* bannerToggle */}
          <ButtonToggle isActive={isActive} toggleHandle={toggleHandle} countCard={countCard}></ButtonToggle>
          {/* cards */}
          <Cards 
          handleDecreaseCoin={handleDecreaseCoin}
          handleCount ={handleCount}
          amount={amount}
          isActive={isActive}
          ></Cards>
        {/* selected */}
          <Select 
          toggleHandle={toggleHandle}
          handlaDelete={handlaDelete}
          countCard={countCard}
          isActive={isActive}></Select>
          {/* footer */}
          <Footer></Footer>
      </div>
    </>
  )
}

export default App