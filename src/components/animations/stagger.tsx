"use client"

import { motion, type HTMLMotionProps, type Variants } from "framer-motion"
import { forwardRef, type ElementType, type ReactNode } from "react"

export const containerVariants: Variants = {
  initial: {},
  animate: { transition: { staggerChildren: 0.07, delayChildren: 0.08 } },
}

export const itemVariants: Variants = {
  initial: { opacity: 0, y: 14, scale: 0.98 },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 120, damping: 16 },
  },
  exit: { opacity: 0, y: -8, scale: 0.98, transition: { duration: 0.18 } },
}

interface StaggerProps extends HTMLMotionProps<"div"> {
  children: ReactNode
  as?: ElementType
}

export function Stagger({ children, className, ...props }: StaggerProps) {
  return (
    <motion.div
      variants={containerVariants}
      initial="initial"
      animate="animate"
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export const StaggerItem = forwardRef<HTMLDivElement, HTMLMotionProps<"div">>(function StaggerItem(
  { children, className, ...props },
  ref,
) {
  return (
    <motion.div ref={ref} variants={itemVariants} className={className} {...props}>
      {children}
    </motion.div>
  )
})
