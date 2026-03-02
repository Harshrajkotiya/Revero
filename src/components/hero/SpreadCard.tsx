"use client";

import { motion, useTransform } from "framer-motion";
import { cardEntranceVariants } from "./animations";
import { cards } from "./cardData";

export default function SpreadCard({ index, card, spreadProgress }: any) {
  const x = useTransform(spreadProgress, [0, 1], [0, card.spreadX]);
  const y = useTransform(spreadProgress, [0, 1], [0, card.spreadY]);
  const rotate = useTransform(
    spreadProgress,
    [0, 1],
    [card.rotate, card.spreadRotate],
  );

  return (
    <motion.div
      custom={index}
      variants={cardEntranceVariants}
      initial="hidden"
      animate="visible"
      className="absolute rounded-3xl shadow-md"
      style={{
        background: card.bg,
        left: card.initLeft,
        top: card.initTop,
        width: card.w,
        height: card.h,
        zIndex: card.z,
        x,
        y,
        rotate,
        ...(card.rotateX ? { rotateX: card.rotateX } : {}),
      }}
    >
      {card.content}
    </motion.div>
  );
}
