"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function PurposeSection() {
  const cards = [
    {
      title: "Practice Tests & Assessments",
      desc: "Topic-wise and full-length practice tests designed to track progress, improve accuracy, and boost confidence.",
       img: (
      <Image
        src="/purpose/purpose1.png"
        alt="Practice"
        width={120}
        height={120}
      />
    ),
    },
    {
      title: "Expert Mentorship",
      desc: "Learn directly from experienced mentors and educators who guide you with clear strategies and real-world insights.",
      img:  (
      <Image
        src="/purpose/purpose2.png"
        alt="Practice"
        width={120}
        height={120}
      />
    ),
    },
    {
      title: "Learning Guidance",
      desc: "1:1 guidance on study plans, exam strategy, resource selection, and consistency building.",
      img: (
      <Image
        src="/purpose/purpose3.png"
        alt="Practice"
        width={120}
        height={120}
      />
    ),
    },
    {
      title: "Study Toolkit",
      desc: "Access curated study materials, notes, question banks, and exam-focused resources — all in one place.",
      img: (
      <Image
        src="/purpose/purpose4.png"
        alt="Practice"
        width={120}
        height={120}
      />
    ),
    },
  ];

  // ✅ simple animation trigger
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="w-full bg-white py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* ✅ TOP PILL */}
        <div
          className={`flex justify-center transition-all duration-700 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 bg-white shadow-sm">
            <Image src="/icons/bluerectangle.png" alt="" width={14} height={14} />
            <span className="text-[12px] font-bold tracking-[0.20em] text-gray-800">
              PURPOSE
            </span>
          </div>
        </div>

        {/* ✅ HEADING */}
        <div
          className={`mt-6 text-center transition-all duration-700 delay-75 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
          }`}
        >
          <h2 className="text-[28px] sm:text-[38px] lg:text-[48px] font-extrabold text-gray-900 leading-tight">
            Everything You Need to Crack <br className="hidden sm:block" />
            Competitive Exams
          </h2>

          <p className="mt-4 text-[14px] sm:text-[16px] text-gray-600 max-w-2xl mx-auto">
            Practice smarter with structured tests, rankings, and mentor-led
            preparation — all in one app.
          </p>
        </div>

        {/* ✅ GRID */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 place-items-center">
          {cards.map((card, index) => (
            <PurposeCard
              key={index}
              title={card.title}
              desc={card.desc}
              img={card.img}
              mounted={mounted}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= CARD ================= */
function PurposeCard({ title, desc, img, mounted, index }) {
  return (
    <div
      className={`
        w-full max-w-[558px]
        flex items-center justify-center
        transition-all duration-700
        ${
          mounted
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4"
        }
      `}
      style={{
        transitionDelay: `${index * 120}ms`,
      }}
    >
      <div
        className="
          w-full
          flex flex-col sm:flex-row
          gap-6
          px-[26px] py-[20px]
          rounded-[20px]
          hover:-translate-y-1 hover:shadow-2xl
          transition-all duration-300
        "
        style={{
          background: "linear-gradient(180deg, #FBFAFF 68.97%, #EBE6FF 100%)",
          boxShadow: "0 0 0 3px #FFF inset, 0 14px 30px rgba(0,0,0,0.18)",
        }}
      >
        {/* ✅ IMAGE PLACEHOLDER */}
        <div className="flex-shrink-0 w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] rounded-2xl bg-white/70 border border-white flex items-center justify-center shadow-sm">
          <span className="text-4xl">{img}</span>
        </div>

        {/* ✅ TEXT */}
        <div className="flex-1">
          <h3 className="text-[18px] sm:text-[22px] font-extrabold text-gray-900">
            {title}
          </h3>

          <p className="mt-2 text-[14px] sm:text-[16px] text-gray-600 leading-relaxed">
            {desc}
          </p>
        </div>
      </div>
    </div>
  );
}
