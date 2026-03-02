"use client";

import Link from "next/link";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { ChevronDown, CalendarDays } from "lucide-react";
import CTAButton from "@/components/CTAButton";
import { useState } from "react";

const navLinks = [
  { label: "Product", hasDropdown: true },
  { label: "Resources", hasDropdown: true },
  { label: "Pricing", hasDropdown: false },
  { label: "About Us", hasDropdown: false },
];

export default function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    // Hide when scrolling down past 80px, show when scrolling up
    if (latest > lastScrollY && latest > 80) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    setLastScrollY(latest);
  });

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 flex justify-center !p-6"
      animate={{ y: hidden ? -120 : 0, opacity: hidden ? 0 : 1 }}
      transition={{ duration: 0.1, ease: [0.22, 1, 0.36, 1] as const }}
    >
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.2 }}
        className="w-full max-w-[1020px] flex items-center justify-between !px-4 h-[54px] relative !rounded-full"
        style={{
          background: "#ffffff",
          border: "1px solid #1a1a1a",
          boxShadow: "0 5px 0 #1a1a1a",
        }}
      >
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-[30px] h-[30px]">
            <svg viewBox="0 0 30 30" className="w-full h-full">
              <circle cx="15" cy="15" r="14" fill="#1a1a1a" />
              <circle cx="15" cy="15" r="11.5" fill="#FF5C28" />
              <circle cx="15" cy="15" r="8" fill="#f5a623" />
              <circle cx="15" cy="15" r="5" fill="#ffffff" />
              <circle cx="15" cy="15" r="2.2" fill="#1a1a1a" />
            </svg>
          </div>

          <span className="text-2xl font-semibold tracking-[-0.02em]">
            Revero<span className="font-light">.</span>
          </span>
        </Link>

        {/* Center Nav */}
        <ul className="hidden md:flex items-center gap-6 absolute left-1/2 -translate-x-1/2">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link
                href="#"
                className="flex items-center gap-1 font-medium text-[#1a1a1a] hover:opacity-70 transition-opacity"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right */}
        <div className="flex items-center gap-4">
          <Link
            href="#"
            className="hidden md:inline font-medium text-[#1a1a1a] hover:opacity-70 transition-opacity"
          >
            Login
          </Link>

          {/* CTA */}
          <CTAButton
            label="Book a demo"
            href="#"
            icon={CalendarDays}
            bg="#1a1a1a"
            color="#ffffff"
            showArrow={true}
            withShadow={false}
          />
        </div>
      </motion.nav>
    </motion.header>
  );
}
