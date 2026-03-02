"use client";

import { motion } from "framer-motion";
import { floatingLabels, journeyWaypoints } from "./journeyData";

interface Props {
  centerTextOpacity: any;
  centerTextY: any;
  labelsOpacity: any;
}

export default function JourneyOverlay({
  centerTextOpacity,
  centerTextY,
  labelsOpacity,
}: Props) {
  return (
    <div className="">
      {/* ── Center Text + Labels (appears on scroll) ── */}
      <motion.div
        style={{ opacity: centerTextOpacity, y: centerTextY }}
        className="absolute inset-0 flex flex-col items-center justify-center z-30 pointer-events-none"
      >
        <h2
          className="text-[2.6rem] md:text-[4rem] leading-[1.15] tracking-[-0.02em] text-[#1a1a1a] text-center max-w-lg"
          style={{ fontFamily: "var(--font-instrument-serif)" }}
        >
          Execution{" "}
          <span className="relative inline-block italic text-[#FF5C28]">
            <svg
              className="absolute left-0 top-1/2 w-full pointer-events-none"
              style={{ transform: "translateY(-30%)" }}
              height="14"
              viewBox="0 0 120 14"
              preserveAspectRatio="none"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <motion.path
                d="M2 9 C 20 4, 50 12, 80 5 C 100 1, 115 8, 118 7"
                stroke="#fff"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="12 12"
                animate={{ strokeDashoffset: [0, -22] }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
            </svg>
            breaks
          </span>{" "}
          in the{"\n"}
          <span className="block">real world.</span>
        </h2>
      </motion.div>

      {/* ── Floating Labels (spatial journey waypoints) ── */}
      <motion.div
        style={{ opacity: labelsOpacity }}
        className="absolute inset-0 z-30 pointer-events-none"
      >
        {/* Pills positioned via CSS % derived from SVG coords */}
        {floatingLabels.map((label, i) => (
          <div
            key={i}
            className="absolute !px-3 !py-1.5 text-xs font-bold tracking-wider rounded-sm shadow-md"
            style={{
              background: label.bg,
              color: label.color,
              top: label.top,
              left: label.left,
              whiteSpace: "nowrap",
            }}
          >
            {label.text}
          </div>
        ))}

        {/* ── Spatial Journey SVG ── */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 1400 840"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            {/* Arrowhead marker */}
            <marker
              id="journey-arrow"
              markerWidth="8"
              markerHeight="6"
              refX="7"
              refY="3"
              orient="auto"
            >
              <path
                d="M0 0.5 L7 3 L0 5.5"
                stroke="#b8ae9e"
                strokeWidth="1.2"
                fill="none"
                strokeLinecap="round"
              />
            </marker>
          </defs>

          {/* 0 → 1: CUSTOMER JOURNEY → BUYING */}
          <path
            d="M 80 295 C 380 80, 620 80, 920 170"
            stroke="#b0a89e"
            strokeWidth="1.6"
            strokeDasharray="6 10"
            fill="none"
            markerEnd="url(#journey-arrow)"
          />

          {/* 1 → 2: BUYING → PARTNERS */}
          <path
            d="M 700 150 C 950 100, 1150 170, 1300 390"
            stroke="#b0a89e"
            strokeWidth="1.6"
            strokeDasharray="6 10"
            fill="none"
            markerEnd="url(#journey-arrow)"
          />

          {/* 2 → 3: PARTNERS → CHANNELS */}
          <path
            d="M 1200 190 C 1270 400, 1240 510, 1190 790"
            stroke="#b0a89e"
            strokeWidth="1.6"
            strokeDasharray="6 10"
            fill="none"
            markerEnd="url(#journey-arrow)"
          />

          {/* 3 → 4: CHANNELS → PRIMARY MARKETS */}
          <path
            d="M 1390 590 C 1120 720, 960 790, 660 630"
            stroke="#b0a89e"
            strokeWidth="1.6"
            strokeDasharray="6 10"
            fill="none"
            markerEnd="url(#journey-arrow)"
          />

          {/* 4 → 5: PRIMARY MARKETS → PRODUCTS */}
          <path
            d="M 860 660 C 620 800, 450 790, 400 630"
            stroke="#b0a89e"
            strokeWidth="1.6"
            strokeDasharray="6 10"
            fill="none"
            markerEnd="url(#journey-arrow)"
          />

          {/* 5 → 6: PRODUCTS → EXECUTION */}
          <path
            d="M 500 730 C 200 700, 110 610, 200 390"
            stroke="#b0a89e"
            strokeWidth="1.6"
            strokeDasharray="6 10"
            fill="none"
            markerEnd="url(#journey-arrow)"
          />

          {/* 6 → 0: EXECUTION → CUSTOMER JOURNEY (closing the loop) */}
          <path
            d="M 200 490 C 80 330, 120 240, 400 95"
            stroke="#b0a89e"
            strokeWidth="1.6"
            strokeDasharray="6 10"
            fill="none"
            markerEnd="url(#journey-arrow)"
          />
        </svg>
      </motion.div>
    </div>
  );
}
