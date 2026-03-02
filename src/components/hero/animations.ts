import { Variants } from "framer-motion";

export const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
      delay: 0.8,
    },
  },
};

export const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export const cardEntranceVariants: Variants = {
  hidden: (i: number) => ({
    y: 220,
    opacity: 0,
    rotate: 0,
  }),
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: {
      delay: 1 + i * 0.18,
      duration: 1,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};
