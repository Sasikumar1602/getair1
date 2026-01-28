"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";

/* =========================
   CARD (NEW UI STYLE)
========================= */
const MentorshipCard = ({ mentorship }) => {
  const router = useRouter();

  const handleClick = () => {
    const slug = mentorship.title
      .toLowerCase()
      .replace(/[^\w\s]/g, "")
      .replace(/\s+/g, "-");
    router.push(`/mentorship/${slug}`);
  };

  return (
<motion.div
  whileHover={{ y: -6 }}
  transition={{ duration: 0.3 }}
  onClick={handleClick}
  className="
    cursor-pointer w-full
    rounded-[24px]
    border-2 border-white
    bg-[linear-gradient(180deg,#FBFAFF_68.97%,#EBE6FF_100%)]
    overflow-hidden
    p-[5px]
    shadow-[0px_12px_30px_rgba(0,0,0,0.18)]
  "
>
  {/* ✅ CARD IMAGE (REDUCED HEIGHT) */}
  <div className="relative w-full h-[160px] sm:h-[170px] md:h-[180px] overflow-hidden rounded-t-[20px]">
    <Image
      src={mentorship.image}
      alt={mentorship.title}
      fill
      className="object-cover"
    />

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

  {/* ✅ BOTTOM BOX */}
  <div className="relative w-full overflow-hidden rounded-b-[20px]">
    {/* Background Image */}
    <div className="absolute inset-0">
      <Image
        src="/assets/bottombg.png"
        alt="bottom bg"
        fill
        className="object-cover"
        priority={false}
      />
    </div>

    {/* ✅ Content Layer (REDUCED HEIGHT) */}
    <div
      className="
        relative z-10
        rounded-b-[20px]
        px-4 pt-4 pb-4
        text-white
        flex flex-col items-center
      "
      style={{
        minHeight: "190px", // ✅ reduced from 250px
      }}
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

      {/* STROKE */}
      <div className="w-full mt-3">
        <div className="h-[1px] w-full bg-white/20" />
      </div>

      {/* FOOTER */}
      <div className="flex items-center justify-between w-full mt-3">
        {/* LEFT */}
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

        {/* RIGHT CHEVRON */}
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

/* =========================
   MAIN PAGE
========================= */
export default function MentorshipPage() {
  const allMentorships = [
    {
      id: "1",
      image: "/assets/new2.jpg",
      title: "TNPSC Group 4 Contest Mixed Exam Syllabus",
      board: "TNPSC",
      type: "MENTORSHIP",
      mode: "Live",
      level: "Intermediate",
      date: "23rd Dec",
      time: "4:15 PM",
      mentor: "Nithees",
      role: "SSC Mentor",
    },
    {
      id: "2",
      image: "/assets/new3.jpg",
      title: "SSC Contest – Mixed Exam Syllabus",
      board: "SSC",
      type: "WORKSHOPS",
      mode: "Live",
      level: "Beginner",
      date: "23rd Dec",
      time: "4:15 PM",
      mentor: "Nithees",
      role: "SSC Mentor",
    },
    {
      id: "3",
      image: "/assets/new1.jpg",
      title: "Banking Exams Contest – Mixed Exam Syllabus",
      board: "Banking",
      type: "MENTORSHIP",
      mode: "Live",
      level: "Intermediate",
      date: "23rd Dec",
      time: "4:15 PM",
      mentor: "Sachin Tendulker",
      role: "Banking Trainer & Mentor",
    },
    {
      id: "4",
      image: "/assets/new2.jpg",
      title: "TNPSC Group 4 Contest Mixed Exam Syllabus",
      board: "TNPSC",
      type: "MENTORSHIP",
      mode: "Live",
      level: "Intermediate",
      date: "23rd Dec",
      time: "4:15 PM",
      mentor: "Nithees",
      role: "SSC Mentor",
    },
    {
      id: "5",
      image: "/assets/new3.jpg",
      title: "SSC Contest – Mixed Exam Syllabus",
      board: "SSC",
      type: "WORKSHOPS",
      mode: "Live",
      level: "Beginner",
      date: "23rd Dec",
      time: "4:15 PM",
      mentor: "Nithees",
      role: "SSC Mentor",
    },
    {
      id: "6",
      image: "/assets/new1.jpg",
      title: "Banking Exams Contest – Mixed Exam Syllabus",
      board: "Banking",
      type: "MENTORSHIP",
      mode: "Live",
      level: "Intermediate",
      date: "23rd Dec",
      time: "4:15 PM",
      mentor: "Sachin Tendulker",
      role: "Banking Trainer & Mentor",
    },
    {
      id: "7",
      image: "/assets/new1.jpg",
      title: "Extra Class For Pagination Testing",
      board: "SSC",
      type: "MENTORSHIP",
      mode: "Live",
      level: "Intermediate",
      date: "24th Dec",
      time: "5:30 PM",
      mentor: "Nithees",
      role: "SSC Mentor",
    },
  ];

  /* STATES */
  const [search, setSearch] = useState("");
  const [types, setTypes] = useState([]);
  const [modes, setModes] = useState([]);
  const [boards, setBoards] = useState(["TNPSC", "SSC", "NEET", "GATE"]);
  const [level, setLevel] = useState("");
  const [page, setPage] = useState(1);

  const ITEMS_PER_PAGE = 6;

  /* FILTER LOGIC */
  const filteredCards = useMemo(() => {
    return allMentorships.filter((item) => {
      return (
        item.title.toLowerCase().includes(search.toLowerCase()) &&
        (types.length ? types.includes(item.type) : true) &&
        (modes.length ? modes.includes(item.mode) : true) &&
        (boards.length ? boards.includes(item.board) : true) &&
        (level ? item.level === level : true)
      );
    });
  }, [search, types, modes, boards, level]);

  /* RESET PAGE */
  useEffect(() => {
    setPage(1);
  }, [search, types, modes, boards, level]);

  /* PAGINATION */
  const totalPages = Math.ceil(filteredCards.length / ITEMS_PER_PAGE);
  const visibleCards = filteredCards.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE,
  );

  return (
    <main className="w-full">
      {/* ✅ TOP BANNER */}
      <section className="relative h-[320px] flex items-center justify-center">
        <Image
          src="/contested/contestheader.png"
          alt="Hero"
          fill
          className="object-cover"
          priority
        />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            Explore Programs
          </h1>
          <p className="mt-3 max-w-2xl mx-auto text-sm md:text-base text-gray-300">
            Join Live sessions or watch recorded content to boost your prep.
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="bg-[#F4F5FF] py-10 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-10">
          {/* FILTERS */}
          <aside className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-[18px] font-semibold">Filters</h3>
              <button
                className="text-blue-600 text-sm font-medium"
                onClick={() => {
                  setSearch("");
                  setTypes([]);
                  setModes([]);
                  setBoards(["TNPSC", "SSC", "NEET", "GATE"]);
                  setLevel("");
                }}
              >
                Clear All
              </button>
            </div>

            {/* SEARCH */}
            <div className="relative">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={18}
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search"
                className="w-full pl-11 pr-4 py-3 rounded-full bg-[#EEF0FF] outline-none text-sm"
              />
            </div>

            {/* TYPE */}
            <div className="bg-white rounded-[18px] border border-white shadow-[0px_8px_20px_rgba(0,0,0,0.08)] p-5 space-y-3">
              <p className="text-xs text-gray-500 font-semibold">TYPE</p>
              {["MENTORSHIP", "WORKSHOPS"].map((t) => (
                <label
                  key={t}
                  className="flex items-center gap-3 text-sm font-medium"
                >
                  <input
                    type="checkbox"
                    checked={types.includes(t)}
                    onChange={() =>
                      setTypes((p) =>
                        p.includes(t) ? p.filter((x) => x !== t) : [...p, t],
                      )
                    }
                    className="w-5 h-5 accent-blue-600"
                  />
                  {t}
                </label>
              ))}
            </div>

            {/* MODE */}
            <div className="bg-white rounded-[18px] border border-white shadow-[0px_8px_20px_rgba(0,0,0,0.08)] p-5 space-y-3">
              <p className="text-xs text-gray-500 font-semibold">MODE</p>
              {["Live", "Recorded"].map((m) => (
                <label
                  key={m}
                  className="flex items-center gap-3 text-sm font-medium"
                >
                  <input
                    type="checkbox"
                    checked={modes.includes(m)}
                    onChange={() =>
                      setModes((p) =>
                        p.includes(m) ? p.filter((x) => x !== m) : [...p, m],
                      )
                    }
                    className="w-5 h-5 accent-blue-600"
                  />
                  {m}
                </label>
              ))}
            </div>

            {/* EXAMS */}
            <div className="bg-white rounded-[18px] border border-white shadow-[0px_8px_20px_rgba(0,0,0,0.08)] p-5 space-y-3">
              <p className="text-xs text-gray-500 font-semibold">EXAMS</p>
              {["TNPSC", "GATE", "NEET", "SSC"].map((b) => (
                <label
                  key={b}
                  className="flex items-center gap-3 text-sm font-medium"
                >
                  <input
                    type="checkbox"
                    checked={boards.includes(b)}
                    onChange={() =>
                      setBoards((p) =>
                        p.includes(b) ? p.filter((x) => x !== b) : [...p, b],
                      )
                    }
                    className="w-5 h-5 accent-blue-600"
                  />
                  {b}
                </label>
              ))}
            </div>

            {/* LEVEL */}
            <div className="bg-white rounded-[18px] border border-white shadow-[0px_8px_20px_rgba(0,0,0,0.08)] p-5">
              <p className="text-xs text-gray-500 font-semibold mb-3">LEVEL</p>
              <div className="flex flex-wrap gap-3">
                {["Beginner", "Intermediate", "Advanced"].map((l) => (
                  <button
                    key={l}
                    onClick={() => setLevel(level === l ? "" : l)}
                    className={`px-5 py-2 rounded-full border text-sm font-medium ${
                      level === l
                        ? "border-blue-600 text-blue-600 bg-blue-50"
                        : "border-gray-300 text-gray-700 bg-white"
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* LIST */}
          <section>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-[26px] font-bold text-gray-900">
                  Explore Upcoming Programs
                </h2>
                <p className="text-gray-500 mt-2 text-sm">
                  Join Live sessions or watch recorded content to boost your
                  prep.
                </p>
              </div>
            </div>

            {/* ✅ Responsive Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 mt-8">
              {visibleCards.map((item) => (
                <MentorshipCard key={item.id} mentorship={item} />
              ))}
            </div>

            {/* ✅ PAGINATION (ONLY WHEN > 6 CARDS) */}
            {filteredCards.length > ITEMS_PER_PAGE && (
              <div className="flex justify-center items-center gap-3 mt-12">
                {/* Prev */}
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="h-10 w-10 rounded-full bg-white border shadow-sm grid place-content-center disabled:opacity-40"
                >
                  <ChevronLeft size={18} />
                </button>

                {/* Page Numbers */}
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setPage(i + 1)}
                    className={`h-10 w-10 rounded-full border text-sm font-semibold shadow-sm ${
                      page === i + 1
                        ? "bg-[#363DFE] text-white"
                        : "bg-white text-gray-700"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}

                {/* Next (Chevron inside circle ✅) */}
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="h-10 w-10 rounded-full bg-white border shadow-sm grid place-content-center disabled:opacity-40"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            )}
          </section>
        </div>
      </section>
    </main>
  );
}
