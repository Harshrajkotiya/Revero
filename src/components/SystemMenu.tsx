"use client";

import React from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";

const menuItems = [
  "Intelligence",
  "Neural Logic",
  "Core Systems",
  "Digital Life",
  "Interface",
];

const SystemMenu = ({ onClose }: { onClose: () => void }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-2xl flex flex-col items-center justify-center"
    >
      <div className="absolute inset-0 scanlines opacity-20 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.1)_0%,transparent_70%)]" />

      <button onClick={onClose} className="absolute top-10 right-10 group">
        <div className="relative">
          <X className="w-8 h-8 text-foreground group-hover:text-primary transition-colors" />
          <motion.div
            className="absolute inset-0 bg-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity"
            layoutId="close-glow"
          />
        </div>
      </button>

      <div className="flex flex-col gap-6 text-center">
        {menuItems.map((item, i) => (
          <MenuItem key={item} text={item} index={i} />
        ))}
      </div>

      <div className="absolute bottom-10 left-10 flex flex-col gap-2">
        <div className="text-[10px] tracking-[0.5em] uppercase opacity-30">
          Access Level: Administrator
        </div>
        <div className="text-[10px] tracking-[0.5em] uppercase opacity-30">
          Status: Operational
        </div>
      </div>
    </motion.div>
  );
};

const MenuItem = ({ text, index }: { text: string; index: number }) => {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: index * 0.1 + 0.2 }}
      className="relative group cursor-pointer"
    >
      <div className="flex items-center justify-center overflow-hidden">
        {text.split("").map((char, j) => (
          <motion.span
            key={j}
            variants={{
              initial: { y: "100%" },
              animate: { y: 0 },
            }}
            initial="initial"
            animate="animate"
            transition={{
              duration: 0.5,
              delay: index * 0.1 + j * 0.03 + 0.3,
              ease: [0.23, 1, 0.32, 1],
            }}
            className="text-4xl md:text-7xl font-display font-black uppercase tracking-tighter inline-block will-change-transform group-hover:text-primary transition-colors group-hover:scale-x-110 group-hover:skew-x-12"
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </div>
      <motion.div className="absolute -bottom-2 left-0 w-0 h-[2px] bg-primary group-hover:w-full transition-all duration-500" />
    </motion.div>
  );
};

export default SystemMenu;
