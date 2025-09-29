import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [openSearch, setOpenSearch] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <div className="w-full flex justify-between items-center h-24 px-4 sm:px-8 pt-8 pb-64">
      {/* logo */}
      <div className="flex text-white items-center ">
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
              to={item === "Home" ? "/" : `/${item.toLowerCase().replace(" ", "")}`}
              className="relative after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 after:bg-emerald-300 after:transition-all after:duration-300 hover:after:w-full"
            >
              {item}
            </Link>
          </li>
        ))}
      </ul>

      {/* icons + hamburger */}
      <div className="flex sm:gap-2 items-center">
        {/* search */}
        <button type="button" onClick={() => setOpenSearch(!openSearch)}>
          <img
            src="./../image/search.svg"
            alt="search"
            className="w-6 sm:w-8 object-cover shadow-md transition-transform duration-300 ease-out hover:translate-y-1 hover:shadow-lg"
          />
        </button>
        <input
          type="text"
          placeholder="Searching..."
          className={`px-4 py-1 border-2 sm:border-4 border-emerald-300 rounded-3xl text-white focus:outline-none transition-all duration-700 ease-in-out overflow-hidden ${
            openSearch ? "w-32 sm:w-48 opacity-100" : "w-0 opacity-0 ml-0"
          }`}
          autoFocus={openSearch}
        />

        {/* cart */}
        <button>
          <img
            src="./../image/bag.svg"
            alt="bag"
            className=" hidden w-6 sm:w-8 sm:block bject-cover shadow-md transition-transform duration-300 ease-out hover:translate-y-1 hover:shadow-lg"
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
        <div className="absolute top-16 left-0 w-full bg-[#1B2316] text-white flex flex-col items-center gap-6 py-6 md:hidden z-50">
          {["Home", "Plants Type", "More", "Contact"].map((item, i) => (
            <Link
              key={i}
              to={item === "Home" ? "/" : `/${item.toLowerCase().replace(" ", "")}`}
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
