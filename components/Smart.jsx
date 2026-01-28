"use client";

import { motion } from "framer-motion";
import Image from "next/image";

/* =======================
   Animation Variants
======================= */
const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const fadeSide = (dir = 1) => ({
  hidden: { opacity: 0, x: 30 * dir },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
});

/* =======================
   Handwritten Arrow
======================= */
const HandwrittenArrow = () => (
  <motion.svg
    width="44"
    height="44"
    viewBox="0 0 44 44"
    fill="none"
    initial={{ pathLength: 0, opacity: 0 }}
    whileInView={{ pathLength: 1, opacity: 1 }}
    transition={{ duration: 0.9, ease: "easeOut" }}
  >
    {/* Curve */}
    <path
      d="M4 14 Q 18 6, 30 14 T 40 26"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />

    {/* Rotated Arrow Head */}
    <g transform="rotate(70 40 26)">
      <path
        d="M34 22 L40 26 L34 30"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  </motion.svg>
);

export default function Smart() {
  return (
    <section className="relative py-8 px-4 md:py-12 lg:py-20 bg-gradient-to-b from-[#EEF2FF] to-white overflow-hidden">
      <div className="max-w-[1200px] xl:max-w-[1400px] mx-auto space-y-12 md:space-y-16 lg:space-y-20 xl:space-y-24">
        {/* =======================
            ANALYTICS SECTION
        ======================== */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid lg:grid-cols-2 gap-8 md:gap-10 lg:gap-16 items-center"
        >
          {/* Text */}
          <motion.div
            variants={fadeSide(-1)}
            className="space-y-4 md:space-y-6 lg:space-y-8 order-2 lg:order-1"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">
              Real-time analytics with
              <span className="text-black"> actionable insights</span>
            </h2>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-2xl font-bold">
              You don't need to analyze data – Getair1 turns your practice into
              clear insights.
            </h2>
            <p className="text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed">
              Track accuracy, speed, and topic-wise performance in real time.
              Instantly identify weak areas, adjust your study plan, and focus
              more on what truly improves your score.
            </p>
          </motion.div>

          {/* Dashboard */}
          <motion.div
            variants={fadeSide(1)}
            className="relative order-1 lg:order-2"
          >
            <div className="absolute -top-6 -right-2 md:-top-8 md:right-2 lg:-top-10 lg:right-60 flex items-center gap-2 text-gray-700">
              <span className="font-['Caveat',cursive] text-sm sm:text-base md:text-lg lg:text-xl">
                Smarter teams start here
              </span>
              <div className="w-6 h-6 md:w-8 md:h-8 lg:w-10 lg:h-10">
                <HandwrittenArrow />
              </div>
            </div>

            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="bg-white rounded-xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-5 md:p-6 lg:p-8 shadow-lg md:shadow-xl lg:shadow-2xl"
            >
              {/* Dashboard Header */}
              <div className="mb-4 sm:mb-6 md:mb-8">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-1 sm:mb-2">
                  Daily Traffic
                </h3>
                <div className="flex flex-wrap items-baseline gap-1 sm:gap-2">
                  <span className="text-2xl sm:text-3xl md:text-4xl font-bold">
                    2,579
                  </span>
                  <span className="text-gray-500 text-sm sm:text-base">
                    visitors
                  </span>
                  <span className="ml-2 sm:ml-4 px-2 py-1 sm:px-3 sm:py-1 bg-green-50 text-green-600 rounded-full text-xs sm:text-sm font-medium">
                    +2.85%
                  </span>
                </div>
              </div>

              {/* Chart */}
              <div className="mb-4 sm:mb-6">
                <div className="flex justify-between items-center mb-2 sm:mb-3 md:mb-4">
                  <span className="text-xs sm:text-sm text-gray-500">
                    Performance
                  </span>
                  <span className="text-xs sm:text-sm text-gray-500">
                    Weekly
                  </span>
                </div>
                <div className="flex items-end justify-between h-24 sm:h-32 md:h-40 lg:h-44 border-b">
                  {[40, 65, 50, 85, 75, 60, 90].map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${h}%` }}
                      transition={{
                        delay: i * 0.1,
                        duration: 0.6,
                        ease: "easeOut",
                      }}
                      className="w-4 sm:w-6 md:w-8 lg:w-10 rounded-t-sm sm:rounded-t-md lg:rounded-t-lg bg-gradient-to-t from-purple-600 to-purple-400"
                    />
                  ))}
                </div>
              </div>

              {/* Tooltip */}
              <motion.div
                variants={fadeUp}
                className="absolute -bottom-3 left-16 sm:-bottom-4 sm:-right-3 md:-bottom-5 md:-right-4 lg:-bottom-6 lg:-right-4 bg-black text-white text-xs sm:text-sm px-3 py-2 sm:px-4 sm:py-2 md:px-5 md:py-3 rounded-lg sm:rounded-xl shadow-lg max-w-[160px] sm:max-w-[200px] md:max-w-[240px] lg:max-w-[320px]"
              >
                <p className="font-medium">See progress instantly</p>
                <p className="text-gray-300 text-xs">
                  Instead of waiting for weekly summaries.
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* =======================
    COLLABORATION SECTION
======================== */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid lg:grid-cols-2 gap-8 md:gap-10 lg:gap-16 items-center"
        >
          {/* IMAGE SIDE */}
          <motion.div variants={fadeSide(-1)} className="relative">
            {/* Handwritten label */}
            <div className="absolute -top-10 left-6 flex items-center gap-2 text-gray-700 z-20">
              <span className="font-['Caveat',cursive] text-sm sm:text-base md:text-lg">
                Smarter teams start here
              </span>
              <div className="w-6 h-6">
                <HandwrittenArrow />
              </div>
            </div>

            {/* Image Card */}
            <motion.div
              whileHover={{ y: 7 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="relative rounded-3xl overflow-hidden shadow-xl bg-white"
            >
              <div className="relative aspect-[4/3] w-[100%] mx-auto">
                <Image
                  src="/assets/teamcollab.png"
                  alt="Team Collaboration"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Bottom Stat Card */}
              <motion.div
                variants={fadeUp}
                className="absolute bottom-4 right-4 bg-white rounded-xl shadow-lg px-4 py-3 max-w-[320px]"
              >
                <p className="text-sm font-medium text-gray-900">
                  Teams that use SaaSsy App report
                </p>
                <p className="text-lg font-bold text-gray-900">
                  45% faster project delivery.
                </p>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* TEXT SIDE */}
          <motion.div variants={fadeSide(1)} className="space-y-4 md:space-y-6">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
              Learning together leads to <br />
              better results
            </h2>

            <p className="text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl">
              Preparing alone can feel overwhelming. With Getair1, you learn
              alongside mentors and fellow aspirants who share the same goals.
              Ask questions, discuss strategies, and stay motivated through a
              supportive learning community that keeps you consistent and
              focused until exam day.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
