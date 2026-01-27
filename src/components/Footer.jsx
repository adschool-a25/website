import React from "react";
import { useState, useEffect } from "react";
import { MapPin, Phone, Mail, Instagram, Facebook, Youtube, Globe } from "lucide-react";
import { Link } from "react-router-dom";

// Logo filenames (adjust if needed)
const LOGO = "/new_logo.png";
const DRAPE_LOGO = "drapensilk.jpg";

export default function Footer() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <footer className="w-full bg-[#5a2d4b] text-[#f0eee0] px-6 pt-8 font-poppins overflow-x-hidden">
      {isMobile ? (
        // ------------------------ MOBILE FOOTER ------------------------
        <div className="flex flex-col items-center gap-6 w-full">
          {/* Centered Logos */}
          <div className="w-full flex flex-col items-center mb-2">
            <a href="https://www.aphroditesdrape.in/" target="_blank" rel="noopener noreferrer" className="mb-4">
              <img src={LOGO} alt="Logo" className="w-64 h-auto" />
            </a>
            <a href="https://www.drapensilk.com/" target="_blank" rel="noopener noreferrer">
              <img src={DRAPE_LOGO} alt="drapen Logo" className="w-64 h-auto" />
            </a>
          </div>

          {/* Description */}
          <p className="text-[17px] text-center leading-7 px-2 text-[#f0eee0]">
            AD School of Fashion is a creative space where anyone from school
            students to working professionals can learn the art and craft of
            fashion. As a proud unit of Aphrodite’s Drape, we teach skills, spark
            ideas, and celebrate everyone who loves fashion. AD-School of Fashion is for everyone—aspiring designers, entrepreneurs, or simply those who love style. With us, fashion is not just taught; it is lived, experienced, and celebrated.
          </p>

          {/* Address & Contact */}
          <div className="flex flex-col gap-2 w-full px-4 text-[#f0eee0]">
            <h3 className="font-extrabold uppercase text-[18px] mb-2 tracking-wide block mx-auto text-center">Address</h3>

            <p>
              <MapPin size={18} className="inline text-[#f0eee0]" /> 5/542, Rajiv Gandhi Salai, Burma Colony, OMR, Perungudi, Chennai, Tamil Nadu 600096
            </p>
            <p>
              <Phone size={18} className="inline text-[#f0eee0]" /> 9087107878
            </p>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <Mail size={18} className="text-[#f0eee0]" />
                <a href="mailto:adsoft78@gmail.com" className="text-[#f0eee0] hover:underline">
                  adsof78@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={18} className="text-[#f0eee0]" />
                <a href="mailto:aphroditesdrape@gmail.com" className="text-[#f0eee0] hover:underline">
                  aphroditesdrape@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <h3 className="font-extrabold uppercase text-[18px] mt-3 mb-3 tracking-wide text-center">Quick Links</h3>
          <div className="w-full flex justify-center  text-[17px] font-medium text-[#f0eee0]">
            <Link to="/" className="text-[#f0eee0] hover:underline">Home</Link>
            <span>|</span>
            <Link to="/courses" className="text-[#f0eee0] hover:underline">Courses</Link>
            <span>|</span>
            <Link to="/about" className="text-[#f0eee0] hover:underline">About</Link>
            <span>|</span>
            <Link to="/contact" className="text-[#f0eee0] hover:underline mb-2">Contact</Link>
            <span>|</span>
            <Link to="/kids" className="text-[#f0eee0] hover:underline mb-2">Kids</Link>
          </div>



          {/* Social Icons */}
          <div className="flex gap-6 justify-center mt-3 px-2">
            <a href="https://www.aphroditesdrape.in/" target="_blank" rel="noopener noreferrer"><Globe size={24} className="text-[#f0eee0]" /></a>
            <a href="https://www.youtube.com/@drapensilk" target="_blank" rel="noopener noreferrer"><Youtube size={24} className="text-[#f0eee0]" /></a>
            <a href="https://www.facebook.com/aphrodites.drape" target="_blank" rel="noopener noreferrer"><Facebook size={24} className="text-[#f0eee0]" /></a>
            <a href="https://www.instagram.com/aphrodites_drape/?igsh=MXI2YzZwNHIxNDNiNg%3D%3D#" target="_blank" rel="noopener noreferrer"><Instagram size={24} className="text-[#f0eee0]" /></a>
          </div>

          {/* Map */}
          <div className="flex flex-col items-center w-full mt-3">
            <h3 className="font-extrabold uppercase text-[18px] mb-1 tracking-wide">Location</h3>
            <iframe
              title="AD School of Fashion Location"
              src="https://www.google.com/maps?q=AD+School+Of+Fashion+Chennai&output=embed"
              width="300"
              height="180"
              style={{ border: "0", borderRadius: "12px" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-[90vw] max-w-[320px] h-[180px]"
            ></iframe>
          </div>

          {/* Copyright */}
          <div className="w-full border-t border-[#d1b4c7] mt-6 py-4 bg-[#5a2d4b] text-center text-[#f0eee0] text-sm font-medium">
            © 2025 AD School of Fashion. Designed & Developed by <a href="https://sparktechdm.com/" className="text-[#f0eee0] underline">SparkTech Digital Marketing</a>.
          </div>
        </div>
      ) : (
        // ------------------------ DESKTOP FOOTER ------------------------
        <div className="w-full bg-[#5a2d4b] text-[#f0eee0] px-0 pb-0 pt-6 font-poppins overflow-x-hidden">
          {/* --- Logos Row --- */}
          <div className="w-full flex flex-row justify-center items-center gap-16 mb-7">
            <a href="https://www.aphroditesdrape.in/" target="_blank" rel="noopener noreferrer">
              <img src={LOGO} alt="Logo" className="w-64 h-auto" />
            </a>
            <a href="https://www.drapensilk.com/" target="_blank" rel="noopener noreferrer">
              <img src={DRAPE_LOGO} alt="drapen Logo" className="w-64 h-auto" />
            </a>
          </div>
          {/* Social Icons - Bottom Center */}
          <div className="flex gap-7 justify-center items-center my-5">
            <a href="https://www.aphroditesdrape.in/" target="_blank" rel="noopener noreferrer">
              <Globe size={28} className="text-[#f0eee0]" />
            </a>
            <a href="https://www.youtube.com/@drapensilk" target="_blank" rel="noopener noreferrer">
              <Youtube size={28} className="text-[#f0eee0]" />
            </a>
            <a href="https://www.facebook.com/aphrodites.drape" target="_blank" rel="noopener noreferrer">
              <Facebook size={28} className="text-[#f0eee0]" />
            </a>
            <a href="https://www.instagram.com/aphrodites_drape/?igsh=MXI2YzZwNHIxNDNiNg%3D%3D#" target="_blank" rel="noopener noreferrer">
              <Instagram size={28} className="text-[#f0eee0]" />
            </a>
          </div>
          {/* --- Description --- */}
          <div className="max-w-5xl mx-auto text-[18px] lg:text-[20px] leading-8 text-center mb-8">
            AD School of Fashion is a creative space where anyone from school students to working professionals can learn the art and craft of fashion. As a proud unit of Aphrodite’s Drape, we teach skills, spark ideas, and celebrate everyone who loves fashion. AD-School of Fashion is for everyone—aspiring designers, entrepreneurs, or simply those who love style. With us, fashion is not just taught; it is lived, experienced, and celebrated.
          </div>
          {/* --- Three Column Section --- */}
          <div className="w-full flex flex-row justify-center items-start gap-16 px-10 pb-4">
            {/* Address */}
            <div className="flex-1 max-w-xs pl-2">
              <h3 className="font-extrabold uppercase text-[19px] mb-4 tracking-wider">ADDRESS</h3>
              <p className="mb-2"><MapPin className="inline mr-1" size={21} /> 5/542, Rajiv Gandhi Salai, Burma Colony, OMR, Perungudi, Chennai, Tamil Nadu 600096</p>
              <p className="mb-2"><Phone className="inline mr-1" size={21} /> 9087107878</p>
              <p className="flex items-center mb-2"><Mail className="mr-2" size={21} /> adsof78@gmail.com</p>
              <p className="flex items-center"><Mail className="mr-2" size={21} /> aphroditesdrape@gmail.com</p>
            </div>
            {/* Quick Links */}
            <div className="flex-1 max-w-xs ">
              <h3 className="font-extrabold uppercase text-[19px] mb-4 text-center tracking-wider">QUICK LINKS</h3>
              <ul className="space-y-2 text-center md:gap-9">
                <li><Link to="/" className="text-[#f0eee0] hover:underline pb-2">Home</Link></li>
                <li><Link to="/courses" className="text-[#f0eee0] hover:underline mb-2">Course</Link></li>
                <li><Link to="/about" className="text-[#f0eee0] hover:underline mb-2">About</Link></li>
                <li><Link to="/contact" className="text-[#f0eee0] hover:underline mb-2">Contact</Link></li>
                <li><Link to="/kids" className="text-[#f0eee0] hover:underline mb-2">Kids</Link></li>
              </ul>
            </div>
            {/* Location */}
            <div className="flex-1 max-w-xs flex flex-col items-center">
              <h3 className="font-extrabold uppercase text-[19px] mb-4 tracking-wider">LOCATION</h3>
              <iframe
                title="AD School of Fashion Location"
                src="https://www.google.com/maps?q=AD+School+Of+Fashion+Chennai&output=embed"
                width="320"
                height="200"
                style={{ border: "0", borderRadius: "12px" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full max-w-[320px] h-[200px]"
              ></iframe>

            </div>
          </div>
          {/* --- Copyright --- */}
          <div className="w-full border-t border-[#d1b4c7] mt-8 py-4 bg-[#5a2d4b] text-center text-[#f0eee0] text-sm md:text-base font-medium">
            © 2025 AD School of Fashion. Designed & Developed by <a href="https://sparktechdm.com/" className="text-[#f0eee0] hover:underline ">SparkTech Digital Marketing</a>.
          </div>
        </div>
      )}
    </footer>
  );
}
