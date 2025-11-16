import React from 'react'
import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import ProductData from '../ProductData'
import Navbar from './navbar'
import Customer from './Customer'
import AOS from "aos";
import "aos/dist/aos.css";


export default function Course() {
    useEffect(() => {
        AOS.init({ duration: 1000, once: true });
    }, []);

    let params = useParams();
    let mainCourses = ProductData.find(course => course.id === Number(params.id));

    if (!mainCourses) return <div className="text-white p-10">Course not found</div>;

    return (
        <div className='bg-[#1B2316] min-h-screen'>
            <Navbar />

            <div className="flex flex-col-reverse mx-16 md:flex-row md:justify-between items-center gap-10 md:gap-0">

                {/* Right */}
                <div className="text-white w-full md:w-1/2 flex flex-col gap-2 text-center md:text-left" data-aos="fade-right">
                    <h2 className="text-xl sm:text-2xl md:text-6xl font-sans leading-snug sm:leading-loose font-semibold">
                        {mainCourses.title}
                    </h2>

                    <p className="text-sm sm:text-lg md:text-xl font-sans leading-snug sm:leading-loose font-semibold">
                        {mainCourses.docs}
                    </p>

                    <span className="text-xl sm:text-2xl md:text-4xl font-sans leading-snug sm:leading-loose font-semibold">
                        {mainCourses.price}$
                    </span>

                    <div>
                        <button className="border-2 border-white px-6 sm:px-10 py-2 sm:py-4 rounded-xl font-sans font-normal leading-loose text-white">
                            buy
                        </button>
                    </div>
                </div>

                {/* Left */}
                <div className="flex flex-col items-center md:items-end w-full md:w-1/2" data-aos="fade-left" data-aos-delay="600">
                    <div className="relative bg-white/5 backdrop-blur-md rounded-t-[40%] sm:rounded-t-[50%] rounded-b-[40%] sm:rounded-b-[50%] w-full max-w-sm md:max-w-lg overflow-visible shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                        <img src={mainCourses.img} alt={mainCourses.title} className="w-full h-auto object-contain" />
                    </div>
                </div>

            </div>

            <Customer />
        </div>
    );
}

