"use client";

import { motion } from "framer-motion";
import Image from "next/image";

/* =========================
   FEATURE CARD
========================= */
const FeatureCard = ({ icon, label, bg, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -4 }}
      className={`relative aspect-square ${bg} flex flex-col items-center justify-center`}
    >
      {/* Icon */}
      <div className="relative w-20 h-20 mb-6">
        <Image src={icon} alt={label} fill className="object-contain" />
      </div>

      {/* Label */}
      <h3 className="text-base font-medium text-gray-900 text-center">
        {label}
      </h3>
    </motion.div>
  );
};

/* =========================
   MAIN SECTION
========================= */
export default function Platform() {
  const features = [
    { label: "Study Materials", icon: "/icons/Folder.png" },
    { label: "Video Learning", icon: "/icons/Play.png" },
    { label: "Mock Test", icon: "/icons/Edit.png" },
    { label: "Downloads", icon: "/icons/Arrow.png" },
    { label: "Current Affairs", icon: "/icons/Info.png" },
    { label: "Job News", icon: "/icons/Lock.png" },
    { label: "Community Support", icon: "/icons/Profiles.png" },
    { label: "Bookmarks", icon: "/icons/Bookmark.png" },
  ];

  // 👇 EXACT BACKGROUND ORDER
  const bgPattern = [
    "bg-[#FFB672]/10",
    "bg-white",
    "bg-[#FFB672]/10",
    "bg-white",
    "bg-white",
    "bg-[#FFB672]/10",
    "bg-white",
    "bg-[#FFB672]/10",
  ];

  return (
    <section className="relative py-20 px-4 bg-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-gray-200 bg-white shadow-sm">
             <Image src="/icons/bluerectangle.png" alt="" width={14} height={14} />
                         <span className="text-sm font-medium">KEY SERVICES</span>
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              All-in-one preparation <br /> platform
            </h2>

            <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
              From study materials and video learning to mock tests, current affairs,
              job alerts, and community support, Getair1 simplifies your entire
              preparation journey.
            </p>
          </motion.div>

          {/* RIGHT GRID */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-[1px] bg-gray-100">
            {features.map((item, index) => (
              <FeatureCard
                key={index}
                icon={item.icon}
                label={item.label}
                bg={bgPattern[index]}
                delay={index * 0.08}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
