import React from 'react';
import { useNavigate } from 'react-router-dom';

const Our = () => {
  const navigate = useNavigate();

  const goToKidsPage = () => {
    navigate('/kids');
  };

  return (
   <section className="relative px-4 py-10 sm:px-6 md:px-12 lg:px-24 font-cormorant bg-[#f0eee0] overflow-hidden">
  {/* Smudge effect background with better fit */}
  <div className="absolute inset-0 w-full h-full pointer-events-none -z-10 flex justify-center items-center">
    <img
      src="/smudge.webp"
      alt="smudge background"
      className="w-auto h-full max-h-none object-contain opacity-40"
      style={{ minHeight: '120%', minWidth: '120%' }}
    />
  </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto">
        <h2 className="text-5xl text-center sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#5a2d4b] font-cormorant py-10 ">
          Fashion for Every Child
        </h2>
        <div className=" items-center">
          {/* Left: Heading + Text and Button */}
          <div className="space-y-6 mt-6">
            <p className="text-xl sm:text-2xl md:text-3xl lg:text-3xl lg:mr-20 text-[#5a2d4b] text-center leading-relaxed">
             At AD School of Fashion, we believe creativity belongs to everyone.
Our Special Kids Program gives children with diverse learning needs a safe, joyful space to explore fashion, build confidence, and express themselves.

            </p>

            {/* Learn More Button: close to content, centered on mobile, left on desktop */}
<div className="flex justify-center">
  <button
    onClick={goToKidsPage}
    className="px-10 py-4 bg-[#f0c417] text-[#5a2d4b] font-extrabold rounded-full hover:bg-[#e6b800] transition-all duration-200 text-2xl"
  >
    Learn More
  </button>
</div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Our;
