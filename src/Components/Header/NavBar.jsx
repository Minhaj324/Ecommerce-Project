import { FaTwitter } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaPinterestSquare } from "react-icons/fa";
import { TiSocialSkype } from "react-icons/ti";
import { FaYoutube } from "react-icons/fa";
import { RiInstagramFill } from "react-icons/ri";
import { IoIosArrowDown } from "react-icons/io";
import Icon from "../../assets/Header/icon.svg";
import { FaSearch } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { FaRegUser } from "react-icons/fa";
import SubHeader from "./SubHeader"
import ChangeMode from "./Mode/ChangeMode.jsx"
import LanguageModal from "../../../src/Modals/Header/LanguageModal.jsx"
import { useState } from "react";
import CurrencyModal from "../../../src/Modals/Header/CurrencyModal.jsx"
import UserModal from "../../../src/Modals/Header/UserModal.jsx"
import CartModal from "../../Modals/Header/CartModal.jsx";





function NavBar() {
const [ismodalOPen,setIsModalOpen] = useState(false);
const [isCurrencymodalOPen,setIsCurrencyModalOpen] = useState(false);
const [selectedCurrency,setIsSelectedCurrency] = useState('Dollar (USD)');
const [selectedLanguage,setIsSelectedLanguage] = useState('English');
const [isUserModalOpen, setIsUserModalOpen] = useState(false);
const [isCartModalOpen,setIsCartModalOpen] = useState(false);


  const toggleLanguageModal = ()=>{
    
    setIsModalOpen((prev) => !prev);
    }
    const toggleCurrencyModal = ()=>{
    
      setIsCurrencyModalOpen((prev) => !prev);
      }

      const toggleUserModal = ()=>{
        setIsUserModalOpen((prev)=>!prev)
    
      }



      const toggleCartModal = ()=>{
        setIsCartModalOpen((prev)=>!prev);
      }
    
  return (
    <>
    <nav className="bg-primary flex flex-col text-white">
  <div className="flex flex-col">
    <div className="flex flex-col   mdup:flex-row md:justify-center  mdup:gap-x-28   lg:gap-x-64 border-b border-borderColor sm:px-32 border py-3 pb-2 items-center">
      <div className="text-center md:text-left whitespace-nowrap size-primary-custom text-lightMode">
        Welcome to Clicon online eCommerce store.
      </div>

      <div className="flex  flex-col gap-y-3   semism:flex-row  md:w-1/2 justify-center items-center gap-x-5 mt-2 md:mt-0">
        <div className="flex border-r  pr-4 justify-center items-center gap-x-2 py-1">
          <span className="size-primary-custom whitespace-nowrap text-lightMode">Follow Us :</span>
          <span className="cursor-pointer text-lightMode"><FaTwitter /></span>
          <span className="cursor-pointer text-lightMode"><FaFacebook /></span>
          <span className="cursor-pointer text-lightMode"><FaPinterestSquare /></span>
          <span className="cursor-pointer text-lightMode"><TiSocialSkype className="h-5 w-5" /></span>
          <span className="cursor-pointer text-lightMode"><FaYoutube className="h-5 w-5" /></span>
          <span className="cursor-pointer text-lightMode"><RiInstagramFill className="h-5 w-5" /></span>
        </div>

        <div className="flex justify-center  items-center gap-x-6  md:mt-0">
          <div onClick={()=>toggleLanguageModal()} className=" cursor-pointer flex justify-center items-center gap-x-1">
            <span className="text-lightMode" >{selectedLanguage}</span>
            <IoIosArrowDown className=" size-primary-custom text-gray-200" />
           
      
          </div>
          
          <LanguageModal ismodalOPen={ismodalOPen} setIsModalOpen={setIsModalOpen} selectedLanguages={setIsSelectedLanguage}/>
    
          <div  onClick={()=>toggleCurrencyModal()} className="flex cursor-pointer justify-center items-center gap-x-1">
            <span className="text-lightMode whitespace-nowrap ">{selectedCurrency}</span>
            <IoIosArrowDown className="cursor-pointer size-primary-custom text-gray-200" />
          </div>
        </div>

        <CurrencyModal isCurrencymodalOPen={isCurrencymodalOPen} setIsCurrencyModalOpen={setIsCurrencyModalOpen} selectedCurrencies={setIsSelectedCurrency}/>

        <div className=" w-full md:w-1/2 py-1 flex justify-center">
          <ChangeMode />
        </div>
      </div>
    </div>

    <div className="flex flex-col md:flex-row  justify-between sm:px-4 md:px-32 items-center">
      <div className="flex justify-center md:justify-start items-center py-2 gap-x-2">
        <span><img src={Icon} alt="no icon" /></span>
        <span className="uppercase size-secondary-custom text-lightMode">clicicon</span>
      </div>

      <div className="py-1 w-full md:w-1/2 flex justify-center md:justify-start items-center">
        <div className="p-2 w-full max-w-md">
          <div className="flex items-center relative">
            <input
              type="search"
              className="w-full  capitalize text-sm border-none bg-inputlight outline-none pl-4 pr-10 py-2 text-black"
              placeholder="Search for anything..."
            />
            <FaSearch className="absolute cursor-pointer right-4 text-gray-500" />
          </div>
        </div>
      </div>

      <div className="flex justify-center items-center gap-x-4 py-2 sm:pr-4">
        <span onClick={()=>toggleCartModal()}><FaCartShopping  className="text-lg text-lightMode cursor-pointer" /></span>
        <span><FaRegHeart className="text-lg text-lightMode cursor-pointer" /></span>
        <span onClick={()=>toggleUserModal()}><FaRegUser className="text-lg text-lightMode cursor-pointer" /></span>
      </div>
      <UserModal isUserModalOpen={isUserModalOpen} setIsUserModalOpen={setIsUserModalOpen}/>
      <CartModal isCartModalOpen={isCartModalOpen} setIsCartModalOpen={setIsCartModalOpen}/>
    </div>
  </div>
</nav>


      <SubHeader/>
     
    </>
  );
}

export default NavBar;
