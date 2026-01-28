"use client";

import Image from "next/image";
import { useParams } from "next/navigation";
import {
  CheckCircle,
  Zap,
  Star,
  User,
  MessageSquare,
} from "lucide-react";
import { Calendar2, Timer1 } from "iconsax-react";

/* =========================
   MOCK DYNAMIC DATA
========================= */
const mentorData = {
  "sara-tendulker": {
    name: "Sara Tendulker",
    category: "GATE",
    role: "JEE Trainer & Mentor",
    qualification: "PhD in Physics, IIT Bombay, 5+ Years Experience",
    rating: 4.5,
    reviews: 2400,
    programs: 500,
    availability: true,
    image: "/assets/sara.png",

    about: [
      "A focused, contest-style workshop designed to guide you through the entire TNPSC Group 4 syllabus in a structured mixed format.",
      "Through practical problem-solving, exam-based questions, and real-time strategies, you’ll learn to improve speed, accuracy, and confidence.",
    ],

    learnings: [
      "Complete syllabus clarity",
      "Exam pattern & question trends",
      "Smart problem-solving techniques",
      "Accuracy & time management",
      "Common mistakes to avoid",
      "Exam-ready strategy",
    ],

    expertise: [
      "Self Empowerment",
      "TNPSC Exam Prep",
      "TNPSC Exam Prep",
      "Cracking 1 on 1 Interview",
      "Cracking 1 on 1 Interview",
      "Cracking 1 on 1 Interview",
    ],

    workshops: [
      {
        id: 1,
        title: "TNPSC Group 4 Contest Mixed Exam Syllabus.",
        date: "Oct 24, 5:00 PM",
        duration: "2.5 Hours",
        level: "Intermediate",
        mode: "Live",
        category: "GATE",
        image: "/assets/classimage1.png",
      },
      {
        id: 2,
        title: "TNPSC Group 4 Contest Mixed Exam Syllabus.",
        date: "Oct 24, 5:00 PM",
        duration: "2.5 Hours",
        level: "Intermediate",
        mode: "Live",
        category: "GATE",
        image: "/assets/classimage1.png",
      },
    ],
  },
};

