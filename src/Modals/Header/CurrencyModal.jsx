import PropTypes from "prop-types";
import { useState } from "react";
import { FaCheck } from "react-icons/fa";

function CurrencyModal({ isCurrencymodalOPen, setIsCurrencyModalOpen , selectedCurrencies}) {
  const [selectedCurrency, setSelectedCurrency] = useState("Dollar (USD)");     

  const currencies = [
    { name: "Dollar (USD)" },
    { name: "Euro (EUR)",  },
    { name: "Pakistan (PKR)" },
    
  ];


 const  hadnleselectedcurrencies = (selectedcurrency)=>{
selectedCurrencies(selectedcurrency);
setIsCurrencyModalOpen(false);
setSelectedCurrency(selectedcurrency);

  }

  return (
    <>
      {isCurrencymodalOPen && (
        <div
          className="fixed inset-0  bg-black bg-opacity-40 z-30 flex items-center justify-center"
          onClick={() => setIsCurrencyModalOpen(false)}
        >
          <div
            className="fixed top-14  right-0 -translate-x-44 z-40 w-48   border p-4 space-y-4 bg-inputlight shadow-md rounded-md"
            onClick={(e) => e.stopPropagation()}
          >
            {currencies.map((curr) => (
              <div
                key={curr.name}
                className="flex justify-between items-center w-full rounded-md cursor-pointer"
                onClick={() => setSelectedCurrency(curr.name)}
              >
                <div className="flex items-center gap-x-3">
                <span   className={`size-primary-custom ${
                      selectedCurrency === curr.name
                        ? "text-orange-600 font-medium"
                        : "text-gray-800"
                    }`}
                    onClick={()=>hadnleselectedcurrencies(curr.name)}
                    >
                    {curr.name}
                  </span>
                </div>

                {selectedCurrency === curr.name && (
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

CurrencyModal.propTypes = {
    isCurrencymodalOPen: PropTypes.bool.isRequired, 
    setIsCurrencyModalOpen: PropTypes.func.isRequired,
    selectedCurrencies: PropTypes.func.isRequired, 
  };


export default CurrencyModal;
