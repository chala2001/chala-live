import { motion } from 'framer-motion'
import { writing, profile } from '../data/profile.js'
import { ease } from '../lib/motion.js'
import Chapter from './Chapter.jsx'

// Splits "Title: subtitle" so the lead reads large and the rest quietly.
const split = (t) => {
  const m = t.match(/^(.*?)(?::|, )\s*(.+)$/)
  return m ? [m[1], m[2]] : [t, '']
}

const card = {
  hide: { opacity: 0, y: 28 },
  show: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.9, ease, delay: (i % 3) * 0.08 } }),
}

export default function Writing() {
  return (
    <Chapter id="writing" num="03" label="Writing" title={['Notes from', 'the inside.']}>
      <p className="lede">Long-form articles on how the systems we use every day actually work.</p>
      <ol className="cards">
        {writing.map((w, i) => {
          const [lead, rest] = split(w.title)
          return (
            <motion.li
              key={w.url}
              className="card"
              custom={i}
              variants={card}
              initial="hide"
              whileInView="show"
              viewport={{ once: true, margin: '-60px 0px' }}
            >
              <a href={w.url} target="_blank" rel="noopener noreferrer">
                <span className="card__top">
                  <span className="card__num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="card__date">{w.date}</span>
                </span>
                <span className="card__title">{lead}</span>
                {rest && <span className="card__sub">{rest}</span>}
                <span className="card__cta">Read on Medium <span aria-hidden>↗</span></span>
              </a>
            </motion.li>
          )
        })}
      </ol>
      <a className="link cards__all" href={profile.socials.medium} target="_blank" rel="noopener noreferrer">
        All articles on Medium <span aria-hidden>↗</span>
      </a>
    </Chapter>
  )
}
