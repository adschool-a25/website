import React from "react";

const KidsImagesSection = () => {
  const DATA = [
    {
      img: "/motorskills.webp",
      heading: "Motor Skills",
      text:
        "Through simple, guided actions like threading, cutting, and stitching, children naturally develop steadier hand movements, better coordination, and gentle control of their fingers and hands."
    },
    {
      img: "/cognitiveskills.webp",
      heading: "Cognitive Skills",
      text:
        "Following steps, planning small tasks, and finishing their own pieces helps strengthen focus, memory, sequencing, and creative problem-solving — one small success at a time."
    },
    {
      img: "/socialskills.webp",
      heading: "Social Skills",
      text:
        "Working alongside others teaches sharing, waiting, communicating, and participating. Group activities create safe moments of connection, without pressure or comparison."
    },
    {
      img: "/emotionalskills.webp",
      heading: "Emotional Skills",
      text:
        "Every completed design, every “I did it,” builds self-worth. Children learn patience, confidence, and help children to emote their feelings."
    },
    {
      img: "/SS 1.webp",
      heading: "Sensory Skills",
      text:
        "Soft, textured, colourful materials help children understand how the world feels. This gentle sensory play supports awareness, comfort, and ease with touch and texture."
    },
    {
      img: "/PVS.webp",
      heading: "Pre-Vocational Skills",
      text:
        "By learning to start, continue, and complete a task, children begin to understand responsibility, time awareness, and independence — skills that support their future growth."
    },
  ];

  return (
    <section className="w-full bg-[#f0eee0] py-16 px-4 md:px-10 font-['Cormorant_Garamond']">
      <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#5a2d4b] text-center max-w-5xl mx-auto mb-14 leading-tight">
        What Children Grow Into Through This Program
      </h2>

      <p className="text-xl sm:text-2xl md:text-3xl lg:text-3xl lg:mr-20 text-[#5a2d4b] text-center mx-auto mb-10 mt-[55px] leading-relaxed">
        Fashion becomes the medium — but the learning goes far beyond the craft.<br />
        As children explore fabric, colour, and creation in their own rhythm, they begin to build skills that support them in everyday life.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {DATA.map((item, i) => (
          <div
            key={i}
            className="group bg-transparent flex flex-col items-center text-center transition-transform duration-300 md:hover:scale-105 md:hover:shadow-lg rounded-xl"
          >
            <img
              src={item.img}
              alt={item.heading}
              className="w-64 h-64 md:w-60 md:h-60"
            />

            <div className="mt-5 px-3">
              <h3 className="text-4xl text-[#5a2d4b] transition-all duration-300 md:group-hover:font-bold">
                {item.heading}
              </h3>
              <p className="text-[#5a2d4b] mt-2 text-base text-xl md:text-2xl leading-relaxed">
                {item.text}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default KidsImagesSection;
