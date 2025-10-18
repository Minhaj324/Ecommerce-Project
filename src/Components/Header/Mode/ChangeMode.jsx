import { useState } from "react";
import { BsCloudSun } from "react-icons/bs";
import { BsMoonStars } from "react-icons/bs";

function ChangeMode() {
  const [isDarkMode, setIsDarkMode] = useState(true);

  const toggleMode = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.body.classList.remove("dark");
    } else {
      document.body.classList.add("dark");
      
    }
  };

  return (
    <span
      className="flex justify-center items-center gap-x-3 px-1 py-1 rounded-full border cursor-pointer"
      onClick={toggleMode}
    >
      <span
        className={`inline-flex justify-center items-center ${
          isDarkMode ? "bg-gray-800 text-white rounded-full p-1.5" : ""
        }`}
      >
        <BsCloudSun className="text-lg font-bold" />
      </span>
      <span
        className={`inline-flex justify-center items-center ${
          isDarkMode ? "" : "bg-gray-800 text-white rounded-full p-1.5"
        }`}
      >
        <BsMoonStars className="text-lg " />
      </span>
    </span>
  );
}

export default ChangeMode;
