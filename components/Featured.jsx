"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";

/* ================= CONTENT ================= */
const SLIDES = [
  {
    leftTitle: "AI-powered recommendations help you focus on weaker areas.",
    leftPoints: [
      "2× faster project turnaround.",
      "30% fewer manual tasks.",
      "100% data transparency.",
    ],
    rightTitle: "Overall Performance",
    rightDescription: "Track your performance across subjects.",
    percentage: "79%",
    screen: "/assets/screen1.png",
  },
  {
    leftTitle: "Smart analytics track your progress in real-time.",
    leftPoints: [
      "Detailed insights.",
      "Subject-wise breakdown.",
      "Attempt analysis.",
    ],
    rightTitle: "Analytics Dashboard",
    rightDescription: "Instant feedback with detailed analytics.",
    percentage: "92%",
    screen: "/assets/screen2.png",
  },
  {
    leftTitle: "Personalized study plans adapt to you.",
    leftPoints: [
      "Custom roadmaps.",
      "Adaptive difficulty.",
      "Milestone tracking.",
    ],
    rightTitle: "Study Plan Progress",
    rightDescription: "Your study plan evolves with performance.",
    percentage: "85%",
    screen: "/assets/screen3.png",
  },
];

export default function Featured() {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  /* ================= SCROLL DETECTION ================= */
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const scrollPosition = window.scrollY;
      const elementTop = rect.top + scrollPosition;
      const elementScrollPosition = scrollPosition - elementTop;
      
      // Calculate which slide should be active based on scroll position
      const slideHeight = windowHeight;
      const slideIndex = Math.floor(elementScrollPosition / slideHeight);
      
      setActiveIndex(Math.min(Math.max(slideIndex, 0), SLIDES.length - 1));
    };

    window.addEventListener("scroll", onScroll);
    onScroll(); // Initial check
    
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const currentSlide = SLIDES[activeIndex];

  return (
    <div 
      ref={containerRef}
      className="relative h-[300vh]"
    >
      {/* FIXED BACKGROUND */}
      <div className="fixed inset-0 -z-10">
        <Image
          src="/assets/yellow.png"
          alt="Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* STICKY SECTION */}
      <section className="sticky top-0 h-screen flex items-center">
        <div className="max-w-[1200px] mx-auto px-4 w-full text-white">
          {/* HEADER */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold">
              Prepare smarter with
              <span className="block bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                intelligent features
              </span>
            </h2>
          </div>

          {/* GRID */}
          <div className="grid lg:grid-cols-3 gap-10 items-center">
            {/* LEFT CONTENT */}
            <motion.div
              key={`left-${activeIndex}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-4 text-center lg:text-left"
            >
              <h3 className="text-xl font-bold">{currentSlide.leftTitle}</h3>
              <ul className="space-y-2">
                {currentSlide.leftPoints.map((p, j) => (
                  <li key={j} className="flex gap-2 justify-center lg:justify-start">
                    <Check size={14} className="text-purple-400" />
                    {p}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* PHONE (FIXED POSITION, CHANGING IMAGE) */}
            <div className="flex justify-center">
              <div className="relative w-[220px] sm:w-[260px] h-[440px] sm:h-[520px]">
                {/* iPhone Mockup */}
                <Image
                  src="/assets/iphone.png"
                  alt="Phone"
                  fill
                  className="object-contain z-20 pointer-events-none"
                />
                
                {/* Screen Content */}
                <motion.div
                  key={`screen-${activeIndex}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className="
                    absolute
                    top-[5%]
                    left-[6%]
                    w-[88%]
                    h-[90%]
                    rounded-[36px]
                    overflow-hidden
                    z-10
                    bg-white
                  "
                >
                  <Image
                    src={currentSlide.screen}
                    alt={`Screen ${activeIndex + 1}`}
                    fill
                    className="object-cover" 
                    sizes="(max-width: 640px) 220px, 260px"
                  />
                </motion.div>
              </div>
            </div>

            {/* RIGHT CONTENT */}
            <motion.div
              key={`right-${activeIndex}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-4 text-center lg:text-left"
            >
              <h3 className="text-xl font-bold">{currentSlide.rightTitle}</h3>
              <p className="text-white/80">{currentSlide.rightDescription}</p>
              <div className="text-3xl font-bold text-purple-400">
                {currentSlide.percentage}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SPACER SECTIONS FOR SCROLLING */}
      {SLIDES.map((_, index) => (
        <div 
          key={`spacer-${index}`}
          className="h-screen"
        />
      ))}
    </div>
  );
}