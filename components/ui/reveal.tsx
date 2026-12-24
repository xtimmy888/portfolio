"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Animation delay in seconds. */
  delay?: number;
  /** Initial vertical offset in px. */
  y?: number;
  className?: string;
};

/**
 * Fades + slides its children into view on scroll. When the user prefers
 * reduced motion, the content is shown straight away instead. It stays a
 * motion.div in both cases: the server always renders the hidden first frame,
 * so swapping to a plain div on the client would leave the content invisible.
 */
export function Reveal({ children, delay = 0, y = 18, className }: RevealProps) {
  const reduceMotion = useReducedMotion();
  const visible = { opacity: 1, y: 0 };

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      {...(reduceMotion
        ? { animate: visible, transition: { duration: 0 } }
        : {
            whileInView: visible,
            viewport: { once: true, margin: "0px 0px -12% 0px" },
            transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
          })}
    >
      {children}
    </motion.div>
  );
}
