
import { RxCross2 } from 'react-icons/rx';
import { FiArrowRight } from 'react-icons/fi';
import PropTypes from 'prop-types';

import phone from '../../../src/assets/Header/phone.svg';
import lcd from '../../../src/assets/Header/lcd.svg';

const CartModal = ({ isCartModalOpen, setIsCartModalOpen }) => {
  return (
    isCartModalOpen && (
      <div onClick={()=>setIsCartModalOpen(false)} className="fixed inset-0 z-40 bg-black bg-opacity-40 flex items-center justify-center">
        <div onClick={(e)=>e.stopPropagation()} className=" fixed right-0 flex flex-col gap-y-5 w-96 -translate-x-56 top-32 bg-inputlight rounded-md shadow-lg">
          <div className="border-b">
            <p className="text-black size-medium-custom py-3 pl-4">Shopping Cart <span className="text-gray-400 size-medium-custom">(02)</span></p>
          </div>
          <div className="flex justify-start items-center pl-4 gap-x-4">
            <img src={lcd} alt="Camera" className="rounded-md cursor-pointer bg-white border border-gray-300 w-20 h-20 hover:scale-90" />
            <div className="flex justify-between items-center flex-1 pr-5">
              <div className="w-4/5">
                <p className="size-primary-custom text-black">Canon EOS 1500D DSLR Camera Body</p>
                <p className="text-black"><span className="text-gray-500">1 x </span><span className="text-blue-600 size-take-custom ">$1,500</span></p>
              </div>
              <RxCross2 className="text-gray-500 text-lg cursor-pointer" />
            </div>
          </div>
          <div className="flex justify-start items-center pl-4 gap-x-4">
            <img src={phone} alt="Headphone" className="rounded-md bg-white cursor-pointer border border-gray-300 w-20 h-20 hover:scale-90" />
            <div className="flex justify-between items-center flex-1 pr-5">
              <div className="w-4/5">
                <p className="size-primary-custom text-black">Simple Mobile 5G LTE Galexy 12 Mini 512GB Gaming Phone</p>
                <p className="text-black"><span className="text-gray-500">2 x </span><span className="text-blue-600 size-take-custom">$269</span></p>
              </div>
              <RxCross2 className="text-gray-500 text-lg cursor-pointer" />
            </div>
          </div>
          <div className="border-t pt-5">
            <p className="flex justify-between px-4 items-center text-black">
              <span className="text-gray-500 size-primary-custom">Subtotal:</span>
              <span className="size-prons-custom">$2,038.00 USD</span>
            </p>
          </div>
          <div className="flex flex-col justify-between gap-y-3 mb-4 px-4">
            <button className="bg-secondary cursor-pointer text-white hover:opacity-1 group   rounded-sm flex justify-center items-center gap-x-2">
              <span className="size-cons-custom">CHECKOUT NOW</span>
              <FiArrowRight className="text-lg group-hover:translate-x-5 transform transition-transform duration-500 ease-out" />
            </button>
            <button className="bg-white border border-secondary  rounded-sm  text-secondary cursor-pointer hover:bg-secondary group"> <span className="group-hover:text-white size-cons-custom">VIEW CART</span></button>
          </div>
        </div>
      </div>
    )
  );
}

CartModal.propTypes = {
  isCartModalOpen: PropTypes.bool.isRequired,
  setIsCartModalOpen: PropTypes.func.isRequired
};

export default CartModal;