"use client";

import { motion } from "framer-motion";
import { containerVariants, itemVariants } from "./animations";
import OrvexLogo from "../logos/OrvexLogo";
import ZentiveLogo from "../logos/ZentiveLogo";
import KlyroLogo from "../logos/KlyroLogo";
import NovaraLogo from "../logos/NovaraLogo";
import VentryxLogo from "../logos/VentryxLogo";
import CTAButton from "../CTAButton";
import { Play, Star } from "lucide-react";

interface Props {
  heroOpacity: any;
  heroY: any;
}

export default function HeroContent({ heroOpacity, heroY }: Props) {
  return (
    <motion.div
      style={{ opacity: heroOpacity, y: heroY }}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="relative z-10 flex flex-col items-center"
    >
      {/* Rating */}
      <motion.div
        variants={itemVariants}
        className="mb-6 flex items-center justify-center gap-2"
      >
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={15}
              className="fill-[#ffcc33] text-[#ffcc33] text-black"
            />
          ))}
        </div>
      </motion.div>

      {/* Headline */}
      <motion.div variants={itemVariants} className="text-center max-w-5xl">
        <h1
          className="text-[3.8rem] md:text-[5.2rem] leading-[1.05] tracking-[-0.03em] text-[#1a1a1a]"
          style={{ fontFamily: "var(--font-instrument-serif)" }}
        >
          Build winning <span className="text-[#FF5C28]">{"["}</span>
          <motion.span
            className="relative inline-block text-[4.2rem] origin-center"
            initial={{ scaleX: 0.6, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{
              duration: 0.8,
              delay: 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <span className="relative z-10 text-[#FF5C28]">Repeatable</span>

            {/* Soft background highlight */}
            <motion.span
              variants={itemVariants}
              className="absolute inset-0 px-2 origin-left"
              style={{
                background: "rgba(255,92,40,0.06)",
              }}
            />
          </motion.span>
          <span className="text-[#FF5C28]">{"]"}</span>
          <br />
          <span>-without playbooks.</span>
        </h1>
      </motion.div>

      {/* Subheading */}
      <motion.p
        variants={itemVariants}
        className="!my-5 text-center text-sm font-medium text-[#4a4a4a] max-w-sm leading-relaxed"
      >
        Revero learns how your best deals close and embeds winning behaviors
        directly into your team&apos;s daily workflow.
      </motion.p>

      {/* CTA Buttons */}
      <motion.div
        variants={itemVariants}
        className="mt-8 flex flex-wrap items-center justify-center gap-3"
      >
        <CTAButton
          label="Run a custom pilot"
          href="#"
          showArrow={false}
          bg="rgba(255,255,255,0.85)"
          color="#000"
          className="shadow-md"
          fontSize="text-sm"
        />
        <CTAButton
          label="Book a demo"
          href="#"
          icon={Play}
          iconSize={14}
          showArrow
          bg="linear-gradient(135deg, #FF5C28 0%, #e04d1f 100%)"
          color="#fff"
          className="border border-black/10 backdrop-blur-sm"
          fontSize="text-sm"
        />
      </motion.div>

      {/* Trusted By */}
      <motion.div
        variants={itemVariants}
        className="!my-10 overflow-hidden max-w-5xl !w-full items-center"
      >
        <div>
          <div className="marquee-track gap-12">
            <VentryxLogo />
            <NovaraLogo />
            <KlyroLogo />
            <ZentiveLogo />
            <OrvexLogo />
            <VentryxLogo />
            <NovaraLogo />
            <KlyroLogo />
            <ZentiveLogo />
            <OrvexLogo />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
