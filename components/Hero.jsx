"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-white">
      {/* ✅ BG IMAGE WRAPPER (Responsive Heights) */}
      <div
        className="
          relative w-full
          h-[520px]
          sm:h-[620px]
          md:h-[750px]
          lg:h-[880px]
          xl:h-[1000px]
          2xl:h-[1200px]
        "
      >
        {/* ✅ Background Image */}
        <Image
          src="/hero/bgfinpng.png"
          alt="Hero Background"
          fill
          priority
          className="object-cover"
        />

        {/* ✅ Slight overlay for readability */}
        <div className="absolute inset-0 bg-black/15" />

        {/* ✅ CONTENT */}
        <div
          className="
            absolute inset-0 z-10
            flex flex-col items-center justify-start
            pt-8 sm:pt-14 md:pt-16
            px-4 sm:px-6 lg:px-8
            pb-10 sm:pb-14
          "
        >
          {/* ✅ LOGO */}
          <Image
            src="/assets/getairlogowhite.png"
            alt="getair1"
            width={90}
            height={100}
            className="h-auto w-[75px] sm:w-[95px] md:w-[105px]"
            priority
          />

          {/* ✅ RIBBON */}
          <div className="mt-4 sm:mt-5 flex justify-center">
            <div
              className="
                h-[29px]
                px-3 sm:px-4
                flex items-center gap-2
                rounded-[32px]
                bg-white/10 border border-white/20 backdrop-blur-sm
              "
            >
              <span className="w-5 h-5 rounded-full bg-white/15 flex items-center justify-center text-white text-xs">
                ✓
              </span>

              <p className="text-white text-[10px] sm:text-[13px] font-medium">
                Trusted by aspirants, mentors & institutions across India.
              </p>
            </div>
          </div>

          {/* ✅ TITLE + CONTENT */}
          <div className="mt-5 sm:mt-6 text-center w-full max-w-5xl">
            <h1
              className="
                text-white font-[600]
                tracking-[-1px] sm:tracking-[-2px]
                leading-[34px] sm:leading-[44px] md:leading-[54px] lg:leading-[64px]
                text-[24px] sm:text-[34px] md:text-[44px] lg:text-[56px]
                px-2
              "
            >
              India’s Smart Platform for{" "}
              <span className="relative inline-block text-[#FCFF4F]">
                Competitive Exam

                {/* ✅ Underline SVG */}
                <span className="absolute left-0 right-0 -bottom-2 sm:-bottom-3 flex justify-center pointer-events-none">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="247"
                    height="10"
                    viewBox="0 0 247 10"
                    fill="none"
                    className="w-[120px] sm:w-[160px] md:w-[200px] lg:w-[246px] h-auto rotate-[2deg]"
                  >
                    <path
                      d="M187.696 2.7733C188.612 3.30228 189.502 3.81265 190.492 4.37972..."
                      fill="#FCFF4F"
                    />
                  </svg>
                </span>
              </span>{" "}
              Preparation
            </h1>

            {/* ✅ DESCRIPTION */}
            <p
              className="
                mt-3 sm:mt-5
                text-[#EFEFEF]
                text-[12px] sm:text-[14px] md:text-[16px] lg:text-[18px]
                leading-[18px] sm:leading-[22px] md:leading-[26px] lg:leading-[28px]
                max-w-[310px] sm:max-w-[520px] md:max-w-2xl
                mx-auto
                px-2
              "
            >
              Learn, practice, and crack competitive exams with expert mentors,
              structured study plans, daily practice tests, and real exam
              strategies
            </p>

            {/* ✅ BUTTONS */}
            <div
              className="
                mt-5 sm:mt-7
                flex flex-col sm:flex-row
                justify-center items-center
                gap-3 sm:gap-4
                w-full
              "
            >
              <button
                className="
                  w-full max-w-[260px] sm:w-auto
                  px-5 sm:px-6
                  py-2.5 sm:py-3
                  rounded-[7.66px]
                  bg-white text-black
                  font-semibold
                  text-[13px] sm:text-sm
                "
              >
                JOIN FREE CONTEST
              </button>

              <button
                className="
                  w-full max-w-[260px] sm:w-auto
                  px-5 sm:px-6
                  py-2.5 sm:py-3
                  rounded-[7.66px]
                  border border-white/40
                  text-white
                  font-semibold
                  text-[13px] sm:text-sm
                "
              >
                EXPLORE PROGRAMS
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
