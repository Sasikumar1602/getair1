"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { Star, Zap, X } from "lucide-react";

/* =========================
   MOCK DATA (18 ITEMS)
========================= */
const mentorsData = Array.from({ length: 18 }).map((_, i) => ({
  id: i + 1,
  name: i % 2 === 0 ? "Sara Tendulker" : "Sachin Tendulker",
  role: "JEE Trainer & Mentor",
  qualification: "Phd in Physics, IIT Bombay, 5+ Years Experience",
  rating: 4.5,
  reviews: 2400,
  programs: 500,
  badge:
    i % 4 === 0
      ? { type: "top-rated", text: "TOP RATED" }
      : i % 4 === 1
      ? { type: "available", text: "ALL TIME AVAILABILITY" }
      : null,
  image: i % 2 === 0 ? "/assets/sara.png" : "/assets/sara.png",
  about: [
    "A focused, contest-style workshop designed to guide you through the entire TNPSC Group 4 syllabus in a structured mixed format.",
    "Through practical problem-solving, exam-based questions, and real-time strategies, you’ll learn to improve speed, accuracy, and confidence.",
  ],
}));

const CARD_WIDTH = 292.453;
const CARD_HEIGHT = 389.937;

/* =========================
   MENTOR CARD
========================= */
const MentorCard = ({ mentor, onClick }) => {
  return (
    <button
      onClick={onClick}
      aria-label={`Open ${mentor.name} details`}
      className="
        group relative overflow-hidden
        transition-all duration-300 ease-out
        hover:-translate-y-2 hover:scale-[1.02]
        active:scale-[0.98]
        shadow-[0_16px_40px_rgba(0,0,0,0.18)]
        hover:shadow-[0_22px_55px_rgba(0,0,0,0.25)]
      "
      style={{
        width: `${CARD_WIDTH}px`,
        height: `${CARD_HEIGHT}px`,
        borderRadius: "31.195px",
        background: "#FFF",
        border: "4.874px solid #DFDDE8",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Rating badge */}
      <div
        className="absolute top-3 right-3 z-30 flex items-center gap-2 text-[12px] font-semibold"
        style={{
          background: "rgba(255,255,255,0.95)",
          padding: "6px 8px",
          borderRadius: "18px",
          boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
        }}
      >
        <Star size={14} className="text-yellow-400 fill-yellow-400" />
        <span>{mentor.rating}</span>
      </div>

      {/* Image area */}
      <div className="relative flex-1 overflow-hidden" style={{ minHeight: "0" }}>
        <div className="absolute inset-0 -z-10 bg-[#EAF3FF]" />

        <Image
          src={mentor.image}
          alt={mentor.name}
          fill
          className="
            object-cover
            transition-transform duration-500 ease-out
            group-hover:scale-[1.05]
          "
          priority
        />

        {/* ✅ Badge Center + Bottom of Image */}
        {mentor.badge && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-40">
            {mentor.badge.type === "available" ? (
              <div
                style={{
                  display: "flex",
                  height: "23.396px",
                  padding: "7.799px 7.799px 7.799px 11.698px",
                  alignItems: "center",
                  gap: "3.899px",
                  borderRadius: "31.195px",
                  border: "1.95px solid #3AA729",
                  background: "linear-gradient(90deg, #006629 0%, #55FF8E 100%)",
                  color: "#fff",
                  fontSize: 12,
                  fontWeight: 700,
                  boxShadow: "0 10px 30px rgba(0,0,0,0.18)",
                  whiteSpace: "nowrap",
                }}
              >
                ALL TIME AVAILABILITY <Zap size={14} />
              </div>
            ) : (
              <div
                style={{
                  display: "flex",
                  height: "23.396px",
                  padding: "7.799px 7.799px 7.799px 11.698px",
                  alignItems: "center",
                  gap: "3.899px",
                  borderRadius: "31.195px",
                  border: "1.95px solid #FF985E",
                  background: "linear-gradient(90deg, #E24D03 0%, #FF9455 100%)",
                  color: "#fff",
                  fontSize: 12,
                  fontWeight: 700,
                  boxShadow: "0 10px 30px rgba(0,0,0,0.18)",
                  whiteSpace: "nowrap",
                }}
              >
                TOP RATED <Zap size={14} />
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <div
        className="transition-colors duration-300"
        style={{
          padding: "14px 18px",
          background: "rgba(39,36,81,0.86)",
          borderBottomLeftRadius: "27px",
          borderBottomRightRadius: "27px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          color: "#fff",
        }}
      >
        <div>
          <div style={{ fontWeight: 700, fontSize: 15 }}>{mentor.name}</div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.85)" }}>
            {mentor.role}
          </div>
        </div>

        <div
          className="
            transition-all duration-300 ease-out
            group-hover:bg-white group-hover:scale-110
          "
          style={{
            height: 40,
            width: 40,
            borderRadius: 999,
            background: "rgba(255,255,255,0.95)",
            display: "grid",
            placeItems: "center",
            color: "#000",
            fontWeight: 700,
          }}
        >
          ❯
        </div>
      </div>
    </button>
  );
};

/* =========================
   MODAL (Animated)
========================= */
const MentorModal = ({ mentor, onClose }) => {
  const [show, setShow] = useState(false);

  // ✅ open animation
  useEffect(() => {
    setShow(true);
  }, []);

  // ✅ close animation
  const handleClose = () => {
    setShow(false);
    setTimeout(() => onClose(), 220);
  };

  useEffect(() => {
    const handleEsc = (e) => e.key === "Escape" && handleClose();
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, []);

  // prevent background scroll
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = prev);
  }, []);

  if (!mentor) return null;

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center">
      {/* Backdrop */}
      <div
        onClick={handleClose}
        className={`
          absolute inset-0 transition-opacity duration-300
          ${show ? "opacity-100" : "opacity-0"}
        `}
        style={{ background: "rgba(0,0,0,0.55)" }}
      />

      {/* Modal box */}
      <div
        className={`
          relative w-[94%] max-w-[1180px] overflow-hidden
          transition-all duration-300 ease-out
          ${show ? "opacity-100 scale-100" : "opacity-0 scale-[0.96]"}
        `}
        style={{
          background: "#fff",
          boxShadow: "0 40px 90px rgba(0,0,0,0.35)",
          borderRadius: 26,
        }}
      >
        {/* Close */}
        <button
          onClick={handleClose}
          aria-label="Close modal"
          className="
            absolute top-4 right-4 z-50
            h-11 w-11 rounded-full
            bg-black text-white grid place-items-center
            hover:opacity-90 active:scale-95 transition
          "
        >
          <X size={22} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-[520px_1fr]">
          {/* LEFT image bg */}
          <div
            className="relative p-6 md:p-8 flex items-center justify-center"
            style={{
              background:
                "radial-gradient(100% 100% at 100% 0%, rgba(16, 4, 57, 0.31) 0%, #000D6B 100%)",
              WebkitBackdropFilter: "blur(34.85063552856445px)",
              backdropFilter: "blur(34.85063552856445px)",
            }}
          >
            <div
              className="relative w-full max-w-[460px] overflow-hidden"
              style={{
                borderRadius: 28,
                background: "rgba(255,255,255,0.15)",
                padding: 12,
              }}
            >
              <div
                className="relative w-full overflow-hidden"
                style={{
                  borderRadius: 28,
                  aspectRatio: "4 / 5",
                }}
              >
                <Image
                  src={mentor.image}
                  alt={mentor.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 460px"
                />
              </div>
            </div>
          </div>

          {/* RIGHT content */}
          <div className="p-6 md:p-10 max-h-[78vh] overflow-y-auto">
            <h2 className="text-[28px] md:text-[34px] font-bold text-gray-900 flex items-center gap-3">
              {mentor.name}
              <span className="text-blue-600 text-lg">✔</span>
            </h2>

            <p className="mt-2 text-blue-600 font-semibold">{mentor.role}</p>
            <p className="mt-2 text-gray-600">{mentor.qualification}</p>

            {/* availability pill */}
            <div className="mt-4">
              <div
                style={{
                  display: "flex",
                  height: "23.396px",
                  padding: "7.799px 7.799px 7.799px 11.698px",
                  alignItems: "center",
                  gap: "3.899px",
                  borderRadius: "31.195px",
                  border: "1.95px solid #3AA729",
                  background: "linear-gradient(90deg, #006629 0%, #55FF8E 100%)",
                  color: "#fff",
                  width: "fit-content",
                  fontWeight: 700,
                }}
              >
                ALL TIME AVAILABILITY <Zap size={14} />
              </div>
            </div>

            {/* stats placeholders */}
            <div className="mt-8 flex flex-wrap gap-8 items-center">
              <StatBlock label="Programs" value={`${mentor.programs}+`} />
              <StatBlock label="Reviews" value={mentor.reviews.toLocaleString()} />
              <StatBlock label="Rating" value={mentor.rating} />
            </div>

            {/* about */}
            <div className="mt-10">
              <h3 className="text-lg font-semibold text-gray-900">
                About the Mentor
              </h3>
              <div className="mt-4 space-y-4 text-gray-700 text-[15px] leading-relaxed">
                {mentor.about.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatBlock = ({ label, value }) => (
  <div className="flex items-center gap-4">
    <div
      className="shadow-[0px_16px_32px_rgba(59,130,246,0.18)]"
      style={{
        width: 56,
        height: 56,
        borderRadius: 999,
        background: "linear-gradient(180deg, #3B82F6 0%, #6366F1 100%)",
        display: "grid",
        placeItems: "center",
        color: "#fff",
        fontWeight: 700,
      }}
    >
      {/* ✅ placeholder icon */}
      <span style={{ fontSize: 20 }}>👤</span>
    </div>

    <div>
      <div style={{ fontWeight: 800, fontSize: 18 }}>{value}</div>
      <div style={{ fontSize: 12, color: "#6B7280" }}>{label}</div>
    </div>
  </div>
);

/* =========================
   MAIN PAGE
========================= */
export default function MentorsPage() {
  const [visibleCount, setVisibleCount] = useState(8);
  const [selectedMentor, setSelectedMentor] = useState(null);

  const visibleMentors = useMemo(
    () => mentorsData.slice(0, visibleCount),
    [visibleCount]
  );

  return (
    <main style={{ background: "#fff", minHeight: "100vh", padding: 24 }}>
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "8px 14px",
              borderRadius: 12,
              background: "rgba(19,21,56,0.04)",
              fontWeight: 700,
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: 999,
                background: "#2B61FF",
              }}
            />
            MENTORS
          </div>

          <h1
            style={{
              marginTop: 16,
              fontSize: 36,
              fontWeight: 800,
              color: "#0B1025",
            }}
          >
            Expertise Mentors of Getair1
          </h1>

          <p style={{ marginTop: 8, color: "rgba(0,0,0,0.6)" }}>
            Expert mentors with proven experience in competitive exam preparation.
          </p>
        </div>

        {/* Grid */}
        <div className="flex flex-wrap gap-6 justify-center mb-10">
          {visibleMentors.map((m) => (
            <MentorCard
              key={m.id}
              mentor={m}
              onClick={() => setSelectedMentor(m)}
            />
          ))}
        </div>

        {/* Load More */}
        {visibleCount < mentorsData.length && (
          <div className="flex justify-center">
            <button
              onClick={() => setVisibleCount((p) => p + 8)}
              className="hover:opacity-90 active:scale-95 transition"
              style={{
                padding: "12px 32px",
                borderRadius: 14,
                background: "#363DFE",
                color: "#fff",
                fontWeight: 700,
                boxShadow: "0 10px 30px rgba(54,61,254,0.2)",
              }}
            >
              Load More
            </button>
          </div>
        )}
      </div>

      {/* Modal */}
      {selectedMentor && (
        <MentorModal
          mentor={selectedMentor}
          onClose={() => setSelectedMentor(null)}
        />
      )}
    </main>
  );
}
