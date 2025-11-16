import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import comuunityData from "../comuunityData";

export default function Customer() {
  const [customer, setCustomer] = useState(comuunityData);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <div className="px-4 sm:px-8 bg-[#1B2316]">
      {/* section title */}
      <div className="text-center mb-16 sm:mb-32 pt-32" data-aos="fade-down">
        <h1 className="font-semibold font-sans leading-snug sm:leading-loose text-gray-300 text-3xl sm:text-6xl">
          Customer Review
        </h1>
        <div className="w-24 sm:w-64 h-1 bg-emerald-400 mx-auto mt-2"></div>
      </div>

      {/* customer cards */}
      <div className="flex flex-wrap justify-around gap-8 sm:gap-16">
        {customer.map((cust, index) => (
          <div
            key={index}
            className="flex flex-col gap-4 sm:gap-6 px-6 md:px-16 sm:px-8 py-6 sm:py-10 bg-white/5 backdrop-blur-2xl rounded-[50px] sm:rounded-[150px] w-full sm:w-[512px] max-w-full shadow-[0_0_15px_rgba(255,255,255,0.27)] relative"
            data-aos="fade-up"
            data-aos-delay={index * 100}
          >
            {/* user info */}
            <div className="flex items-center gap-4 sm:gap-6">
              <img
                src={cust.img}
                alt={cust.username}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover"
              />
              <h2 className="font-normal text-lg sm:text-2xl md:text-4xl leading-snug sm:leading-loose text-gray-300">
                {cust.username}
              </h2>
            </div>

            {/* comment */}
            <p className="font-normal text-sm sm:text-lg md:text-xl leading-snug sm:leading-loose text-gray-300">
              {cust.comment}
            </p>

            {/* reply */}
            <div className="flex items-center justify-start gap-2 sm:gap-4 mt-2">
              <input
                type="text"
                placeholder="Reply.."
                className="text-white border-2 border-emerald-400 rounded-full px-4 py-2 flex-1 text-sm sm:text-base"
              />
              <button className="p-2 sm:p-3">
                <img src="./../image/send.svg" alt="send" className="w-5 sm:w-6" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
