import React, { useEffect } from "react";
import { useLocation } from 'react-router-dom';
import FashionDesigning from "./FashionDesigning";
import Tailoring from "./Tailoring";
import ShortTermCourses from "./ShortTermCourses";
import CreativitySection from "./CreativitySection";
import Hero from "./CoursesHero";

const CoursesPage = () => {
  const location = useLocation();

  useEffect(() => {
    // Check both state and query parameter for scroll trigger
    const queryScroll = new URLSearchParams(location.search).get('scroll');
    const shouldScroll = location.state?.scrollToCourse || queryScroll;

    if (shouldScroll) {
      // Delay to ensure elements are fully rendered
      const timer = setTimeout(() => {
        let elementId = '';
        if (shouldScroll === 'tailoring' || queryScroll === 'tailoring') {
          elementId = 'tailoring-section';
        } else if (shouldScroll === 'fashion' || queryScroll === 'fashion') {
          elementId = 'fashion-section';
        }

        if (elementId) {
          const element = document.getElementById(elementId);
          if (element) element.scrollIntoView({ behavior: 'smooth' });
        }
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
      <div id="fashion-section">
        <FashionDesigning />
      </div>
      <div id="tailoring-section">
        <Tailoring />
      </div>
      <ShortTermCourses />
      <CreativitySection />
    </>
  );
};

export default CoursesPage;
