"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X, ChevronDown, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProgramsOpen, setIsProgramsOpen] = useState(false);

  // ✅ Video modal state
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const programsRef = useRef(null);

  // ✅ Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (programsRef.current && !programsRef.current.contains(event.target)) {
        setIsProgramsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ✅ Close video on ESC
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setIsVideoOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  // ✅ Close mobile menu when screen becomes desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-[9999] w-full bg-white">
        {/* ✅ TOP HEADER */}
        <div className="w-full bg-white border-b relative z-[9999]">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[60px] h-[78px] flex items-center justify-between">
            {/* LEFT SIDE (LOGO + NAV) */}
            <div className="flex items-center gap-6 lg:gap-10">
              {/* LOGO + SEPARATOR */}
              <div className="flex items-center gap-4 sm:gap-6">
                <Link href="/" className="flex items-center">
                  <Image
                    src="/assets/getairlogofinal.png"
                    alt="Getair"
                    width={120}
                    height={34}
                    className="h-[30px] sm:h-[34px] w-auto"
                    priority
                  />
                </Link>

                {/* Vertical Separator */}
                <span className="hidden md:block w-[1px] h-[28px] bg-[#D9D9D9]" />
              </div>

              {/* ✅ DESKTOP NAV */}
              <nav className="hidden md:flex items-center gap-6 lg:gap-10 text-[13px] lg:text-[14px] font-semibold tracking-wide text-black">
                <Link href="/" className="hover:text-blue-600 transition">
                  HOME
                </Link>

                <Link href="/contest" className="hover:text-blue-600 transition">
                  CONTESTS
                </Link>

                {/* ✅ PROGRAMS (CLICK DROPDOWN ✅) */}
                <div className="relative" ref={programsRef}>
                  <button
                    type="button"
                    onClick={() => setIsProgramsOpen((p) => !p)}
                    className="flex items-center gap-1 hover:text-blue-600 transition"
                  >
                    PROGRAMS
                    <ChevronDown
                      size={16}
                      className={`transition-transform ${
                        isProgramsOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* ✅ Dropdown */}
                  {isProgramsOpen && (
                    <div
                      className="
                        absolute left-0 top-full mt-3 w-56 rounded-xl bg-white border shadow-lg overflow-hidden
                        z-[99999]
                      "
                    >
                      <Link
                        href="/mentors"
                        onClick={() => setIsProgramsOpen(false)}
                        className="block px-4 py-3 text-sm hover:bg-gray-50"
                      >
                        Mentorships
                      </Link>

                      <Link
                        href="/mentorship"
                        onClick={() => setIsProgramsOpen(false)}
                        className="block px-4 py-3 text-sm hover:bg-gray-50"
                      >
                        Workshops
                      </Link>
                    </div>
                  )}
                </div>

                

                <Link href="/contact" className="hover:text-blue-600 transition">
                  CONTACT US
                </Link>
              </nav>
            </div>

            {/* ✅ RIGHT SIDE DOWNLOAD */}
            <div className="hidden lg:flex flex-col items-end">
              <p className="text-[13px] italic font-semibold text-black text-center w-full mb-1">
                Download Application on
              </p>

              <div
                className="
                  flex items-center gap-3
                  rounded-[14px]
                  bg-white
                  border border-[#E5E5E5]
                  px-3 py-2
                  shadow-[0px_4px_12px_rgba(0,0,0,0.10)]
                "
              >
                <Image
                  src="/assets/google.png"
                  alt="Google Play"
                  width={145}
                  height={42}
                  className="h-[38px] w-auto object-contain"
                />

                <Image
                  src="/assets/aple.png"
                  alt="App Store"
                  width={145}
                  height={42}
                  className="h-[38px] w-auto object-contain"
                />
              </div>
            </div>

            {/* ✅ MOBILE MENU BUTTON */}
            <button
              className="md:hidden text-black"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>

          {/* ✅ MOBILE MENU */}
          {isMenuOpen && (
            <div className="md:hidden border-t bg-white">
              <div className="px-5 py-5 space-y-4 text-sm font-semibold text-gray-900">
                <Link href="/" onClick={() => setIsMenuOpen(false)}>
                  HOME
                </Link>

                <Link href="/contest" onClick={() => setIsMenuOpen(false)}>
                  CONTESTS
                </Link>

                {/* ✅ Programs Click Toggle in Mobile */}
                <button
                  onClick={() => setIsProgramsOpen(!isProgramsOpen)}
                  className="w-full flex items-center justify-between"
                >
                  PROGRAMS
                  <ChevronDown
                    size={18}
                    className={`transition-transform ${
                      isProgramsOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isProgramsOpen && (
                  <div className="pl-4 space-y-2 text-sm font-medium text-gray-700">
                    <Link href="/mentors" onClick={() => setIsMenuOpen(false)}>
                      Mentorships
                    </Link>
                    <Link href="/mentorship" onClick={() => setIsMenuOpen(false)}>
                      Workshops
                    </Link>
                  </div>
                )}

                <Link href="/mentors" onClick={() => setIsMenuOpen(false)}>
                  MENTORS
                </Link>

                <Link href="/contact" onClick={() => setIsMenuOpen(false)}>
                  CONTACT US
                </Link>

                {/* ✅ DOWNLOAD SECTION MOBILE */}
                <div className="pt-3">
                  <p className="text-[13px] italic font-semibold text-black mb-2">
                    Download Application on
                  </p>

                  <div className="flex flex-wrap items-center gap-3 rounded-[14px] border px-3 py-2 shadow-sm w-fit bg-white">
                    <Image
                      src="/assets/google.png"
                      alt="Google Play"
                      width={145}
                      height={42}
                      className="h-[38px] w-auto object-contain"
                    />
                    <Image
                      src="/assets/aple.png"
                      alt="App Store"
                      width={145}
                      height={42}
                      className="h-[38px] w-auto object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ✅ TAB BELOW HEADER (BLUE BAR) */}
        <div
          className="w-full relative z-[10]"
          style={{
            height: "50px",
            borderTop: "0.75px solid rgba(191, 167, 250, 0.50)",
            background:
              "linear-gradient(171deg, #348EFF 51.65%, rgba(215, 215, 215, 0.00) 163.07%)",
            boxShadow: "0 -3px 4.5px 0 rgba(10, 1, 34, 0.04)",
            backdropFilter: "blur(5.625px)",
          }}
        >
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[60px] h-full flex items-center justify-center gap-3 sm:gap-4">
            <p className="text-white font-semibold text-[12px] sm:text-[14px] md:text-[16px] text-center">
              We&apos;re Proud To Introduce The GetAir1 Application
            </p>

            <button
              onClick={() => setIsVideoOpen(true)}
              className="bg-white text-black font-semibold text-[12px] sm:text-sm px-4 sm:px-6 py-2 rounded-xl flex items-center gap-2 sm:gap-3 shadow whitespace-nowrap"
            >
              PLAY VIDEO
              <span className="h-7 w-7 rounded-full bg-black flex items-center justify-center">
                <Play size={14} className="text-white" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* ✅ VIDEO MODAL */}
      {isVideoOpen && (
        <div
          className="fixed inset-0 z-[999999] bg-black/70 flex items-center justify-center px-4"
          onClick={() => setIsVideoOpen(false)}
        >
          <div
            className="w-full max-w-3xl bg-white rounded-2xl overflow-hidden shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setIsVideoOpen(false)}
              className="absolute top-3 right-3 z-10 bg-black/70 text-white h-9 w-9 rounded-full grid place-content-center hover:bg-black transition"
            >
              ✕
            </button>

            {/* ✅ Video */}
            <div className="relative w-full aspect-video bg-black">
              <video
                className="w-full h-full object-cover"
                controls
                autoPlay
                playsInline
              >
                {/* ✅ Put your video inside /public/videos/intro.mp4 */}
                <source src="/videos/intro.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
