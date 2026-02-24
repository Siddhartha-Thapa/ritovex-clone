import Nav from '../components/Nav'
import Hero from '../components/Hero'
import Banner from '../components/Banner'
import About from '../components/About'
import Services from '../components/Services'
import Portfolio  from '../components/Portfolio'
import Process from '../components/Process'
import Banner2 from '../components/Banner2'
import Testimonial from '../components/Testimonial'
import Contact from '../components/Contact'
import Blog from '../components/Blog'
import Footer  from '../components/Footer'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import React from 'react'
function Home() {
  return (
    <>
      
        <Nav />
        <Hero />
        <Banner/>
        <About />
        <Services />
        <Portfolio />
        <Process />
        <Banner2 />
        <Testimonial />
        <Banner />
        <Contact />
        <Blog />
        <Footer />
    </>
  );
}

export default Home
