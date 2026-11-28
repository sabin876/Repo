import { motion } from 'framer-motion'

export const luxuryEase = [0.22, 1, 0.36, 1]

export function FadeIn({ children, delay = 0, duration = 0.65, y = 20, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration, delay, ease: luxuryEase }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
