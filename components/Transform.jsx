"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Image from "next/image";

/* ================= HANDWRITTEN ARROW ================= */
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
    <path
      d="M4 14 Q 18 6, 30 14 T 40 26"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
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

/* ================= MAIN SECTION ================= */
export default function Transform() {
  return (
    <section className="relative bg-[#FAFAFA] py-20 px-4">
      <div className="max-w-7xl mx-auto">

        {/* ================= HEADER ================= */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-md border bg-white shadow-sm text-xs font-medium"
          >
            <Image src="/icons/bluerectangle.png" alt="" width={14} height={14} />
            KEY SERVICES
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-semibold text-gray-900"
          >
            Transform your preparation journey
            
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-6 max-w-2xl mx-auto text-gray-500 text-base"
          >
            Getair1 helps you move from confusion to confidence with clarity,
            guidance, and smart preparation tools.
          </motion.p>
        </div>

        {/* ================= CARDS ================= */}
        <div className="grid md:grid-cols-2 gap-10 items-start">

          {/* ================= BEFORE CARD ================= */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-[28px] p-10 shadow-sm"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-md border text-xs font-medium">
              <Image src="/icons/bluerectangle.png" alt="" width={14} height={14} />
              BEFORE SAASSY APP
            </div>

            <h3 className="text-2xl font-semibold text-gray-900 mb-8">
              Confusion, scattered study, <br /> low confidence
            </h3>

            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] mb-6">
              <Image
                src="/assets/transformimage1.png"
                alt=""
                fill
                className="object-cover"
              />
            </div>

            <p className="text-sm text-gray-500 text-center">
              Switching between books, videos, and notes — yet unsure if
              you’re improving?
            </p>
          </motion.div>

          {/* ================= AFTER CARD ================= */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Annotation */}
            <div className="absolute -top-14 right-10 flex items-center gap-2 text-gray-600">
              <span className="font-['Caveat',cursive] text-xl">
                Impact made visible
              </span>
              <HandwrittenArrow />
            </div>

            {/* Gradient border */}
            <div className="p-[10px] rounded-[32px] bg-gradient-to-br from-blue-500 via-purple-500 to-yellow-400">
              <div className="bg-white rounded-[28px] p-10 relative">

                <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-md border bg-white text-xs font-medium">
                  <Image src="/icons/bluerectangle.png" alt="" width={14} height={14} />
                                                      
                  WITH SAASSY APP
                </div>

                <h3 className="text-2xl font-semibold text-gray-900 mb-8">
                  Clear direction, focused preparation, <br /> real progress
                </h3>

                <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
                  <Image
                    src="/assets/transformimage2.png"
                    alt=""
                    fill
                    className="object-cover"
                  />

                  {/* Floating checklist */}
                  <div className="absolute bottom-6 right-6 bg-white rounded-2xl shadow-lg p-4 space-y-3 w-56">
                    {[
                      "Smarter study flow",
                      "Consistent improvement",
                      "Exam-ready mindset",
                    ].map((item) => (
                      <div key={item} className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-md bg-black flex items-center justify-center">
                          <Check size={14} className="text-white" />
                        </div>
                        <span className="text-sm text-gray-700">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="mt-8 text-sm text-gray-500 text-center">
                  Everything works together — learn, practice, analyze, and
                  improve with clarity.
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
