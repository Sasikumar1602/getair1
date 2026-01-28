"use client";

import Image from "next/image";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";

export default function ContactPage() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
    privacy: false,
  });

  const [errors, setErrors] = useState({});

  /* ================= VALIDATION ================= */
  const validate = () => {
    const e = {};

    if (!/^[A-Za-z]{1,15}$/.test(form.firstName))
      e.firstName = "First name (letters only, max 15)";

    if (!/^[A-Za-z]{1,15}$/.test(form.lastName))
      e.lastName = "Last name (letters only, max 15)";

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Enter a valid email";

    if (!/^[6-9]\d{9}$/.test(form.phone))
      e.phone = "Indian number must start with 6–9 and be 10 digits";

    if (form.message.length === 0 || form.message.length > 250)
      e.message = "Message must be 1–250 characters";

    if (!form.privacy)
      e.privacy = "Please accept the privacy policy";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) {
      toast.error("Form Error", {
        description: "Please fix the highlighted fields.",
      });
      return;
    }

    toast.success("Message Sent 🎉", {
      description: "Our team will get back to you shortly.",
    });
  };

  return (
    <main className="bg-white min-h-screen">

      {/* ================= HEADER ================= */}
      <div className="pt-20 text-center px-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium shadow-sm">
             <Image src="/icons/bluerectangle.png" alt="" width={14} height={14} />
          
          CONTACT US
        </div>

        <h1 className="mt-6 text-4xl md:text-5xl font-semibold text-gray-900">
          We’d love to hear from you
        </h1>

        <p className="mt-4 text-gray-500 text-lg max-w-2xl mx-auto">
          Need something cleared up? Here are our most frequently asked questions.
        </p>
      </div>

      {/* ================= CONTENT ================= */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* 👆 items-start is IMPORTANT */}

          {/* ================= LEFT ================= */}
          <div className="space-y-10">
            {/* IMAGE */}
            <Card className="overflow-hidden rounded-3xl shadow-xl">
              <Image
                src="/assets/teamimage.png"
                alt="Contact Team"
                width={900}
                height={520}
                className="w-full h-[420px] object-cover"
                priority
              />
            </Card>

            {/* DETAILS */}
            <Card className="rounded-3xl shadow-xl">
              <CardContent className="p-8 space-y-6">
                <h3 className="text-xl font-semibold">Contact</h3>

                <p className="text-gray-600">
                  Reach out to our team for product queries, mentorship details,
                  or collaboration support.
                </p>

                <ul className="space-y-3 text-gray-600 text-sm">
                  <li>• Workshops, mentorships & programs</li>
                  <li>• Right learning path guidance</li>
                  <li>• Partnerships & campus drives</li>
                </ul>

                <div className="flex items-start gap-4 pt-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center">
                    ✉️
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Support</p>
                    <p className="text-sm text-gray-500">
                      Technical issue or product question?
                    </p>
                    <a
                      href="mailto:hi@agency.com"
                      className="text-indigo-600 text-sm font-medium"
                    >
                      hi@agency.com
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* ================= RIGHT (FORM – AUTO HEIGHT) ================= */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-xl">
              {/* Gradient border */}
              <div className="absolute inset-0 rounded-[40px] bg-gradient-to-br from-indigo-400 via-purple-400 to-yellow-400" />

              <Card className="relative z-10 m-[10px] rounded-[30px] bg-white shadow-glow">
                <CardContent className="p-10 space-y-8">
                  <div>
                    <h2 className="text-2xl font-semibold">Get in touch</h2>
                    <p className="text-gray-500 mt-2">
                      We’d love to hear from you. Please fill out this form.
                    </p>
                  </div>

                  <form className="space-y-6" onSubmit={handleSubmit}>
                    {/* NAME */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <FormField
                        label="First name"
                        error={errors.firstName}
                      >
                        <Input
                          value={form.firstName}
                          onChange={(e) =>
                            /^[A-Za-z]*$/.test(e.target.value) &&
                            setForm({
                              ...form,
                              firstName: e.target.value.slice(0, 15),
                            })
                          }
                        />
                      </FormField>

                      <FormField
                        label="Last name"
                        error={errors.lastName}
                      >
                        <Input
                          value={form.lastName}
                          onChange={(e) =>
                            /^[A-Za-z]*$/.test(e.target.value) &&
                            setForm({
                              ...form,
                              lastName: e.target.value.slice(0, 15),
                            })
                          }
                        />
                      </FormField>
                    </div>

                    {/* EMAIL */}
                    <FormField label="Email" error={errors.email}>
                      <Input
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                      />
                    </FormField>

                    {/* PHONE */}
                    <FormField label="Phone number" error={errors.phone}>
                      <Input
                        value={form.phone}
                        maxLength={10}
                        onChange={(e) => {
                          const v = e.target.value.replace(/\D/g, "");

                          if (v.length === 1 && !/[6-9]/.test(v)) {
                            toast.error("Invalid Number", {
                              description:
                                "Indian numbers must start with 6–9",
                            });
                            return;
                          }

                          setForm({ ...form, phone: v });
                        }}
                      />
                    </FormField>

                    {/* MESSAGE */}
                    <FormField label="Message" error={errors.message}>
                      <Textarea
                        rows={4}
                        value={form.message}
                        maxLength={250}
                        onChange={(e) =>
                          setForm({ ...form, message: e.target.value })
                        }
                      />
                      <p className="text-xs text-gray-400 mt-1">
                        {form.message.length}/250 characters
                      </p>
                    </FormField>

                    {/* PRIVACY */}
                    <div className="flex items-start gap-3">
                      <Checkbox
                        checked={form.privacy}
                        onCheckedChange={(v) =>
                          setForm({ ...form, privacy: v })
                        }
                      />
                      <span className="text-sm text-gray-600">
                        You agree to our friendly privacy policy.
                      </span>
                    </div>
                    {errors.privacy && (
                      <p className="text-red-500 text-xs">{errors.privacy}</p>
                    )}

                    {/* SUBMIT */}
                    <Button
                      type="submit"
                      className="w-full py-6 text-base rounded-xl
                                 bg-gradient-to-b from-indigo-500 to-indigo-700"
                    >
                      Send
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

/* ================= SMALL HELPER ================= */
function FormField({ label, error, children }) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-gray-700">{label}</label>
      {children}
      {error && <p className="text-red-500 text-xs">{error}</p>}
    </div>
  );
}
