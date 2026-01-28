// "use client";

// import { motion } from "framer-motion";
// import { ChevronLeft, ChevronRight } from "lucide-react";
// import Image from "next/image";
// import { useState } from "react";

// /* ================= SERVICE CARD ================= */

// const ServiceCard = ({ title, description, iconSrc, bgClass, delay }) => (
//   <motion.div
//     initial={{ opacity: 0, y: 20 }}
//     whileInView={{ opacity: 1, y: 0 }}
//     viewport={{ once: true }}
//     transition={{ duration: 0.5, delay }}
//     className={`relative flex items-start sm:items-center gap-4 sm:gap-6 
//       px-6 sm:px-10 py-6 sm:py-8 
//       rounded-2xl sm:rounded-full ${bgClass} border shadow-sm`} // ✅ responsive
//   >
//     {/* Icon */}
//     <div className="relative w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white flex items-center justify-center shadow-md">
//       <Image
//         src={iconSrc}
//         alt={title}
//         width={64}
//         height={64}
//         className="object-contain"
//       />
//     </div>

//     {/* Text */}
//     <div>
//       <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-1">
//         {title}
//       </h3>
//       <p className="text-sm text-gray-600 max-w-sm leading-relaxed">
//         {description}
//       </p>
//     </div>
//   </motion.div>
// );

// /* ================= LOGO CARD ================= */

// const LogoCard = () => (
//   <motion.div
//     whileHover={{ y: -6 }}
//     className="shrink-0 w-[140px] sm:w-[180px] 
//       bg-white rounded-xl sm:rounded-2xl 
//       p-3 sm:p-4 flex flex-col items-center gap-2 sm:gap-3 
//       border border-green-400/40 shadow-md" // ✅ responsive
//   >
//     <Image src="/assets/tnpsc_logo_placeholder.png" alt="TNPSC" width={80} height={80} />
//     <span className="font-bold text-gray-800 text-sm sm:text-base">TNPSC</span>
//   </motion.div>
// );

// /* ================= MAIN ================= */

// export default function KeyFeatures() {
//   const [activeTab, setActiveTab] = useState("State Exams");
//   const [index, setIndex] = useState(0);

//   const cards = Array.from({ length: 7 });

//   const services = [
//     {
//       title: "Exam Insights",
//       description:
//         "Understand exam patterns, difficulty, and competition level before you start preparing.",
//       iconSrc: "/icons/icon1.png",
//       bgClass: "bg-[#F0EDFF] border-purple-200",
//     },
//     {
//       title: "Personalized Roadmaps",
//       description:
//         "Get a clear study plan based on your exam, timeline, and current level.",
//       iconSrc: "/icons/icon2.png",
//       bgClass: "bg-[#ECF7FF] border-blue-200",
//     },
//     {
//       title: "Smart Practice",
//       description:
//         "Practice with focused questions, mock tests, and performance tracking.",
//       iconSrc: "/icons/icon3.png",
//       bgClass: "bg-[#FFF2DF] border-orange-200",
//     },
//     {
//       title: "Expert Guidance",
//       description:
//         "Learn through workshops, bootcamps, and mentor sessions designed for real exam success.",
//       iconSrc: "/icons/icon4.png",
//       bgClass: "bg-[#FFECEF] border-pink-200",
//     },
//   ];

//   const categories = ["State Exams", "SSC", "NEET", "Banking Exams"];

//   const next = () => {
//     if (index < cards.length - 2) setIndex(index + 1); // ✅ mobile safe
//   };

//   const prev = () => {
//     if (index > 0) setIndex(index - 1);
//   };

//   return (
//     <section className="py-16 sm:py-24 bg-white overflow-hidden">
//       {/* ================= TOP ================= */}
//       <div className="max-w-6xl mx-auto px-4 mb-20 sm:mb-28">
        
//         <div className="text-center mb-12 sm:mb-16">
//            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border shadow-sm mb-4">
//             <Image src="/icons/bluerectangle.png" alt="" width={14} height={14} />
//             <span className="text-sm font-medium">KEY SERVICES</span>
//           </div>
//           <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">
//             Everything you need to
//             <br />
//             <span className="bg-getair-gradient text-gradient inline-block">
//               prepare smarter, not harder
//             </span>
//           </h2>
//         </div>

//         <div className="grid gap-6 sm:gap-8 md:grid-cols-2">
//           {services.map((s, i) => (
//             <ServiceCard key={i} {...s} delay={i * 0.1} />
//           ))}
//         </div>
//       </div>

