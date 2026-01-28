"use client";

import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import Image from "next/image";

/* =========================
   FAQ ITEM
========================= */
const FAQItem = ({ question, answer, isOpen, onClick }) => (
  <div className="border-b border-gray-200 last:border-b-0">
    <button
      onClick={onClick}
      className="w-full py-6 flex items-center justify-between gap-4 text-left hover:bg-gray-50 px-6 transition-colors"
    >
      <span className="text-lg font-medium text-gray-900">
        {question}
      </span>

      <div
        className={`flex-shrink-0 w-8 h-8 rounded-lg bg-gray-900 flex items-center justify-center transition-transform duration-300 ${
          isOpen ? "rotate-180" : ""
        }`}
      >
        <ChevronDown size={18} className="text-white" />
      </div>
    </button>

    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          <p className="px-6 pb-6 text-gray-600 leading-relaxed">
            {answer}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

/* =========================
   FAQ COMPONENT
========================= */
function FAQComponent() {
  const [activeCategory, setActiveCategory] = useState("Other questions");
  const [openQuestion, setOpenQuestion] = useState(null);

  const categories = {
    "Getting started": [
      {
        question: "How do I create an account?",
        answer:
          "Click the 'Sign Up' button in the top right corner, enter your email, create a password, and verify your email address."
      },
      {
        question: "What's included in the free trial?",
        answer:
          "The 14-day free trial includes full access to all features with no credit card required."
      }
    ],
    "Pricing & plans": [
      {
        question: "What payment methods do you accept?",
        answer:
          "We accept all major credit cards, PayPal, and bank transfers for annual plans."
      },
      {
        question: "Can I change my plan later?",
        answer:
          "You can upgrade or downgrade your plan at any time."
      }
    ],
    "Other questions": [
      {
        question: "Can I try SaaSsy App before purchasing?",
        answer:
          "Yes! We offer a 14-day free trial with full access."
      },
      {
        question: "What kind of support do you provide?",
        answer:
          "We provide email support, priority support, and a knowledge base."
      },
      {
        question: "Does SaaSsy App work on mobile devices?",
        answer:
          "Yes, the app is fully responsive and mobile-friendly."
      }
    ]
  };

  const handleQuestionClick = (index) => {
    setOpenQuestion(openQuestion === index ? null : index);
  };

  return (
    <section
      suppressHydrationWarning
      className="relative py-20 px-4 overflow-hidden"
    >
      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/assets/gradientbg.png"
          alt="Background"
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="max-w-[900px] mx-auto">

        {/* HEADER */}
        <div className="text-center mb-12 space-y-4">
          <motion.div
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded border border-gray-200 bg-white shadow-sm"
          >
            <Image src="/icons/bluerectangle.png" alt="" width={14} height={14} />
            <span className="text-xs font-bold tracking-wider text-gray-600 uppercase">
              FAQ
            </span>
          </motion.div>

          <motion.h2
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight"
          >
            Got questions? We've
            <br />
            got answers
          </motion.h2>
        </div>

        {/* CATEGORY TABS */}
        <motion.div
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center gap-3 mb-8 flex-wrap"
        >
          {Object.keys(categories).map((category) => (
            <button
              key={category}
              onClick={() => {
                setActiveCategory(category);
                setOpenQuestion(null);
              }}
              className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeCategory === category
                  ? "bg-gray-900 text-white shadow-lg"
                  : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* FAQ LIST */}
        <div className="bg-white rounded-3xl border border-gray-200 shadow-lg overflow-hidden">
          {categories[activeCategory].map((faq, index) => (
            <FAQItem
              key={index}
              {...faq}
              isOpen={openQuestion === index}
              onClick={() => handleQuestionClick(index)}
            />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12 flex items-center justify-center gap-4"
        >
          <p className="text-xl text-gray-900 font-medium">
            Still have questions?
          </p>

          <button className="px-6 py-3 text-white font-semibold rounded-xl bg-gradient-to-b from-[#B19EFF] to-[#1336AA] shadow-lg hover:opacity-90">
            Contact us
          </button>
        </motion.div>

      </div>
    </section>
  );
}

/* =========================
   CLIENT-ONLY EXPORT (IMPORTANT)
========================= */
export default dynamic(() => Promise.resolve(FAQComponent), {
  ssr: false,
});
