// "use client";

// import { motion } from "framer-motion";
// import Image from "next/image";
// import { ChevronLeft, ChevronRight } from "lucide-react";

// /* =========================
//    WORKSHOP CARD
// ========================= */
// const WorkshopCard = ({ image }) => (
//   <motion.div
//     whileHover={{ y: -6 }}
//     transition={{ duration: 0.3 }}
//     className="
//       bg-white rounded-2xl overflow-hidden shadow-xl
//       w-full md:w-auto
//       snap-center
//     "
//   >
//     {/* IMAGE */}
//     <div className="relative h-44 w-full">
//       <Image src={image} alt="Workshop" fill className="object-cover" />
//     </div>

//     {/* CONTENT */}
//     <div className="p-4 space-y-3">
//       <div className="flex items-center gap-4 text-xs text-gray-500">
//         <div className="flex items-center gap-1.5">
//           <Image src="/icons/Calendar.png" alt="Date" width={14} height={14} />
//           <span>12 Jan 2025</span>
//         </div>
//         <div className="flex items-center gap-1.5">
//           <Image src="/icons/Profiles.png" alt="Participants" width={14} height={14} />
//           <span>243 / 500</span>
//         </div>
//       </div>

//       <h3 className="font-semibold text-gray-900 text-sm leading-snug">
//         TNPSC Group 4 Contest Mixed Exam Syllabus.
//       </h3>

//       <p className="text-xs text-gray-500">by Prashath K Ramkumar</p>
//     </div>

//     {/* CTA */}
//     <button className="w-full py-3 text-sm font-medium text-white bg-gradient-to-r from-indigo-500 to-purple-500">
//       View Details
//     </button>
//   </motion.div>
// );

// /* =========================
//    MAIN SECTION
// ========================= */
// export default function Workshops() {
//   return (
//     <section className="py-20 px-4 bg-white">
//       <div className="max-w-7xl mx-auto">

//         {/* OUTER GRADIENT */}
//         <div className="relative rounded-[40px] bg-gradient-to-b from-purple-500 via-pink-500 to-orange-400 p-[10px]">
//           <div className="relative rounded-[34px] px-4 md:px-12 py-16 overflow-hidden">

//             {/* BACKGROUND */}
//             <div className="absolute inset-0 z-0">
//               <Image
//                 src="/assets/herobgdark.png"
//                 alt="Workshops background"
//                 fill
//                 className="object-cover"
//                 priority
//               />
//               <div className="absolute inset-0 bg-black/20" />
//             </div>

//             {/* CONTENT */}
//             <div className="relative z-10">

//               {/* HEADER */}
//               <div className="text-center mb-14">
//                 <h2 className="text-3xl md:text-5xl font-bold text-white">
//                   Join Our <span className="text-orange-400">Workshops!</span>
//                 </h2>
//                 <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
//                   Join live workshops and exam-focused sessions led by experienced mentors.
//                 </p>
//               </div>

//               {/* ===== MOBILE: SWIPE ONE CARD ===== */}
//               <div className="md:hidden overflow-x-auto">
//                 <div className="flex gap-4 snap-x snap-mandatory">
//                   <div className="min-w-full snap-center">
//                     <WorkshopCard image="/assets/classimage2.png" />
//                   </div>
//                   <div className="min-w-full snap-center">
//                     <WorkshopCard image="/assets/classimage1.png" />
//                   </div>
//                   <div className="min-w-full snap-center">
//                     <WorkshopCard image="/assets/classimage2.png" />
//                   </div>
//                 </div>
//               </div>

//               {/* ===== DESKTOP: GRID + ARROWS ===== */}
//               <div className="hidden md:block relative">
//                 {/* LEFT ARROW */}
//                 <button className="absolute -left-8 top-1/2 -translate-y-1/2 text-white hover:scale-110 transition">
//                   <ChevronLeft size={28} />
//                 </button>

//                 {/* RIGHT ARROW */}
//                 <button className="absolute -right-8 top-1/2 -translate-y-1/2 text-white hover:scale-110 transition">
//                   <ChevronRight size={28} />
//                 </button>

//                 <div className="grid grid-cols-3 gap-6 max-w-5xl mx-auto">
//                   <WorkshopCard image="/assets/classimage2.png" />
//                   <WorkshopCard image="/assets/classimage1.png" />
//                   <WorkshopCard image="/assets/classimage2.png" />
//                 </div>
//               </div>

