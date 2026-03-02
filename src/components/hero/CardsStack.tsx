"use client";

import { motion } from "framer-motion";
import SpreadCard from "./SpreadCard";
import { cards } from "./cardData";

export default function CardsStack({ spreadProgress }: any) {
  return (
    <motion.div className="absolute inset-0 flex items-end -bottom-[180px] justify-center pointer-events-none z-10">
      <div className="relative w-full max-w-7xl mx-auto h-[340px]">
        {cards.map((card, i) => (
          <SpreadCard
            key={i}
            index={i}
            card={card}
            spreadProgress={spreadProgress}
          />
        ))}
      </div>
    </motion.div>
  );
}
