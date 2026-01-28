"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function ExamsSection() {
  const categories = useMemo(
    () => [
      "SSC Exams",
      "Banking Exams",
      "Teaching Exams",
      "Civil Services Exam",
      "Railways Exams",
    ],
    []
  );

  const examsByCategory = useMemo(
    () => ({
      "SSC Exams": [
        { name: "SSC GD Constable", img: "/icons/ssc.png" },
        { name: "Delhi Police Constable", img: "/icons/ssc.png" },
        { name: "SSC CGL", img: "/icons/ssc.png" },
        { name: "SSC MTS", img: "/icons/ssc.png" },
        { name: "SSC CHSL", img: "/icons/ssc.png" },
        { name: "SSC CPO", img: "/icons/ssc.png" },
        { name: "Delhi Police Head Constable", img: "/icons/ssc.png" },
        { name: "SSC Selection Post", img: "/icons/ssc.png" },
        { name: "SSC Head Constable AWO T...", img: "/icons/ssc.png" },
        { name: "Delhi Police MTS", img: "/icons/ssc.png" },
        { name: "SSC Stenographer", img: "/icons/ssc.png" },
      ],
      "Banking Exams": [
        { name: "IBPS PO", img: "/icons/ssc.png" },
        { name: "SBI PO", img: "/icons/ssc.png" },
        { name: "IBPS Clerk", img: "/icons/ssc.png" },
        { name: "SBI Clerk", img: "/icons/ssc.png" },
        { name: "RBI Grade B", img: "/icons/ssc.png" },
      ],
      "Teaching Exams": [
        { name: "TET", img: "/icons/ssc.png" },
        { name: "CTET", img: "/icons/ssc.png" },
        { name: "KVS", img: "/icons/ssc.png" },
      ],
      "Civil Services Exam": [
        { name: "UPSC Prelims", img: "/icons/ssc.png" },
        { name: "UPSC Mains", img: "/icons/ssc.png" },
        { name: "TNPSC", img: "/icons/ssc.png" },
      ],
      "Railways Exams": [
        { name: "RRB NTPC", img: "/icons/ssc.png" },
        { name: "RRB Group D", img: "/icons/ssc.png" },
        { name: "RRB ALP", img: "/icons/ssc.png" },
      ],
    }),
    []
  );

  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(t);
  }, []);

  const exams = examsByCategory[activeCategory] || [];

  const onPrevCategory = () => {
    const idx = categories.indexOf(activeCategory);
    const prev = (idx - 1 + categories.length) % categories.length;
    setActiveCategory(categories[prev]);
  };

  const onNextCategory = () => {
    const idx = categories.indexOf(activeCategory);
    const next = (idx + 1) % categories.length;
    setActiveCategory(categories[next]);
  };

  return (
    <section className="w-full bg-white py-5 sm:py-10">
      <div className="max-w-7xl mx-auto px-4">
        {/* ✅ OUTER BOX */}
        <div
          className={`w-full mx-auto rounded-[32px] border-[2px] border-[#EDECEC] px-4 sm:px-8 lg:px-[113px] py-10 transition-all duration-700 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{
            background: "linear-gradient(180deg, #FBFAFF 68.97%, #EBE6FF 100%)",
          }}
        >
          {/* ✅ TOP PILL */}
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 bg-white shadow-sm">
              <Image src="/icons/bluerectangle.png" alt="" width={14} height={14} />
              <span className="text-[12px] font-bold tracking-[0.20em] text-gray-800">
                EXAMS
              </span>
            </div>
          </div>

          {/* ✅ TITLE */}
          <div className="mt-7 text-center">
            <h2 className="text-[26px] sm:text-[36px] lg:text-[44px] font-extrabold text-gray-900">
              Competitive Exams We Help You
            </h2>

            <p className="mt-4 text-[13px] sm:text-[15px] text-gray-600 max-w-2xl mx-auto">
              Prepare confidently for major competitive exams including:
            </p>
          </div>

          {/* ✅ CATEGORY CHIPS + ARROWS */}
          <div className="mt-8 flex items-center justify-center gap-4">
            {/* Left Arrow */}
            <button
              onClick={onPrevCategory}
              className="w-10 h-10 rounded-full bg-white shadow flex items-center justify-center hover:scale-105 transition"
              aria-label="Previous Category"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Chips */}
            <div className="flex items-center gap-3 overflow-x-auto scrollbar-hide px-1">
              {categories.map((c) => {
                const isActive = c === activeCategory;
                return (
                  <button
                    key={c}
                    onClick={() => setActiveCategory(c)}
                    className={`whitespace-nowrap px-5 py-2 rounded-full border text-sm font-medium transition-all ${
                      isActive
                        ? "bg-[#0B57D0] text-white border-[#0B57D0] shadow-md"
                        : "bg-transparent text-gray-700 border-gray-300 hover:bg-white/60"
                    }`}
                  >
                    {c}
                  </button>
                );
              })}
            </div>

            {/* Right Arrow */}
            <button
              onClick={onNextCategory}
              className="w-10 h-10 rounded-full bg-white shadow flex items-center justify-center hover:scale-105 transition"
              aria-label="Next Category"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          {/* ✅ INNER GRID */}
          <div className="mt-10 flex flex-col items-center gap-[31px]">
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {exams.map((item, idx) => (
                <ExamCard key={idx} item={item} idx={idx} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ✅ HIDE SCROLLBAR */}
      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}

/* ================= INNER RECTANGLE CARD ================= */
function ExamCard({ item, idx }) {
  return (
    <div
      className="group w-full flex items-center"
      style={{
        animation: `fadeUp 500ms ease ${idx * 60}ms both`,
      }}
    >
      <div
        className="w-full rounded-[16px] bg-white flex items-center justify-between px-5 py-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        style={{
          boxShadow: "-1.044px 1.044px 4.175px 0 rgba(117, 138, 172, 0.20)",
          minHeight: "73px",
        }}
      >
        {/* LEFT: IMAGE + TEXT */}
        <div className="flex items-center gap-4 min-w-0">
          <div className="w-11 h-11 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden border border-gray-200">
            <Image
              src={item.img}
              alt={item.name}
              width={44}
              height={44}
              className="object-contain"
            />
          </div>

          <p className="text-[14px] sm:text-[15px] font-semibold text-gray-900 truncate">
            {item.name}
          </p>
        </div>

        {/* RIGHT: Arrow */}
        <div className="flex items-center justify-center">
          <span className="text-gray-400 group-hover:text-[#0B57D0] transition">
            <ChevronRight size={20} />
          </span>
        </div>
      </div>

      {/* ✅ Animation Keyframes */}
      <style jsx>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0px);
          }
        }
      `}</style>
    </div>
  );
}
