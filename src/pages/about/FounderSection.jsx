import React, { useState } from "react";

export default function FounderSection() {
  const [showMore, setShowMore] = useState(false);

  return (
    <section className="relative w-full bg-[#f0eee0] font-['Cormorant_Garamond'] overflow-x-hidden">

      {/* DESKTOP IMAGE (CENTERED) */}
      <div className="hidden md:flex justify-center w-full">
        <img
          src="/meet founder web .webp"
          alt="Founder portrait"
          className="w-[1920px] h-[1080px] object-cover"
        />
      </div>

      {/* MOBILE IMAGE (SEPARATE IMAGE) */}
      <div className="block md:hidden w-full">
        <img
          src="/meet founder mobile.webp" // <-- replace with your mobile image path
          alt="Founder portrait mobile"
          className="w-full h-auto object-cover"
        />
      </div>

      {/* TEXT CENTERED */}
      <div className="text-[#5a2d4b] max-w-4xl mx-auto px-4 md:px-0 mt-10">

        <div className="space-y-6 text-base text-xl md:text-3xl leading-7 md:leading-8 text-center">

          <p>Behind every stitch and sketch at <span className="font-bold">Aphrodite’s Drape</span> is the vision of <br/>Ms. Shanmuga Priya.</p>

          <p>
            Her love for fashion began long before <span className="font-bold">Aphrodite’s Drape</span> was born. With over 25
            years of experience in the industry, she has explored fashion from every angle —
            as a designer, a teacher, a stylist, and a mentor. What ties all these roles
            together is her belief that fashion is not just about clothing, but about confidence and identity.
          </p>

          <p>
            She spent years heading the <span className="font-bold">Department of Fashion Design</span> at a reputed college,
            where she shaped young talents into budding designers. She has also built
            educational institutions from the ground up, blending Indian and international
            curriculum with the same care she puts into her designs.
          </p>

          {showMore && (
            <>
              {/* <p>
                Her creativity found its way into cinema and celebrity styling too — where her
                costumes and looks brought characters to life on screen and stars to life on the red carpet.
              </p> */}
              <p>
                But if there’s one thing that defines her, it is her passion for people. As the
                <span className="font-bold"> Director of We Wonder Women – Chennai</span>, she works to empower women
                entrepreneurs. Through CSR sessions and grooming workshops, she continues to
                mentor, encourage, and uplift — ensuring that her journey in fashion also lights
                the path for others.
              </p>
              <p>
                Today, under her leadership, <span className="font-bold">Aphrodite’s Drape</span> has grown into a brand that
                blends artistry with purpose. Every creation that leaves our studio carries her
                touch: a mix of creativity, compassion, and conviction.
              </p>
              <p>
                For <span className="font-bold">Ms. Shanmuga Priya</span>, fashion isn’t just what you wear. It is a way to express
                who you are, and a way to inspire who you can become.
                <span
                  onClick={() => setShowMore(false)}
                  className="text-[#5a2d4b] font-extrabold ml-2 cursor-pointer hover:underline"
                >
                  Read Less
                </span>
              </p>
            </>
          )}

          {!showMore && (
            <p>
              For Ms. Shanmugapriya, fashion isn’t just what you wear. It is a way to express
              who you are, and a way to inspire who you can become.
              <span
                onClick={() => setShowMore(true)}
                className="text-[#5a2d4b] font-extrabold ml-2 cursor-pointer hover:underline"
              >
                Read More
              </span>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
