import PropTypes from "prop-types";

function CategoryModal({ iscategoryModalOpen, setIsCategoryModalOpen }) {
  const categories = [
    { name: "Computer and Laptop" },
    { name: "Computer Accessories" },
    { name: "SmartPhones" },
    { name: "HeadPhones" },
    { name: "Mobile Accessories" },
    { name: "Gaming Console" },
    { name: "Camera & Photos" },
    { name: "TV & Home Appliancies" },
    { name: "SmartPhones" },
    { name: "Watchs & Accessories" },
    { name: "GPS & Navigation" },
    { name: "Warable Technology" },
    { name: "Computer and Laptop" },
    { name: "Computer Accessories" },
    { name: "SmartPhones" },
    { name: "HeadPhones" },
    { name: "Mobile Accessories" },
    { name: "Gaming Console" },
    { name: "Camera & Photos" },
    { name: "TV & Home Appliancies" },
    { name: "SmartPhones" },
    { name: "Watchs & Accessories" },
    { name: "GPS & Navigation" },
    { name: "Warable Technology" },
  ];

  return (
    <>
  {iscategoryModalOpen && (
  <div
    onClick={() => setIsCategoryModalOpen(false)} 
    className="fixed inset-0 z-40 bg-black bg-opacity-40 flex justify-center items-center"
  >
    <div
      className="fixed top-44 left-0 translate-x-32 w-52 h-80 border p-4 space-y-2 bg-inputlight shadow-md rounded-md overflow-y-auto custom-scrollbar"
    
      onClick={(e) => e.stopPropagation()} 
    >
      {categories.map((cat) => (
        <div
          key={cat.name}
          className="flex items-center justify-start w-full rounded-sm cursor-pointer hover:py-1 hover:pl-0.5 hover:bg-gray-300"
        >
          <div className="flex justify-center items-center">
            <span className="size-primary-custom flex justify-start items-center w-full">
              {cat.name}
            </span>
          </div>
        </div>
      ))}
    </div>
  </div>
)}
    </>
  );
}

CategoryModal.propTypes = {
  iscategoryModalOpen: PropTypes.bool.isRequired,
  setIsCategoryModalOpen: PropTypes.func.isRequired,
 
};

export default CategoryModal;
