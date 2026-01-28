"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  Video,
  Sparkles,
  FileText,
  Laptop,
  Users,
  MessageCircle,
  Heart,
} from "lucide-react";

/* =========================
   MAIN SECTION
========================= */
export default function PowerfulFeaturesLayout() {
  return (
    <section className="w-full bg-white py-14 sm:py-20">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">

        {/* ===== HEADER ===== */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 bg-white shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#363DFE]" />
            <p className="text-xs font-semibold tracking-wide text-gray-800">
              POWERFUL FEATURES
            </p>
          </div>

          <h2 className="mt-5 text-[28px] sm:text-[40px] font-extrabold text-[#0B1025]">
            Perks That Power Your Application
          </h2>

          <p className="mt-4 text-gray-500 max-w-3xl mx-auto">
            Everything you need for structured, focused, and smart preparation.
          </p>
        </div>

        {/* ===== GRID ===== */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            show: {
              transition: { staggerChildren: 0.12 },
            },
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-gray-200 rounded-2xl overflow-hidden"
        >
          {features.map((item, i) => (
            <FeatureCard key={i} {...item} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* =========================
   FEATURE CARD
========================= */
function FeatureCard({ icon: Icon, title, desc }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0 },
      }}
      whileHover={{
        y: -6,
        boxShadow: "0px 25px 60px rgba(54,61,254,0.18)",
      }}
      transition={{ duration: 0.3 }}
      className="
        group
        aspect-square
        flex flex-col items-center justify-center
        p-8
        border border-gray-200
        bg-white
        text-center
        cursor-pointer
      "
    >
      {/* ICON */}
      <div className="w-14 h-14 flex items-center justify-center rounded-full bg-gradient-to-br from-[#363DFE] to-[#5B62FF] text-white shadow-lg mb-5">
        <Icon size={26} />
      </div>

      {/* TITLE */}
      <h3 className="text-lg font-bold text-[#0B1025] mb-2">
        {title}
      </h3>

      {/* DESC */}
      <p className="text-sm text-gray-500 leading-relaxed">
        {desc}
      </p>
    </motion.div>
  );
}

/* =========================
   DATA
========================= */
const features = [
  {
    icon: BookOpen,
    title: "Study Materials",
    desc: "Curated notes and exam-focused resources.",
  },
  {
    icon: Video,
    title: "Recorded Sessions",
    desc: "Revise anytime with recorded lessons.",
  },
  {
    icon: Sparkles,
    title: "AI Driven",
    desc: "Personal AI-powered learning assistant.",
  },
  {
    icon: FileText,
    title: "Mock Tests",
    desc: "Exam-level mock tests with insights.",
  },
  {
    icon: Laptop,
    title: "Workshops",
    desc: "Hands-on workshops with experts.",
  },
  {
    icon: Users,
    title: "Mentorship",
    desc: "One-on-one expert mentoring.",
  },
  {
    icon: MessageCircle,
    title: "Community",
    desc: "Discuss, learn, and grow together.",
  },
  {
    icon: Heart,
    title: "Personalization",
    desc: "Customized learning paths for you.",
  },
];
