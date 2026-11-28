import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

type ScrollRevealProps = {
    children: ReactNode
    className?: string
}

function ScrollReveal({ children, className }: ScrollRevealProps) {
    const shouldReduceMotion = useReducedMotion()

    return (
        <motion.div
            className={className}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 44 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.85, ease: 'easeOut' }}
        >
            {children}
        </motion.div>
    )
}

export default ScrollReveal
