"use client";

import Image from "next/image";
import { Clock, CalendarDays, ChevronRight } from "lucide-react";

/* ================= MOCK DATA ================= */
const contest = {
  category: "TNPSC",
  breadcrumb: "National Scholarship Test 2024",
  title: "TNPSC Group 4 Mixed Exam Contest",
  status: "Live",
  level: "Intermediate",
  date: "Oct 24, 5:00 PM",
  duration: "2.5 Hours",
  entry: 49,
  participants: 243,
  totalSlots: 500,
  description: [
    "A focused, contest-style workshop designed to guide you through the entire TNPSC Group 4 syllabus in a structured mixed format. This session helps you clearly understand what topics to prioritize, how to prepare effectively, and how to approach the exam to score higher.",
    "Through practical problem-solving, exam-based questions, and real-time strategies, you’ll learn to improve speed, accuracy, and confidence, making you fully prepared for the actual TNPSC Group 4 exam.",
  ],
  prizes: [
    { rank: "1", reward: "1000", highlight: true },
    { rank: "2-5", reward: "500" },
    { rank: "5-10", reward: "300" },
    { rank: "10-20", reward: "100" },
  ],
  topics: [
    "Self Empowerment",
    "TNPSC Exam Prep",
    "TNPSC Exam Prep",
    "TNPSC Exam Prep",
    "Cracking 1 on 1 Interview",
    "Cracking 1 on 1 Interview",
    "Cracking 1 on 1 Interview",
    "Cracking 1 on 1 Interview",
  ],
  logo: "/assets/tnpsclogo.png",
};

/* ================= PAGE ================= */
export default function ContestDetailsPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* ================= BREADCRUMB ================= */}
      <div className="max-w-7xl mx-auto px-4 pt-6 text-[13px] text-gray-500">
        ← Contests &nbsp;›&nbsp; {contest.category} &nbsp;›&nbsp;
        <span className="text-[#0F172A] font-medium">{contest.breadcrumb}</span>
      </div>

      {/* ================= MAIN LAYOUT ================= */}
      <section className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-[420px_1fr] gap-10 lg:gap-14">
        {/* ================= LEFT (STICKY IMAGE) ================= */}
        <aside className="lg:sticky lg:top-24 h-fit flex justify-center lg:justify-start">
          <div className="w-full max-w-[420px] flex items-center justify-center">
            <Image
              src={contest.logo}
              alt="Contest Logo"
              width={460}
              height={460}
              priority
              className="object-contain"
            />
          </div>
        </aside>

        {/* ================= RIGHT CONTENT (SCROLL) ================= */}
        <div className="space-y-8">
          {/* TOP BADGES (use old Live badge style) */}
          <div className="flex items-center gap-3 flex-wrap">
            {contest.status === "Live" && (
              <div
                className="inline-flex h-[22px] px-[10px] items-center gap-1.5 rounded-[30px] text-white text-xs font-bold"
                style={{
                  border: "1.829px solid #3AA729",
                  background: "linear-gradient(90deg, #006629 0%, #55FF8E 100%)",
                }}
              >
                Live
                <div className="w-1.5 h-1.5 rounded-full bg-white" />
              </div>
            )}

            <span className="inline-flex items-center px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-sm font-medium">
              {contest.level}
            </span>
          </div>

          {/* TITLE */}
          <h1 className="text-[28px] sm:text-[34px] leading-tight font-semibold text-black max-w-3xl">
            {contest.title}
          </h1>

          {/* META LINE */}
          <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <CalendarDays size={16} />
              {contest.date}
            </div>

            <div className="flex items-center gap-2">
              <Clock size={16} />
              {contest.duration}
            </div>
          </div>

          {/* ENTRY (use old icons like your list page code) */}
          <div className="flex items-center gap-3 mt-1">
            {/* Entry icon */}
            <div className="w-6 h-6 rounded-full flex items-center justify-center overflow-hidden">
              <Image
                src="/assets/entry.png"
                alt="Entry Icon"
                width={24}
                height={24}
                className="object-contain"
              />
            </div>

            <span className="text-[15px] sm:text-[16px] font-medium text-black">
              Entry : {contest.entry}
            </span>

            {/* Coin icon */}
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

          {/* DESCRIPTION */}
          <div className="space-y-4 text-[14px] text-gray-700 leading-relaxed max-w-3xl">
            {contest.description.map((text, i) => (
              <p key={i}>{text}</p>
            ))}
          </div>

          {/* TOPICS COVERING */}
          <div>
            <h3 className="text-[15px] font-semibold text-black mb-4">
              Topics Covering
            </h3>

            <div className="flex flex-wrap gap-3 max-w-3xl">
              {contest.topics.map((topic, i) => (
                <span
                  key={i}
                  className="px-4 py-2 rounded-full bg-[#F1F2F4] text-[13px] font-medium text-gray-800"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>

          {/* PRICE DISTRIBUTION TABLE */}
          <div>
            <h3 className="text-[15px] font-semibold text-black mb-4">
              Price Distribution
            </h3>

            <div className="w-full max-w-3xl overflow-hidden rounded-xl border border-gray-200">
              {/* Table Header */}
              <div className="grid grid-cols-2 bg-[#2F2F2F] text-white text-[13px] font-semibold">
                <div className="px-6 py-3 text-center">RANK</div>
                <div className="px-6 py-3 text-center">PRICE</div>
              </div>

              {/* Rows */}
              {contest.prizes.map((p, i) => (
                <div
                  key={i}
                  className="grid grid-cols-2 border-t border-gray-200"
                >
                  <div className="px-6 py-3 text-center font-semibold text-black bg-gradient-to-r from-[#F9E58B] to-[#A99018]">
                    {p.rank}
                  </div>

                  <div className="px-6 py-3 text-center text-gray-800 font-medium bg-white">
                    x {p.reward} CREDIT POINTS
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* TERMS & CONDITIONS */}
          <div className="pt-4">
            <h3 className="text-[15px] font-semibold text-black mb-3">
              Terms & Conditions
            </h3>

            <p className="text-[13px] text-gray-600 leading-relaxed max-w-3xl">
              GetAir1 collects basic personal and usage information to provide
              access to contests, tests, and learning features, improve user
              experience, and share important updates. We use standard security
              measures to protect your data and do not sell personal information
              to third parties. Payments and analytics may be handled by trusted
              partners. By using GetAir1, you agree to this privacy policy and
              its updates.
            </p>
          </div>

          {/* WITHDRAWAL POLICY */}
          <div className="pt-2 pb-6">
            <h3 className="text-[15px] font-semibold text-black mb-3">
              Withdrawal Policy
            </h3>

            <p className="text-[13px] text-gray-600 leading-relaxed max-w-3xl">
              GetAir1 contests are open to registered users and are evaluated
              based on score, accuracy, and time taken. Rankings and rewards,
              including G-Credits, are final, non-transferable, and
              non-refundable. Any unfair practice may lead to disqualification.
              GetAir1 reserves the right to modify, reschedule, or cancel
              contests. Participation implies acceptance of these terms.
            </p>
          </div>

         
        </div>
      </section>
    </main>
  );
}
