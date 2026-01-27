import react from "react";

const Curriculum = () => {
    return (
      <section className="relative bg-[#f0eee0] py-5 overflow-hidden">

  {/* --- SMUDGE BACKGROUND --- */}
  <img
    src="/circ smug effects.webp"   
    alt="bg smudge"
    className="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none"
  />

  {/* --- CONTENT INSIDE RELATIVE CONTAINER --- */}
  <div className="relative">

    {/* <h2 className="text-7xl font-extrabold font-cormorant md:text-7xl text-center text-[#5b2a59] mb-16">
      Curriculum
    </h2> */}

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-16 w-full px-6">

      {/* 1 */}
      <div className="flex flex-col items-center text-center">
        <img src='./cur1.webp'
             className="w-[400px] sm:w-[350px] mb-4 object-contain rounded-2xl transition-transform duration-500 hover:scale-105" />
        <p className="italic font-bold font-cormorant md:text-3xl text-2xl text-[#5b2a59]">
          Color Theory & Design Concepts
        </p>
        <p className="font-medium font-cormorant md:text-3xl text-xl text-[#5b2a59] mt-3">
        introducing fundamentals of fashion design in a playful, accessible way 
        </p>
      </div>

      {/* 2 */}
      <div className="flex flex-col items-center text-center">
        <img src='./cur2.webp'
             className="w-[400px] sm:w-[350px] mb-4 object-contain rounded-2xl transition-transform duration-500 hover:scale-105" />
        <p className="italic font-bold font-cormorant md:text-3xl text-2xl text-[#5b2a59]">
          Basic Sewing & Tailoring Skills
        </p>
         <p className="font-medium font-cormorant md:text-3xl text-xl text-[#5b2a59] mt-3">
         simple, structured exercises to build dexterity and confidence

        </p>
      </div>

      {/* 3 */}
      <div className="flex flex-col items-center text-center">
        <img src='./cur3.webp'
             className="w-[400px] sm:w-[350px] mb-4 object-contain rounded-2xl transition-transform duration-500 hover:scale-105" />
        <p className="italic font-bold font-cormorant md:text-3xl text-2xl text-[#5b2a59]">
          Surface Embellishment & Fabric Art
        </p>
         <p className="font-medium font-cormorant md:text-3xl text-xl text-[#5b2a59] mt-3">
         fun and creative projects that enhance fine motor skills
        </p>
      </div>

      {/* 4 */}
      <div className="flex flex-col items-center text-center">
        <img src='./cur4.webp'
             className="w-[400px] sm:w-[350px] mb-4 object-contain rounded-2xl transition-transform duration-500 hover:scale-105" />
        <p className="italic font-bold font-cormorant md:text-3xl text-2xl text-[#5b2a59]">
          Pattern Making & Garment Construction
        </p>
         <p className="font-medium font-cormorant md:text-3xl text-xl text-[#5b2a59] mt-3">
        step-by-step learning suited to individual pace
        </p>
      </div>

    </div>

  </div>
</section>




    );
};

export default Curriculum;
