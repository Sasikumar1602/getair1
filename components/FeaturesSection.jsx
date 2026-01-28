"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function FeaturesSection() {
  const features = [
    {
      title: "Study Materials",
      desc: "Curated notes and exam-focused resources for effective learning.",
      icon: "/fearured/study.png",
    },
    {
      title: "Recorded Session",
      desc: "Recorded lessons to revise anytime.",
      icon: "/fearured/record.png",
    },
    {
      title: "AI Driven",
      desc: "Personal Tech Assistant",
      icon: "/fearured/Ai.png",
    },
    {
      title: "Mock Tests",
      desc: "Exam-level mock tests with offline immersion experience.",
      icon: "/fearured/mock.png",
    },
    {
      title: "Workshop",
      desc: "Hands-on workshops",
      icon: "/fearured/workshop.png",
    },
    {
      title: "Mentorship",
      desc: "Expert mentoring",
      icon: "/fearured/mentor.png",
    },
    {
      title: "Community",
      desc: "Learn, discuss, and grow with a focused learner community.",
      icon: "/fearured/community.png",
    },
    {
      title: "Personalization",
      desc: "Personalized learning paths",
      icon: "/fearured/person.png",
    },
  ];

  return (
    <section className="w-full bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">

        {/* TOP LABEL */}
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-[10px] border border-[#E9E9FF] bg-white shadow-sm">
            <Image src="/icons/bluerectangle.png" alt="" width={14} height={14} />
            <p className="text-[12px] font-semibold tracking-widest text-[#0B1025]">
              FEATURES
            </p>
          </div>
        </div>

        {/* TITLE */}
        <h2 className="mt-6 text-center font-extrabold text-[#0B1025] leading-tight text-[28px] sm:text-[40px] lg:text-[52px]">
          Powerful Features That Strengthen Your Prep
        </h2>

        {/* SUBTITLE */}
        <p className="mt-4 text-center text-[#6B7280] text-[13px] sm:text-[15px] lg:text-[16px] max-w-3xl mx-auto">
          A structured learning path designed to help you prepare smarter,
          practice better, and succeed faster.
        </p>

        {/* GRID */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08 } },
          }}
          className="
            mt-10 sm:mt-14
            grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4
            border border-[#DCD6FF]
            rounded-[14px]
            overflow-hidden
          "
        >
          {features.map((f, idx) => (
            <motion.div
              key={idx}
              variants={{
                hidden: { opacity: 0, y: 24 },
                show: { opacity: 1, y: 0 },
              }}
              whileHover={{
                y: -6,
                boxShadow: "0px 18px 45px rgba(76,111,255,0.18)",
              }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="
                aspect-square
                flex flex-col items-center justify-center text-center
                px-6
                bg-white
                border border-[#DCD6FF]
              "
            >
              {/* ICON */}
              <div className="relative w-[78px] h-[78px] sm:w-[86px] sm:h-[86px]">
                <Image
                  src={f.icon}
                  alt={f.title}
                  fill
                  className="object-contain"
                />
              </div>

              {/* TITLE */}
              <h3 className="mt-6 text-[18px] sm:text-[20px] font-extrabold text-[#0B1025]">
                {f.title}
              </h3>

              {/* DESC */}
              <p className="mt-3 text-[13px] sm:text-[14px] text-[#6B7280] max-w-[260px] leading-relaxed">
                {f.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
