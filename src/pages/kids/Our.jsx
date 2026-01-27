import React from 'react';

const Our = () => {
  return (
    <section className="relative px-4 py-12 sm:px-6 md:px-12 lg:px-24 font-cormorant bg-[#f0eee0]">
      {/* Background image with reduced opacity */}
      <div
        className="absolute inset-0 z-0 bg-center bg-cover opacity-10"
        style={{ backgroundImage: 'url("/our approach smug effect.webp")' }}
      ></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto">
        <h2 className="text-4xl  text-center sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#5a2d4b] font-cormorant py-10 mt-10">
              Our Approach
            </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left: Heading + Text */}
          <div className="space-y-6">
            
            <p className="text-xl sm:text-2xl md:text-3xl lg:text-3xl lg:mr-20 text-[#5a2d4b] leading-relaxed">
              At AD School of Fashion, Creativity doesn’t belong to a few — it belongs to everyone.
              <br /><br />
              Every child carries imagination within them, waiting to be seen, heard, and celebrated.
            </p>
          </div>

          {/* Right: Image */}
          <div className="flex justify-center">
            <img
              src="/our_app_new.webp"
              alt="Water spilled with icons"
              className="w-full max-w-[800px] h-auto object-contain lg:w-[1000px] lg:ml-[110px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Our;
