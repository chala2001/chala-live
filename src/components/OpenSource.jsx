import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { openSource } from '../data/profile.js'
import { ArrowIcon } from './Icons.jsx'

const ease = [0.22, 1, 0.36, 1]

// Geometry, in real pixels: the SVG is drawn 1:1 so labels stay crisp.
const STEP = 92 // horizontal space per PR
const START = 28 // where the first branch leaves upstream
const Y = 70 // upstream line
const TOP = 30 // branch line
const H = 92

function branchPath(x0, merged) {
  const x1 = x0 + STEP - 20
  const up = `M${x0} ${Y} C${x0 + 14} ${Y} ${x0 + 8} ${TOP} ${x0 + 24} ${TOP}`
  return merged
    ? `${up} L${x1 - 24} ${TOP} C${x1 - 8} ${TOP} ${x1 - 14} ${Y} ${x1} ${Y}`
    : `${up} L${x0 + STEP + 30} ${TOP}`
}

function Graph({ c }) {
  const last = c.prs.length - 1
  const [active, setActive] = useState(last)
  const width = Math.max(START + c.prs.length * STEP + (c.prs.some((p) => p.status === 'review') ? 110 : 90), 360)
  const pr = c.prs[active]
  const prUrl = (p) => `https://github.com/${c.repo}/pull/${p.n}`

  return (
    <div className="graph">
      <div className="graph__scroll">
        <svg width={width} height={H} viewBox={`0 0 ${width} ${H}`} className="graph__svg" role="list">
          <motion.path
            d={`M4 ${Y} H${width - 74}`}
            className="graph__main"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1.1, ease }}
          />
          <text x={width - 66} y={Y + 4} className="graph__upstream">
            upstream
          </text>

          {c.prs.map((p, i) => {
            const x0 = START + i * STEP
            const merged = p.status !== 'review'
            const x1 = merged ? x0 + STEP - 20 : x0 + STEP + 30
            const ny = merged ? Y : TOP
            const on = i === active
            const d = 0.35 + i * 0.09
            return (
              <a
                key={p.n}
                href={prUrl(p)}
                target="_blank"
                rel="noreferrer"
                role="listitem"
                aria-label={`#${p.n} ${p.title}`}
                className={`graph__pr ${on ? 'is-active' : ''} ${merged ? '' : 'is-review'}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
              >
                <rect x={x0} y={0} width={STEP} height={H} fill="transparent" />
                <motion.path
                  d={branchPath(x0, merged)}
                  className="graph__branch"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, delay: d, ease }}
                />
                <motion.circle
                  cx={x0}
                  cy={Y}
                  r="3.5"
                  className="graph__fork"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: d, duration: 0.3 }}
                />
                <motion.circle
                  cx={x1}
                  cy={ny}
                  r="6"
                  className="graph__node"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: d + 0.55, type: 'spring', stiffness: 320, damping: 14 }}
                />
                {!merged && <circle cx={x1} cy={ny} r="6" className="graph__ping" />}
                <motion.text
                  x={x0 + (merged ? (STEP - 20) / 2 : STEP / 2 + 6)}
                  y={TOP - 12}
                  textAnchor="middle"
                  className="graph__label"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: d + 0.4, duration: 0.4 }}
                >
                  #{p.n}
                </motion.text>
              </a>
            )
          })}
        </svg>
      </div>

      <div className="graph__detail">
        <AnimatePresence mode="wait">
          <motion.a
            key={pr.n}
            href={prUrl(pr)}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
          >
            <span className={`graph__state ${pr.status === 'review' ? 'is-review' : ''}`}>
              {pr.status === 'review' ? 'In review' : 'Merged'}
            </span>
            <span className="graph__title">{pr.title}</span>
            <span className="graph__date">{pr.date}</span>
            <ArrowIcon />
          </motion.a>
        </AnimatePresence>
      </div>
    </div>
  )
}

export default function OpenSource() {
  return (
    <Section id="opensource" index="02" title="Open source" aside="Hover a commit to read it">
      <div className="lanes">
        {openSource.map((c) => {
          const [org, name] = c.repo.split('/')
          return (
            <Reveal key={c.repo} className="lane">
              <div className="lane__head">
                <a className="lane__repo" href={`https://github.com/${c.repo}`} target="_blank" rel="noreferrer">
                  <span className="lane__org">{org}/</span>
                  {name}
                </a>
                <span className="lane__stars">★ {c.stars}</span>
                <p className="lane__note">{c.note}</p>
              </div>
              <Graph c={c} />
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
