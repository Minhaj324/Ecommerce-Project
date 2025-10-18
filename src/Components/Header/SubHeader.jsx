import { FaPhoneAlt } from "react-icons/fa";
import { IoInformationCircleOutline } from "react-icons/io5";
import { IoIosArrowDown } from "react-icons/io";
import { IoLocationOutline } from "react-icons/io5";
import { SlRefresh } from "react-icons/sl";
import { FiHeadphones } from "react-icons/fi";
import CategoryModal from "../../Modals/Header/CategoryModal";
import { useState } from "react";

function SubHeader() {
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [isCategoryActive, setIsCategoryActive] = useState(false);

  const toggleCategoryModal = () => {
    setIsCategoryModalOpen((prev) => {
      const newState = !prev;
      setIsCategoryActive(newState);
      return newState;
    });
  };

  return (
    <>
      <div className=" bg-inputlight border-b mb-3 gap-x-3 gap-y-2 flex lg:h-12 flex-col lg:flex-row justify-between px-5 sm:px-32 items-center">
        <div className="flex flex-wrap sm:flex-nowrap gap-y-2 justify-between gap-x-4 py-4">
          <div
            onClick={toggleCategoryModal}
            className={`cursor-pointer flex items-center space-x-1 ${
              isCategoryActive
                ? "bg-secondary py-2 px-1 rounded-sm text-white"
                : "hover:rounded-sm hover:bg-secondary hover:py-2 hover:px-1 group"
            }`}
          >
            <span
              className={`size-primary-custom whitespace-nowrap ${
                isCategoryActive ? "text-white" : "text-textgray group-hover:text-white"
              }`}
            >
              All Category
            </span>
            <IoIosArrowDown
              className={`cursor-pointer size-primary-custom ${
                isCategoryActive ? "text-white" : "text-black group-hover:text-white"
              }`}
            />
          </div>
          <CategoryModal
            iscategoryModalOpen={isCategoryModalOpen}
            setIsCategoryModalOpen={(state) => {
              setIsCategoryModalOpen(state);
              if (!state) setIsCategoryActive(false); 
            }}
          />

          <div className="flex items-center space-x-1 hover:text-secondary group cursor-pointer ">
            <IoLocationOutline className="text-gray-500 group-hover:text-secondary" />
            <span className="size-primary-custom text-textgray whitespace-nowrap group-hover:text-secondary group-hover:underline">
              Track Order
            </span>
          </div>

          <div className="flex items-center space-x-1 hover:text-secondary group cursor-pointer">
            <SlRefresh className="text-gray-500 group-hover:text-secondary" />
            <span className="size-primary-custom text-textgray whitespace-nowrap group-hover:text-secondary group-hover:underline">
              Compare
            </span>
          </div>

          <div className="flex items-center space-x-1 hover:text-secondary group cursor-pointer">
            <FiHeadphones className="text-gray-500 group-hover:text-secondary" />
            <span className="size-primary-custom text-textgray whitespace-nowrap group-hover:text-secondary group-hover:underline">
              Customer Support
            </span>
          </div>

          <div className="flex items-center space-x-1 hover:text-secondary group cursor-pointer">
            <IoInformationCircleOutline className="text-gray-500 text-lg group-hover:text-secondary " />
            <span className="size-primary-custom text-textgray whitespace-nowrap group-hover:text-secondary group-hover:underline">
              Need Help
            </span>
          </div>
        </div>

        <div className="flex justify-center items-center gap-x-2 sm:pr-4 hover:text-secondary group cursor-pointer">
          <span>
            <FaPhoneAlt className="text-lg text-textgray group-hover:text-secondary" />
          </span>
          <span>
            <span className="size-tertiary-custom text-textgray whitespace-nowrap xs:pt-0 pt-1 xs:border-none border-t-2 border-gray-800 group-hover:text-secondary group-hover:underline">
              +1-202-555-0104
            </span>
          </span>
        </div>
      </div>
    </>
  );
}

export default SubHeader;
