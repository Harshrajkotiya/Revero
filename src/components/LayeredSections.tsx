"use client";

import React from "react";
import { motion } from "framer-motion";
import { useActivation } from "./ActivationContext";
import Image from "next/image";

const sections = [
  {
    title: "Neural Engine",
    description:
      "Advanced cognitive processing units designed for autonomous decision making.",
    tag: "MODULE 01",
    image: "/assets/ai-structure.png",
  },
  {
    title: "Quantum Logic",
    description:
      "Multi-dimensional reasoning matrices utilizing non-binary computation paths.",
    tag: "MODULE 02",
    image: "/assets/texture.png",
  },
  {
    title: "Synthesis",
    description:
      "The intersection of digital intelligence and biological patterns.",
    tag: "MODULE 03",
    image: "/assets/particles.png",
  },
];

const LayeredSections = () => {
  const { isActivated } = useActivation();

  if (!isActivated) return null;

  return (
    <div className="relative z-10 px-6 md:px-24 py-24 flex flex-col gap-48">
      {sections.map((section, i) => (
        <motion.section
          key={i}
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          <div className={i % 2 === 1 ? "lg:order-2" : ""}>
            <div className="text-primary text-[10px] font-display tracking-[0.6em] uppercase mb-4">
              {section.tag}
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-wider mb-8">
              {section.title}
            </h2>
            <p className="text-lg md:text-xl text-foreground/60 leading-relaxed font-light tracking-wide max-w-md">
              {section.description}
            </p>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              transition={{ duration: 1.5, delay: 0.5 }}
              className="h-[1px] bg-gradient-to-r from-primary/50 to-transparent mt-12"
            />
          </div>

          <div className="relative aspect-square md:aspect-video rounded-3xl overflow-hidden glass group">
            <motion.div
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 10, ease: "linear" }}
              className="absolute inset-0"
            >
              <Image
                src={section.image}
                alt={section.title}
                fill
                className="object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-700"
              />
            </motion.div>

            {/* Animated Border */}
            <div className="absolute inset-0 border border-white/10 rounded-3xl group-hover:border-primary/50 transition-colors duration-500" />

            {/* Holographic Overlays */}
            <div className="absolute top-4 left-4 text-[8px] font-mono tracking-widest text-primary opacity-40">
              [ DATA_STREAM: ACTIVE ]<br />[ SYNC_CMD: OK ]
            </div>
          </div>
        </motion.section>
      ))}
    </div>
  );
};

export default LayeredSections;
