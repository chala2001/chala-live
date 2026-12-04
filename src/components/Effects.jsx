import { useEffect, useState } from 'react'
import { motion, useScroll, AnimatePresence } from 'framer-motion'

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  return <motion.div className="progress" style={{ scaleX: scrollYProgress }} aria-hidden />
}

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
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {msg.text}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
