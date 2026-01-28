"use client";

import { useState } from "react";
import Image from "next/image";

export default function RecordedSessionsSection() {
  return (
    <section className="w-full bg-white py-14 sm:py-16 md:py-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* ===== Top Heading ===== */}
        <div className="text-center max-w-3xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 bg-gray-50 shadow-sm">
           <Image src="/icons/bluerectangle.png" alt="" width={14} height={14} />
            <span className="text-xs font-semibold tracking-wide text-gray-800 uppercase">
              Recorded Sessions
            </span>
          </div>

          {/* Title */}
          <h2 className="mt-5 text-2xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
            Learn Anytime with Recorded Sessions
          </h2>

          {/* Desc */}
          <p className="mt-4 text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed">
            Watch expert sessions and revise important topics at your own pace.
          </p>
        </div>

        {/* ===== Video Grid ===== */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          <VideoCard
            title="RRB Aptitude Strategy Sessions"
            subtitle="Prepare Smart. Perform Better."
            youtubeId="dQw4w9WgXcQ"
          />

          <VideoCard
            title="Interview Cracking"
            subtitle="Live Guidance. Real Exam Focus."
            youtubeId="ysz5S6PUM-U"
          />
        </div>

        {/* ===== Button ===== */}
        <div className="mt-12 sm:mt-14 flex justify-center">
          <button
            className="
              px-6 sm:px-8 py-3
              rounded-xl
              border border-gray-900
              text-gray-900
              font-semibold
              text-sm sm:text-base
              hover:bg-gray-900 hover:text-white
              transition-all
            "
          >
            View Recorded Sessions
          </button>
        </div>
      </div>
    </section>
  );
}

/* =========================================
   VIDEO CARD
========================================= */
function VideoCard({ title, subtitle, youtubeId }) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="w-full">
      {/* Video Box */}
      <div className="relative w-full overflow-hidden rounded-2xl bg-black shadow-md border border-gray-200">
        {/* Responsive Aspect Ratio */}
        <div className="relative w-full aspect-[16/9]">
          {!isPlaying ? (
            <>
              {/* Thumbnail */}
              <img
                src={`https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`}
                alt={title}
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Dark overlay */}
              <div className="absolute inset-0 bg-black/25" />

              {/* Play Button */}
              <button
                onClick={() => setIsPlaying(true)}
                className="
                  absolute inset-0
                  flex items-center justify-center
                  group
                "
                aria-label="Play video"
              >
                <div
                  className="
                    w-16 h-16 sm:w-20 sm:h-20
                    rounded-full
                    bg-white/25 backdrop-blur-md
                    border border-white/40
                    flex items-center justify-center
                    group-hover:scale-110
                    transition-transform
                  "
                >
                  <div
                    className="
                      w-0 h-0
                      border-l-[14px] border-l-white
                      border-y-[10px] border-y-transparent
                      ml-1
                    "
                  />
                </div>
              </button>
            </>
          ) : (
            <iframe
              className="absolute inset-0 w-full h-full"
              src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`}
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          )}
        </div>
      </div>

      {/* Text Under Video */}
      <div className="text-center mt-6 sm:mt-7 px-2">
        <h3 className="text-lg sm:text-2xl font-extrabold text-gray-900">
          {title}
        </h3>
        <p className="mt-2 text-sm sm:text-base text-gray-600">{subtitle}</p>
      </div>
    </div>
  );
}
