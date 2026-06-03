import React from 'react';
import { HashLink } from 'react-router-hash-link';


const Home = () => {
  return (
    <>
      <div
        className='bg-center bg-no-repeat bg-cover  lg:h-256 '
        style={{
          backgroundImage: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)),url("/Gal.png")'
        }}
      >       
      <div className='flex flex-col items-center justify-center  min-h-screen  gap-4 px-4 text-center'>
            
            <div className='flex items-center gap-2 sm:gap-4 '>
              <h1 className="text-white font-ital text-[60px]  lg:text-[162px]">GALA</h1>
              <img src="/Flask.png" alt="Gala" className='h-auto w-10  lg:w-26'/>
            </div>
            <p className='text-white font-ital text-[22px]   lg:text-[50px] text-center'>Where Every Bite Paints an <br /> Authentic Story.</p>
            <div className='lg:hidden text-white text-[16px]  flex flex-col items-center' >
            
            <HashLink smooth to="/home2#review" className='text-white w-35 h-auto bg-[#701F00] rounded-xl text-center '>Leave a Review</HashLink>
            <a href="/menu" className='text-white mt-5 text-center rounded-xl w-35 bg-[#701F00]'>View Menu</a>          
            <a href="/reverse" className='text-white w-35  mt-5 text-center rounded-xl bg-[#701F00]'>Reserve a seat </a>

          </div>

          </div>
          
          


      </div>
      
      <div className="h-150  lg:h-256  font-normal  bg-center bg-no-repeat bg-cover flex flex-col items-center justify-center  lg:bg-[url('/wind.jpeg')] bg-[#4A1600] " >
        <span className='text-white font-ital  text-4xl sm:text-7xl md:text-7xl  lg:text-[70px] leading-[100%]'>
          Whirls the wind
        </span>
        <span className='text-white  font-island text-2xl lg:text-[40px] leading-[100%] text-center mt-6 sm:mt-10'>
          “Whirls the wind, whirls the wind, whirls the wind <br />
          And the leaves whirl from wind still to wind…<br />
          Rows of trees, lines of trees bend in arch,<br />
          Where art thou, where art thou, why so far?..<br />
          How it rains, how it snows, how it snows,<br />
          Where to find, where to find… Never know!<br />
          But pursued, but pursued by your eyes<br />
          All the time, everywhere, every time!..<br />
          Distant skies drizzle thoughts mixed with mist…<br />
          Whirls the wind, whirls the wind, whirls the wind!”
        </span>
      </div>
      
      <div id="about" className='lg:bg-[url("About(2).jpg")] bg-[url("Gal.png")]  flex   bg-cover bg-no-repeat bg-center h-300 lg:h-300'>
        <div className='font-normal w-1/2 text-white text-center ml-5 mt-10'>
          <span className='text-[40px] lg:text-[80px] font-ital'>About US</span>
          <img className=' hidden w-100 mt-10' src="Line.png" alt="" />
          <p className='font-ital text-[15px] lg:text-[32px] mt-10'>Gala is named after the famous <br /> Georgian poet Galaktion <br /> Tabidze. We offer an authentic <br /> Georgian dining experience,<br /> surrounded by artifacts from <br /> national museums and stunning <br /> views. Our menu is purely <br /> Georgian, featuring traditional  <br /> dishes and desserts made with <br /> the best local ingredients. At <br /> Gala, it’s all about celebrating <br /> Georgia’s rich culinary heritage.5</p>
        </div>
        <div className='absolute right-0 buttom-0 mt-30'>
          <img className='hidden lg:block lg:w-2xl w-auto right-0 bottom-0 h-192.25' src="About.png" alt="" />
          
        </div>

      </div>

    </>
  );
};

export default Home;