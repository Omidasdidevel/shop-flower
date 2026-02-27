import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SliderData from "../sliderData";
import { Link } from "react-router-dom";

export default function Slider() {
  const [index, setIndex] = useState(0);

  const nextSlide = () => setIndex((prev) => (prev + 1) % SliderData.length);
  const prevSlide = () => setIndex((prev) => (prev - 1 + SliderData.length) % SliderData.length);

  return (
    <div className="w-full mt-32 px-4 sm:px-8 overflow-x-hidden">
      {/* section title */}
      <div className="text-center mb-16 sm:mb-32" data-aos="fade-down">
        <h1 className="font-semibold font-sans leading-snug sm:leading-loose text-gray-300 text-3xl sm:text-6xl">
          Our Best o2
        </h1>
        <div className="w-24 sm:w-64 h-1 bg-emerald-400 mx-auto mt-2"></div>
      </div>

      {/* slider container */}
      <div className="flex flex-col-reverse md:flex-row items-center justify-center gap-4 sm:gap-8 w-full min-h-[500px] sm:min-h-[760px] bg-white/5 backdrop-blur-2xl rounded-[50px] sm:rounded-[90px] shadow-[0_0_15px_rgba(255,255,255,0.27)] text-white relative px-4 sm:px-12 py-12 overflow-hidden">

        {/* left content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={SliderData[index].id}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="w-full sm:w-1/2 flex flex-col gap-4 sm:gap-10"
          >
            <h2 className="font-semibold leading-snug sm:leading-loose text-2xl sm:text-4xl md:text-4xl">
              {SliderData[index].title}
            </h2>
            <p className="font-extralight leading-snug sm:leading-normal text-sm sm:text-2xl">
              {SliderData[index].docs1}
            </p>
            <p className="font-extralight leading-snug sm:leading-normal text-sm sm:text-2xl">
              {SliderData[index].docs2}
            </p>
            <Link
              to="more"
              className="mt-2 sm:mt-5 border-2 sm:border-2 rounded-xl w-full sm:w-40 md:w-52 py-2 sm:py-3 text-center font-normal text-sm sm:text-xl md:text-3xl font-sans hover:bg-white hover:text-black transition-all duration-200 ease-in"
            >
              Explore
            </Link>
          </motion.div>
        </AnimatePresence>

        {/* right image */}
        <AnimatePresence mode="wait">
          <motion.div
            key={SliderData[index].img}
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="w-full sm:w-1/2 flex justify-center mt-8 md:mt-0"
          >
            <img
              src={SliderData[index].img}
              alt="plant"
              className="w-full max-w-full h-auto max-h-full object-contain"
            />
          </motion.div>
        </AnimatePresence>

        {/* controls */}
        <div className="flex gap-4 sm:gap-6 items-center mt-4 sm:mt-0 sm:absolute sm:bottom-8 sm:left-1/2 sm:-translate-x-1/2">
          <button onClick={prevSlide}>
            <img src="./../image/caret-left.svg" alt="prev" className="w-6 sm:w-8" />
          </button>
          <span className="font-bold text-base sm:text-2xl">
            0{SliderData[index].id} / 0{SliderData.length}
          </span>
          <button onClick={nextSlide}>
            <img src="./../image/caret-right.svg" alt="next" className="w-6 sm:w-8" />
          </button>
        </div>
      </div>
    </div>
  );
}
