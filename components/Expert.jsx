"use client";

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

/* =========================
   MENTOR CARD
========================= */
const MentorCard = ({ mentor, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -6 }}
      className="flex flex-col items-center text-center"
    >
      {/* Avatar */}
      <div className="relative w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden border-[3px] border-white mb-3">
        <Image
          src={mentor.image}
          alt={mentor.name}
          fill
          className="object-cover"
        />
      </div>

      {/* Name */}
      <h4 className="text-white text-sm font-medium mb-2">
        {mentor.name}
      </h4>

      {/* Company Pills */}
      <div className="bg-white rounded-md px-3 py-1.5 flex items-center gap-2 shadow">
        {mentor.companies.map((logo, idx) => (
          <Image
            key={idx}
            src={logo}
            alt="company"
            width={70}
            height={30}
            className="object-contain"
          />
        ))}
      </div>
    </motion.div>
  );
};

/* =========================
   MAIN SECTION
========================= */
export default function Expert() {
  const [page, setPage] = useState(0);

  const mentors = [
    {
      name: "Shourya Kaushik",
      image: "/assets/avatar1.png",
      companies: ["/assets/company1.png"],
    },
    {
      name: "Siddhant Soni",
      image: "/assets/avatar2.png",
      companies: ["/assets/company2.png"],
    },
    {
      name: "Siddhart",
      image: "/assets/avatar3.png",
      companies: ["/assets/company3.png"],
    },
    {
      name: "Rohit Sharma",
      image: "/assets/avatar4.png",
      companies: ["/assets/company4.png"],
    },
    {
      name: "Shourya Kaushik",
      image: "/assets/avatar3.png",
      companies: ["/assets/company1.png"],
    },
    {
      name: "Siddhant Soni",
      image: "/assets/avatar4.png",
      companies: ["/assets/company2.png"],
    },
    {
      name: "Siddhart",
      image: "/assets/avatar1.png",
      companies: ["/assets/company3.png"],
    },
    {
      name: "Rohit Sharma",
      image: "/assets/avatar2.png",
      companies: ["/assets/company4.png"],
    },
  ];

  const perPage = 8;
  const totalPages = Math.ceil(mentors.length / perPage);

  return (
    <section
      className="relative py-24 px-4 overflow-hidden"
      style={{
        backgroundImage: "url('/assets/herobgdark.png')", // 🔥 CHANGE BG HERE
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 " />

      {/* Grid Overlay */}
      <div className="" />

      <div className="relative max-w-[1400px] mx-auto grid lg:grid-cols-2 gap-16 items-center z-10">

        {/* LEFT CONTENT */}
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white rounded">
           <Image src="/icons/bluerectangle.png" alt="" width={14} height={14} />
                       <span className="text-sm font-medium">KEY SERVICES</span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Elevate your preparation <br />
            <span className=" text-white bg-clip-text text-transparent">
              with expert mentors
            </span>
          </h2>

          <p className="text-gray-300 text-lg max-w-lg">
            You don’t have to prepare alone or rely on guesswork.
          </p>

          <p className="text-gray-400 max-w-lg">
            Get practical strategies, personalized guidance, and real-world exam
            insights — all designed to help you prepare with clarity and confidence.
          </p>
        </div>

        {/* RIGHT GRID */}
        <div className="relative">
          {/* Arrows */}
          <button
            onClick={() => setPage((p) => (p - 1 + totalPages) % totalPages)}
            className="hidden md:flex absolute left-[-60px] top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-white/30 bg-white/10 backdrop-blur text-white items-center justify-center"
          >
            <ChevronLeft size={22} />
          </button>

          <button
            onClick={() => setPage((p) => (p + 1) % totalPages)}
            className="hidden md:flex absolute right-[-60px] top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-white/30 bg-white/10 backdrop-blur text-white items-center justify-center"
          >
            <ChevronRight size={22} />
          </button>

          {/* Mentor Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {mentors
              .slice(page * perPage, page * perPage + perPage)
              .map((mentor, i) => (
                <MentorCard
                  key={i}
                  mentor={mentor}
                  delay={i * 0.05}
                />
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
