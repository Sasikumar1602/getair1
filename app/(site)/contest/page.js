"use client";

import Link from "next/link";
import { useMemo, useState, useEffect } from "react";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

/* ================= MOCK DATA ================= */
const contestsData = Array.from({ length: 18 }).map((_, i) => ({
  id: i + 1,
  slug: `tnpsc-prelims-mains-${i + 1}`,
  title: "TNPSC (Prelims+Mains)",
  subtitle: "Test Series",
  category: ["TNPSC", "GATE", "NEET", "UPSC"][i % 4],
  difficulty: ["Beginner", "Intermediate", "Advanced"][i % 3],
  language: i % 2 === 0 ? "Tamil" : "English",
  type: i % 3 === 0 ? "Free" : "Paid",
  entry: 49,
  live: i < 6, // First 6 contests are live
}));

/* ================= CARD ================= */
const ContestCard = ({ contest }) => {
  /* -------- TIMER -------- */
  const startTime = useMemo(() => {
    const now = new Date();
    return new Date(now.getTime() + 32 * 60 * 1000 + 10 * 1000);
  }, []);

  const getTimeLeft = () => {
    const diff = startTime - new Date();
    if (diff <= 0) return "00:00:00";

    const h = String(Math.floor(diff / 3600000)).padStart(2, "0");
    const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
    const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");

    return `${h}:${m}:${s}`;
  };

  const [timeLeft, setTimeLeft] = useState(getTimeLeft());

  useEffect(() => {
    const i = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(i);
  }, []);

  const isUpcoming = new Date() < startTime;
  const timerText = isUpcoming ? "STARTS IN" : "STARTED IN";

  return (
    <Link href={`/contest/${contest.slug}`} className="block">
      {/* OUTER CARD */}
      <div className="relative w-full max-w-[490px] sm:max-w-full md:max-w-[490px] h-auto min-h-[206px] mx-auto transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
        {/* Outer card background */}
        <div
          className="absolute inset-0 rounded-tl-[24.232px] rounded-bl-[24.232px] rounded-br-[24.232px] rounded-tr-none"
          style={{
            background: "linear-gradient(360deg, #FFF 0%, #0E2C83 100%)",
            boxShadow: "0 20px 40px rgba(0,0,0,0.25)",
          }}
        />

        {/* Inner padding area */}
        <div className="relative p-[14px] sm:p-[18px] h-full">
          {/* TIMER BADGE */}
          <div
            className="absolute right-[0px] -top-2 flex flex-col items-end gap-[7.391px] px-[10px] sm:px-[14px] pt-[7px] text-[11px] sm:text-[13px] font-semibold text-gray-800"
            style={{
              borderRadius: "10.557px 10.557px 0 0",
              borderTop: "0.938px solid #FFE773",
              borderLeft: "0.938px solid #FFE773",
              borderRight: "0.938px solid #FFE773",
              background: "linear-gradient(90deg, #FAFF9C 0%, #FFF 100%)",
            }}
          >
            {timerText} : {timeLeft}
          </div>

          {/* INNER BOX */}
          <div
            className="w-full h-full rounded-[22.51px] p-[14px] sm:p-[18px] flex flex-col sm:flex-row gap-[14px] sm:gap-[18px] relative overflow-hidden"
            style={{
              border: "0.5px dashed #233F8E",
              background:
                "linear-gradient(360deg, #D7CDFF 9.18%, #FBFAFF 79.87%)",
            }}
          >
            {/* LIVE BADGE - Only show if contest is live */}
            {contest.live && (
              <div className="absolute top-2 right-3 sm:right-6">
                <div
                  className="inline-flex h-[20px] sm:h-[22px] px-[10px] items-center gap-1.5 rounded-[30px] text-white text-[11px] sm:text-xs font-bold"
                  style={{
                    border: "1.829px solid #3AA729",
                    background:
                      "linear-gradient(90deg, #006629 0%, #55FF8E 100%)",
                  }}
                >
                  Live
                  <div className="w-1.5 h-1.5 rounded-full bg-white" />
                </div>
              </div>
            )}

            {/* LOGO CONTAINER */}
            <div
              className="flex-shrink-0 w-[110px] h-[110px] sm:w-[126px] sm:h-[126px] rounded-[20px] border-[5px] flex items-center justify-center bg-white mx-auto sm:mx-0"
              style={{
                borderColor: "rgba(188,237,237,0.34)",
              }}
            >
              <Image
                src="/assets/tnpscicon.png"
                alt="TNPSC Logo"
                width={110}
                height={110}
                className="object-fill"
              />
            </div>

            {/* CONTENT AREA */}
            <div className="flex-1 flex flex-col mt-0 sm:mt-4">
              {/* Title Section */}
              <div className="text-center sm:text-left">
                <h3 className="text-[16px] sm:text-[18px] font-bold text-black leading-tight">
                  {contest.title}
                </h3>
                <p className="text-[14px] sm:text-[16px] font-semibold text-black">
                  {contest.subtitle}
                </p>
              </div>

              {/* Entry Fee Section */}
              <div className="flex items-center gap-3 mt-4 justify-center sm:justify-start flex-wrap">
                <div className="w-6 h-6 rounded-full flex items-center justify-center overflow-hidden">
                  <Image
                    src="/assets/entry.png"
                    alt="Play Icon"
                    width={24}
                    height={24}
                    className="object-contain"
                  />
                </div>

                <span className="text-[14px] sm:text-[16px] font-medium text-black">
                  Entry : {contest.entry}
                </span>

                <div className="w-5 h-5 rounded-full flex items-center justify-center overflow-hidden">
                  <Image
                    src="/assets/g_coin.png"
                    alt="Coin Icon"
                    width={20}
                    height={20}
                    className="object-contain"
                  />
                </div>
              </div>

              {/* Bottom Section: Price + Arrow */}
              <div className="mt-2 flex items-center gap-2 justify-center sm:justify-start flex-wrap">
                <div
                  className="flex items-center gap-1 px-2 py-1 rounded-full"
                  style={{
                    background: "#FFF2A6",
                    border: "1px solid rgba(0,0,0,0.06)",
                  }}
                >
                  <div className="w-4 h-4 rounded-full flex items-center justify-center overflow-hidden">
                    <Image
                      src="/assets/badge.png"
                      alt="Badge Icon"
                      width={24}
                      height={24}
                      className="object-contain"
                    />
                  </div>

                  <div className="flex items-center gap-1 whitespace-nowrap leading-none">
                    <span className="text-[8px] font-extrabold text-black">
                      CONTEST PRICE :
                    </span>

                    <span className="text-[10px] font-extrabold text-[#FF8A00]">
                      100 G-CREDITS
                    </span>
                  </div>
                </div>

                <div
                  className="w-[30px] h-[30px] rounded-full flex items-center justify-center"
                  style={{
                    border: "0.938px solid #F2F1F5",
                    background:
                      "linear-gradient(180deg, #FBFAFF 68.97%, #9B9B9B 100%)",
                  }}
                >
                  <span className="text-[10px] font-bold text-black">
                    <ChevronRight />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

/* ================= PAGE ================= */
export default function ContestPage() {
  const [search, setSearch] = useState("");
  const [type, setType] = useState([]);
  const [category, setCategory] = useState([]);
  const [difficulty, setDifficulty] = useState([]);
  const [language, setLanguage] = useState("");
  const [page, setPage] = useState(1);

  const ITEMS = 6;

  const filtered = useMemo(() => {
    return contestsData.filter((c) => {
      return (
        c.title.toLowerCase().includes(search.toLowerCase()) &&
        (type.length ? type.includes(c.type) : true) &&
        (category.length ? category.includes(c.category) : true) &&
        (difficulty.length ? difficulty.includes(c.difficulty) : true) &&
        (language ? c.language === language : true)
      );
    });
  }, [search, type, category, difficulty, language]);

  useEffect(() => setPage(1), [search, type, category, difficulty, language]);

  const totalPages = Math.ceil(filtered.length / ITEMS);
  const visible = filtered.slice((page - 1) * ITEMS, page * ITEMS);

  return (
    <main className="min-h-screen bg-[#F6F7FB]">
      <section className="h-[160px] sm:h-[200px] relative flex items-center justify-center text-white overflow-hidden">
        <Image
          src="/assets/bannere.png"
          alt="Contest Banner"
          fill
          className="object-cover"
          priority
        />

        <div className="absolute inset-0 bg-black/40" />

        <div className="relative text-center z-10 px-4">
          <h1 className="text-2xl sm:text-3xl font-bold">Explore Contests</h1>
          <p className="mt-2 text-xs sm:text-sm opacity-90">
            Join Live sessions or watch recorded content to boost your prep.
          </p>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-4 py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6 lg:gap-8">
        {/* FILTER SIDEBAR */}
        <aside className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-lg sm:text-xl font-semibold text-gray-800">
              Filters
            </h3>
            <button
              onClick={() => {
                setSearch("");
                setType([]);
                setCategory([]);
                setDifficulty([]);
                setLanguage("");
              }}
              className="text-xs sm:text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
            >
              Clear All
            </button>
          </div>

          <div className="relative">
            <Search
              size={18}
              className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search"
              className="w-full pl-10 pr-4 py-3 rounded-full border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <FilterBox title="Contest Type">
            {["Free", "Paid"].map((v) => (
              <Checkbox key={v} label={v} state={type} setState={setType} />
            ))}
          </FilterBox>

          <FilterBox title="Exam Category">
            {["TNPSC", "GATE", "NEET", "UPSC"].map((v) => (
              <Checkbox
                key={v}
                label={v}
                state={category}
                setState={setCategory}
              />
            ))}
          </FilterBox>

          <FilterBox title="Difficulty Level">
            {["Beginner", "Intermediate", "Advanced"].map((v) => (
              <Checkbox
                key={v}
                label={v}
                state={difficulty}
                setState={setDifficulty}
              />
            ))}
          </FilterBox>

          <FilterBox title="Contest Language">
            {["Tamil", "English"].map((v) => (
              <Radio
                key={v}
                label={v}
                value={language}
                setValue={setLanguage}
              />
            ))}
          </FilterBox>
        </aside>

        {/* CONTEST GRID */}
        <section>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
            {visible.map((c) => (
              <ContestCard key={c.id} contest={c} />
            ))}
          </div>

          {/* PAGINATION */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-10 flex-wrap">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="w-9 h-9 rounded-full bg-white shadow flex items-center justify-center hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft size={18} />
              </button>

              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={`w-9 h-9 rounded-full font-semibold transition-colors ${
                    page === i + 1
                      ? "bg-blue-600 text-white shadow-lg"
                      : "bg-white shadow hover:bg-gray-50"
                  }`}
                >
                  {i + 1}
                </button>
              ))}

              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="w-9 h-9 rounded-full bg-white shadow flex items-center justify-center hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </section>
      </section>
    </main>
  );
}

