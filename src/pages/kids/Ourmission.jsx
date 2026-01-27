import React from 'react'

export const Ourmission = () => {
  return (
    <section className="relative px-4 pb-10 sm:px-6 md:px-12 lg:px-24 mt-20 font-cormorant bg-[#f0eee0] ">
      {/* Background image with reduced opacity */}
      <div
        className="absolute inset-0 z-0 bg-center bg-cover opacity-10"
        style={{ backgroundImage: 'url("/our mission sumg.webp")' }}
      ></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#5a2d4b] text-center lg:mb-[90px] font-cormorant mb-10">
          Our Mission
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left: Text */}
          <div className="space-y-6">
            <p className="text-xl sm:text-2xl md:text-3xl lg:text-4
            xl lg:mr-20 text-[#5a2d4b] leading-relaxed">
   The Special Kids Program at AD School of Fashion isn't just about teaching skills — it's about giving children a way to express who they are, while using specially designed equipment and materials to ensure their safety in every activity.


              <br /><br />
Through this program, they develop motor skills, sensory skills, coordination and focus through hands on activities. And in every thread they sew, they learn something bigger.
            <br/><br/>
            Every child, in their own beautiful way, deserves the chance to dream, create, and shine

            </p>
          </div>

          {/* Right: Image */}
          <div className="flex justify-center">
            <img
              src="/our mission.webp"
              alt="Water spilled with icons"
              className="w-full max-w-[500px] h-auto object-contain "
            />
          </div>
        </div>
      </div>
    </section>
  )
}
