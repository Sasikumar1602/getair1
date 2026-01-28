"use client";

import Image from "next/image";

export default function CareersPage() {
  return (
    <main className="w-full min-h-screen bg-[#F5F6FF]">

      {/* ================= HERO ================= */}
      <section
        className="relative w-full"
        style={{
          background:
            "linear-gradient(90deg, rgba(31, 15, 87, 1) 0%, rgba(10, 0, 33, 1) 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center text-white">

          {/* LEFT */}
          <div className="space-y-6">
            <span className="inline-block text-sm font-semibold tracking-wide text-purple-200 uppercase">
              Careers at GETAIR1
            </span>

            <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold leading-tight">
              Shape the Future <br /> of Competitive Exams
            </h1>

            <p className="text-purple-200 max-w-xl leading-relaxed">
              GETAIR1 is building India’s most trusted exam preparation
              ecosystem for TNPSC, SSC, Banking & Government exams.
              Join us to create real impact for lakhs of students.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="#open-roles"
                className="px-8 py-3 rounded-lg bg-white text-[#1F0F57] font-semibold hover:opacity-90 transition"
              >
                View Open Roles
              </a>
              <a
                href="#life"
                className="px-8 py-3 rounded-lg border border-white/30 hover:bg-white/10 transition"
              >
                Life at GETAIR1
              </a>
            </div>
          </div>

          {/* RIGHT */}
          <div className="relative h-[280px] sm:h-[360px] lg:h-[440px] rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
              alt="Team collaboration"
              fill
              className="object-cover"
            />
          </div>

        </div>
      </section>

      {/* ================= WHY WORK ================= */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Why work at GETAIR1
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            We are a mission-driven startup focused on clarity, learning,
            and long-term student success.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Meaningful Impact",
              desc: "Your work directly helps students crack competitive exams and change their careers.",
            },
            {
              title: "Remote-First Culture",
              desc: "Work from anywhere with flexible hours and outcome-driven goals.",
            },
            {
              title: "Rapid Growth",
              desc: "Learn fast, take ownership, and grow with a high-impact EdTech product.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl p-8 shadow hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= LIFE AT GETAIR1 ================= */}
      <section id="life" className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Life at GETAIR1
            </h2>
            <p className="mt-4 text-gray-600 max-w-xl">
              A fast-moving, student-focused team that believes in clarity,
              collaboration, and continuous improvement.
            </p>
          </div>
          <a className="text-[#1F0F57] font-semibold hover:underline">
            Follow our journey →
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            "https://images.unsplash.com/photo-1552664730-d307ca884978",
            "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
            "https://images.unsplash.com/photo-1522071820081-009f0129c71c",
            "https://images.unsplash.com/photo-1543269865-cbf427effbad",
          ].map((src, i) => (
            <div
              key={i}
              className="relative h-48 rounded-xl overflow-hidden"
            >
              <Image
                src={src}
                alt="GETAIR1 team"
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      {/* ================= OPEN ROLES ================= */}
      <section
        id="open-roles"
        className="py-20"
        style={{
          background:
            "linear-gradient(180deg, rgba(31, 15, 87, 0.06), rgba(10, 0, 33, 0.06))",
        }}
      >
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="inline-block px-4 py-1 rounded-full bg-purple-100 text-[#1F0F57] text-sm font-semibold">
              We’re hiring
            </span>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold text-gray-900">
              Open Positions
            </h2>
          </div>

          <div className="space-y-6">
            {[
              {
                role: "Frontend Developer (Next.js)",
                type: "Full-time • Remote",
              },
              {
                role: "Content & Curriculum Specialist",
                type: "Full-time • Hybrid",
              },
              {
                role: "Student Success Intern",
                type: "Internship • Remote",
              },
            ].map((job) => (
              <div
                key={job.role}
                className="bg-white rounded-xl p-6 flex flex-col sm:flex-row justify-between gap-4 shadow hover:shadow-md transition"
              >
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {job.role}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    {job.type}
                  </p>
                </div>
                <button
                  className="px-6 py-2 rounded-lg text-white font-medium"
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(31, 15, 87, 1), rgba(10, 0, 33, 1))",
                  }}
                >
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CONTACT CTA ================= */}
      <section className="py-20 bg-[#0A0021] text-white text-center px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Don’t see a suitable role?
        </h2>
        <p className="text-purple-200 max-w-xl mx-auto mb-6">
          We’re always open to passionate educators, developers, and
          problem-solvers who believe in our mission.
        </p>
        <a
          href="mailto:careers@getair1.com"
          className="text-lg font-semibold underline underline-offset-4 hover:text-purple-300"
        >
          careers@getair1.com
        </a>
      </section>

    </main>
  );
}
