import Nav from './components/Nav'
import Home from './pages/Home'
import Service from './pages/Service'
import Hero from './components/Hero'
import Banner from './components/Banner'
import About from './components/About'
import Services from './components/Services'
import Portfolio  from './components/Portfolio'
import Process from './components/Process'
import Banner2 from './components/Banner2'
import Testimonial from './components/Testimonial'
import Contact from './components/Contact'
import Blog from './components/Blog'
import Aboutus from './pages/Aboutus'
import Contactus from './pages/Contactus'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import React from 'react'
import Project from './pages/Project'
function App() {
  return (
    <>
    <Router>
      <Nav /> {/* The navbar will be visible on all pages */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<Aboutus />} />
        <Route path='/service' element={<Service />} />
        <Route path='/contact' element={<Contactus />} />
        <Route path='/project' element={<Project/>} />
      </Routes>
    </Router>
    </>
  );
}

export default App
