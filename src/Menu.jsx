import { appetizers, tagIcons, } from "./Appetizers";
import { salads } from "./Salads";
import { soups } from "./Soups";
import { mainDishes } from "./Mdishes";
import { useState } from "react";




const MenuItems = ({ item }) => {
     
     
     return (
          <div className='flex mt-7 items-center gap-4'>
               <img src={item.img} alt={item.name} className='lg:w-30 lg:h-30 w-15 h-15 rounded-xl object-cover' />
               <div className="relative w-full" >
                    <h1 className='font-noto font-bold lg:text-3xl leading-[100%] text-white'>{item.name}</h1>
                    <div className="flex justify-between items-center mt-1 gap-4">
                         <p className='font-noto lg:text-xl text-sm  mt-1  text-white'>{item.desc}</p>
                         <p className="font-note lg:text-3xl items-center  text-white">
                              {item.price}
                         </p>

                    </div>
                    

                    
                         <div className="flex gap-2 lg:gap-4 mt-2">
                              {item.tag?.map((tag, i) => (
                                   <span key={i} className="inline-flex items-center lg:text-xl text-sm bg-white   text-black  lg:gap-3 gap-1">
                                        {tag}
                                        <img src={tagIcons[tag]} alt={tag} className="lg:w-4 lg:h-4 h-3 w-3 object-contain" />
                                   </span>
                              ))}
                         </div>
                         
                    
               </div>
          </div>


     );
}
const Card2 = ({ title, items }) => {
     const [showMore, setShowMore] = useState(false);
     const isLong = items.length > 2;
      const visibleItems = showMore ? items : items.slice(0, 3);
     

     console.log("items", items);


     return (
          <div className=' p-6 rounded-xl'>
               <p className="font-noto text-white lg:font-semibold   lg:text-7xl  leading-[100%] ">{title}</p>
               <hr className="lg:w-180  border-white" />
               
               {visibleItems.map((item, index) => (
                         <MenuItems key={index} item={item} />
                         ))}
                     
                

               {isLong && (<button onClick={() => setShowMore(!showMore)} className="lg:text-xl lg:w-40 w-25 bg-amber-300  text-black-400 mt-2 rounded-xl " >
                    {showMore ? "Show Less" : "Show More"}
               </button>
               )}

                    
               

          </div>
     )
};

const Menu = () => {     
     return (
          <>
               <div className="bg-[#a8502d] pt-20">
                    <Card2 title="Appetizer" items={appetizers} />

                    <Card2 title="Salads" items={salads} />

                    <Card2 title="Soups" items={soups} />

                    <Card2 title="Main Dishes" items={mainDishes} />
               </div>
          </>
     )
}

export default Menu