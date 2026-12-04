import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion'

// Thin accent bar at the top that tracks scroll position.
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 })
  return <motion.div className="progress" style={{ scaleX }} aria-hidden />
}

// Soft light that follows the pointer (mouse and pen only).
export function Spotlight() {
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    let raf = 0
    const onMove = (e) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        document.documentElement.style.setProperty('--sx', `${e.clientX}px`)
        document.documentElement.style.setProperty('--sy', `${e.clientY}px`)
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])
  return <div className="spotlight" aria-hidden />
}

// Fire with toast('Copied') from anywhere.
export const toast = (text) => window.dispatchEvent(new CustomEvent('toast', { detail: text }))

export function Toast() {
  const [msg, setMsg] = useState(null)
  useEffect(() => {
    let t
    const on = (e) => {
      setMsg({ text: e.detail, id: Date.now() })
      clearTimeout(t)
      t = setTimeout(() => setMsg(null), 1800)
    }
    window.addEventListener('toast', on)
    return () => {
      clearTimeout(t)
      window.removeEventListener('toast', on)
    }
  }, [])
  return (
    <div className="toast-wrap" role="status" aria-live="polite">
      <AnimatePresence>
        {msg && (
          <motion.div
            key={msg.id}
            className="toast"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {msg.text}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// Letters rise one by one out of a masked line. The trigger sits on the
// line itself, because a fully clipped letter never counts as "in view".
export function Letters({ text, delay = 0, inView = false, className = '' }) {
  const trigger = inView
    ? { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '-40px' } }
    : { initial: 'hidden', animate: 'show' }
  return (
    <motion.span className={`letters ${className}`} aria-label={text} role="text" {...trigger}>
      {[...text].map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden
          variants={{ hidden: { y: '110%' }, show: { y: 0 } }}
          transition={{ delay: delay + i * 0.035, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          {ch === ' ' ? ' ' : ch}
        </motion.span>
      ))}
    </motion.span>
  )
}

export const isMac = () =>
  typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)
