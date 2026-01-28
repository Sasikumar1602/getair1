import { Onest } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import clsx from "clsx";

const onest = Onest({
  subsets: ["latin"],
  variable: "--font-onest",
  display: "swap",
});

export const metadata = {
  title: "Getair1 | Clarity & Preparation Platform",
  description:
    "Stop guessing. Start preparing. The competitive exam platform for clarity, roadmaps, and workshops.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={clsx(onest.variable, "scroll-smooth")}>
      <body className="min-h-screen flex flex-col">
       

        <main className="flex-1">
          {children}
        </main>
<Toaster position="top-right" richColors />
       
      </body>
    </html>
  );
}
