import React from 'react'

export const Why = () => {
  return (
     <section className="relative px-4  sm:px-6 md:px-12 lg:px-24  font-cormorant bg-[#f0eee0] overflow-hidden ">
      {/* Background image with reduced opacity */}
      <div
        className="absolute inset-0 z-0 bg-center bg-cover opacity-20"
        style={{ 
            backgroundImage: 'url("/why smug.webp")' ,
            
              
        }}
      ></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#5a2d4b] text-center lg:mb-[90px] font-cormorant mb-10 lg:mt-20">
          Why this Program Matters
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left: Text */}
          <div className="space-y-6">
            <p className="text-xl sm:text-2xl md:text-3xl lg:text-4
            xl lg:mr-20 text-[#5a2d4b] leading-relaxed">
              Every child deserves a space where they can create without fear.
Learning should make them feel seen, not compared.

              <br /><br />
              We keep our classes small and personal, so every child receives the attention, understanding, and encouragement they deserve. Our faculty are trained in inclusive education not just to teach, but to connect.<br/><br/>
Here, creativity is therapy. Patience is practice. Confidence is the final outcome. 
            </p>
          </div>

          {/* Right: Image */}
          <div className="flex justify-center">
            <img
              src="/why this.webp"
              alt="Water spilled with icons"
              className="w-[500px] max-w-[800px] h-auto object-contain lg:w-[1200px] lg:ml-[110px] "
            />
          </div>
        </div>
      </div>
    </section>
  )
}
