"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

import HeroContent from "./HeroContent";
import CardsStack from "./CardsStack";
import JourneyOverlay from "./JourneyOverlay";

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.25], [0, -120]);

  const spreadProgress = useTransform(scrollYProgress, [0.15, 0.55], [0, 1]);

  const centerTextOpacity = useTransform(scrollYProgress, [0.4, 0.6], [0, 1]);
  const centerTextY = useTransform(scrollYProgress, [0.4, 0.6], [60, 0]);
  const labelsOpacity = useTransform(scrollYProgress, [0.45, 0.65], [0, 1]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-bg-cream"
      style={{ height: "280vh" }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-start !pt-36 !px-4">
        {/* Grid background */}
        <div
          className="grid-background absolute inset-0 opacity-40 pointer-events-none"
          aria-hidden="true"
        />

        {/* Radial glow centre */}
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(255,92,40,0.06) 0%, transparent 70%)",
          }}
          aria-hidden="true"
        />

        <HeroContent heroOpacity={heroOpacity} heroY={heroY} />

        <CardsStack spreadProgress={spreadProgress} />

        <JourneyOverlay
          centerTextOpacity={centerTextOpacity}
          centerTextY={centerTextY}
          labelsOpacity={labelsOpacity}
        />
      </div>
    </section>
  );
}
