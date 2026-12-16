import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import SmoothScroll from "@/components/SmoothScroll";
import { whatsappIconPath } from "@/components/whatsapp-icon";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sandeep",
  description: "Neumorphic navbar",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        {/* Lenis smooth scroll for the whole site (synced with GSAP ScrollTrigger) */}
        <SmoothScroll />
        <Navbar />
        {children}
        <Footer />
        <a
          href="https://wa.me/918826423398"
          aria-label="Chat on WhatsApp at +91 88264 23398"
          className="fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 grid size-15 place-items-center rounded-full text-[#098842] hover:text-[#066431] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#098842]"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-11" fill="currentColor">
            <path d={whatsappIconPath} />
          </svg>
        </a>
      </body>
    </html>
  );
}
