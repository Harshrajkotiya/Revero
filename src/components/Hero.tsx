"use client";

import React, { useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import { useActivation } from "./ActivationContext";
import Image from "next/image";

const Hero = () => {
  const { isActivated, activate } = useActivation();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 40,
        y: (e.clientY / window.innerHeight - 0.5) * 40,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background Layer (2.5D Effect) */}
      <motion.div
        animate={{
          x: mousePosition.x * -0.5,
          y: mousePosition.y * -0.5,
          scale: isActivated ? 1.2 : 1,
          opacity: isActivated ? 0.3 : 0.6,
        }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="/assets/hero-bg.png"
          alt="Neural Core"
          fill
          className="object-cover opacity-40 mix-blend-screen"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
      </motion.div>

      {/* Kinetic Typography */}
      <div className="relative z-10 text-center px-4">
        <AnimatePresence mode="wait">
          {!isActivated ? (
            <motion.div
              key="static"
              initial={{ filter: "blur(20px)", opacity: 0 }}
              animate={{ filter: "blur(0px)", opacity: 1 }}
              exit={{ filter: "blur(40px)", opacity: 0, scale: 2 }}
              transition={{ duration: 2, ease: "easeOut" }}
              className="flex flex-col items-center"
            >
              <h1 className="text-6xl md:text-9xl font-display font-black uppercase tracking-[0.2em] mb-4">
                Digital
                <br />
                Intelligence
              </h1>
              <motion.button
                onClick={activate}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-12 px-12 py-4 border border-primary/30 rounded-full text-xs tracking-[0.5em] uppercase hover:bg-primary/10 hover:border-primary transition-all relative group"
              >
                <span className="relative z-10">Activate System</span>
                <div className="absolute inset-0 bg-primary/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="activated"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, type: "spring" }}
              className="flex flex-col items-center"
            >
              <h1 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-[0.8em] text-primary text-glow">
                System Activated
              </h1>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "200px" }}
                transition={{ delay: 0.5, duration: 2 }}
                className="h-[1px] bg-primary mt-8"
              />
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="mt-6 text-[10px] tracking-[0.4em] uppercase opacity-40"
              >
                Neural Link Established // Core Synchronized
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Scroll Indicator */}
      {isActivated && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2 }}
          className="absolute bottom-10 flex flex-col items-center gap-4"
        >
          <div className="text-[10px] tracking-[0.4em] uppercase opacity-40">
            Scroll to Explore
          </div>
          <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent" />
        </motion.div>
      )}

      {/* Vignette */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(2,6,23,0.8)_100%)]" />
    </section>
  );
};

export default Hero;
