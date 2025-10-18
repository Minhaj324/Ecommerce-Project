import { useRef } from "react";
import { FiArrowRight } from "react-icons/fi";
import deal1 from "../../assets/Deals/deal1.svg";
import mbl from "../../assets/Deals/mbl.svg";
import game from "../../assets/Deals/game.svg";
import camera from "../../assets/Deals/camera.svg";
import hero1 from "../../assets/Hero/heroimg.svg";
import hero2 from "../../assets/Hero/hero2.svg";
import FeaturedComponentss from "../Featured Product/FeaturedComponentss";
import { useEffect } from "react";


const products = [
  { id: 1, image: deal1, name: " Drone Camera" },
  { id: 2, image: mbl , name: "Mobile" },
  { id: 3, image: game, name: "Gaming Mode" },
  { id: 4, image: camera, name: "Camera" },
  { id: 5, image: hero1, name: "Speaker" },
  { id: 6, image: hero2, name: "High Quality LCD" },
  { id: 1, image: deal1, name: "Drone Camera" },
  { id: 2, image: mbl , name: "Mobile" },
  { id: 3, image: game, name: "Gaming Mode" },
  { id: 4, image: camera, name: "Camera" },
  { id: 5, image: hero1, name: "Speaker" },
  { id: 6, image: hero2, name: "High Quality LCD" },
];

const CategoriesArea = () => {
  const carouselRef = useRef(null);
  useEffect(() => {
    if (carouselRef.current) {
      carouselRef.current.scrollLeft = 50;
    }
  }, []);

  const scrollLeft = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: -300, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: 300, behavior: "smooth" });
    }
  };

  return (
    <>
    <div className=" mx-12 my-8 flex flex-col gap-y-4 justify-center items-center">
      <div>
        <span className="size-prons-custom2">Shop with Categories</span>
      </div>

      <div className="relative w-full">
        {/* Left Arrow */}
        <button
          onClick={scrollLeft}
          className="absolute top-1/2 left-0 transform -translate-y-1/2 -translate-x-1/2 bg-secondary p-2 rounded-full z-10"
        >
          <FiArrowRight className="text-white rotate-180" />
        </button>

        {/* Right Arrow */}
        <button
          onClick={scrollRight}
          className="absolute top-1/2 right-0 transform -translate-y-1/2 translate-x-1/2 bg-secondary p-2 rounded-full z-10"
        >
          <FiArrowRight className="text-white" />
        </button>

        {/* Carousel Items */}
        <div
          ref={carouselRef}
          className="flex flex-row overflow-x-hidden gap-x-2 px-4  scroll-smooth"
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="flex flex-col border py-2 justify-center items-center min-w-[190px] flex-shrink-0"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-32 h-28   object-cover"
              />
              <span className="mt-2  text-center">{product.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
      <FeaturedComponentss/>
      </>

  );
};

export default CategoriesArea;
