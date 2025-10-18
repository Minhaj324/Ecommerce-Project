import deals1 from "../../assets/Hero/deals1.svg";
// import { CiHeart } from "react-icons/ci";
// import { IoEyeOutline, IoCartOutline } from "react-icons/io5";
import AllFeatured from "./AllFeatured";
import { useState, useEffect } from "react";

const DealsData = [
  {
    discount: "29",
    category: "Hot",
    image: deals1,
    itemName:
      "Xbox Series S - 512GB SSD Console with Wireless Controller - EU Version.",
    PreviousPrice: "86.78",
    NewPrice: "76.45",
    description:
      "Games built using the Xbox Series X|S development kit showcase unparalleled load times, visuals.",
    endTime: new Date().getTime() + 3600 * 1000, // 1 hour from now
  },
];

const FeaturedProduct = () => {
  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = DealsData[0].endTime - now;

      if (distance < 0) {
        clearInterval(timer);
        setTimeLeft({ expired: true });
      } else {
        setTimeLeft({
          hours: Math.floor(
            (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
          ),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className=" flex justify-start  border  flex-col xl:flex-row xl:justify-center items-center">
      <div className="w-full xl:w-2/5  px-5 bg-gradient border py-6">
        {DealsData.map((data, index) => {
          return (
            <div key={index} className="  flex flex-col justify-center items-center">
              <div className="flex  justify-start items-center">
                <span className="px-1 py-1 rounded-sm bg-tertiary size-pre-primary-custom">
                  {data.discount}% OFF
                </span>
              </div>
              <div className="flex justify-start items-center mt-1">
                <span className="z-50 px-2 py-1 rounded-sm text-white bg-red-500 size-pre-primary-custom uppercase">
                  {data.category}
                </span>
              </div>
              <div className="">
                <img src={data.image} alt="" className="-mt-3" />
              </div>
              <div className="flex justify-start items-center gap-x-2 mt-2">
                <span className="size-normal">five star</span>
                <span className="text-textgray size-primary-custom2">
                  (57.667)
                </span>
              </div>
              <div className="mt-1">
                <span className="size-medium-sale2 w-full text-wrap ">{data.itemName}</span>
              </div>
              <div className="flex justify-start  w-full items-center gap-x-2 mt-1">
                <span className="text-textgray size-medium-sale2">
                  <s>${data.PreviousPrice}</s>
                </span>
                <span className="text-labelbg size-tertiary-custom">
                  ${data.NewPrice}
                </span>
              </div>
              <div>
                <span className="size-primary-custom2">{data.description}</span>
              </div>

              <div className="mt-2 text-sm font-semibold">
                {timeLeft.expired ? (
                  "Deal expired"
                ) : (
                  <span>
                    {/* Time left: {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s */}
                  </span>
                )}
              </div>

              {/* <div className="flex justify-center items-center gap-x-1 mt-3">
                <div className="py-2 bg-secondary px-3 h-8">
                  <CiHeart className="text-lg font-bold text-white" />
                </div>
                <button className="flex justify-center items-center gap-x-1 bg-secondary px-2 py-1.5 h-8 text-white">
                  <IoCartOutline className="text-white text-lg " />
                  <span className="">Add to cart</span>
                </button>
                <div className="py-2 bg-secondary px-3 h-8">
                  <IoEyeOutline className="text-lg font-bold text-white" />
                </div>
              </div> */}
            </div>
          );
        })}
      </div>
      <div>
        <AllFeatured />
      </div>
    </div>
  );
};

export default FeaturedProduct;
