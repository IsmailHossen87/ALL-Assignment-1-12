import footerImage from '../Assest/logo-footer.png'
import bannerImg from '../Assest/bg-shadow.png'

export default function Footer() {
  return (
  <div className='relative'>
    <div className='md:mt-56 mt-48 bg-[#0b1028] md:py-6 container'>
       <div className='flex justify-center pt-36 py-5'><img src={footerImage} alt="" /></div>
        <div className='grid md:grid-cols-3 md:justify-items-center pl-8 md:pl-0 space-y-4 md:space-y-0 pb-8'>
            <div>
                <nav className='flex flex-col ' >
                <a className=" text-white font-extrabold pb-2">About Us</a>
                <a className="link link-hover text-gray-300">Branding</a>
                <a className="link link-hover text-gray-300">Design</a>
                <a className="link link-hover text-gray-300">Marketing</a>
                <a className="link link-hover text-gray-300">Advertisement</a>
                </nav>
            </div>
            <div className=''>
                <nav className='flex flex-col'>
                <h6 className="text-white font-extrabold pb-2">QuicK link</h6>
                <li className="link link-hover text-gray-300">Home</li>
                <li className="link link-hover text-gray-300">Service</li>
                <li className="link link-hover text-gray-300">About</li>
                <li className="link link-hover text-gray-300">Contract</li>
                </nav>
            </div>
            <div className=''>
                <nav className='flex flex-col text-white'>
                <h6 className="text-white font-extrabold pb-2">Subscribe</h6>
                <a className="link link-hover text-gray-300 w-2/3">Subscribe to our newsletter for the latest updates.</a>
                <div className="flex ">
                 <input type="text" placeholder="Your email" className="rounded-l-lg w-1/3 md:w-2/3 px-0 md:px-4 py-2" />
                 <button className="rounded-r-lg px-3 bg-gradient-to-r from-[#cb70aa] to-[#f2c159]">Subscribe</button>
                </div>
                </nav>
               
            </div>
           
        </div>
        <div className='text-center'><p> <a href="" className='text-gray-400'>@2024 Your Apps All Rights Reserved.</a></p></div>
    </div>

    {/* absolute */}
        <div className='absolute container lg:-top-34 md:w-2/3 md:right-32  lg:right-48 2xl:right-64 :right-60 -top-44 border p-3 rounded-3xl'>
        <div className='bg-no-repeat rounded-3xl container  text-center border md:space-y-3 bg-cover bg-center '  style={{  
            paddingBottom: '20px', 
            backgroundImage:`url(${bannerImg})`,
            backgroundColor:'white'

            }}>
            <div className='flex justify-center image'>
            </div>
            <div className='space-y-4 md:py-11'>
            <h1 className='md:text-3xl font-bold w-2/3 mx-auto'>Subscribe to our Newsletter</h1>
            <p className='text-[#131313B3]'>Beyond Boundaries Beyond Limits</p>
            <div className="md:flex justify-between md:w-2/3 md:mx-auto space-x-2 space-y-3 md:space-y-0">
                 <input type="text" placeholder="Your email" className="rounded-lg  border  px-0 md:px-4 py-2" />
                <button className="rounded-lg  px-3 bg-gradient-to-r py-2 from-[#cb70aa] to-[#f2c159]">Subscribe</button>
                </div>
            </div>
            </div>
        </div>
  </div>
      
  )
}
