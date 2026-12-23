"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

import { DUR, EASE, RISE, VIEWPORT_Y } from "./tokens";

export interface UnveilProps {
  className?: string;
  children: ReactNode;
}

const PICTURE = {
  hidden: { clipPath: "inset(0% 0% 100% 0%)", y: -RISE },
  shown: {
    clipPath: "inset(0% 0% 0% 0%)",
    y: 0,
    transition: { duration: DUR.scene, ease: EASE.out },
  },
};

/**
 * A picture that opens from its top edge down inside a frame that is already
 * there. The outer box is what the observer watches: a box clipped to nothing
 * cannot be relied on to report that it is in view.
 */
export function Unveil({ className, children }: UnveilProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="shown"
      viewport={VIEWPORT_Y}
      className={className}
    >
      <motion.div data-reveal variants={PICTURE}>
        {children}
      </motion.div>
    </motion.div>
  );
}
