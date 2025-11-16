import React from 'react'
import Product from './product'
import Customer from './Customer'
import Slider from './Slider'
import Footer from './Footer'
export default function sectionTwo() {
  return (
    <div className='bg-[#1B2316]'>
        <Product />
        <Customer />
        <Slider />
        <Footer />
    </div>
  )
}
