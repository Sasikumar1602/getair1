"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { Facebook, Instagram, Twitter } from "lucide-react";
import { useState } from "react";

/* =========================
   FOOTER
========================= */
function FooterComponent() {
  const [email, setEmail] = useState("");

  return (
    <footer className="w-full bg-[#0B0B12] text-white">
      {/* ================= TOP CTA ================= */}
      <div className="border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            {/* LEFT TEXT */}
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium leading-tight">
              <span className="text-gray-400">
                Don’t just Study harder —
              </span>
              <br />
              Study smarter with
              <br />
              <span className="text-white font-semibold">
                Getair1 App.
              </span>
            </h2>

            {/* RIGHT NEWSLETTER */}
            <div className="space-y-5">
              <p className="text-xs tracking-widest text-gray-400 uppercase">
                Stay up to date
              </p>

              <form
                onSubmit={(e) => e.preventDefault()}
                className="flex flex-col sm:flex-row gap-3"
              >
                <input
                  type="email"
                  placeholder="Your email address*"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-5 py-3 rounded-lg bg-[#1A1A24] border border-white/10 placeholder:text-gray-500 focus:outline-none focus:border-white/30"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-lg bg-white text-black font-semibold hover:bg-gray-200 transition"
                >
                  Subscribe Now
                </button>
              </form>

              <p className="text-sm text-gray-400 max-w-md">
                Get productivity tips, feature updates, and smart automation ideas straight to your inbox.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ================= BOTTOM LINKS ================= */}
      <div className="max-w-[1400px] mx-auto px-6 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {/* BRAND */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-xl font-semibold mb-4">getair1</h3>
            <p className="text-xs text-gray-400">
              cmsmasters © 2025 — All Rights Reserved
            </p>
            <p className="text-xs text-gray-500 mt-1">
              This is a sample website
            </p>
          </div>

          {/* PRODUCT */}
          <div>
            <h3 className="text-sm font-semibold mb-4">Product</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link href="/contest" className="hover:text-white">Contest</Link></li>
              <li><Link href="/mentors" className="hover:text-white">Mentorship</Link></li>
              <li><Link href="/mentorship" className="hover:text-white">Workshop</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact Us</Link></li>
              <li><Link href="/careers" className="hover:text-white">Career</Link></li>
            </ul>
          </div>

          {/* RESOURCES (HOME PAGE SECTIONS) */}
          <div>
            <h3 className="text-sm font-semibold mb-4">Resources</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link href="/#home" className="hover:text-white">Home</Link></li>
              <li><Link href="/#features" className="hover:text-white">Services</Link></li>
              <li><Link href="/#preparation" className="hover:text-white">Preparation</Link></li>
              <li><Link href="/#mentors" className="hover:text-white">Mentors</Link></li>
              {/* <li><Link href="/#statistics" className="hover:text-white">Statistics</Link></li> */}
              <li><Link href="/#workshop" className="hover:text-white">Workshop</Link></li>
              <li><Link href="/#testimonial" className="hover:text-white">Testimonial</Link></li>
              <li><Link href="/#faq" className="hover:text-white">FAQ</Link></li>
            </ul>
          </div>

          {/* COMPANY */}
          <div>
            <h3 className="text-sm font-semibold mb-4">Company</h3>
            <p className="text-sm text-gray-400">
              123 Innovation Drive<br />
              San Francisco, CA 94103
            </p>
            <p className="text-sm text-gray-400 mt-2">
              +1 (415) 555-0123
            </p>

            <div className="flex gap-3 mt-6">
              {[Facebook, Instagram, Twitter].map((Icon, i) => (
                <Link
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition"
                >
                  <Icon size={16} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default dynamic(() => Promise.resolve(FooterComponent), { ssr: false });
