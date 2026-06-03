import React from "react";

const Dis = [
  {
    img: "Khachapuri.png",
    title: "Signature Khachapuri",
    desc: "Our signature Khachapuri is a golden, flaky dough filled with rich, gooey Georgian cheese. Simple, warm, and irresistibly cheesy.",
  },
  {
    img: "Khababi.png",
    title: "Khababi",
    desc: "Our Khababi features tender Georgian meat, grilled to perfection and served with a delicious, secret sauce that enhances every bite.",
  },
  {
    img: "Khachapuri.png",
    title: "Chakhapuli",
    desc: "Our Chakhapuli is a vibrant stew of tender Georgian meat simmered with fresh herbs and tangy tkemali sauce.",
  },
];

const Dish = ({ img, title, desc }) => {
  return (
    <div className="flex gap-3 sm:gap-4 my-4  sm:my-6 items-start">
      <img
        src={img}
        alt={title}
        className="w-30 h-30 object-cover rounded"
      />
      <div>
        <h3 className="font-ital text-base lg:text-[30px] font-semibold">{title}</h3>
        <p className="font-ital lg:text-[20px] text-sm leading-snug sm:leading-normal">
          {desc}
        </p>
      </div>
    </div>
  );
};

const Dishes = () => {
  return (
    <div
      style={{ backgroundImage: 'url("wind.jpeg")' }}
      className="w-full bg-cover bg-no-repeat bg-center"
    >
      <div className="flex flex-col lg:flex-row justify-center items-center max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-20">     
           <div className="text-white my-10 lg:my-20">
                <span className="font-ital  text-2xl  lg:text-[80px]  text-center">
                         Our Signature Dishes
                </span>

          <p className="font-ital text-base sm:text-xl lg:text-[30px] mt-2 text-center lg:text-left">
            The ones that we love the most:)
          </p>

          <img className="w-40 lg:w-70 my-3 mx-auto lg:mx-0" src="Line.png" alt="" />

          <div className="px-2 sm:px-0">
            {Dis.map((item, index) => (
              <Dish
                key={index}
                img={item.img}
                title={item.title}
                desc={item.desc}
              />
            ))}
          </div>
        </div>

        
        <div className="lg:w-150 flex items-center justify-center mt-6 lg:mt-0">
          <img
            src="dish.png"
            alt=""
            className="hidden lg:block w-40 sm:w-64 md:w-80 lg:w-auto"
          />
        </div>

      </div>
    </div>
  );
};

export default Dishes;