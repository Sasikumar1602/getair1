"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

export default function BannerSwipe({
  banners = [
    "/hero/swipe.png",
    "/hero/swipe.png",
    "/hero/swipe.png",
    "/hero/swipe.png",
  ],
  autoPlay = true,
  interval = 3500,
}) {
  const [active, setActive] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const sliderRef = useRef(null);
  const startXRef = useRef(0);
  const deltaRef = useRef(0);

  // ✅ Auto Play
  useEffect(() => {
    if (!autoPlay) return;

    const t = setInterval(() => {
      if (!isDragging) {
        setActive((p) => (p + 1) % banners.length);
      }
    }, interval);

    return () => clearInterval(t);
  }, [autoPlay, interval, banners.length, isDragging]);

  // ✅ Move to active slide
  useEffect(() => {
    const el = sliderRef.current;
    if (!el) return;
    el.style.transform = `translateX(-${active * 100}%)`;
  }, [active]);

  const goTo = (index) => setActive(index);

  const next = () => setActive((p) => (p + 1) % banners.length);

  const prev = () =>
    setActive((p) => (p - 1 + banners.length) % banners.length);

  // ✅ Swipe Support
  const onPointerDown = (e) => {
    setIsDragging(true);
    startXRef.current = e.clientX;
    deltaRef.current = 0;

    if (sliderRef.current) {
      sliderRef.current.style.transition = "none";
    }
  };

  const onPointerMove = (e) => {
    if (!isDragging) return;

    const diff = e.clientX - startXRef.current;
    deltaRef.current = diff;

    if (sliderRef.current) {
      sliderRef.current.style.transform = `translateX(calc(-${
        active * 100
      }% + ${diff}px))`;
    }
  };

  const onPointerUp = () => {
    setIsDragging(false);

    if (sliderRef.current) {
      sliderRef.current.style.transition =
        "transform 550ms cubic-bezier(0.22, 1, 0.36, 1)";
    }

    const threshold = 70;

    if (deltaRef.current > threshold) {
      prev();
    } else if (deltaRef.current < -threshold) {
      next();
    } else {
      setActive((p) => p);
    }

    deltaRef.current = 0;
  };

  return (
    <section className="w-full">
      <div className="w-full max-w-7xl mx-auto px-4">
        {/* ✅ Banner Frame */}
        <div className="relative w-full overflow-hidden rounded-[22px]">
          <div className="absolute inset-0 pointer-events-none rounded-[22px] ring-1 ring-white/10" />

          {/* Slider */}
          <div
            className="relative w-full cursor-grab active:cursor-grabbing"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
          >
            <div
              ref={sliderRef}
              className="flex w-full"
              style={{
                transform: `translateX(-${active * 100}%)`,
                transition: "transform 550ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              {banners.map((src, i) => (
                <div key={i} className="relative min-w-full">
                  {/* ✅ Responsive Height */}
                  <div className="relative w-full h-[160px] sm:h-[220px] md:h-[280px] lg:h-[350px]">
                    <Image
                      src={src}
                      alt={`Banner ${i + 1}`}
                      fill
                      priority={i === 0}
                      className="object-fit select-none"
                      draggable={false}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ✅ Optional arrows (Desktop only) */}
          <div className="hidden md:flex absolute inset-0 items-center justify-between px-3 pointer-events-none">
            <button
              onClick={prev}
              className="pointer-events-auto w-10 h-10 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition"
            >
              ‹
            </button>
            <button
              onClick={next}
              className="pointer-events-auto w-10 h-10 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition"
            >
              ›
            </button>
          </div>
        </div>

        {/* ✅ Fluid Dots */}
        <div className="mt-5 flex items-center justify-center gap-2">
          {banners.map((_, i) => {
            const isActive = i === active;
            return (
              <button
                key={i}
                onClick={() => goTo(i)}
                className="relative h-3 flex items-center justify-center"
                aria-label={`Go to banner ${i + 1}`}
              >
                <span
                  className={`transition-all duration-500 ${
                    isActive
                      ? "w-10 h-3 rounded-full bg-[#0D6EFD]"
                      : "w-3 h-3 rounded-full bg-gray-300/60 hover:bg-gray-300/90"
                  }`}
                />
                {isActive && (
                  <span className="absolute -inset-2 rounded-full blur-md bg-[#0D6EFD]/35" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
