import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { openSource } from '../data/profile.js'
import { ease } from '../lib/motion.js'
import Chapter from './Chapter.jsx'

// Each pull request is drawn as a branch that leaves upstream and merges back.
// The graph draws once when it scrolls into view; every commit is a button that
// shows its details below (hover, focus or tap), so it behaves the same with a
// mouse, a keyboard or a finger.
const STEP = 84 // horizontal space per PR
const PAD = 8
const Y = 66 // upstream line
const TOP = 34 // branch line
const H = 80

function branch(x0, merged) {
  const x1 = x0 + STEP - 12
  const up = `M${x0} ${Y} C${x0 + 16} ${Y} ${x0 + 10} ${TOP} ${x0 + 26} ${TOP}`
  return merged
    ? `${up} L${x1 - 26} ${TOP} C${x1 - 10} ${TOP} ${x1 - 16} ${Y} ${x1} ${Y}`
    : `${up} L${x0 + STEP + 8} ${TOP}`
}

function Repo({ r, index }) {
  const [sel, setSel] = useState(r.prs.length - 1)
  const graph = useRef(null)
  // On narrow screens the graph scrolls sideways: start at the newest PR.
  useEffect(() => {
    const g = graph.current
    if (g) g.scrollLeft = g.scrollWidth
  }, [])
  const pr = r.prs[sel]
  const review = pr.status === 'review'
  const hasReview = r.prs.some((p) => p.status === 'review')
  const width = PAD * 2 + r.prs.length * STEP + (hasReview ? 24 : 0)
  const [org, name] = r.repo.split('/')
  const url = (p) => `https://github.com/${r.repo}/pull/${p.n}`

  return (
    <motion.li
      className="oss"
      initial="hide"
      whileInView="show"
      viewport={{ once: true, margin: '-80px 0px' }}
      variants={{ hide: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.9, ease, delay: index * 0.06 } } }}
    >
      <div className="oss__head">
        <a className="oss__repo" href={`https://github.com/${r.repo}`} target="_blank" rel="noopener noreferrer">
          <span className="oss__org">{org}/</span>{name}
        </a>
        <span className="oss__stars">{r.stars} stars</span>
        <p className="oss__note">{r.note}</p>
      </div>

      <div className="oss__graph" ref={graph}>
        <svg width={width} height={H} viewBox={`0 0 ${width} ${H}`} role="group" aria-label={`Pull requests to ${r.repo}`}>
          <motion.path
            d={`M0 ${Y} H${width}`}
            className="oss__main"
            variants={{ hide: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: 1.1, ease } } }}
          />
          {r.prs.map((p, i) => {
            const x0 = PAD + i * STEP
            const merged = p.status !== 'review'
            const nx = merged ? x0 + STEP - 12 : x0 + STEP + 8
            const ny = merged ? Y : TOP
            const on = i === sel
            const d = 0.3 + i * 0.06
            return (
              <g
                key={p.n}
                className={`oss__pr${on ? ' is-on' : ''}${merged ? '' : ' is-review'}`}
                role="button"
                tabIndex={0}
                aria-pressed={on}
                aria-label={`#${p.n}: ${p.title}${merged ? '' : ' (in review)'}`}
                onMouseEnter={() => setSel(i)}
                onFocus={() => setSel(i)}
                onClick={() => setSel(i)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') window.open(url(p), '_blank', 'noopener')
                }}
              >
                <rect x={x0} y="0" width={STEP} height={H} fill="transparent" />
                <motion.path
                  d={branch(x0, merged)}
                  className="oss__branch"
                  variants={{ hide: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: 0.6, ease, delay: d } } }}
                />
                <motion.circle
                  cx={nx}
                  cy={ny}
                  r="5"
                  className="oss__node"
                  variants={{ hide: { scale: 0 }, show: { scale: 1, transition: { type: 'spring', stiffness: 380, damping: 18, delay: d + 0.45 } } }}
                />
                {!merged && <circle cx={nx} cy={ny} r="5" className="oss__ping" />}
                <motion.text
                  x={x0 + (merged ? (STEP - 12) / 2 : STEP / 2 + 4)}
                  y={TOP - 13}
                  textAnchor="middle"
                  className="oss__label"
                  variants={{ hide: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.4, delay: d + 0.3 } } }}
                >
                  #{p.n}
                </motion.text>
              </g>
            )
          })}
        </svg>
      </div>

      <div className="oss__detail">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={pr.n}
            className="oss__detail-in"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
          >
            <span className={`oss__state${review ? ' is-review' : ''}`}>{review ? 'In review' : 'Merged'}</span>
            <span className="oss__num">#{pr.n}</span>
            <span className="oss__title">{pr.title}</span>
            <span className="oss__date">{pr.date}</span>
            <a className="oss__go" href={url(pr)} target="_blank" rel="noopener noreferrer" aria-label={`Open pull request ${pr.n} on GitHub`}>
              View <span aria-hidden>↗</span>
            </a>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.li>
  )
}

export default function OpenSource() {
  return (
    <Chapter id="opensource" num="02" label="Open source" title={['Built in', 'the open.']}>
      <p className="lede">
        Pull requests to the projects the industry runs on. Each branch merged back upstream. Hover or tap one to read it.
      </p>
      <ul className="oss-list">
        {openSource.map((r, i) => (
          <Repo key={r.repo} r={r} index={i} />
        ))}
      </ul>
    </Chapter>
  )
}
