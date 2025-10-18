import deal1 from "../../assets/Deals/deal1.svg";
import mbl from "../../assets/Deals/mbl.svg";
import game from "../../assets/Deals/game.svg";
import camera from "../../assets/Deals/camera.svg";
import hero1 from "../../assets/Hero/heroimg.svg";
import hero2 from "../../assets/Hero/hero2.svg";
import { CiHeart } from "react-icons/ci";
import { IoCartOutline, IoEyeOutline } from "react-icons/io5";

const dealData = [
  {
    image: deal1,
    title: "Xbox Series S Console",
    description: "Next-gen speed and performance with custom SSD.",
    price: "299.99",
    label: "Sold Out",
  },
  {
    image: mbl,
    title: "PlayStation 5 Digital Edition",
    description: "Lightning fast loading with ultra-high speed SSD.",
    price: "399.99",
  },
  {
    image: game,
    title: "Nintendo Switch OLED",
    description: "7-inch OLED screen for vivid handheld gaming.",
    price: "349.99",
    label: "25% OFF",

  },
  {
    image: camera,
    title: "Gaming Chair Pro",
    description: "Ergonomic design with adjustable armrests.",
    price: "129.99",
    label: "SALE",
  },
  {
    image: game,
    title: "Logitech Gaming Mouse",
    description: "Ultra-precise tracking with customizable buttons.",
    price: "49.99",
    
  },
  {
    image: hero1,
    title: "Razer Gaming Keyboard",
    description: "Mechanical keys with RGB lighting.",
    price: "89.99",
    label: "Sold Out",
  },
  {
    image: hero2,
    title: "Xbox Game Pass Ultimate",
    description: "Access over 100 high-quality games.",
    price: "14.99",
  },
  {
    image: mbl,
    title: "4K Gaming Monitor",
    description: "Ultra HD resolution with 1ms response time.",
    price: "499.99",
    label: "25% OFF",
  },
];

const AllFeatured = () => {
  return (
    <div className="w-full  flex flex-wrap gap-x-5 xl:gap-x-0 gap-y-5 xl:gap-y-0  justify-center xl:justify-end ">
    {dealData.map((deal, index) => (
      <div
        key={index}
        className="w-56 flex flex-col  border py-[17.5px] px-2 ml-1 mt-1 shadow-sm"
      >
        {/* Image Section */}
        <div className="relative group flex justify-center mb-2">
          {/* Conditional Label */}
          {deal.label && (
           <span
           className={`absolute top-2 left-2 px-2 py-1 text-xs font-semibold rounded z-10 ${
             deal.label === 'Sold Out'
               ? 'bg-gray-500 text-white'
               : deal.label === '25% OFF'
               ? 'bg-yellow-500 text-black'
               : deal.label === 'SALE'
               ? 'bg-green-500 text-white'
               : ''
           }`}
         >
           {deal.label}
         </span>
         
          )}
  
          <img
            src={deal.image}
            alt="Deal"
            className="object-contain h-36 cursor-pointer"
          />
  
          {/* Overlay with icons */}
          <div className="absolute inset-0 bg-gray-700 bg-opacity-50 flex items-center gap-x-2 justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-sm">
            <div className="p-2 rounded-full  bg-white hover:bg-secondary transition-colors duration-300">
              <CiHeart className="text-black hover:text-white text-2xl" />
            </div>
            <div className="p-2 bg-white rounded-full hover:bg-secondary transition-colors duration-300">
              <IoCartOutline className="text-black hover:text-white text-2xl" />
            </div>
            <div className="p-2 bg-white rounded-full hover:bg-secondary transition-colors duration-300">
              <IoEyeOutline className="text-black hover:text-white text-2xl" />
            </div>
          </div>
        </div>
  
        {/* Description and Price Section */}
        <div className="w-full flex flex-col justify-center items-start gap-y-2">
          <p className="text-sm font-semibold text-gray-800">{deal.title}</p>
          <p className="size-primary-custom2 text-gray-600 ">
            {deal.description}
          </p>
          <div className="text-labelbg size-prons-custom ">$ {deal.price}</div>
        </div>
      </div>
    ))}
    
  </div>
  
  
  
  );
  
};

export default AllFeatured;
