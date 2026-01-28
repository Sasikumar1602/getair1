"use client";

import { useEffect, useState } from "react";
import Hero from "@/components/Hero";
import HeroPoster from "@/components/HeroPoster";
import KeyFeatures from "@/components/KeyFeatures";
import Expert from "@/components/Expert";
import Smart from "@/components/Smart";
import Designed from "@/components/Designed";
import Transform from "@/components/Transform";
import Testimonial from "@/components/Testimonial";
import FAQ from "@/components/FAQ";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import BannerSwipe from "@/components/Bannerswipe";
import PurposeSection from "@/components/PurposeSection";
import ExamsSection from "@/components/ExamsSection";
import MentorSection from "@/components/MentorSection";
import FeaturesSection from "@/components/FeaturesSection";
import Mentor from "@/components/Mentor";
import PowerfulFeaturesLayout from "@/components/PowerfulFeaturesLayout";
import RecordedSessionsSection from "@/components/RecordedSessions";

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [showPoster, setShowPoster] = useState(false);

  // ✅ Ensure client-only execution
  useEffect(() => {
    setMounted(true);
  }, []);

  // ✅ Run poster logic ONLY after mount
  useEffect(() => {
    if (!mounted) return;

    const posterClosed = localStorage.getItem("heroPosterClosed");
    if (!posterClosed) {
      setShowPoster(true);
    }
  }, [mounted]);

  const closePoster = () => {
    localStorage.setItem("heroPosterClosed", "true");
    setShowPoster(false);
  };

  // 🚫 Prevent premature render
  if (!mounted) return null;

  return (
    <>
      {/* HERO POSTER (FIRST VISIT ONLY) */}
      {showPoster && <HeroPoster onClose={closePoster} />}

      {/* PAGE CONTENT */}
      <section id="home">
        <Hero />
      </section>

      <section id="banner">
        <BannerSwipe />
      </section> 

      <section id="purpose">
        <PurposeSection />
      </section>

      <section id="exams">
        <ExamsSection />
      </section>  
      <section id="mentors">
        <MentorSection />
      </section>

      <section id ="featured">
        <FeaturesSection />
      </section>

      <section id="mentor">
        <Mentor/>
      </section>
      {/* <section id="powerful">
        <PowerfulFeaturesLayout />
      </section> */}
      {/* <section id="features">
        <KeyFeatures />
      </section> */}

      {/* <section id="mentors">
        <Expert />
      </section> */}

      {/* <section id="preparation">
        <Smart />
      </section> */}

      {/* <section id="workshop">
        <Designed />
      </section> */}

      {/* <section id="statistics">
        <Transform />
      </section> */}

      <section id="testimonial">
        <Testimonial />
      </section>

      <section id="recorded">
        <RecordedSessionsSection />
      </section>

      {/* FAQ SECTION */}

      <section id="faq">
        <FAQ />
      </section>
    </>
  );
}
