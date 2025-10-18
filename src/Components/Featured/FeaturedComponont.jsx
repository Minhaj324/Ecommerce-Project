
import { BsBox2 } from "react-icons/bs";
import { TfiCup } from "react-icons/tfi";
import { MdPayment } from "react-icons/md";
import { TfiHeadphoneAlt } from "react-icons/tfi";
import DealsComponent from "../Deals/DealsComponent";



const FeaturedComponont = () => {
  return (
    <>
    <div className="flex md:flex-row flex-col gap-y-2 my-3 justify-center items-center border mx-10 py-4   ">
      <div className="flex md:w-1/2 w-full justify-center items-center  ">
              <div className="w-1/2 md:border-r flex justify-center items-center gap-x-4  ">

      
    
             <div><BsBox2 className="text-2xl"/></div>
               <div>
                  <div className="size-primary-custom">Fasted Delivery</div>
                  <div className="text-xs text-textgray">Delivery in 24/H</div>
               </div>
      </div>






      <div className="w-1/2 md:border-r flex justify-center items-center gap-x-4">
                <div className="ml-1"><TfiCup className="text-2xl"/></div>
                    <div className="">
                      <div className="size-primary-custom">24 Hours Return</div>
                      <div className="text-xs text-textgray">100% money-back guarantee</div>
                   </div>
      </div>


      
      </div>

<div className="flex md:w-1/2 w-full justify-center items-center">
      <div className="w-1/2 md:border-r flex justify-center items-center gap-x-4">
      <div><MdPayment className="text-2xl"/></div>
      <div>
        <div className="size-primary-custom">Secure Payment</div>
        <div className="text-xs text-textgray">Your money is safe</div>
      </div>
      </div>





      <div className="w-1/2   flex justify-center items-center gap-x-4">
      <div><TfiHeadphoneAlt className="text-2xl"/></div>
      <div>
        <div className="size-primary-custom">Support 24/7</div>
        <div className="text-xs text-textgray">Live contact/message</div>
      </div>
      </div>
      </div>





    </div>
    <DealsComponent/>
    </>
  )
}

export default FeaturedComponont
