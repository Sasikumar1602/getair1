"use client";

import Image from "next/image";
import { Copy, Share2, ChevronDown } from "lucide-react";
import { useState } from "react";

/* ================= DATA ================= */
const referralCode = "REF_4DGET01";

const faqList = [
  {
    q: "Can I try SaaSsy App before purchasing?",
    a: "Yes, you can explore selected features before making a purchase. Some premium features may require payment.",
  },
  {
    q: "How do referral rewards work?",
    a: "You earn G-Coins when your friend signs up successfully using your referral link.",
  },
  {
    q: "When will I receive my G-Coins?",
    a: "G-Coins are credited instantly after successful verification of the referred user.",
  },
  {
    q: "Is there a limit on referrals?",
    a: "No, you can invite unlimited friends and earn rewards.",
  },
  {
    q: "Can I withdraw G-Coins?",
    a: "G-Coins can be redeemed within the platform as per the withdrawal policy.",
  },
];

const referrals = [
  { name: "John Smith", date: "2021-03-19", coins: 5 },
  { name: "John Smith", date: "2021-03-19", coins: 5 },
  { name: "John Smith", date: "2021-03-19", coins: 5 },
];

/* ================= PAGE ================= */
export default function ReferEarnPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(referralCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="bg-white">

      {/* ================= HERO ================= */}
      <section
        className="relative overflow-hidden rounded-b-[32px]"
        style={{
          backgroundImage: "url('/assets/referbanner.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay */}
        <div className="relative bg-gradient-to-r from-[#0B1D6D]/80 to-[#3B6BFF]/70">
          {/* Floating coins */}
          <Image src="/icons/gcoin.png" alt="" width={40} height={40} className="absolute top-10 left-10 opacity-80" />
          <Image src="/icons/gcoin.png" alt="" width={28} height={28} className="absolute bottom-12 right-14 opacity-80" />
          <Image src="/icons/gcoin.png" alt="" width={22} height={22} className="absolute top-24 right-32 opacity-70" />

          <div className="max-w-6xl mx-auto px-6 py-24 text-center text-white">

            {/* Badge */}
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-500 text-sm font-semibold mb-6 shadow">
              REFER NOW ⚡
            </span>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
              Invite your friend,<br />
              Earn <span className="text-yellow-300">G-Coins</span>
            </h1>

            {/* Subtitle */}
            <p className="mt-5 max-w-xl mx-auto text-sm md:text-base text-blue-100">
              Refer the app to your friends and earn G-Coins when they join
              successfully. Simple, fast, and rewarding.
            </p>

            {/* Social Proof */}
            <div className="mt-7 inline-flex items-center gap-3 bg-yellow-300 text-black px-4 py-2 rounded-full text-sm font-semibold shadow">
              <div className="flex -space-x-2">
                <Image src="/icons/gcoin.png" alt="" width={22} height={22} />
                <Image src="/icons/gcoin.png" alt="" width={22} height={22} />
                <Image src="/icons/gcoin.png" alt="" width={22} height={22} />
              </div>
              24k users have earned using refer a friend
            </div>

            {/* Referral Code */}
            <div className="mt-10 flex items-center justify-center gap-3 flex-wrap">
              <div className="flex items-center bg-white rounded-xl px-5 py-3 gap-3 shadow-lg">
                <span className="text-gray-500 text-sm">
                  YOUR REFERRAL CODE
                </span>
                <span className="font-bold tracking-wider text-gray-900">
                  {referralCode}
                </span>
              </div>

              <button
                onClick={handleCopy}
                className="w-12 h-12 rounded-xl bg-white shadow-lg hover:bg-gray-100 flex items-center justify-center"
              >
                <Copy size={18} />
              </button>

              <button className="w-12 h-12 rounded-xl bg-white shadow-lg hover:bg-gray-100 flex items-center justify-center">
                <Share2 size={18} />
              </button>
            </div>

            {copied && (
              <p className="mt-3 text-green-300 text-sm font-medium">
                Referral code copied!
              </p>
            )}
          </div>
        </div>
      </section>

      {/* ================= CONTENT ================= */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-20">

        {/* ================= FAQ ================= */}
        <div>
          <h2 className="text-xl font-semibold mb-6">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {faqList.map((faq, i) => (
              <div
                key={i}
                className="border rounded-2xl bg-white shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left font-medium"
                >
                  {faq.q}
                  <ChevronDown
                    className={`transition-transform ${
                      openFaq === i ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {openFaq === i && (
                  <div className="px-6 pb-5 text-sm text-gray-600 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ================= REFERRAL ACTIVITY ================= */}
        <div>
          <h2 className="text-xl font-semibold mb-6">
            Recent Referral Activity
          </h2>

          <div className="bg-white border rounded-2xl overflow-hidden shadow-sm">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left px-6 py-4">User Name</th>
                  <th className="text-left px-6 py-4">Referral Date</th>
                  <th className="text-left px-6 py-4">Status</th>
                  <th className="text-left px-6 py-4">G-Coins</th>
                </tr>
              </thead>
              <tbody>
                {referrals.map((r, i) => (
                  <tr key={i} className="border-t">
                    <td className="px-6 py-4 text-blue-600 font-medium">
                      {r.name}
                    </td>
                    <td className="px-6 py-4">{r.date}</td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold">
                        Completed
                      </span>
                    </td>
                    <td className="px-6 py-4 font-semibold text-green-600">
                      +{r.coins} G-Coins
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <button className="mt-6 px-6 py-3 rounded-xl border font-semibold hover:bg-gray-50">
            View All Referral Activity
          </button>
        </div>
      </section>

      {/* ================= TERMS ================= */}
      <section className="max-w-7xl mx-auto px-6 pb-20 space-y-10">
        <div>
          <h3 className="font-semibold mb-3">Terms & Conditions</h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            Referral rewards are subject to verification. G-Coins are credited
            only when referred users complete signup successfully.
          </p>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Withdrawal Policy</h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            G-Coins can be redeemed or withdrawn as per platform policies.
            Minimum withdrawal limits may apply.
          </p>
        </div>
      </section>
    </main>
  );
}
