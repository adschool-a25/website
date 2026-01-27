import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GiSewingMachine, GiTrousers, GiKimono, GiAmpleDress, GiCorset } from 'react-icons/gi';
import { FaChild } from 'react-icons/fa';

const courses = [
    {
        id: 1,
        title: "Basic Fashion & Sewing",
        shortDesc: "Learn the essentials of sewing, drafting & machine handling",
        fullDesc: "Build strong foundational sewing skills with confidence in handling tools, measurements & finishing.",
        duration: "2 Weeks",
        timing: "2 hrs / day",
        icon: GiSewingMachine,
        syllabus: [
            "Introduction to sewing machine & tools",
            "Hand sewing basics & hook/eye finishing",
            "Paper stitching & fabric stitching",
            "Joining & fabric edge finishing",
            "Tape marking techniques",
            "Neck finishing & neckline types",
            "Measurement, ease & seam knowledge",
            "Taking body measurements correctly",
            "Basics of drafting & pin cushion stitching",
            "Skirt part basics"
        ]
    },
    {
        id: 2,
        title: "Kids’ Dress Making",
        shortDesc: "Design & stitch stylish kids’ outfits from scratch.",
        fullDesc: "Learn to create well-finished, custom kids’ garments with professional techniques.",
        duration: "2 Months",
        timing: "2.5 hrs / day",
        icon: FaChild,
        syllabus: [
            "A-Line / Circular / Umbrella dresses",
            "Gathered, Knife Pleated, Box Pleated dresses",
            "3-Tier Attached & Asymmetrical dresses",
            "Pattu Pavadai with belt",
            "Crop top with skirt set",
            "Dress with potla balls & neck finishing",
            "Finishing different types of necks.",
            "Measurement of Dart, Ease, Seam and Knotch",
            "Taking Correct Body Measurements",
            "Fabric Knowledge",
            "Basics About Drafting",
            "Pin Cushion Stitching",
            "8 Parts in Skirt"
        ]
    },
    {
        id: 3,
        title: "Kurti Making",
        shortDesc: "Master lining, darts & pattern finishing for kurtis.",
        fullDesc: "Gain the skill to create fitted, comfortable Kurtis for daily wear & occasions.",
        duration: "2 Months",
        timing: "2.5 hrs / day",
        icon: GiKimono,
        syllabus: [
            "Kurti with lining",
            "Kurti without lining",
            "Princess seam Kurti with dart",
            "Bust dart & flare Kurti",
            "Boat neck & Collar neck Kurti",
            "Yoke style Kurti",
            "Sleeveless Kurti with jacket",
            "Patchwork Kurti"
        ]
    },
    {
        id: 4,
        title: "Pant Patterns",
        shortDesc: "Learn multiple pant silhouettes with accurate fitting.",
        fullDesc: "Understand pattern drafting & construction for various contemporary bottoms.",
        duration: "2 Months",
        timing: "2.5 hrs / day",
        icon: GiTrousers,
        syllabus: [
            "Palazzo",
            "Straight Pant",
            "Pattiyala Pant",
            "Salwar & Shararas",
            "Dhoti Pant",
            "Harem Pant",
            "Bootcut Pant"
        ]
    },
    {
        id: 5,
        title: "Anarkali / Maxi Dress",
        shortDesc: "Create elegant full-length silhouettes with flair.",
        fullDesc: "Ability to construct flowy, structured occasion-wear with precision.",
        duration: "2 Months",
        timing: "2.5 hrs / day",
        icon: GiAmpleDress,
        syllabus: [
            "A-line & Gathered styles",
            "Knife & Box Pleated",
            "Full Circular & Panelled",
            "Sleeveless & Tire designs",
            "Layered & Cape models",
            "High-Low & Kaftan",
            "Wrap & Asymmetrical styles"
        ]
    },
    {
        id: 6,
        title: "Designer Blouses",
        shortDesc: "Learn modern blouse fits, finishes & necklines.",
        fullDesc: "Master contemporary blouse construction with clean finishing for bridal & festive wear.",
        duration: "2 Months",
        timing: "2.5 hrs / day",
        icon: GiCorset,
        syllabus: [
            "Normal 3-dart blouse",
            "Princess blouse",
            "V-neck / Boat-neck / High-neck",
            "Padded blouse & Patch-work blouses",
            "Sheer neck & Collar neck",
            "Halter neck & Keyhole blouse",
            "Backless blouse",
            "Belt blouse"
        ]
    }
];