/* ================= HELPER COMPONENTS ================= */
const FilterBox = ({ title, children }) => (
  <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
    <p className="text-sm font-medium text-gray-700">{title}</p>
    <div className="space-y-3">{children}</div>
  </div>
);

const Checkbox = ({ label, state, setState }) => (
  <label className="flex items-center gap-3 cursor-pointer group">
    <div className="relative">
      <input
        type="checkbox"
        checked={state.includes(label)}
        onChange={() =>
          setState((p) =>
            p.includes(label) ? p.filter((x) => x !== label) : [...p, label]
          )
        }
        className="sr-only"
      />
      <div
        className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
          state.includes(label)
            ? "bg-blue-600 border-blue-600"
            : "border-gray-300 group-hover:border-blue-400"
        }`}
      >
        {state.includes(label) && (
          <svg
            className="w-3 h-3 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={3}
              d="M5 13l4 4L19 7"
            />
          </svg>
        )}
      </div>
    </div>
    <span className="text-sm font-medium text-gray-700">{label}</span>
  </label>
);

const Radio = ({ label, value, setValue }) => (
  <label className="flex items-center gap-3 cursor-pointer group">
    <div className="relative">
      <input
        type="radio"
        name="language"
        checked={value === label}
        onChange={() => setValue(label)}
        className="sr-only"
      />
      <div
        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
          value === label
            ? "border-blue-600"
            : "border-gray-300 group-hover:border-blue-400"
        }`}
      >
        {value === label && (
          <div className="w-2.5 h-2.5 rounded-full bg-blue-600" />
        )}
      </div>
    </div>
    <span className="text-sm font-medium text-gray-700">{label}</span>
  </label>
);
