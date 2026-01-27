import React from "react";
import { useNavigate } from 'react-router-dom';

const AboutHero = () => {
  const navigate = useNavigate();

  const handleBookNow = () => {
    navigate('/?scroll=enquiry', { state: { scrollToEnquiry: true } });
  };

  return (
   <section className="relative w-full h-screen md:h-[100vh] overflow-hidden bg-[#f0eee0]">
     {/* Desktop Image */}
      <img
        src="/about 01.webp"
        alt="About Hero"
        className="hidden md:block absolute w-[1o0vh] h-[110vh] pt-10 pl-10 -mt-5 object-cover object-center left-[20px]"
      />

  {/* Mobile Image */}
<img
  src="/MAIN IMAGE MOBILE.webp"
  alt="About Hero"
  className="block md:hidden absolute inset-0 w-full h-full object-cover"
/>


  {/* Desktop Content (only visible on md and above) */}
  <div className="hidden md:flex relative z-20 max-w-7xl mx-auto h-full items-center px-6 md:px-4 pt-[90px] xl:pl-[60px]">
        <div className="max-w-xl text-left text-white pl-[20px]">
          <h1 className="font-cormorant text-7xl font-extrabold leading-tight">
            The Beginning
          </h1>
          <p className="italic font-bold font-cormorant mt-5 text-3xl text-gray-200">
            Our story started in 2017 with Aphrodite’s Drape — a small design studio with a big dream: to make fashion deeply personal.
            We didn’t want to just follow trends. We wanted to listen to people. To design for brides stepping into their new life. For children on their first stage performance. For professionals who wore their uniforms with pride. For anyone who wanted clothes that felt like them.
            Every stitch carried care, every design told a story. And slowly, what began as a boutique grew into a trusted name in Chennai.
          </p>
          <button
            className="mt-1 mb-4 px-6 py-3 text-3xl font-cormorant bg-yellow-500 text-white rounded-full shadow-lg hover:bg-yellow-600 transition"
            onClick={handleBookNow} 
          >
            Book Now
          </button>
        </div>
      </div>
{/* Mobile Content (only visible below md) */}
<div className="md:hidden absolute bottom-10 inset-x-0 z-20 flex flex-col items-center justify-end px-4">
  <div className="max-w-sm w-full text-center text-white bg-black/40 rounded-lg p-3">
    <h1 className="font-bold font-cormorant text-2xl leading-snug">
      The Beginning
    </h1>
    <p className="italic font-bold font-cormorant mt-3 text-sm leading-relaxed text-gray-200">
      Our story started in 2017 with Aphrodite’s Drape — a small design studio with a big dream: to make fashion deeply personal.
      We didn’t want to just follow trends. We wanted to listen to people. To design for brides stepping into their new life. For children on their first stage performance. For professionals who wore their uniforms with pride. For anyone who wanted clothes that felt like them.
      Every stitch carried care, every design told a story. And slowly, what began as a boutique grew into a trusted name in Chennai.
    </p>
    <button
      className="w-full mt-4 px-4 py-2 bg-yellow-500 text-white text-base rounded-full shadow-lg hover:bg-yellow-600 transition"
      onClick={handleBookNow}
    >
      Book Now
    </button>
  </div>
</div>

    </section>
  );
};

export default AboutHero;
