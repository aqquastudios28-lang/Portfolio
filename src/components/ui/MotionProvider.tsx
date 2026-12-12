"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { transition } from "@/lib/motion";

/**
 * Shared motion defaults. `reducedMotion="never"` keeps animations running even
 * when the system asks for less motion, by the owner's choice.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="never" transition={transition}>
      {children}
    </MotionConfig>
  );
}
