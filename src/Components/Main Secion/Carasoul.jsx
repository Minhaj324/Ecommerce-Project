
import { FiArrowRight } from "react-icons/fi";
import { MdOutlineHorizontalRule } from "react-icons/md";
import hero1 from "../../assets/Hero/heroimg.svg";
import hero2 from "../../assets/Hero/hero2.svg";

import { useState } from "react";

const Carasoul = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  
  const slides = [
    {
      title: "Xbox Consoles",
      description: "Save up to 50% on select Xbox games. Get 3 months of PC Game Pass for $2 USD.",
      price: "$299",
      image: hero1,
    },
    {
      title: "Xbox Consoles",
      description: "Save up to 50% on select Xbox games. Get 3 months of PC Game Pass for $2 USD.",
      price: "$299",
      image: hero2,
    },
    {
      title: "Xbox Consoles",
      description: "Save up to 50% on select Xbox games. Get 3 months of PC Game Pass for $2 USD.",
      price: "$299",
      image: hero1,
    },
  ];

  const handleDotClick = (index) => {
    setActiveSlide(index);
  };

  return (
    <div className="relative overflow-hidden bg-bggray h-full w-full lgup:w-3/4 pl-10 py-5 rounded-lg flex flex-col justify-center items-center">
     
      <div
        className="flex transition-transform duration-500"
        style={{
          transform: `translateX(-${activeSlide *100}%)`,
          width: `${slides.length * 35}%`,
        }}
      >
        {slides.map((slide, index) => (
          <div
            key={index}
            className="flex  justify-center items-center w-full h-full flex-shrink-0"
            style={{ width: "100%" }}
          >
       
            <div className="flex flex-col gap-y-2 w-3/5">
              <div className="flex justify-start items-center gap-x-2 text-blue-500">
                <span>
                  <MdOutlineHorizontalRule className="text-2xl" />
                </span>
                <span className="size-prons-custom">The Best Place To Play</span>
              </div>
              <div>
                <span className="size-main-custom">{slide.title}</span>
              </div>
              <div className="w-4/5">
                <span className="size-tertiary-customs text-textgray ">
                  {slide.description}
                </span>
              </div>
              <div>
                <button className=" hover:text-secondary hover:bg-bggray hover:outline hover:outline-secondary group px-3 mt-2 rounded-sm flex justify-start items-center bg-secondary gap-x-2 text-white size-cons-custom">
                  SHOP NOW <FiArrowRight className="text-white text-lg group-hover:text-secondary" />
                </button>
              </div>
            </div>
          
            <div>
              <div className="flex justify-end w-4/12 mt-8 ml-4 absolute">
                <span className="text-white py-5 px-3 rounded-full bg-labelbg">
                  {slide.price}
                </span>
              </div>
              <img src={slide.image} alt="" />
            </div>
          </div>
        ))}
      </div>

   
      <div className="flex gap-x-2 w-full mr-8">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => handleDotClick(i)}
            className={`${
              i === activeSlide
                ? "bg-gray-800"
                : "bg-gray-400"
            } rounded-full h-2 w-2`}
          />
        ))}
      </div>
    </div>
  );
};

export default Carasoul;
