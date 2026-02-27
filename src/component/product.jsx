import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import ProductData from "../ProductData";
import { Link } from "react-router-dom";

export default function Product() {
  const [products, setProducts] = useState(ProductData);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <div className="px-4 sm:px-8 overflow-x-hidden">
      {/* section title */}
      <div className="text-center mb-16 sm:mb-32 pt-32" data-aos="fade-down">
        <h1 className="font-semibold font-sans leading-snug sm:leading-loose text-gray-300 text-3xl sm:text-6xl">
          Our Top Selling
        </h1>
        <div className="w-24 sm:w-64 h-1 bg-emerald-400 mx-auto mt-2"></div>
      </div>

      {/* products */}
      <div className="flex flex-wrap justify-center gap-4 sm:gap-16">
        {products.map((prd, index) => (
          <Link to={`/products/${prd.id}`} key={prd.id} className="w-full sm:w-[512px] max-w-full">
            <div
              className="flex flex-col gap-4 sm:gap-6 px-6 sm:px-8 py-6 sm:py-10 bg-white/5 backdrop-blur-2xl rounded-[50px] sm:rounded-[150px] shadow-[0_0_15px_rgba(255,255,255,0.27)] relative"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <img
                src={prd.img}
                alt={prd.title}
                className="w-full max-w-full h-auto max-h-[300px] sm:max-h-[350px] object-contain rounded-md mx-auto"
              />
              <h3 className="font-normal text-xl sm:text-2xl md:text-4xl leading-snug sm:leading-loose text-gray-300 text-center sm:text-left">
                {prd.title}
              </h3>
              <p className="font-normal text-sm sm:text-lg md:text-xl leading-snug sm:leading-loose text-gray-300 text-center sm:text-left">
                {prd.docs}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-around gap-2 sm:gap-0 mt-2">
                <span className="font-normal text-lg sm:text-2xl md:text-4xl text-gray-300">
                  Price: {prd.price}$
                </span>
                <button className="border-2 border-gray-300 rounded-xl p-2 sm:p-3 mt-2 sm:mt-0">
                  <img src="./../image/bag.svg" alt="icon" className="w-6 sm:w-7" />
                </button>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
