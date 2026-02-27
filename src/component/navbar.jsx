import React, { useState } from "react";
import { Link } from "react-router-dom";
import productData from "../ProductData";

export default function Navbar() {
  const [openSearch, setOpenSearch] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);

    if (value.trim() === "") {
      setFilteredProducts([]);
      return;
    }

    const results = productData.filter((product) =>
      product.title.toLowerCase().includes(value.toLowerCase())
    );

    setFilteredProducts(results.slice(0, 5));
  };
// sm:px-8 pt-8 pb-64
  return (
    <div className="flex justify-between fixed left-0 right-0 top-0 px-3.5 z-50 h-14 bg-white/5 backdrop-blur-2xl">
      {/* logo */}
      <div className="flex text-white items-center">
        <img src="./../image/logo.png" alt="logo" className="w-10 sm:w-12" />
        <h4 className="font-sans font-black leading-loose pl-2 sm:pl-3.5 text-xl sm:text-3xl">
          Plan to.
        </h4>
      </div>

      {/* desktop menu */}
      <ul className="hidden md:flex gap-6 lg:gap-[60px] text-white font-sans">
        {["Home", "Plants Type", "More", "Contact"].map((item, i) => (
          <li
            key={i}
            className="font-medium leading-loose text-base lg:text-2xl"
          >
            <Link
              to={
                item === "Home" ? "/" : `/${item.toLowerCase().replace(" ", "")}`
              }
              className="relative after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 after:bg-emerald-300 after:transition-all after:duration-300 hover:after:w-full"
            >
              {item}
            </Link>
          </li>
        ))}
      </ul>

      {/* icons + hamburger */}
      <div className="flex sm:gap-3 items-center relative">
        {/* search button */}
        <button
          type="button"
          onClick={() => setOpenSearch(!openSearch)}
          className="p-1"
        >
          <img
            src="./../image/search.svg"
            alt="search"
            className="w-6 sm:w-8 object-cover shadow-md transition-transform duration-300 ease-out hover:translate-y-1 hover:shadow-lg"
          />
        </button>

        {/* animated search input */}
        <div
          className={`relative overflow-hidden transition-all duration-500 ease-in-out ${
            openSearch ? "w-40 sm:w-56 opacity-100 ml-2" : "w-0 opacity-0"
          }`}
        >
          <input
            type="text"
            placeholder="searching..."
            value={searchTerm}
            onChange={handleSearch}
            className={`w-full px-4 py-1 border-2 sm:border-4 border-emerald-300 rounded-3xl text-gray-900 placeholder:text-gray-400  focus:outline-none focus:ring-2  transition-all duration-700 ease-in-out ${
              openSearch ? "opacity-100" : "opacity-0"
            }`}
          />

          {/* suggestion list */}
          {filteredProducts.length > 0 && (
            <ul className="absolute top-12 left-0 w-full bg-[#1B2316] text-white border-2 sm:border-4 border-emerald-300 rounded-3xl shadow-lg z-50">
              {filteredProducts.map((item) => (
                <li
                  key={item.id}
                  className="px-3 py-2 transition-all hover:bg-emerald-300 hover:text-black rounded-2xl cursor-pointer"
                  onClick={() => {
                    setSearchTerm(item.title);
                    setFilteredProducts([]);
                    setOpenSearch(false);
                  }}
                >
                  {item.title}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* cart */}
        <button>
          <img
            src="./../image/bag.svg"
            alt="bag"
            className="hidden sm:block w-6 sm:w-8 object-cover shadow-md transition-transform duration-300 ease-out hover:translate-y-1 hover:shadow-lg"
          />
        </button>

        {/* hamburger (only mobile) */}
        <button
          className="md:hidden flex flex-col gap-1 ml-2"
          onClick={() => setOpenMenu(!openMenu)}
        >
          <span className="w-6 h-0.5 bg-white"></span>
          <span className="w-6 h-0.5 bg-white"></span>
          <span className="w-6 h-0.5 bg-white"></span>
        </button>
      </div>

      {/* mobile menu (slide-down) */}
      {openMenu && (
        <div className="absolute top-14 left-0 w-full bg-[#1B2316] rounded-3xl text-white flex flex-col items-center gap-6 py-6 md:hidden z-50">
          {["Home", "Plants Type", "More", "Contact"].map((item, index) => (
            <Link
              key={index}
              to={
                item === "Home" ? "/" : `/${item.toLowerCase().replace(" ", "")}`
              }
              className="text-lg font-medium hover:text-emerald-300 transition"
              onClick={() => setOpenMenu(false)}
            >
              {item}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
