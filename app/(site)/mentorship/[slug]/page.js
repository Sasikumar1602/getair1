"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Calendar2, Timer1 } from "iconsax-react";
import { useParams } from "next/navigation";

export default function MentorshipDetailPage() {
  const { slug } = useParams();

  return (
    <main className="w-full bg-[#F5F6FF] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* ✅ BREADCRUMB */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <button className="flex items-center gap-1 hover:text-gray-800 transition">
            <ChevronLeft size={16} />
            Workshop
          </button>
          <span>›</span>
          <span className="text-blue-600 font-semibold">TNPSC</span>
        </div>

        {/* ✅ MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-[520px_1fr] gap-10 items-start">
          {/* ================= LEFT IMAGE (STICKY ✅) ================= */}
          <div className="w-full lg:sticky lg:top-[140px] h-fit">
            <div className="relative w-full h-[280px] sm:h-[320px] lg:h-[350px] rounded-[22px] overflow-hidden bg-[#0B1025] shadow-[0px_16px_40px_rgba(0,0,0,0.12)]">
              <Image
                src="/assets/new2.jpg"
                alt="Workshop"
                fill
                className="object-cover"
                priority
              />

              {/* ✅ LIVE BADGE (YOUR EXACT CODE ✅) */}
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
            </div>
          </div>

          {/* ================= RIGHT CONTENT (SCROLL ✅) ================= */}
          <div
            className="
              space-y-10
              lg:max-h-[calc(100vh-160px)]
              lg:overflow-y-auto
              lg:pr-2
            "
          >
            {/* ✅ BADGES */}
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-2 px-4 py-1 rounded-full bg-green-100 text-green-700 text-sm font-semibold">
                <span className="w-2 h-2 bg-green-600 rounded-full" />
                Live
              </span>

              <span className="px-4 py-1 rounded-full bg-gray-100 text-gray-700 text-sm font-semibold">
                Intermediate
              </span>
            </div>

            {/* ✅ TITLE */}
            <h1 className="text-[28px] sm:text-[32px] lg:text-[36px] font-bold text-gray-900 leading-tight max-w-2xl">
              TNPSC Group 4 Contest Mixed Exam Syllabus.
            </h1>

            {/* ✅ META */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Calendar2 size="16" color="#6B7280" />
                Oct 24, 5:00 PM
              </div>
              <div className="flex items-center gap-2">
                <Timer1 size="16" color="#6B7280" />
                2.5 Hours
              </div>
            </div>

            {/* ✅ DESCRIPTION */}
            <div className="text-gray-700 text-sm leading-relaxed space-y-4 max-w-2xl">
              <p>
                A focused, contest-style workshop designed to guide you through
                the entire TNPSC Group 4 syllabus in a structured mixed format.
                This session helps you clearly understand what topics to
                prioritize, how to prepare effectively, and how to approach the
                exam to score higher.
              </p>
              <p>
                Through practical problem-solving, exam-based questions, and
                real-time strategies, you’ll learn to improve speed, accuracy,
                and confidence, making you fully prepared for the actual TNPSC
                Group 4 exam.
              </p>
            </div>

            {/* ✅ CTA */}
            <div>
              <button
                className="
                  inline-flex items-center justify-center gap-3
                  px-8 py-3
                  rounded-[10px]
                  bg-gradient-to-r from-[#4C6FFF] to-[#001AE1]
                  text-white font-semibold
                  shadow-[0px_12px_25px_rgba(0,26,225,0.25)]
                  hover:opacity-95 transition
                "
              >
                View Recorded Session
                <span className="text-lg">▶</span>
              </button>
            </div>

            {/* ✅ WHAT WILL YOU LEARN */}
            <section className="space-y-4">
              <h3 className="font-bold text-[15px] text-gray-900">
                What will you learn
              </h3>

              <ul className="space-y-3 text-sm text-gray-700">
                {[
                  "Complete syllabus clarity",
                  "Exam pattern & question trends",
                  "Smart problem-solving techniques",
                  "Accuracy & time management",
                  "Common mistakes to avoid",
                  "Exam-ready strategy",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1.5 w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-l-[8px] border-l-[#3B82F6]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* ✅ TOPICS COVERING */}
            <section className="space-y-4">
              <h3 className="font-bold text-[15px] text-gray-900">
                Topics Covering
              </h3>

              <div className="flex flex-wrap gap-3">
                {[
                  "Self Empowerment",
                  "TNPSC Exam Prep",
                  "TNPSC Exam Prep",
                  "TNPSC Exam Prep",
                  "Cracking 1 on 1 Interview",
                  "Cracking 1 on 1 Interview",
                  "Cracking 1 on 1 Interview",
                ].map((tag, idx) => (
                  <span
                    key={idx}
                    className="
                      px-4 py-2
                      rounded-full
                      bg-[#F1F1F7]
                      text-[12px]
                      text-gray-700
                      border border-[#E6E6EE]
                      font-medium
                    "
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </section>

            {/* ✅ HOSTED BY */}
            <section className="space-y-4">
              <h3 className="font-bold text-[15px] text-gray-900">Hosted By</h3>

              <div className="bg-white rounded-[14px] border border-[#ECECF4] p-4 flex items-center gap-4 shadow-[0px_10px_25px_rgba(0,0,0,0.05)]">
                <Image
                  src="/assets/avatar.png"
                  alt="Mentor"
                  width={52}
                  height={52}
                  className="rounded-full"
                />

                <div className="flex-1">
                  <div className="flex items-center gap-1 text-yellow-400 text-sm mb-1">
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span className="text-gray-300">★</span>
                    <span className="text-gray-300">★</span>
                  </div>

                  <p className="font-semibold text-gray-900">
                    Senthi Saravanakumaran
                  </p>
                  <p className="text-[12px] text-gray-500">
                    10+ years of teaching experience. Helped 500+ students
                    secure AIR under 1000 in JEE Advanced.
                  </p>
                </div>

                <button className="px-4 py-2 border border-gray-300 rounded-[10px] text-sm font-semibold text-gray-700 hover:bg-gray-50 transition whitespace-nowrap">
                  View Profile
                </button>
              </div>
            </section>

            {/* ✅ WORKSHOPS & PROGRAMS */}
            <section className="space-y-4 pb-6">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-[15px] text-gray-900">
                  Workshops & Programs
                </h3>

                <div className="flex items-center gap-2">
                  <button className="h-8 w-8 rounded-full bg-white border border-gray-200 shadow-sm grid place-content-center">
                    <ChevronLeft size={16} className="text-gray-700" />
                  </button>
                  <button className="h-8 w-8 rounded-full bg-white border border-gray-200 shadow-sm grid place-content-center">
                    <ChevronRight size={16} className="text-gray-700" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[1, 2].map((i) => (
                  <div
                    key={i}
                    className="
                      bg-white rounded-[22px]
                      border border-[#EFEFF6]
                      shadow-[0px_14px_30px_rgba(0,0,0,0.08)]
                      overflow-hidden
                    "
                  >
                    <div className="relative h-[200px]">
                      <Image
                        src="/assets/new3.jpg"
                        alt="Workshop"
                        fill
                        className="object-cover"
                      />

                      {/* ✅ LIVE BADGE (YOUR EXACT CODE ✅) */}
                      <div
                        className="absolute top-3 right-3 flex items-center text-white text-[12px] font-semibold shadow"
                        style={{
                          height: "23.396px",
                          padding: "7.799px 7.799px 7.799px 11.698px",
                          gap: "3.899px",
                          borderRadius: "31.195px",
                          border: "1.95px solid #3AA729",
                          background:
                            "linear-gradient(90deg, #006629 0%, #55FF8E 100%)",
                        }}
                      >
                        Live
                        <span className="w-[6px] h-[6px] rounded-full bg-white" />
                      </div>
                    </div>

                    <div className="p-4 space-y-3">
                      <p className="text-[11px] text-gray-500 text-center">
                        SSC
                      </p>

                      <p className="text-[14px] font-semibold text-gray-900 text-center">
                        SSC Contest – Mixed Exam Syllabus
                      </p>

                      <div className="flex items-center justify-center">
                        <div className="flex rounded-[6px] overflow-hidden">
                          <span className="bg-white border px-3 py-1 text-[11px] font-semibold text-[#363DFE]">
                            23rd Dec
                          </span>
                          <span className="bg-[#FF6B6B] px-3 py-1 text-[11px] font-semibold text-white">
                            4:15 PM
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t">
                        <div className="flex items-center gap-2">
                          <Image
                            src="/assets/avatar.png"
                            alt="mentor"
                            width={32}
                            height={32}
                            className="rounded-full"
                          />
                          <div>
                            <p className="text-[12px] font-semibold text-gray-900">
                              Nithees
                            </p>
                            <p className="text-[11px] text-gray-500">
                              SSC Mentor
                            </p>
                          </div>
                        </div>

                        <button className="h-9 w-9 rounded-full bg-white border shadow-sm grid place-content-center">
                          <ChevronRight size={16} className="text-gray-800" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-center pt-2">
                <button className="px-5 py-2 rounded-[10px] border border-gray-300 bg-white text-sm font-semibold text-gray-800 shadow-sm hover:bg-gray-50 transition">
                  View All
                </button>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
