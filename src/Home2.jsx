

const Home2 = () => {
     return (
          <>


               <div style={{ backgroundImage: '("")' }} className='relative w-full h-200 lg:h-256  bg-[#4d1600] bg-cover bg-no-repeat bg-center pt-20 '>
                    <div className='font-normal text-white text-center lg:text-right space-y-4 p-8'>
                         <span className='font-ital text-2xl font-bold lg:text-7xl  block '>Some of our other dishes</span>
                         <p className='text-gray-200  font-ital text-2xl lg:text-3xl'>Delicious bites you’ll love to munch on.</p>
                         <button className='hidden bg-[#702F15] hover:bg-[#5a2611] font-ital text-[25px] text-white px-6 py-3 rounded-2xl transition duration-300 leading[100%]'>See Our Full Menu</button>
                    </div>
                    <div className="hidden lg:block relative w-full lg:h-175 h-4 overflow-hidden">
                         <img src="P1.png" className="absolute lg:top-15  lg:left-18 lg:w-65  rounded-2xl" />
                         <img src="Khachapuri.png" className="absolute lg:top-26 lg:left-93 lg:w-55 rounded-2xl" />
                         <img src="P3.png" className="absolute lg:top-40 lg:left-155 lg:w-55 rounded-2xl" />
                         <img src="Khababi.png" className="absolutelg: lg:top-65 lg:left-65 lg:w-35 rounded-2xl" />
                         <img src="P4.png" className="absolute bottom-1 -lg:left-5 lg:w-80 rounded-2xl" />
                         <img src="Chak.png" className="absolute bottom-6 lg:left-85 lg:w-75 rounded-2xl" />
                    </div>
                     <div className="lg:hidden grid grid-cols-2 lg:grid-cols-3 gap-4 p-4">
                         <img src="P1.png" className="w-full rounded-2xl object-cover" />
                         <img src="Khachapuri.png" className="w-full rounded-2xl object-cover" />
                         <img src="P3.png" className="w-full rounded-2xl object-cover" />
                         <img src="Khababi.png" className="w-full rounded-2xl object-cover" />
                         <img src="P4.png" className="w-full rounded-2xl object-cover" />
                         <img src="Chak.png" className="w-full rounded-2xl object-cover" />
                    </div>
                    <div className='hidden lg:block absolute right-0 bottom-0 '>
                         <img className='h-150' src="Jar.png" alt="" />
                    </div>

               </div>
               <div style={{ backgroundImage: 'url("wind.jpeg")' }} className='flex  justify-center  h-500 items-center  bg-cover bg-no-repeat bg-center'>
                    <div className='font-normal  text-white  mx-20  mt-130'>
                         <span className='lg:text-5xl text-2xl font-bold '>What Our Guests Say</span>
                         <p className='font-normal text-base lg:text-3xl mt-5'>No one leaves unsatisfied</p>

                         <div className='bg-black p-6 rounded-xl mt-10 lg:w-auto w-75'>
                              <div className='flex items-center gap-4 '>
                                   <img src="Denil.png" alt="" className='w-12 h-12 rounded-full object-cover' />
                                   <div >
                                        <h1 className='font-ital text-sm lg:text-3xl leading-[100%]'>Daniel Menkin</h1>
                                        <p className='lg:text-sm text-[12px]  mt-1'>⭐⭐⭐⭐⭐</p>
                                   </div>
                              </div>
                              <p className="mt-4 text-[12px] lg:text-sm leading-relaxed">“Incredible atmosphere and delicious food. <br /><br /> The super tasty cornbread with hashlama, tender BBQ, and crunchy green salad were superb. The  <br /> entire place is crafted from wood, and the table you sit at is extremely pleasant to touch. The decor <br /> includes old books and authentic Georgian choir songs, creating a unique atmosphere.”</p>
                         </div>
                         <div className='bg-black p-6 mt-10 rounded-xl '>
                              <div className='flex items-center gap-4'>
                                   <img src="T.png" alt="" className='h-12 w-12 rounded-full object-cover' />
                                   <div >
                                        <h1 className='font-medium text-3xl leading-[100%]'>Tim Dörfler</h1>
                                        <p className='text-sm  mt-1'>⭐⭐⭐⭐⭐</p>
                                   </div>
                              </div>
                              <p className='mt-4 text-sm leading-relaxed'>Food top, service way too good for Georgia 😝, atmosphere light, beautiful and comfy. <br /><br /> Adjarian Khachapuri INSANE!! 🤤</p>
                         </div>
                         <div className='bg-black p-8 mt-10 rounded-xl'>
                              <div className='flex items-center gap-4'>
                                   <img src="Denil.png" alt="" className='h-12 w-12 rounded-full object-cover' />
                                   <div >
                                        <h1 className='font-medium text-sm lg:text-3xl leading-[100%]'>Daniel Menkin</h1>
                                        <p className='lg:text-sm text-[10px]   mt-1'>⭐⭐⭐⭐⭐</p>
                                   </div>
                              </div>
                              <p className="mt-4 text-sm leading-relaxed">Great Khinkali, if not one of the best we had on during our Georgia trip. <br /><br /> The kebab is also a definite must-try. Highly recommended if in Kutaisi!</p>
                         </div>
                         <button className="bg-[#602611] mt-10 flex rounded-2xl w-45 h-12 items-center justify-center">
                              <img src="Google.svg.png" alt="" />
                              See All Review
                         </button>
                    </div>
                    <div  className="hidden sm:block">
                         <img src="Gues.png" alt="" />
                    </div>


               </div>
               <div   style={{ backgroundImage: 'url("wind.jpeg")' }}  className='flex  text-white lg:h-256 h-300  items-center bg-cover bg-no-repeat bg-center'>
                    <div className="flex-1 flex flex-col lg:flex-row text-center  justify-between mt-10 w-full w-auto absolute" id="review">
                         <div className="flex flex-col  items-center" >
                              <h1 className="font-ital t text-[25px] lg:text-[50px]">Leave a review yourself</h1>
                              <h1 className="font-ital text-[15px] lg:text-[25px] mt-5">And get a free [Drink] on us</h1>
                              <button className="bg-[#602611] mt-7  gap-2 font-kan text-[15px] lg:text-[25px] flex rounded-2xl lg:w-70 lg:h-12 w-35 h-6 justify-center items-center">
                                   <img src="Google.svg.png" alt="" className="lg:w-10 lg:h-10 h-6" />
                                   <span className="text-center"> See All Review  </span>
                                   </button>
                              <button className="bg-[#602611] font-kan w-30 text-[15px] gap-2 lg:text-[25px] mt-10 flex rounded-2xl lg:w-70 lg:h-12 items-center justify-center">
                                   <img src="inco.svg.png" alt="" className="lg:w-10 lg:h-10 h-5" />
                                   <span className="text-center">Trip Advisor</span>
                                   </button>
                         </div>
                         <div className="hidden lg:block" >
                              <p className="w-0.5 h-150 bg-white"></p>
                         </div>
                         <div id="contact" className="lg:pl-6" >
                              <div className="m-auto lg:text-right text-center">
                                   <h1 className=" font-ital text-[35px] lg:text-[70px]"> Thank You!</h1>
                                   <h1 className="font-ital text-sm lg:text-[30px] lg:mt-8"> We hope you visit us soon!</h1>
                                   <p className="hidden lg:block w-50 h-1 bg-white ml-auto"></p>
                                   <h1 className="font-ital text-[30px] lg:text-[40px]  ">Contact Us</h1>
                                   <h1 className="flex gap-2 text-[15px] lg:text-[30px] justify-center lg:justify-end ">+(995) 551-16-43-16
                                        <img src="phone.png" className="lg:w-10 lg:h-10" alt="" />
                                   </h1>
                                   <h1 className="flex gap-2 text-[15px] lg:text-[30px] justify-center lg:justify-end">info.galarestaurant@gmail.com
                                        <img src="mail.png" className="lg:w-10 lg:h-10" alt="" />
                                   </h1>
                                   <h1 className="flex gap-2 text-sm lg:text-[30px] justify-center lg:justify-end">29 Zakharia Paliashvili, Kutaisi 4600
                                        <img src="location4.png" className="lg:w-10 lg:h-10" alt="" />
                                   </h1>

                              </div>
                         </div>
                         

                    </div>





               </div>
               

          </>
     )
}

export default Home2;