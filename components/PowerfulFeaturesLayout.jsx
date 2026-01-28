"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function PowerfulFeaturesLayout() {
  return (
    <section className="w-full bg-white py-12 sm:py-16">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* ✅ TOP TEXT SECTION */}
        <div className="text-center mb-10 sm:mb-14">
          {/* Small Tag */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#E6E6E6] bg-white shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#363DFE]" />
            <p className="text-[12px] sm:text-[13px] font-semibold tracking-wide text-gray-800">
              POWERFUL FEATURES
            </p>
          </div>

          {/* Title */}
          <h2 className="mt-5 text-[28px] sm:text-[38px] lg:text-[48px] font-extrabold text-[#0B1025] leading-tight">
            Perks That Power Your Our Application
          </h2>

          {/* Subtitle */}
          <p className="mt-4 text-[14px] sm:text-[16px] text-gray-500 max-w-3xl mx-auto leading-relaxed">
            Our app comes with super-cool features that make competitive study
            simple and engaging.
          </p>
        </div>

        {/* ✅ GRID LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_520px_1fr] gap-6 lg:gap-10 items-stretch">
          {/* ✅ LEFT SIDE (2 IMAGES) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
            <BlueImageCard src="/images/lefttop.png" alt="Left Top" />
            <BlueImageCard
              src="/images/leftbottom.png"
              alt="Left Bottom"
            />
          </div>

          {/* ✅ CENTER BIG IMAGE */}
          <CenterBigCard src="/images/center.png" alt="Center Big" />

          {/* ✅ RIGHT SIDE (2 IMAGES) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
            <BlueImageCard
              src="/images/righttop.png"
              alt="Right Top"
            />
            <BlueImageCard
              src="/images/rightbottom.png"
              alt="Right Bottom"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================
   ✅ SMALL BLUE IMAGE CARD
========================= */
function BlueImageCard({ src, alt }) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ duration: 0.25 }}
      className="
        relative overflow-hidden
        rounded-[26px]
        border border-gray-200
        bg-white
        shadow-[0px_16px_50px_rgba(0,0,0,0.10)]
        min-h-[210px] sm:min-h-[240px]
      "
    >
      <Image src={src} alt={alt} fill className="object-cover" />
    </motion.div>
  );
}

/* =========================
   ✅ CENTER BIG IMAGE CARD
========================= */
function CenterBigCard({ src, alt }) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ duration: 0.25 }}
      className="
        relative overflow-hidden
        rounded-[30px]
        border border-gray-200
        bg-white
        shadow-[0px_22px_75px_rgba(0,0,0,0.12)]
        min-h-[420px] sm:min-h-[520px] lg:min-h-[560px]
      "
    >
      <Image src={src} alt={alt} fill className="object-cover" />
    </motion.div>
  );
}
