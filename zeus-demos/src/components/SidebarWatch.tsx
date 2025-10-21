import { useState } from "react";
import NavigationWatch from "./NavigationWatch"
import { FiChevronDown, FiX } from "react-icons/fi";
import { data } from "../db/data";
import { useFilterStore } from "../useWatchStore";

const SidebarWatch = () => {

  const {
    selectedCountries,
    selectedColors,
    selectedPriceRange,
    setSelectedCountries,
    setSelectedColors,
    setSelectedPriceRange,
    clearFilters,
  } = useFilterStore();

  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isSelectCountry, setIsSelectCountry] = useState<boolean>(false);
  const [isSelectColor, setIsSelectColor] = useState<boolean>(false);
  const [isSelectPrice, setIsSelectPrice] = useState<boolean>(false);

  const uniqueCountries = Array.from(new Set(data.map((product) => (
    product.country
  ))));

  const doAnything = () => {
    console.log(uniqueCountries);
    console.log(selectedCountries);
    console.log(selectedColors);
    console.log(selectedPriceRange);
  };

  const setCountryOrColor = (param: string) => {

    if ( uniqueCountries.includes(param) ) {
    setSelectedCountries([param]);
    }
    else {
      setSelectedColors([param]);
    }

  };

  


  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <NavigationWatch toggleSidebar={toggleSidebar} />

      <div className={`fixed top-0 left-0 w-80 p-5 bg-white h-screen z-50 transform ${isOpen ? "" : "-translate-x-100"} ease-in-out  duration-300 space-y-7`}>

        {/* Top Heading */}
        <div className="border-b border-gray-300 p-2 flex items-center justify-between">
          <h3 className="font-semibold text-2xl">Filters</h3>
          <FiX
            onClick={toggleSidebar}
            size={25}
          />
        </div>


        {/* Filters */}
        <div className="border-b p-2 border-gray-300 flex flex-col space-y-8">

          {/* Country */}
          <div className="flex items-center justify-between">
            <span className="font-medium text-xl">Country</span>
            <FiChevronDown
              onClick={() => setIsSelectCountry(!isSelectCountry)}
              className={`transform ${isSelectCountry ? "rotate-180" : ""} duration-300`}
              size={20}
            />
          </div>

          {/* Country Dropdown */}
          {
            isSelectCountry && (<div>
              {
                uniqueCountries.map((c, index) => (
                  <div
                    key={index}
                    className="space-y-3"
                  >
                    <input
                      type="checkbox"
                      onChange={() => setCountryOrColor(c)}
                      checked={selectedCountries.includes(c)}
                      className="mr-2"
                    />
                    <label className="font-extralight">{c}</label>
                  </div>
                ))
              }
            </div>)
          }


          {/* Color */}
          <div className="flex items-center justify-between">
            <span className="font-medium text-xl">Color</span>
            <FiChevronDown
              onClick={() => setIsSelectColor(!isSelectColor)}
              className={`transform ${isSelectColor ? "rotate-180" : ""} duration-300`}
              size={20}
            />
          </div>

          {/* Color Dropdown */}
          {
            isSelectColor && (<div>
              {
                ["black", "brown", "red", "white", "golden"].map((color, index) => (
                  <div
                    key={index}
                    className="space-y-3"
                  >
                    <input
                      type="checkbox"
                      onChange={() => setCountryOrColor(color)}
                      checked={selectedColors.includes(color)}
                      className="mr-2"
                    />
                    <label className="font-extralight">{color}</label>
                  </div>
                ))
              }
            </div>)
          }

          {/* Price */}
          <div className="mb-4 flex items-center justify-between">
            <span className="font-medium text-xl">Price</span>
            <FiChevronDown
              onClick={() => setIsSelectPrice(!isSelectPrice)}
              className={`transform ${isSelectPrice ? "rotate-180" : ""} duration-300`}
              size={20}
            />
          </div>

          {/* Price Dropdown */}
          {
            isSelectPrice && (<div>
              {[
                { label: "Below $300", min: 0, max: 300 },
                { label: "$300 - $600", min: 300, max: 600 },
                { label: "Above $600", min: 600, max: Infinity },
              ].map((range) => (
                <div
                  key={range.label}
                  className="space-y-3"
                >
                  <input
                    type="checkbox"
                    onChange={() => setSelectedPriceRange({min: range.min, max: range.max})}
                    checked={selectedPriceRange?.min === range.min && selectedPriceRange?.max === range.max}
                    className="mr-2"
                  />
                  <label className="font-extralight">{range.label}</label>
                </div>
              ))}
            </div>)
          }


          {/* Reset Filters */}
        </div>
          <button
          onClick={clearFilters}
          className="p-2 px-3 rounded bg-black text-white hover:shadow-lg"
          >
            Reset Filter
          </button>

        <button
          onClick={doAnything}
        >
          Do Anything
        </button>
      </div>
    </>
  )
}

export default SidebarWatch