//               {/* FOOTER CTA */}
//               <div className="mt-14 flex flex-col md:flex-row items-center justify-center gap-4 text-center">
//                 <p className="text-gray-400">Want to see more workshops?</p>
//                 <button className="px-6 py-3 rounded-lg border border-white text-white hover:bg-white hover:text-black transition">
//                   View All Workshops
//                 </button>
//               </div>

//             </div>
//           </div>
//         </div>

//       </div>
//     </section>
//   );
// }











"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

/* =========================
   WORKSHOP CARD
========================= */
const WorkshopCard = ({ image }) => (
  <motion.div
    whileHover={{ y: -8 }}
    transition={{ duration: 0.3 }}
    className="
      bg-white rounded-2xl overflow-hidden
      shadow-[0_20px_40px_rgba(0,0,0,0.25)]
      w-full md:w-auto
      snap-center
    "
  >
    {/* IMAGE */}
    <div className="relative h-44 w-full">
      <Image src={image} alt="Workshop" fill className="object-cover" />
    </div>

    {/* CONTENT */}
    <div className="p-4 space-y-3">
      <div className="flex items-center gap-4 text-xs text-gray-500">
        <div className="flex items-center gap-1.5">
          <Image src="/icons/Calendar.png" alt="Date" width={14} height={14} />
          <span>12 Jan 2025</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Image src="/icons/Profiles.png" alt="Participants" width={14} height={14} />
          <span>243 / 500</span>
        </div>
      </div>

      <h3 className="font-semibold text-gray-900 text-sm leading-snug">
        TNPSC Group 4 Contest Mixed Exam Syllabus.
      </h3>

      <p className="text-xs text-gray-500">
        by Prashath K Ramkumar
      </p>
    </div>

    {/* CTA */}
    <button className="
      w-full py-3 text-sm font-medium text-white
      bg-gradient-to-r from-indigo-500 to-purple-600
      hover:opacity-90 transition
    ">
      View Details
    </button>
  </motion.div>
);

/* =========================
   MAIN SECTION
========================= */
export default function Workshops() {
  return (
    <section className="relative py-24 px-4">
      {/* BACKGROUND */}
      <div className="absolute inset-0">
        <Image
          src="/assets/herobgdark.png" // <-- replace later
          alt="Workshops background"
          fill
          className="object-cover"
          priority
        />
       
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white">
            Join Our Workshops!
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Join live workshops and exam-focused sessions led by experienced mentors.
          </p>
        </div>

        {/* ===== MOBILE: SWIPE ===== */}
        <div className="md:hidden overflow-x-auto">
          <div className="flex gap-6 snap-x snap-mandatory">
            <div className="min-w-full snap-center">
              <WorkshopCard image="/assets/classimage2.png" />
            </div>
            <div className="min-w-full snap-center">
              <WorkshopCard image="/assets/classimage1.png" />
            </div>
            <div className="min-w-full snap-center">
              <WorkshopCard image="/assets/classimage2.png" />
            </div>
          </div>
        </div>

        {/* ===== DESKTOP ===== */}
        <div className="hidden md:block relative">
          {/* LEFT ARROW */}
          <button className="
            absolute -left-12 top-1/2 -translate-y-1/2
            text-white opacity-70 hover:opacity-100 hover:scale-110 transition
          ">
            <ChevronLeft size={32} />
          </button>

          {/* RIGHT ARROW */}
          <button className="
            absolute -right-12 top-1/2 -translate-y-1/2
            text-white opacity-70 hover:opacity-100 hover:scale-110 transition
          ">
            <ChevronRight size={32} />
          </button>

          <div className="grid grid-cols-3 gap-8 max-w-5xl mx-auto">
            <WorkshopCard image="/assets/classimage2.png" />
            <WorkshopCard image="/assets/classimage1.png" />
            <WorkshopCard image="/assets/classimage2.png" />
          </div>
        </div>

        {/* FOOTER CTA */}
        <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-4 text-center">
          <p className="text-gray-400">
            Want to see it in more workshops?
          </p>
          <button className="
            px-6 py-3 rounded-lg
            border border-white text-white
            hover:bg-white hover:text-black transition
          ">
            View All Workshops
          </button>
        </div>

      </div>
    </section>
  );
}
