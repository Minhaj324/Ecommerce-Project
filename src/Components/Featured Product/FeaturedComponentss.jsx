// import { useEffect, useState } from "react";
// import { FaArrowRightLong } from "react-icons/fa6";
import FeaturedProduct from "./FeaturedProducts";

const FeaturedComponentss = () => {
  // const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  // useEffect(() => {
  //   const dealDuration = 16 * 24 * 60 * 60 * 1000; // 16 days in ms

  //   let endTime = localStorage.getItem("dealEndTime");

  //   // If not set or invalid, create a new one
  //   if (!endTime || isNaN(Number(endTime))) {
  //     const now = Date.now();
  //     endTime = now + dealDuration;
  //     localStorage.setItem("dealEndTime", endTime.toString());
  //   } else {
  //     endTime = Number(endTime);
  //   }

  //   const updateCountdown = () => {
  //     const now = Date.now();
  //     const timeDifference = endTime - now;

  //     if (timeDifference > 0) {
  //       setTimeLeft({
  //         days: Math.floor(timeDifference / (1000 * 60 * 60 * 24)),
  //         hours: Math.floor((timeDifference / (1000 * 60 * 60)) % 24),
  //         minutes: Math.floor((timeDifference / (1000 * 60)) % 60),
  //         seconds: Math.floor((timeDifference / 1000) % 60),
  //       });
  //     } else {
  //       setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  //       clearInterval(interval);
  //       localStorage.removeItem("dealEndTime"); // Optionally reset
  //     }
  //   };

  //   // Initial call
  //   updateCountdown();

  //   const interval = setInterval(updateCountdown, 1000);

  //   return () => clearInterval(interval);
  // }, []);

  return (
    <div className="mx-10 border my-12 px-2 py-4 flex flex-col gap-y-5">
      {/* <div className="flex justify-between items-center ">
        <div className="flex justify-center items-center gap-x-5">
          <div className="size-hero-custom">Best Deals</div>
          <div className="flex justify-center items-center gap-x-2 mt-1">
            <div className="size-primary-custom2">Deals ends in</div>
            <div className="bg-tertiary flex justify-center items-center gap-x-2 px-2 py-1 rounded-sm w-48">
              <span>{timeLeft.days}d :</span>
              <span>{timeLeft.hours}h :</span>
              <span>{timeLeft.minutes}m :</span>
              <span>{timeLeft.seconds}s</span>
            </div>
          </div>
        </div>
        <div>
          <span className="text-labelbg flex  justify-center items-center gap-x-2">
            <span className="cursor-pointer ">Browse All Products</span>
            <FaArrowRightLong className="mt-1" />
          </span>
        </div>
      </div> */}
      <FeaturedProduct />
    </div>
  );
};

export default FeaturedComponentss;