//       {/* ================= BOTTOM ================= */}
//       <div className="relative max-w-6xl mx-auto px-4">
//         <Image
//           src="/assets/servicessbg.png"
//           alt="Section Background"
//           fill
//           className="object-cover rounded-2xl sm:rounded-[36px]"
//         />
//         <div className="absolute inset-0 bg-[#1A1A1E]/90 rounded-2xl sm:rounded-[36px]" />

//         <div className="relative z-10 rounded-2xl sm:rounded-[36px] px-4 sm:px-8 py-12 sm:py-16">
          
//           {/* Tabs */}
//           <div
//   className="
//     flex gap-2 sm:gap-4 mb-10 sm:mb-14
//     overflow-x-auto sm:overflow-visible
//     flex-nowrap sm:flex-wrap
//     justify-start sm:justify-center
//     px-2
//     scrollbar-hide
//   "
// >
//   {categories.map((cat) => {
//     const isActive = activeTab === cat;

//     return (
//       <button
//         key={cat}
//         onClick={() => setActiveTab(cat)}
//         className="
//           relative h-[40px] sm:h-[44px]
//           px-4 sm:px-6
//           text-xs sm:text-sm
//           font-medium rounded-[10px]
//           shrink-0
//         "
//       >
//         {isActive ? (
//           <div className="absolute inset-0 rounded-[10px] p-[1px] bg-getair-gradient">
//             <div className="h-full w-full rounded-[9px] bg-[#1A1A1E]" />
//           </div>
//         ) : (
//           <div className="absolute inset-0 rounded-[10px] border border-gray-600" />
//         )}

//         <span className="relative z-10 text-white whitespace-nowrap">
//           {cat}
//         </span>
//       </button>
//     );
//   })}
// </div>


//           {/* Carousel */}
//           <div className="relative flex items-center gap-2 sm:gap-4">
//             <button
//               onClick={prev}
//               className="w-10 sm:w-12 h-20 sm:h-24 text-white bg-black/40 rounded-xl"
//             >
//               <ChevronLeft />
//             </button>

//             <div className="flex-1 overflow-hidden">
//               <motion.div
//                 className="flex gap-4 sm:gap-6"
//                 animate={{ x: `-${index * 180}px` }} // ✅ responsive
//               >
//                 {cards.map((_, i) => (
//                   <LogoCard key={i} />
//                 ))}
//               </motion.div>
//             </div>

//             <button
//               onClick={next}
//               className="w-10 sm:w-12 h-20 sm:h-24 text-white bg-black/40 rounded-xl"
//             >
//               <ChevronRight />
//             </button>
//           </div>

//           <p className="mt-8 sm:mt-10 text-center text-gray-400 text-sm">
//             Practice with focused questions, mock tests, and performance tracking.
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import Image from "next/image";
import { motion } from "framer-motion";

/* ================= SERVICE CARD ================= */

const ServiceCard = ({ title, description, icon }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, ease: "easeOut" }}
    whileHover={{ y: -6 }}
    className="
      flex gap-6 p-7
      rounded-2xl
      border border-gray-200
      bg-white
      shadow-sm
      hover:shadow-md
      transition
    "
  >
    {/* ICON - No circle background, larger size with colored shadow */}
    <motion.div
      whileHover={{ scale: 1.1, rotate: 4 }}
      transition={{ type: "spring", stiffness: 260 }}
      className="
        w-16 h-16 sm:w-20 sm:h-20
        flex items-center justify-center
        shrink-0
        relative
      "
    >
      {/* Colored shadow effect based on icon */}
      <div
  className="absolute left-1/2 bottom-0 -translate-x-1/2 opacity-20 blur-lg"
  style={{
    background: getIconShadowColor(icon),
    width: "10%",
    height: "40%",
    borderRadius: "50%",
    transform: "translateX(-50%) scaleY(0.4)",
  }}
/>

      
      <Image
        src={icon}
        alt={title}
        width={100}
        height={100}
        className="object-contain relative z-10"
        style={{ filter: `drop-shadow(0 4px 12px ${getIconShadowColor(icon, true)})` }}
      />
    </motion.div>

    {/* TEXT */}
    <div>
      <h3 className="text-lg font-semibold text-gray-900 text-start">
        {title}
      </h3>
      <p className="text-sm text-gray-600 mt-1 leading-relaxed text-start">
        {description}
      </p>
    </div>
  </motion.div>
);

/* ================= EXAM CARD ================= */

