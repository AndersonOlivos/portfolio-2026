"use client"

import { motion } from "framer-motion"

interface RevealProps {
  children: React.ReactNode
  delay?: number
  className?: string
  y?: number
  /** Trigger immediately on mount instead of on scroll */
  immediate?: boolean
}

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number]

export function Reveal({ children, delay = 0, className, y = 28, immediate = false }: RevealProps) {
  if (immediate) {
    return (
      <motion.div
        className={className}
        initial={{ opacity: 0, y }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay, ease }}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

/** Wraps the whole page in a fast fade-in on mount */
export function PageReveal({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  )
}
