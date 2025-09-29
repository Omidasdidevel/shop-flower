import React from 'react'
import Navbar from './navbar'
import Header from './Header'
import AboutPr from './AboutPr'

export default function sectionOne() {
  return (
    <div className='min-h-screen bg-[url("./../image/bg.jpg")] bg-cover bg-center px-[60px]'>
      {/* nav bar */}
      <Navbar />
      <Header />
      <AboutPr />
    </div>
  )
}
