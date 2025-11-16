import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-[#222C1D] text-white px-6 sm:px-12 lg:px-20 mt-14 pt-16 pb-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-y-12 md:gap-x-16 lg:gap-x-24">
        
        {/* Left */}
        <div>
          {/* Logo */}
          <div className="flex items-center pb-6">
            <img src="./../image/logo.png" alt="logo" className="w-10 sm:w-12" />
            <h4 className="font-sans font-black pl-3 text-xl sm:text-3xl">
              Plan to.
            </h4>
          </div>

          {/* Text */}
          <p className="text-lg sm:text-xl font-medium leading-relaxed mb-8">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>

          {/* Social Links */}
          <div className="flex gap-6 text-lg sm:text-xl font-bold">
            <a href="#">FB</a>
            <a href="#">TW</a>
            <a href="#">LI</a>
          </div>
        </div>

        {/* Center */}
        <div>
          <h4 className="font-extrabold text-2xl sm:text-3xl mb-6">
            Quick Link’s
          </h4>
          <ul className="flex flex-col gap-2 font-sans">
            {["Home", "Plants Type", "More", "Contact"].map((item, i) => (
              <li key={i} className="text-lg sm:text-xl">
                <Link
                  to={
                    item === "Home"
                      ? "/"
                      : `/${item.toLowerCase().replace(" ", "")}`
                  }
                  className="relative after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 after:bg-emerald-300 after:transition-all after:duration-300 hover:after:w-full"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Right */}
        <div>
          <h4 className="font-extrabold text-2xl sm:text-3xl mb-6">
            For Every Update.
          </h4>

          {/* Input */}
          <div className="flex w-full h-14 border-2 border-white rounded-2xl overflow-hidden mb-8">
            <input
              type="email"
              placeholder="Enter Email..."
              className="flex-1 bg-transparent px-4 text-lg sm:text-xl font-medium outline-none placeholder-gray-300"
            />
            <button className="px-4 sm:px-6 bg-white text-black font-semibold">
              Submit
            </button>
          </div>

          {/* Copyright */}
          <p className="text-sm sm:text-base opacity-80">
            planto © all rights reserved
          </p>
        </div>
      </div>
    </footer>
  )
}
