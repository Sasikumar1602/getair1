"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import Image from "next/image";

/* =========================
   ADVANCED ANIMATION VARIANTS
========================= */
const cardVariant = {
  hidden: { opacity: 0, y: 40, scale: 0.98, filter: "blur(6px)" },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      delay,
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1], // smooth (easeOutExpo-like)
    },
  }),
};

const hoverEffect =
  "transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.01] hover:shadow-[0px_18px_45px_rgba(0,0,0,0.08)]";

/* =========================
   TESTIMONIAL CARD (NORMAL)
========================= */
const TestimonialCard = ({ quote, name, role, delay }) => (
  <motion.div
    variants={cardVariant}
    initial="hidden"
    whileInView="show"
    custom={delay}
    viewport={{ once: true, amount: 0.25 }}
    className={`flex flex-col justify-between flex-1 rounded-[14px] border border-[#EAE9E7] bg-white p-10 min-h-[415px] ${hoverEffect}`}
  >
    {/* Stars */}
    <div className="flex gap-1 mb-6">
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={16} className="fill-black text-black" />
      ))}
    </div>

    {/* Quote */}
    <p className="text-[15px] leading-[26px] text-[#1B1B1B] max-w-[90%]">
      “{quote}”
    </p>

    {/* Author */}
    <div className="flex items-center gap-3 mt-10">
      <div className="w-11 h-11 rounded-full bg-[#EAE9E7] flex items-center justify-center overflow-hidden">
        <span className="text-sm font-semibold text-black">
          {name?.charAt(0)}
        </span>
      </div>

      <div>
        <p className="text-[13px] font-semibold tracking-wide text-black uppercase">
          {name}
        </p>
        <p className="text-[13px] text-[#6C6C6C]">{role}</p>
      </div>
    </div>
  </motion.div>
);

/* =========================
   STAT CARD 3 (WHITE + BORDER)
========================= */
const StatCardWhite = ({ stat, label, desc, delay, className = "" }) => (
  <motion.div
    variants={cardVariant}
    initial="hidden"
    whileInView="show"
    custom={delay}
    viewport={{ once: true, amount: 0.25 }}
    className={`flex flex-col justify-between rounded-[14px] border-8 border-b-gray-400 bg-white p-10 min-h-[415px] ${hoverEffect} ${className}`}
  >
    <div>
      <h3 className="text-[62px] font-extrabold leading-none text-black">
        {stat}
      </h3>
      <p className="text-[14px] mt-2 font-medium text-black">{label}</p>
    </div>

    <div className="border-t border-[#EAE9E7] pt-6">
      <p className="text-[14px] leading-[22px] text-[#6C6C6C] max-w-[90%]">
        {desc}
      </p>
    </div>
  </motion.div>
);

/* =========================
   STAT CARD 4 (BLUE GRADIENT)
========================= */
const StatCardBlue = ({ stat, label, desc, delay, className = "" }) => (
  <motion.div
    variants={cardVariant}
    initial="hidden"
    whileInView="show"
    custom={delay}
    viewport={{ once: true, amount: 0.25 }}
    className={`flex flex-col justify-center rounded-[14px] border-8 border-b-gray-400 p-10 min-h-[415px] text-white 
      bg-[radial-gradient(100%_100%_at_100%_0%,#5ADAFF_0%,#001AE1_100%)] ${hoverEffect} ${className}`}
  >
    <h3 className="text-[62px] font-extrabold leading-none">{stat}</h3>
    <p className="text-[18px] font-medium mt-3">{label}</p>

    <p className="text-[14px] leading-[22px] text-white/80 mt-6 max-w-[90%]">
      {desc}
    </p>
  </motion.div>
);

