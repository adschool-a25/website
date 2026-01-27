import React, { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Enquiry from "./components/Enquiry";
import Center from "./components/Center";
import Course from "./components/Course";
import Footer from "./components/Footer";
import Facilites from "./components/Facilites";
import Galary from "./components/Galary";
import FashionDesigning from "../src/pages/courses/FashionDesigning";
import Aage from "./pages/courses/CoursesPage";
import AboutPage from "./pages/about/AboutUs";
import ScrollToTop from './components/Scrolltotop';
import Fashion from "./components/Fashion";
import Contact from "./pages/Contactus/Contact";
import { Gallery } from "./pages/galary/Gallery";
import Kids from "./pages/kids/Kids";
import Our from "./components/Our";

const Home = () => {
  const location = useLocation();

  useEffect(() => {
    // Check both state and query parameter for scroll trigger
    const shouldScroll = location.state?.scrollToEnquiry || new URLSearchParams(location.search).get('scroll') === 'enquiry';
    
    if (shouldScroll) {
      // Delay to ensure element is fully rendered
      const timer = setTimeout(() => {
        const element = document.getElementById('enquiry');
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      
      // Clear state and query params after scrolling
      window.history.replaceState({}, document.title, window.location.pathname);
      return () => clearTimeout(timer);
    } else {
      // Scroll to top on normal navigation
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [location.state, location.search]);

  return (
    <>
      <Hero />
      <Center />
      <Course />
      <About />

     
      <section id="enquiry">
        <Enquiry />
      </section>
      
      <Facilites />
      <Our />
      {/* <Fashion /> */}
      <Galary />
      
    </>
  );
};

function App() {
  return (
    <>
      <Navbar />
      <div className="pt-0 md:pt-24">
      <ScrollToTop>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Aage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/enquiry" element={<Enquiry />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/gallery" element={<Gallery/>} />
          <Route path="/kids" element={<Kids/>} />
        </Routes>
      </ScrollToTop>
      </div>
      <Footer />
    </>
  );
}

export default App;