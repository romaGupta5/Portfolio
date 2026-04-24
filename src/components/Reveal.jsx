import { m, useReducedMotion } from 'framer-motion'
import { fadeUp, viewport } from '../utils/motion'

export function Reveal({ children, className, delay = 0, ...props }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <m.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={fadeUp}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : {
              duration: 0.55,
              delay,
              ease: [0.22, 1, 0.36, 1],
            }
      }
      {...props}
    >
      {children}
    </m.div>
  )
}
