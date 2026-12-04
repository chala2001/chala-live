import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { statement } from '../data/profile.js'
import { useReduced } from '../lib/motion.js'

function Word({ children, range, progress, reduced }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  return (
    <motion.span style={reduced ? undefined : { opacity }} className="word">
      {children}{' '}
    </motion.span>
  )
}

// A pinned chapter: words light up one by one as you scroll through it.
export default function Statement() {
  const ref = useRef(null)
  const reduced = useReduced()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'end 0.7'] })
  const words = statement.split(' ')
  const barScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section className={`statement${reduced ? ' statement--static' : ''}`} ref={ref} aria-label="About">
      <div className="statement__pin">
        <p className="kicker">Prologue</p>
        <p className="statement__text">
          {words.map((w, i) => {
            const s = (i / words.length) * 0.82
            return (
              <Word key={i} range={[s, s + 0.1]} progress={scrollYProgress} reduced={reduced}>
                {w}
              </Word>
            )
          })}
        </p>
        <motion.span className="statement__bar" style={{ scaleX: barScale }} aria-hidden />
      </div>
    </section>
  )
}