/* =========================
   STAT CARD 8 (WHITE + BORDER)
========================= */
const StatCardWhiteCenter = ({ stat, label, desc, delay, className = "" }) => (
  <motion.div
    variants={cardVariant}
    initial="hidden"
    whileInView="show"
    custom={delay}
    viewport={{ once: true, amount: 0.25 }}
    className={`flex flex-col justify-between rounded-[14px] border-8 border-b-gray-400 bg-white p-10 min-h-[415px] ${hoverEffect} ${className}`}
  >
    <div>
      <h3 className="text-[62px] font-extrabold leading-none text-black">
        {stat}
      </h3>
      <p className="text-[16px] mt-2 font-medium text-black">{label}</p>
    </div>

    <div className="border-t border-[#EAE9E7] pt-6">
      <p className="text-[14px] leading-[22px] text-[#6C6C6C] max-w-[90%]">
        {desc}
      </p>
    </div>
  </motion.div>
);

/* =========================
   MAIN SECTION
========================= */
export default function Testimonial() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1400px] mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#EAE9E7] rounded-md text-[12px] font-medium tracking-wide">
            <Image src="/icons/bluerectangle.png" alt="" width={14} height={14} />
            TESTIMONIAL
          </div>

          <h2 className="mt-5 text-4xl md:text-5xl font-bold text-black">
            Real Students. Real Results
          </h2>

          <p className="mt-4 text-[15px] text-[#6C6C6C] leading-[24px]">
            See how businesses of all sizes boosted productivity and simplified
            their workflows.
          </p>
        </motion.div>

        {/* MOBILE SWIPE (left -> right) */}
        <div className="md:hidden overflow-x-auto scrollbar-hide scroll-smooth [-webkit-overflow-scrolling:touch]">
          <div className="grid grid-flow-col auto-cols-[85%] gap-4 snap-x snap-mandatory pb-4">
            {cardsMobile.map((Card, i) => (
              <div key={i} className="snap-start">
                {Card}
              </div>
            ))}
          </div>
        </div>

        {/* DESKTOP GRID */}
        <div className="hidden md:grid grid-cols-3 gap-6">
          {cardsDesktop.map((Card, i) => (
            <div key={i}>{Card}</div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================
   CARDS DATA (DESKTOP)
========================= */
const cardsDesktop = [
  <TestimonialCard
    quote="The mock tests felt exactly like the real TNPSC exam. I understood my mistakes clearly and improved my score."
    name="ARUN"
    role="TNPSC Group 4 Aspirant"
    delay={0.05}
  />,
  <TestimonialCard
    quote="Daily practice and performance analysis helped me stay consistent. GetAir1 kept me on track till the exam."
    name="PRIYA"
    role="Competitive Exam Student"
    delay={0.1}
  />,
  <StatCardWhite
    stat="+45%"
    label="Score Improvement"
    desc="Average score improvement reported by students after regular mock test practice."
    delay={0.15}
    className="md:col-start-3 md:row-start-1"
  />,
  <StatCardBlue
    stat="2× faster"
    label="Preparation"
    desc="Students completed syllabus revision faster with structured tests and clear explanations."
    delay={0.2}
    className="md:col-start-1 md:row-start-2"
  />,
  <TestimonialCard
    quote="Simple interface, quality questions, and instant results. Perfect platform for serious aspirants."
    name="KARTHIK M"
    role="Banking Exam Candidate"
    delay={0.25}
  />,
  <TestimonialCard
    quote="The analysis after each test made learning easy. I didn’t just practice — I improved."
    name="RAMESH L"
    role="TNPSC Aspirant"
    delay={0.3}
  />,
  <TestimonialCard
    quote="GetAir1 helped me identify my weak areas and focus only where needed. It saved a lot of preparation time."
    name="DIVYA R"
    role="SSC Aspirant"
    delay={0.35}
  />,
  <StatCardWhiteCenter
    stat="300%"
    label="Practice Improvement"
    desc="More attempts, better accuracy, and increased confidence through continuous testing."
    delay={0.4}
    className="md:col-start-2 md:row-start-3"
  />,
  <TestimonialCard
    quote="GetAir1 made my preparation more organised and stress-free. The mock tests and analysis helped me improve with every attempt."
    name="SURESH P"
    role="TNPSC Exam Aspirant"
    delay={0.45}
  />,
];

const cardsMobile = [...cardsDesktop.map((c) => c)];
