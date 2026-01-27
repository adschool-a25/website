import React from 'react';

const images = [
  { src: './8.webp', title: '' },
  { src: './10.webp', title: '' },
  { src: './3.webp', title: '' },
  { src: './11.webp', title: '' },
];

const Galary = () => {
  return (
    <section className="relative bg-[#f0eee0] py-15 px-6 overflow-hidden pb-10">
      
      <h2 className="text-5xl mt-20 sm:text-7xl font-extrabold font-cormorant text-center text-[#5b2a59] mb-16">
        Gallery
      </h2>
      {/* Responsive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 justify-center">
        {images.map((img, index) => (
          <div
            key={index}
            className="relative overflow-hidden rounded-xl cursor-pointer transform transition duration-500 hover:scale-105 hover:-rotate-1 hover:shadow-2xl aspect-square max-w-xs mx-auto"
          >
            <img
              src={img.src}
              alt={img.title}
              className="w-full h-full object-cover"
            />
            {/* Overlay effect */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 hover:opacity-70 transition-opacity duration-300 flex items-end p-4">
              <p className="text-white font-bold text-lg sm:text-xl">
                {img.title}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Galary;