/* =========================
   PAGE
========================= */
export default function MentorDetailsPage() {
  const { slug } = useParams();
  const mentor = mentorData[slug];

  if (!mentor) {
    return (
      <div className="p-16 text-center text-gray-500">
        Mentor not found
      </div>
    );
  }

  return (
    <main className="max-w-full mx-auto px-2 py-10">
      {/* ================= TOP PROMO BANNER ================= */}
<section className="relative w-full overflow-hidden mt-6">
  {/* Gradient Background */}
  <div
    className="absolute inset-0"
    style={{
      background:
        "linear-gradient(90deg, rgba(31, 15, 87, 1) 0%, rgba(10, 0, 33, 1) 100%)",
    }}
  />

  {/* Content */}
  <div className="relative max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-center gap-4 text-white">
    <p className="text-sm sm:text-base font-medium text-center">
      Connect with our expertise mentors.
    </p>

    <button className="inline-flex items-center gap-2 bg-white text-gray-900 px-4 py-2 rounded-lg text-sm font-medium shadow hover:bg-gray-100 transition">
      <svg
        width="16"
        height="16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path d="M12 3v12" />
        <path d="M7 10l5 5 5-5" />
        <path d="M5 21h14" />
      </svg>
      Download App
    </button>
  </div>
</section>


      {/* BREADCRUMB */}
      <p className="text-sm text-gray-500 mb-6">
        Mentors <span className="mx-2">›</span> {mentor.category}
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-[420px_1fr] gap-14">

        {/* LEFT */}
        <aside className="sticky top-24 h-fit">
          <div className="relative rounded-[28px] overflow-hidden bg-gradient-to-b from-[#B2C4DE] to-[#002B66] p-6">
            <Image
              src={mentor.image}
              alt={mentor.name}
              width={360}
              height={460}
              className="relative z-10 object-contain mx-auto"
              priority
            />
          </div>
        </aside>

        {/* RIGHT */}
        <section className="space-y-10">

          {/* HEADER */}
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              {mentor.name}
              <span className="text-blue-600">✔</span>
            </h1>

            <p className="text-blue-600 font-medium mt-1">
              {mentor.role}
            </p>

            <p className="text-gray-600 text-sm mt-2">
              {mentor.qualification}
            </p>

            {mentor.availability && (
              <span
                className="inline-flex items-center gap-1 mt-4 px-4 py-1.5 rounded-full text-xs text-white"
                style={{
                  backgroundColor: "rgba(22,168,10,1)",
                  border: "1px solid rgba(139,252,130,1)",
                }}
              >
                ALL TIME AVAILABILITY <Zap size={12} />
              </span>
            )}
          </div>

          {/* STATS */}
          <div className="grid grid-cols-3 gap-6">
            <Stat icon={User} value="500+" label="Programs" />
            <Stat icon={MessageSquare} value="2,400" label="Reviews" />
            <Stat icon={Star} value="4.5" label="Rating" />
          </div>

          {/* ABOUT */}
          <Block title="About the Mentor">
            {mentor.about.map((p, i) => (
              <p key={i} className="text-gray-700 text-sm leading-relaxed">
                {p}
              </p>
            ))}
          </Block>

          {/* LEARNINGS */}
          <Block title="What will you learn">
            <ul className="space-y-3">
              {mentor.learnings.map((item, i) => (
                <li key={i} className="flex gap-2 text-sm">
                  <span className="text-blue-500">▶</span>
                  {item}
                </li>
              ))}
            </ul>
          </Block>

          {/* EXPERTISE */}
          <Block title="Expertise In">
            <div className="flex flex-wrap gap-3">
              {mentor.expertise.map((tag, i) => (
                <span
                  key={i}
                  className="px-4 py-1.5 rounded-full bg-gray-100 text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Block>

          {/* ================= WORKSHOPS (UPDATED UI) ================= */}
          <Block
            title="Workshops & Programs"
            rightAction={<span className="text-blue-600 text-sm">Clear All</span>}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {mentor.workshops.map((w) => (
                <WorkshopCard key={w.id} data={w} />
              ))}
            </div>
          </Block>

        </section>
      </div>
    </main>
  );
}

/* =========================
   COMPONENTS
========================= */

const Block = ({ title, children, rightAction }) => (
  <div className="space-y-4">
    <div className="flex justify-between items-center">
      <h2 className="text-lg font-semibold">{title}</h2>
      {rightAction}
    </div>
    {children}
  </div>
);

const Stat = ({ icon: Icon, value, label }) => (
  <div className="flex items-center gap-3 bg-white rounded-xl p-4 shadow">
    <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
      <Icon size={18} />
    </div>
    <div>
      <p className="font-bold">{value}</p>
      <p className="text-xs text-gray-500">{label}</p>
    </div>
  </div>
);

/* =========================
   UPDATED WORKSHOP CARD (FROM FIRST PAGE)
========================= */
const WorkshopCard = ({ data }) => (
  <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">

    <div className="relative h-40">
      <Image
        src={data.image}
        alt={data.title}
        fill
        className="object-cover"
      />
    </div>

    <div className="p-4 space-y-3">
      <div className="flex items-center gap-2 text-xs">
        <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-100 text-green-700">
          ● Live
        </span>
        <span className="px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
          {data.level}
        </span>
        <span className="ml-auto text-gray-400">
          {data.category}
        </span>
      </div>

      <p className="text-sm font-semibold">
        {data.title}
      </p>

      <div className="flex items-center gap-4 text-xs text-gray-500">
        <div className="flex items-center gap-1">
          <Calendar2 size="14" />
          {data.date}
        </div>
        <div className="flex items-center gap-1">
          <Timer1 size="14" />
          {data.duration}
        </div>
      </div>

      <button className="w-full py-2 rounded-lg text-white text-sm
                         bg-gradient-to-r from-indigo-500 to-purple-600">
        View Details
      </button>
    </div>
  </div>
);
