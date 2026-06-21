"use client"

import { motion, type MotionProps } from "framer-motion"
import { cn } from "@/lib/cn"

export function Reveal({
  children,
  className,
  delay = 0,
  y = 14,
  ...props
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  y?: number
} & MotionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12% 0px -12% 0px" }}
      transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1], delay }}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  )
}

