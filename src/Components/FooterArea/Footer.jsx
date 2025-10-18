import Icon from "../../assets/Footer/Icon.svg";
import { FaArrowRightLong } from "react-icons/fa6";
import { IoLogoGooglePlaystore } from "react-icons/io5";
import { FaApple } from "react-icons/fa";

function ProjectFooter() {
  // Dynamic data for footer
  const customerSupport = {
    phone: "(629) 555-0129",
    address: "4517 Washington Ave. Manchester, Kentucky 39495",
    email: "info@kinbo.com",
  };

  const categories = [
    "Computer & Laptop",
    "SmartPhone",
    "Headphone",
    "Accessories",
    "Camera & Photo",
    "TV & Homes",
  ];

  const quickLinks = [
    "Shop Product",
    "Shopping Cart",
    "Wishlist",
    "Compare",
    "Track Order",
    "Customer Help",
    "About Us",
  ];

  const popularTags = [
    "Game",
    "iPhone",
    "TV",
    "Asus Laptops",
    "Macbook",
    "SSD",
    "Graphics Card",
    "Power Bank",
    "Smart TV",
    "Speaker",
    "Tablet",
    "Microwave",
    "Samsung",
  ];

  return (
    <footer className="flex flex-col bg-footerbg text-gray-300 py-10">
      <div className="flex flex-col  lgup:flex-row  gap-y-5  justify-center items-start  ">

        <div className="flex  lgup:w-[50%] w-full justify-center gap-x-10 ">
        <div className=" w-[30%]  sm:w-[21%] lgup:w-[40%]  ">
          <h2 className="text-white font-bold text-2xl flex items-center">
            <img src={Icon} alt="no icon" />
            <span className="size-secondary-custom mr-2"></span> CLICON
          </h2>
          <p className="mt-4 size-primary-custom text-defaultDark">
            Customer Supports:
          </p>
          <p className="text-white font-semibold mt-1 size-tertiary-custom">
            {customerSupport.phone}
          </p>
          <p className="mt-4 size-medium-custom text-defaultDark">
            {customerSupport.address}
          </p>
          <a
            href={`mailto:${customerSupport.email}`}
            className="mt-4 inline-block size-medium-custom text-defaultDark"
          >
            {customerSupport.email}
          </a>
        </div>

        <div className="">
          <h3 className="text-white font-bold size-medium-custom mb-4">
            TOP CATEGORY
          </h3>
          <ul className="space-y-2">
            {categories.map((category, index) => (
              <li
                key={index}
                className={`size-primary-custom text-defaultDark ${
                  category === "Accessories" ? "flex justify-start items-center gap-x-2" : ""
                }`}
              >
                {category === "Accessories" && (
                  <div className="bg-tertiary h-0.5 w-5"></div>
                )}
                <span className={category === "Accessories" ? "size-primary-custom text-white" : ""}>
                  {category}
                </span>
              </li>
            ))}
          </ul>
          <a
            href="#"
            className="text-tertiary flex gap-x-2 justify-start items-center size-primary-custom mt-4"
          >
            Browse All Product{" "}
            <span>
              <FaArrowRightLong />
            </span>
          </a>
        </div>

        <div className=" w-[20%]">
          <h3 className="text-white size-medium-custom mb-4">QUICK LINKS</h3>
          <ul className="space-y-2">
            {quickLinks.map((link, index) => (
              <li key={index} className="text-defaultDark size-primary-custom">
                {link}
              </li>
            ))}
          </ul>
        </div>
        </div>
        
        <div className="flex  justify-center lgup:justify-end gap-x-10  lgup:w-[45%] w-full">
        <div className="container text-center flex flex-col w-[35%]">
          <h2 className="size-medium-custom text-defaultDark flex p-0 justify-start text-white mb-6">
            DOWNLOAD APP
          </h2>

          <div className="flex flex-col gap-y-3">
            <div className="gap-x-2 cursor-pointer pl-3 px-0 flex justify-start items-center bg-gray-800 text-white py-2 rounded-lg hover:bg-gray-700 transition">
              <IoLogoGooglePlaystore className="h-10 w-10 " />
              <span className="font-semibold flex flex-col">
                <span className="size-normal text-defaultDark flex flex-col items-start">
                  Get it now
                </span>
                <span className="size-primary-custom">Google Play</span>
              </span>
            </div>

            <div className="flex cursor-pointer pl-3 items-center justify-start gap-x-2 bg-gray-800 text-white py-2 rounded-lg hover:bg-gray-700 transition">
              <FaApple className="h-10 w-10 " />
              <span className="font-semibold flex flex-col justify-start">
                <span className="size-normal text-defaultDark">Get it now</span>
                <span className="size-primary-custom">App store</span>
              </span>
            </div>
          </div>
        </div>

        <div className=" w-[40%] lgup:w-[60%]  flex flex-col  items-start ">
          <h3 className=" mb-4 size-medium-custom text-white ">POPULAR TAG</h3>
          <div className="flex flex-wrap gap-2">
            {popularTags.map((tag, index) => (
              <span
                key={index}
                className="border border-footerborder cursor-pointer hover:bg-slate-800 hover:border hover:border-white text-gray-200 px-3 py-1 size-primary-custom"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        </div>
      </div>

      <div className="text-center size-primary-custom text-defaultDark text-gray-400 mt-10 border-t border-gray-700 pt-4">
        Kinbo-eCommerce Template © 2021. Design by Templatecookie
      </div>
    </footer>
  );
}

export default ProjectFooter;