const ExamCard = ({ src, label }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4, ease: "easeOut" }}
    whileHover={{ y: -6, scale: 1.05 }}
    className="
      bg-white
      border-2 border-gray-200
      rounded-2xl
     
      flex items-center justify-center
      shadow-sm
      hover:shadow-md
      transition
      relative
    "
  >
    {/* Subtle colored glow behind exam logos */}
    <div className="absolute inset-0 opacity-10 blur-md" style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      borderRadius: '1rem',
    }} />
    
    <Image
      src={src}
      alt={label}
      width={160}
      height={90}
      className="object-contain relative z-10"
    />
  </motion.div>
);

/* ================= ICON COLOR HELPER ================= */

const getIconShadowColor = (iconPath, forDropShadow = false) => {
  // Map icon filenames to color schemes
  const colorMap = {
    'icon1.png': forDropShadow ? 'rgba(59, 130, 246, 0.5)' : '#3b82f6', // Blue
    'icon2.png': forDropShadow ? 'rgba(16, 185, 129, 0.5)' : '#10b981', // Green
    'icon3.png': forDropShadow ? 'rgba(245, 158, 11, 0.5)' : '#f59e0b', // Amber
    'icon4.png': forDropShadow ? 'rgba(139, 92, 246, 0.5)' : '#8b5cf6', // Violet
  };
  
  // Extract filename from path
  const fileName = iconPath.split('/').pop();
  return colorMap[fileName] || (forDropShadow ? 'rgba(156, 163, 175, 0.3)' : '#9ca3af'); // Default gray
};

/* ================= MAIN ================= */

export default function KeyServices() {
  const services = [
    {
      title: "Exam Insights",
      description:
        "Understand exam patterns, difficulty, and competition level before you start preparing.",
      icon: "/icons/icon1.png",
    },
    {
      title: "Personalized Roadmaps",
      description:
        "Get a clear study plan based on your exam, timeline, and current level.",
      icon: "/icons/icon2.png",
    },
    {
      title: "Smart Practice",
      description:
        "Practice with focused questions, mock tests, and performance tracking.",
      icon: "/icons/icon3.png",
    },
    {
      title: "Adaptive Learning",
      description:
        "AI-powered learning that adapts to your strengths and weaknesses.",
      icon: "/icons/icon4.png",
    },
    {
      title: "Progress Analytics",
      description:
        "Track your progress with detailed analytics and performance insights.",
      icon: "/icons/icon1.png", // Using blue again or create icon5.png
    },
    {
      title: "Expert Guidance",
      description:
        "Learn through workshops, bootcamps, and mentor sessions designed for real exam success.",
      icon: "/icons/icon2.png", // Using green again or create icon6.png
    },
  ];

  const exams = [
    { src: "/hero/group1.png", label: "TNPSC Group 1" },
    { src: "/hero/tnpsc.png", label: "TNPSC" },
    { src: "/hero/group4.png", label: "TNPSC Group 4" },
    { src: "/hero/vao.png", label: "TNPSC VAO" },
    { src: "/hero/vao.png", label: "TNPSC Group 2" },
    { src: "/hero/group3.png", label: "TNPSC Group 3" },
  ];

  return (
    <section className="py-20 bg-white">
      {/* ================= TOP ================= */}
      <div className="max-w-6xl mx-auto px-4 text-center mb-20">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-300 bg-gray-50 mb-4">
          <Image src="/icons/bluerectangle.png" alt="" width={14} height={14} />
          <span className="text-sm font-medium text-gray-700">KEY SERVICES</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">
  Everything you need to <br />
  prepare smarter,{" "}
  <span className="relative inline-block text-gray-300">
    not harder
    <span className="absolute left-0 top-1/2 w-full h-[1.5px] bg-red-500"></span>
  </span>
</h2>

        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
          Preparing alone can feel overwhelming. With Getair1, you learn
          alongside mentors and fellow aspirants
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-14 j">
          {services.map((s, i) => (
            <ServiceCard key={i} {...s} />
          ))}
        </div>
      </div>

      {/* ================= BOTTOM ================= */}
      <div className="max-w-6xl mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-300 bg-gray-50 mb-4">
          <Image src="/icons/bluerectangle.png" alt="" width={14} height={14} />
          <span className="text-sm font-medium text-gray-700">EXAM PREPARATION</span>
        </div>

        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
          Preparation we are availing for
        </h2>

        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
          Preparing alone can feel overwhelming. With Getair1, you learn
          alongside mentors and fellow aspirants
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 mt-14">
          {exams.map((e, i) => (
            <ExamCard key={i} {...e} />
          ))}
        </div>

        <p className="mt-12 text-gray-900 font-medium">
          With Getair1, you learn alongside mentors and fellow aspirants!
        </p>
      </div>
    </section>
  );
}