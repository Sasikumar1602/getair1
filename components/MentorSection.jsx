"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

/* =========================================
   ✅ CARD UI (SAME AS YOUR NEW UI)
========================================= */
const MentorshipCard = ({ mentorship }) => {
  const router = useRouter();

  const handleClick = () => {
    // const slug = mentorship.title
    //   .toLowerCase()
    //   .replace(/[^\w\s]/g, "")
    //   .replace(/\s+/g, "-");
    router.push("/mentorship");
  };

  return (
    <motion.div
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.25 }}
      onClick={handleClick}
      className="
        cursor-pointer w-full
        rounded-[24px]
        border-2 border-white
        bg-[linear-gradient(180deg,#FBFAFF_68.97%,#EBE6FF_100%)]
        overflow-hidden
        p-[5px]
        shadow-[0px_12px_30px_rgba(0,0,0,0.18)]
        hover:shadow-[0px_18px_44px_rgba(0,0,0,0.26)]
      "
    >
      {/* ✅ TOP IMAGE */}
      <div className="relative w-full h-[160px] sm:h-[170px] md:h-[180px] overflow-hidden rounded-t-[20px]">
        <Image src={mentorship.image} alt={mentorship.title} fill className="object-cover" />

        {/* ✅ LIVE BADGE */}
        {mentorship.mode === "Live" && (
          <div
            className="absolute top-3 right-3 flex items-center text-white text-[12px] font-semibold shadow"
            style={{
              height: "23.396px",
              padding: "7.799px 7.799px 7.799px 11.698px",
              gap: "3.899px",
              borderRadius: "31.195px",
              border: "1.95px solid #3AA729",
              background: "linear-gradient(90deg, #006629 0%, #55FF8E 100%)",
            }}
          >
            Live
            <span className="w-[6px] h-[6px] rounded-full bg-white" />
          </div>
        )}
      </div>

      {/* ✅ BOTTOM CONTENT */}
      <div className="relative w-full overflow-hidden rounded-b-[20px]">
        {/* ✅ Bottom bg image */}
        <div className="absolute inset-0">
          <Image src="/assets/bottombg.png" alt="bottom bg" fill className="object-cover" />
        </div>

        <div
          className="relative z-10 rounded-b-[20px] px-4 pt-4 pb-4 text-white flex flex-col items-center"
          style={{ minHeight: "190px" }}
        >
          {/* BOARD */}
          <p className="text-[11px] opacity-75 text-center w-full">
            {mentorship.board}
          </p>

          {/* TITLE */}
          <h3 className="mt-1 text-[14px] sm:text-[15px] font-semibold leading-snug text-center max-w-[92%] line-clamp-2">
            {mentorship.title}
          </h3>

          {/* DATE + TIME */}
          <div className="mt-2 flex items-center justify-center">
            <div className="flex rounded-[6px] overflow-hidden">
              <span className="bg-white text-[#363DFE] px-3 py-1 text-[11px] font-semibold">
                {mentorship.date}
              </span>
              <span className="bg-[#FF6B6B] text-white px-3 py-1 text-[11px] font-semibold">
                {mentorship.time}
              </span>
            </div>
          </div>

          {/* Divider */}
          <div className="w-full mt-3">
            <div className="h-[1px] w-full bg-white/20" />
          </div>

          {/* FOOTER */}
          <div className="flex items-center justify-between w-full mt-3">
            <div className="flex items-center gap-2">
              <Image
                src="/assets/avatar.png"
                alt="mentor"
                width={34}
                height={34}
                className="rounded-full border border-white/40"
              />
              <div className="leading-tight">
                <p className="text-[13px] font-semibold flex items-center gap-1">
                  {mentorship.mentor}
                  <span className="text-[12px] opacity-80">✔</span>
                </p>
                <p className="text-[11px] opacity-80">{mentorship.role}</p>
              </div>
            </div>

            <button
              className="h-9 w-9 flex items-center justify-center shadow-[0px_8px_14px_rgba(0,0,0,0.18)]"
              style={{
                borderRadius: "9999px",
                border: "1px solid #F2F1F5",
                background: "linear-gradient(180deg, #FBFAFF 68.97%, #9B9B9B 100%)",
              }}
              onClick={(e) => {
                e.stopPropagation();
                handleClick();
              }}
            >
              <ChevronRight size={18} strokeWidth={2.5} className="text-black" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

/* =========================================
   ✅ MAIN SECTION (EXACT UI + SLIDER)
========================================= */
export default function SmartProgramsSection() {
  const router = useRouter();

  const tabs = ["SSC Exams", "Banking Exams", "Teaching Exams", "Civil Services Exam"];

  const allPrograms = [
    {
      id: "1",
      image: "/assets/new2.jpg",
      title: "Banking Exams Contest – Mixed Exam Syllabus",
      board: "Banking",
      mode: "Live",
      date: "23rd Dec",
      time: "4:15 PM",
      mentor: "Sachin Tendulker",
      role: "Banking Trainer & Mentor",
      category: "Banking Exams",
    },
    {
      id: "2",
      image: "/assets/new3.jpg",
      title: "SSC Contest – Mixed Exam Syllabus",
      board: "SSC",
      mode: "Live",
      date: "23rd Dec",
      time: "4:15 PM",
      mentor: "Nithees",
      role: "SSC Mentor",
      category: "SSC Exams",
    },
    {
      id: "3",
      image: "/assets/new1.jpg",
      title: "TNPSC Group 4 Contest Mixed Exam Syllabus.",
      board: "TNPSC",
      mode: "Live",
      date: "23rd Dec",
      time: "4:15 PM",
      mentor: "Nithees",
      role: "SSC Mentor",
      category: "SSC Exams",
    },
    {
      id: "4",
      image: "/assets/new2.jpg",
      title: "Teaching Exams Contest – Mixed Exam Syllabus",
      board: "Teaching",
      mode: "Live",
      date: "24th Dec",
      time: "5:30 PM",
      mentor: "Sara Tendulker",
      role: "Teaching Mentor",
      category: "Teaching Exams",
    },
    {
      id: "5",
      image: "/assets/new3.jpg",
      title: "Civil Services Program – Smart Preparation Plan",
      board: "UPSC",
      mode: "Live",
      date: "25th Dec",
      time: "6:15 PM",
      mentor: "Nithees",
      role: "UPSC Mentor",
      category: "Civil Services Exam",
    },
     {
      id: "6",
      image: "/assets/new3.jpg",
      title: "SSC Contest – Mixed Exam Syllabus",
      board: "SSC",
      mode: "Live",
      date: "23rd Dec",
      time: "4:15 PM",
      mentor: "Nithees",
      role: "SSC Mentor",
      category: "SSC Exams",
    },
  ];

  const [activeTab, setActiveTab] = useState("SSC Exams");
  const [index, setIndex] = useState(0);

  // Filter programs by active tab
  const programs = useMemo(() => {
    return allPrograms.filter((p) => p.category === activeTab);
  }, [activeTab]);

  // Reset slider when tab changes
  useMemo(() => {
    setIndex(0);
  }, [activeTab]);

  const canSlide = programs.length > 3;
  const totalSlides = canSlide ? Math.ceil(programs.length / 3) : 1;

  const currentItems = useMemo(() => {
    const start = index * 3;
    return programs.slice(start, start + 3);
  }, [programs, index]);

  const next = () => setIndex((p) => (p + 1) % totalSlides);
  const prev = () => setIndex((p) => (p - 1 + totalSlides) % totalSlides);

  return (
    <section className="w-full py-10 px-4 sm:px-6 lg:px-10 bg-white">
      {/* ✅ OUTER BIG BLUE CONTAINER */}
      <div
        className="
          relative mx-auto
          max-w-[1200px]
          rounded-[38px]
          overflow-hidden
          px-5 sm:px-10
          py-10 sm:py-12
        "
        style={{
          background: "linear-gradient(180deg, #0B64B3 0%, #0A55A5 35%, #0B3D86 100%)",
        }}
      >
        {/* ✅ BG IMAGE LAYER (If you want image bg instead blue) */}
        {/* Example syntax:
            <div className="absolute inset-0">
              <Image src="/assets/bluebg.png" alt="bg" fill className="object-cover opacity-100" />
            </div>
        */}

        {/* ✅ subtle grid lines like UI */}
        <div className="absolute inset-0 opacity-[0.10] pointer-events-none">
          <div className="w-full h-full bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:120px_120px]" />
        </div>

        {/* ✅ CONTENT */}
        <div className="relative z-10">
          {/* Programs small badge */}
          <div className="flex justify-center">
            <div className="px-4 py-2 rounded-md bg-white text-[#0B3D86] text-[12px] font-bold tracking-wide flex items-center gap-2">
              <Image src="/icons/bluerectangle.png" alt="" width={14} height={14} />
              PROGRAMS
            </div>
          </div>

          {/* Title */}
          <h2 className="text-center mt-5 text-white text-[24px] sm:text-[34px] font-extrabold leading-tight">
            Transform Your Preparation with <br className="hidden sm:block" />
            Smart Programs
          </h2>

          {/* Subtitle */}
          <p className="text-center mt-3 text-white/80 text-[13px] sm:text-[14px] max-w-[520px] mx-auto leading-relaxed">
            A focused learning program designed to cover the complete exam syllabus,
            without confusion, overload, or distractions.
          </p>

          {/* Tabs + arrows */}
          <div className="mt-7 flex items-center justify-center gap-3 flex-wrap">
            <button
              onClick={() => {
                // tab scroll left
              }}
              className="text-white/90 hover:text-white transition hidden sm:flex"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="flex items-center gap-3 flex-wrap justify-center">
              {tabs.map((t) => {
                const active = activeTab === t;
                return (
                  <button
                    key={t}
                    onClick={() => setActiveTab(t)}
                    className={`
                      px-5 py-2 rounded-full text-[12px] font-semibold
                      border transition
                      ${active ? "bg-white text-[#0B3D86]" : "bg-transparent text-white border-white/60 hover:bg-white/10"}
                    `}
                  >
                    {t}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => {
                // tab scroll right
              }}
              className="text-white/90 hover:text-white transition hidden sm:flex"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* ✅ SLIDER AREA */}
          <div className="mt-10">
            <div className="relative">
              {/* prev/next arrows (only if >3 cards) */}
              {canSlide && (
                <>
                  <button
                    onClick={prev}
                    className="
                      hidden md:grid
                      absolute -left-6 top-1/2 -translate-y-1/2
                      h-10 w-10 rounded-full
                      bg-white/20 border border-white/30
                      backdrop-blur-md
                      place-content-center
                      text-white
                      hover:bg-white/30 transition
                      z-20
                    "
                  >
                    <ChevronLeft size={18} />
                  </button>

                  <button
                    onClick={next}
                    className="
                      hidden md:grid
                      absolute -right-6 top-1/2 -translate-y-1/2
                      h-10 w-10 rounded-full
                      bg-white/20 border border-white/30
                      backdrop-blur-md
                      place-content-center
                      text-white
                      hover:bg-white/30 transition
                      z-20
                    "
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              )}

              {/* Animated cards */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeTab}-${index}`}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.35 }}
                  className="
                    grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
                    gap-7
                    max-w-[980px]
                    mx-auto
                  "
                >
                  {currentItems.map((item) => (
                    <MentorshipCard key={item.id} mentorship={item} />
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* dots indicator */}
            <div className="flex justify-center items-center gap-2 mt-7">
              {Array.from({ length: totalSlides }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`
                    h-[8px] rounded-full transition-all
                    ${index === i ? "w-[22px] bg-white" : "w-[8px] bg-white/50"}
                  `}
                />
              ))}
            </div>

            {/* bottom text + button */}
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
              <p className="text-white/90 text-sm text-center">
                Want to see it in more programs ?
              </p>

              <button
                onClick={() => router.push("/mentorship")}
                className="
                  px-6 py-2.5
                  rounded-lg
                  bg-white text-[#0B3D86]
                  text-[12px] font-bold
                  shadow-[0px_10px_20px_rgba(0,0,0,0.25)]
                  hover:scale-[1.03] active:scale-[0.98]
                  transition
                "
              >
                SEE ALL PROGRAMS
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
