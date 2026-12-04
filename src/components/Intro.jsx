import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { profile } from '../data/profile.js'
import { ease } from '../lib/motion.js'

// A short title sequence (about 1.3s). Skipped entirely for reduced motion.
export default function Intro({ onDone }) {
  const [show, setShow] = useState(
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches && !location.search.includes('nointro')
  )
  useEffect(() => {
    if (!show) { onDone(); return }
    document.body.style.overflow = 'hidden'
    const t = setTimeout(() => setShow(false), 1250)
    return () => { clearTimeout(t); document.body.style.overflow = '' }
  }, [show, onDone])

  return (
    <AnimatePresence onExitComplete={onDone}>
      {show && (
        <motion.div
          className="intro"
          aria-hidden
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.75, ease }}
          initial={{ clipPath: 'inset(0 0 0% 0)' }}
        >
          <motion.p
            className="intro__name"
            initial={{ opacity: 0, y: 14, letterSpacing: '0.5em' }}
            animate={{ opacity: 1, y: 0, letterSpacing: '0.32em' }}
            transition={{ duration: 1, ease }}
          >
            {profile.name}
          </motion.p>
          <motion.span
            className="intro__line"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.1, ease, delay: 0.1 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
