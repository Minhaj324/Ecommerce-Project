

import phone from "../../assets/Hero/phone.svg";
import buds from "../../assets/Hero/buds.svg";
import { FiArrowRight } from "react-icons/fi";
import Carasoul from "./Carasoul";
import FeaturedComponont from "../Featured/FeaturedComponont"



const Carousel = () => {
 
  return (
    <>
    <div className="flex flex-col lgup:flex-row  gap-y-5 justify-between gap-x-3 items-center  mx-10">
    <Carasoul/>
  
      <div className="flex flex-col lgup:flex-col  lg:flex-col  md:flex-row gap-x-3 justify-center lgup:w-1/3 w-full  gap-y-3 items-center ">
        <div className="flex justify-center   items-center   bg-salecard  pl-8 rounded-md  w-full">
          <div className="flex flex-col gap-y-3">
            <div className="size-primary-custom text-tertiary">
              Summer Sales
            </div>
            <div className="text-white size-hero-custom whitespace-normal w-[100%]">
              {" "}
              New Google Pixel 6 Pro
            </div>
            <div className="flex justify-start items-center">
              <button className=" hover:text-secondary hover:bg-black hover:outline hover:outline-secondary group px-3 rounded-sm flex justify-start items-center bg-salebutton gap-x-2 text-white size-cons-custom">
                SHOP NOW <FiArrowRight className="text-white text-lg group-hover:text-secondary" />
              </button>
            </div>
          </div>
          <div className=" h-[220px]  w-[70%] flex flex-col justify-center items-center">
            <span className="text-white mt-5 flex justify-center items-center "><span className="z-50 py-1 px-1 rounded-sm bg-tertiary text-black ml-8 mt-2 size-medium-sale">29% OFF</span></span>
            <img src={phone} alt="no img" className="h-60 -mt-9" />
          </div>
        </div>
        <div className="flex justify-center  items-center lgup:py-6 py-8  bg-bggray pl-8 rounded-md  w-full">
          <div className=" w-[70%] flex justify-start">
            
            <img src={buds} alt="no img" className="" />
          </div>

          <div className="flex flex-col gap-y-3   w-[70%]">
            <div className="text-black size-hero-custom whitespace-normal ">
              {" "}
              Xiaomi FlipBuds Pro
            </div>
            <div className="size-primary-custom text-blue-600">$299 USD</div>
            <div className="flex justify-start items-center">
              <button className=" hover:text-secondary hover:bg-bggray hover:outline hover:outline-secondary group px-3 rounded-sm flex justify-start items-center bg-secondary gap-x-2 text-white size-cons-custom">
               <span>SHOP NOW</span>  <FiArrowRight className="text-white text-lg group-hover:text-secondary" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <FeaturedComponont/>
    </>

  );
};

export default Carousel;
