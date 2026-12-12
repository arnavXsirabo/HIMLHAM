"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

const BUTTON_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 28,
  mass: 0.6,
};

export function InteractiveLink({
  children,
  className = "",
  ...props
}: HTMLMotionProps<"a">) {
  return (
    <motion.a
      whileHover={{ y: -1.5 }}
      whileTap={{ scale: 0.97, y: 0 }}
      transition={BUTTON_SPRING}
      className={`group/btn cursor-pointer ${className}`}
      {...props}
    >
      {children}
    </motion.a>
  );
}

export function InteractiveButton({
  children,
  className = "",
  disabled,
  ...props
}: HTMLMotionProps<"button">) {
  return (
    <motion.button
      disabled={disabled}
      whileHover={disabled ? undefined : { y: -1.5 }}
      whileTap={disabled ? undefined : { scale: 0.97, y: 0 }}
      transition={BUTTON_SPRING}
      className={`group/btn cursor-pointer disabled:cursor-not-allowed ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
