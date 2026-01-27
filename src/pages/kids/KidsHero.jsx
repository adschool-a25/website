import react from "react";

const KidsHero = () => {
  return (
    <section className="relative w-full min-h-screen bg-[#f0eee0] overflow-hidden pt-20 md:pt-20">

      {/* Desktop Image */}
      <img
        src="/kidsheroweb.webp"
        alt="About Hero"
        className="hidden md:block w-full max-w-[90vw] mx-auto h-auto object-cover"
        style={{ zIndex: 1 }}
      />

      {/* Desktop Paragraph */}
      <p className="hidden md:block mt-8 text-xl sm:text-2xl md:text-3xl lg:text-4xl text-[#5a2d4b] text-center max-w-4xl mx-auto font-['Cormorant_Garamond'] leading-relaxed px-6">
       Our <span className="font-bold">Special Kids Curriculum</span> was born from that belief.<br/>
It’s a space where children with diverse learning abilities can explore the joy of fashion — not through competition, but through compassion. Here, learning happens at their pace, in their way, through textures, colours, and laughter.
   </p>

      {/* Mobile Image */}
      <img
        src="/kidsheromobile.webp"
        alt="About Hero"
        className="block md:hidden w-[900px] h-[600px]"
      />

      {/* Mobile Paragraph */}
      <p className="block md:hidden mt-8 text-xl sm:text-2xl md:text-3xl lg:text-4xl text-[#5a2d4b] text-center max-w-2xl font-['Cormorant_Garamond'] leading-relaxed mx-auto px-4">
      Our <span className="font-bold">Special Kids Curriculum</span> was born from that belief.<br/>
It’s a space where children with diverse learning abilities can explore the joy of fashion — not through competition, but through compassion. Here, learning happens at their pace, in their way, through textures, colours, and laughter.
      </p>
    </section>
  );
};

export default KidsHero;
