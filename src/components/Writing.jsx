import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { writing, profile } from '../data/profile.js'
import { useReduced } from '../lib/motion.js'
import Chapter from './Chapter.jsx'

// Splits "Title: subtitle" so the lead reads large and the rest quietly.
const split = (t) => {
  const m = t.match(/^(.*?)(?::|, )\s*(.+)$/)
  return m ? [m[1], m[2]] : [t, '']
}

export default function Writing() {
  const reduced = useReduced()
  const section = useRef(null)
  const track = useRef(null)
  const [dist, setDist] = useState(0)

  useEffect(() => {
    const measure = () => {
      if (!track.current) return
      const d = track.current.scrollWidth - window.innerWidth
      setDist(window.innerWidth >= 760 && d > 0 ? d : 0)
    }
    measure()
    window.addEventListener('resize', measure)
    const t = setTimeout(measure, 600)
    return () => { window.removeEventListener('resize', measure); clearTimeout(t) }
  }, [])

  const pinned = !reduced && dist > 0
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist])
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <div id="writing" ref={section} className={`writing${pinned ? ' writing--pinned' : ''}`} style={pinned ? { height: `calc(100vh + ${dist}px)` } : undefined}>
      <div className="writing__stick">
        <Chapter num="03" label="Writing" title={['Notes from', 'the inside.']} className="writing__chapter">
          <p className="lede">
            Long-form articles on how infrastructure actually works. Published on Medium.
          </p>
        </Chapter>
        <div className={`writing__rail${pinned ? '' : ' writing__rail--native'}`}>
          <motion.ol className="writing__track" ref={track} style={pinned ? { x } : undefined}>
            {writing.map((w, i) => {
              const [lead, rest] = split(w.title)
              return (
                <li key={w.url} className="card">
                  <a href={w.url} target="_blank" rel="noopener noreferrer">
                    <span className="card__num" aria-hidden>{String(i + 1).padStart(2, '0')}</span>
                    <span className="card__date">{w.date}</span>
                    <span className="card__title">{lead}</span>
                    {rest && <span className="card__sub">{rest}</span>}
                    <span className="card__cta">Read on Medium <span aria-hidden>↗</span></span>
                  </a>
                </li>
              )
            })}
            <li className="card card--end">
              <a href={profile.socials.medium} target="_blank" rel="noopener noreferrer">
                <span className="card__title">All articles</span>
                <span className="card__cta">medium.com/@chalakasamith <span aria-hidden>↗</span></span>
              </a>
            </li>
          </motion.ol>
        </div>
        {pinned && (
          <div className="writing__bar" aria-hidden>
            <motion.span style={{ scaleX: bar }} />
          </div>
        )}
      </div>
    </div>
  )
}