const Card = ({ course, onOpen }) => (
    <div className="bg-white/80 backdrop-blur-sm p-5 md:p-8 rounded-xl shadow-lg border border-[#5a2d4b]/10 flex flex-col justify-between h-[340px] md:h-[400px] w-[340px] md:w-[400px] flex-shrink-0 cursor-pointer hover:scale-[1.02] transition-transform duration-300 relative overflow-hidden group" onClick={() => onOpen(course)}>
        <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-bold text-[#5a2d4b] mb-3 font-['Cormorant_Garamond'] leading-tight">{course.title}</h3>
            <div className="text-sm md:text-base text-[#5a2d4b] font-serif mb-2">
                <span className="font-bold">Duration:</span> {course.duration}
            </div>
            <p className="text-[#5a2d4b]/80 text-base md:text-xl leading-snug font-['Cormorant_Garamond'] mb-4 md:mb-6 line-clamp-3">
                {course.shortDesc}
            </p>
        </div>

        {/* Large Decorative Icon */}
        <div className="absolute -bottom-4 -right-4 text-[#5a2d4b]/10 transform -rotate-12 pointer-events-none transition-transform duration-300 group-hover:scale-110">
            <course.icon size={160} />
        </div>

        <button
            onClick={(e) => { e.stopPropagation(); onOpen(course); }}
            className="mt-3 md:mt-5 self-start bg-[#5a2d4b] text-white px-5 md:px-8 py-2 md:py-2.5 rounded-full font-['Cormorant_Garamond'] text-base md:text-xl hover:bg-[#4a243d] transition-colors relative z-10"
        >
            View More
        </button>
    </div>
);

const Modal = ({ course, onClose }) => {
    if (!course) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-[#f0eee0] w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden relative max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="p-8 md:p-10">
                    <button onClick={onClose} className="absolute top-4 right-4 md:top-6 md:right-6 text-[#5a2d4b] hover:text-red-500 text-3xl">
                        &times;
                    </button>
                    <h2 className="text-3xl md:text-5xl font-bold text-[#5a2d4b] mb-2 font-['Cormorant_Garamond'] pr-8">{course.title}</h2>

                    <div className="flex flex-col md:flex-row gap-2 md:gap-8 mb-6 text-[#5a2d4b] font-serif text-lg md:text-xl border-b border-[#5a2d4b]/20 pb-4">
                        <p><span className="font-bold">Duration:</span> {course.duration}</p>
                        <p><span className="font-bold">Course Days:</span> Monday to Saturday</p>
                        <p><span className="font-bold">Class Schedule:</span> {course.timing}</p>
                        
                    </div>

                    <div className="space-y-6 text-[#5a2d4b]">
                        {course.syllabus && (
                            <ul className="list-disc pl-5 space-y-2 font-['Cormorant_Garamond'] text-xl md:text-2xl leading-snug">
                                {course.syllabus.map((item, idx) => (
                                    <li key={idx}>{item}</li>
                                ))}
                            </ul>
                        )}

                        <div className="bg-white/50 p-4 rounded-lg mt-6">
                            <p className="text-lg md:text-xl font-['Cormorant_Garamond'] font-bold leading-relaxed italic">
                                "{course.fullDesc}"
                            </p>
                        </div>
                    </div>

                    <div className="mt-8 text-center">
                        <button
                            onClick={onClose}
                            className="bg-[#5a2d4b] text-white px-8 md:px-10 py-3 md:py-4 rounded-full font-['Cormorant_Garamond'] text-xl md:text-2xl hover:bg-[#4a243d] transition-colors"
                        >
                            Close
                        </button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

const ShortTermCourses = () => {
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Width calculations:
    // Mobile: Card Width (340) + Gap (24) = 364px
    // Desktop: Card Width (400) + Gap (24) = 424px
    const itemWidth = isMobile ? 364 : 424;

    // Single Row: All courses
    // We duplicate the list 3 times to ensure seamless looping and full screen coverage
    const allCourses = [...courses, ...courses, ...courses];
    const loopWidth = courses.length * itemWidth;

    return (
        <section className="py-16 bg-[#f0eee0] overflow-hidden relative">
            <div className="max-w-7xl mx-auto px-4 mb-12 text-center">
                <h2 className="text-4xl md:text-6xl font-bold text-[#5a2d4b] font-['Cormorant_Garamond'] mb-4">
                    Short Term Courses
                </h2>
                <p className="text-xl md:text-2xl text-[#5a2d4b]/80 font-['Cormorant_Garamond']">
                    Skill up quickly with our specialized intense programs
                </p>
            </div>

            <div className="flex flex-col gap-12 relative">

                {/* Single Row - Moving Left */}
                <div className="w-full relative overflow-hidden h-[380px] md:h-[460px] flex items-center">
                    {/* Gradient Masks */}
                    <div className="absolute top-0 left-0 w-8 md:w-20 h-full bg-gradient-to-r from-[#f0eee0] to-transparent z-10 pointer-events-none"></div>
                    <div className="absolute top-0 right-0 w-8 md:w-20 h-full bg-gradient-to-l from-[#f0eee0] to-transparent z-10 pointer-events-none"></div>

                    <motion.div
                        className="flex gap-6 pl-4"
                        animate={{ x: [-loopWidth, 0] }}
                        transition={{
                            duration: 40, // Slower speed for better readability of single row
                            repeat: Infinity,
                            ease: "linear",
                            repeatType: "loop"
                        }}
                    >
                        {allCourses.map((course, idx) => (
                            <Card key={`course-${course.id}-${idx}`} course={course} onOpen={setSelectedCourse} />
                        ))}
                    </motion.div>
                </div>
            </div>

            <AnimatePresence>
                {selectedCourse && (
                    <Modal course={selectedCourse} onClose={() => setSelectedCourse(null)} />
                )}
            </AnimatePresence>
        </section>
    );
};

export default ShortTermCourses;
