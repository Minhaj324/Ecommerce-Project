import PropTypes from "prop-types";
import { useState } from "react";
import { FaCheck } from "react-icons/fa";

function LanguageModal({ ismodalOPen, setIsModalOpen , selectedLanguages}) {
  const [selectedLanguage, setSelectedLanguage] = useState("English");

  const languages = [
    { name: "English", countryImg: "https://flagcdn.com/us.svg" },
    { name: "Spanish", countryImg: "https://flagcdn.com/es.svg" },
    { name: "French", countryImg: "https://flagcdn.com/fr.svg" },
  ];
  const  handleselectedlanguage =(selectedlanguage)=>{

    selectedLanguages(selectedlanguage);
    setIsModalOpen(false);
    setSelectedLanguage(selectedlanguage);


  }
  return (
    <>
      {ismodalOPen && (
        <div
          className="fixed inset-0  bg-black bg-opacity-40 z-30 flex items-center justify-center"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="fixed top-14  right-0 -translate-x-80 z-40 w-48  transform transition-all duration-500 ease-out border p-4 space-y-4 bg-inputlight shadow-md rounded-md"
            onClick={(e) => e.stopPropagation()}
          >
            {languages.map((lang) => (
              <div
                key={lang.name}
                className="flex justify-between items-center w-full rounded-md cursor-pointer"
                onClick={() => setSelectedLanguage(lang.name)}
              >
                <div className="flex items-center gap-x-3"  onClick={()=> handleselectedlanguage(lang.name)}>
                  <img
                    src={lang.countryImg}
                    alt={lang.name}
                    className="w-8 h-8 rounded-full"
                  />
                  <span className="size-primary-custom text-gray-800">
                    {lang.name}
                  </span>
                </div>

                {selectedLanguage === lang.name && (
                  <FaCheck className="text-orange-600 text-md" />
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
LanguageModal.propTypes = {
    ismodalOPen: PropTypes.bool.isRequired, 
    setIsModalOpen: PropTypes.func.isRequired,
    selectedLanguages: PropTypes.func.isRequired, 

  };
  


export default LanguageModal;
