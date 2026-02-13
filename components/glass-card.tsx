"use client"

import { type ReactNode } from "react"
import { motion, type HTMLMotionProps } from "framer-motion"

/**
 * Concentricity-aware glass card.
 * Outer radius = 32px, padding = 12px (p-3) => inner child radius = 20px
 * Outer radius = 20px, padding = 12px (p-3) => inner child radius = 8px
 */
interface GlassCardProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode
  variant?: "primary" | "subtle" | "elevated" | "interactive"
  radius?: "32" | "20" | "16"
  noPadding?: boolean
}

const variantClass = {
  primary: "liquid-glass",
  subtle: "liquid-glass-subtle",
  elevated: "liquid-glass-elevated",
  interactive: "liquid-glass-interactive",
}

const radiusClass = {
  "32": "rounded-[32px]",
  "20": "rounded-[20px]",
  "16": "rounded-[16px]",
}

export function GlassCard({
  children,
  variant = "primary",
  radius = "32",
  noPadding = false,
  className = "",
  ...motionProps
}: GlassCardProps) {
  return (
    <motion.div
      className={`${variantClass[variant]} ${radiusClass[radius]} ${noPadding ? "" : "p-5"} ${className}`}
      {...motionProps}
    >
      {children}
    </motion.div>
  )
}
