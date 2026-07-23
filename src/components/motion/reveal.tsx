"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Direction the element animates in from. */
  direction?: "up" | "none";
  delay?: number;
}

const DURATION = 0.22;
const OFFSET = 12;

function buildVariants(direction: RevealProps["direction"]): Variants {
  return {
    hidden: {
      opacity: 0,
      y: direction === "up" ? OFFSET : 0,
    },
    visible: {
      opacity: 1,
      y: 0,
    },
  };
}

/** Subtle fade/slide reveal used to bring sections in as they enter the viewport. */
export function Reveal({ children, className, direction = "up", delay = 0 }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={buildVariants(direction)}
      transition={{ duration: DURATION, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

interface RevealGroupProps {
  children: ReactNode;
  className?: string;
  /** Delay (seconds) applied between each direct child. */
  stagger?: number;
}

/** Staggers the fade/slide-in of its direct children as the group enters the viewport. */
export function RevealGroup({ children, className, stagger = 0.06 }: RevealGroupProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ staggerChildren: stagger }}
    >
      {children}
    </motion.div>
  );
}

export const revealItemVariants: Variants = {
  hidden: { opacity: 0, y: OFFSET },
  visible: { opacity: 1, y: 0, transition: { duration: DURATION, ease: "easeOut" } },
};

export function RevealItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={revealItemVariants}>
      {children}
    </motion.div>
  );
}
