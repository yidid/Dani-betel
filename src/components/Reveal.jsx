import React from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Accessible scroll-reveal wrapper respecting prefers-reduced-motion.
 */
export default function Reveal({
  children,
  className = "",
  delay = 0,
  y = 20,
  duration = 0.7,
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

