import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import products from "../ProductData";
import { Link } from "react-router-dom";

export default function Header() {
    const [currentIndex, setCurrentIndex] = useState(0);

    // for slider
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) =>
                prev === products.length - 1 ? 0 : prev + 1
            );
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    // AOS package
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
        });
    }, []);

    return (
        <div className="flex flex-col-reverse md:flex-row items-center gap-8 px-4 sm:px-8">
            {/* left side */}
            <div
                className="flex flex-col text-gray-300 w-full md:w-[70%] text-center md:text-left"
                data-aos="fade-right"
                data-aos-delay="600"
            >
                <h1 className="font-sans font-black text-4xl sm:text-6xl lg:text-9xl leading-snug md:leading-loose">
                    Breath Natureal
                </h1>
                <p className="font-sans font-medium text-sm sm:text-lg md:text-2xl md:w-[80%] mt-4">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
                    tempor incididunt ut labore et dolore magna aliqua consectetur
                    adipiscing elit.
                </p>

                {/* button */}
                <Link
                    to="more"
                    className="mt-5 border-2 sm:border-4 rounded-xl w-40 sm:w-52 md:w-[18%] max-w-full py-2 sm:py-3.5 text-center font-normal text-base sm:text-xl md:text-3xl font-sans hover:bg-white hover:text-black transition-all duration-200 ease-in mx-auto md:mx-0"
                >
                    Explore
                </Link>

            </div>

            {/* right side */}
            <div
                className="relative max-w-full md:max-w-xl mx-auto w-full sm:w-[400px] md:w-[520px] h-[300px] sm:h-[500px] md:h-[650px]"
                data-aos="fade-left"
                data-aos-delay="300"
            >
                {/* container card */}
                <div className="relative bg-white/5 backdrop-blur-md rounded-t-[40%] sm:rounded-t-[50%] rounded-b-[40%] sm:rounded-b-[50%] w-full h-full overflow-visible shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                    {/* slider */}
                    <div className="overflow-hidden h-full">
                        <div
                            className="flex transition-transform duration-700"
                            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                        >
                            {products.map((product) => (
                                <div
                                    key={product.title}
                                    className="flex-none w-full shrink-0 relative flex justify-center"
                                >
                                    <img
                                        src={product.img}
                                        alt={product.title}
                                        className="w-[250px] sm:w-[400px] md:w-[540px] h-[250px] sm:h-[400px] md:h-[540px] object-cover rounded-md z-10"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
