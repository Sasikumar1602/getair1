"use client";

import Image from "next/image";

export default function HeroPoster({ onClose }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="relative w-[90%] max-w-md rounded-2xl overflow-hidden shadow-2xl">

        {/* SQUARE POSTER */}
        <div className="relative w-full aspect-square">
          <Image
            src="/hero/heroopenbg.png"
            alt="Hero Poster"
            fill
            priority
            className="object-contain bg-white"
          />
        </div>

        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-black"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
