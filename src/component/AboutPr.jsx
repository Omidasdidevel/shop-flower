import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

export default function AboutPr() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <div className="mt-48 px-4 sm:px-8">
      {/* section title */}
      <div className="text-center mb-16 sm:mb-32" data-aos="fade-down">
        <h1 className="font-semibold font-sans leading-snug sm:leading-loose text-gray-300 text-3xl sm:text-6xl">
          Our Trendy Plants
        </h1>
        <div className="w-24 sm:w-64 h-1 bg-emerald-400 mx-auto mt-2"></div>
      </div>

      {/* products */}
      <div className="flex flex-col gap-16 sm:gap-[136px]">
        {/* product one */}
        <div
          className="flex flex-col md:flex-row justify-center items-center bg-white/5 backdrop-blur-2xl rounded-[50px] sm:rounded-[150px] w-full max-w-full p-4 md:p-8"
          data-aos="fade-left"
          data-aos-delay="600"
        >
          {/* image */}
          <div className="w-full md:w-[48%] flex justify-center mb-4 md:mb-0">
            <img
              src="./../image/product/product2.png"
              className="w-full max-w-[300px] sm:max-w-[400px] md:max-w-[600px] h-auto object-contain"
              alt="product1"
            />
          </div>

          {/* text */}
          <div className="text-white w-full md:w-[45%] flex flex-col gap-2 text-center md:text-left">
            <h2 className="text-xl sm:text-2xl md:text-4xl font-sans leading-snug sm:leading-loose font-semibold">
              For Small Decs Ai Plat
            </h2>
            <p className="text-sm sm:text-lg md:text-xl font-sans leading-snug sm:leading-loose font-semibold">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua
            </p>
            <span className="text-xl sm:text-2xl md:text-4xl font-sans leading-snug sm:leading-loose font-semibold">
              price : 19$
            </span>
            <Link
              to="more"
              className="mt-4 sm:mt-5 border-2 sm:border-4 rounded-xl w-32 sm:w-40 md:w-36 max-w-full py-2 sm:py-3 text-center font-normal text-base sm:text-xl md:text-3xl font-sans hover:bg-white hover:text-black transition-all duration-200 ease-in mx-auto md:mx-0"
            >
              Explore
            </Link>
          </div>
        </div>

        {/* product two */}
        <div
          className="flex flex-col md:flex-row-reverse justify-center items-center bg-white/5 backdrop-blur-2xl rounded-[50px] sm:rounded-[150px] w-full max-w-full p-4 md:p-8"
          data-aos="fade-right"
        >
          {/* image */}
          <div className="w-full md:w-[48%] flex justify-center mb-4 md:mb-0">
            <img
              src="./../image/product/product5.png"
              className="w-full max-w-[300px] sm:max-w-[400px] md:max-w-[650px] h-auto object-contain"
              alt="product2"
            />
          </div>

          {/* text */}
          <div className="text-white w-full md:w-[45%] flex flex-col gap-2 text-center md:text-left">
            <h2 className="text-xl sm:text-2xl md:text-4xl font-sans leading-snug sm:leading-loose font-semibold">
              For Small Decs Ai Plat
            </h2>
            <p className="text-sm sm:text-lg md:text-xl font-sans leading-snug sm:leading-loose font-semibold">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua
            </p>
            <span className="text-xl sm:text-2xl md:text-4xl font-sans leading-snug sm:leading-loose font-semibold">
              price : 19$
            </span>
            <Link
              to="more"
              className="mt-4 sm:mt-5 border-2 sm:border-4 rounded-xl w-32 sm:w-40 md:w-36 max-w-full py-2 sm:py-3 text-center font-normal text-base sm:text-xl md:text-3xl font-sans hover:bg-white hover:text-black transition-all duration-200 ease-in mx-auto md:mx-0"
            >
              Explore
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
