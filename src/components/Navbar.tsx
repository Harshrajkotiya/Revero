"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useActivation } from "./ActivationContext";
import SystemMenu from "./SystemMenu";

const Navbar = () => {
  const { isActivated } = useActivation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
        className="fixed top-0 left-0 w-full z-50 px-8 py-6 flex justify-between items-center"
      >
        {/* Animated SVG Logo */}
        <motion.div
          whileHover="hover"
          className="relative cursor-pointer group"
        >
          <svg
            width="40"
            height="40"
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Base Shape */}
            <motion.rect
              x="10"
              y="10"
              width="20"
              height="20"
              stroke="currentColor"
              strokeWidth="2"
              variants={{
                hover: {
                  strokeWidth: [2, 1, 2],
                  rotate: [0, 90, 0],
                  scale: [1, 1.2, 1],
                },
              }}
            />
            {/* Splitting Lines */}
            <motion.line
              x1="0"
              y1="20"
              x2="40"
              y2="20"
              stroke="var(--primary)"
              strokeWidth="0.5"
              initial={{ opacity: 0 }}
              variants={{
                hover: { opacity: 1, x: [-5, 5, -5] },
              }}
            />
            <motion.line
              x1="20"
              y1="0"
              x2="20"
              y2="40"
              stroke="var(--accent)"
              strokeWidth="0.5"
              initial={{ opacity: 0 }}
              variants={{
                hover: { opacity: 1, y: [-5, 5, -5] },
              }}
            />
          </svg>
          <div className="absolute top-1/2 left-full ml-4 -translate-y-1/2 overflow-hidden">
            <motion.span
              className="text-xs tracking-[0.4em] font-display font-bold uppercase whitespace-nowrap"
              variants={{
                hover: { x: 0, opacity: 1 },
                initial: { x: -20, opacity: 0 },
              }}
              initial="initial"
              animate="hover"
            >
              System.Core
            </motion.span>
          </div>
        </motion.div>

        {/* Menu Toggle */}
        <button
          onClick={() => setIsMenuOpen(true)}
          className="text-xs font-display tracking-[0.3em] uppercase hover:text-primary transition-colors flex items-center gap-4 group"
        >
          <span className="opacity-50 group-hover:opacity-100">[ Menu ]</span>
          <div className="w-8 h-[1px] bg-foreground/20 group-hover:bg-primary transition-all group-hover:w-12" />
        </button>
      </motion.nav>

      <AnimatePresence>
        {isMenuOpen && <SystemMenu onClose={() => setIsMenuOpen(false)} />}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
