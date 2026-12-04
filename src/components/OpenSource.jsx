import { useMemo, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { openSource, profile } from '../data/profile.js'
import { useReduced } from '../lib/motion.js'
import Chapter from './Chapter.jsx'

// Layout of the network, in a 1000 x 700 space.
const ME = { x: 500, y: 350 }
const REPO_POS = [
  { x: 250, y: 350, ring: 175, from: 40, to: 320 },
  { x: 790, y: 190, ring: 110, from: -80, to: -5 },
  { x: 800, y: 470, ring: 90, from: 0, to: 0 },
  { x: 560, y: 610, ring: 90, from: 0, to: 0 },
]
const rad = (d) => (d * Math.PI) / 180

function build() {
  const repos = []
  const prs = []
  openSource.forEach((r, i) => {
    const pos = REPO_POS[i]
    const node = { ...r, ...pos, i, short: r.repo.split('/')[1] }
    repos.push(node)
    r.prs.forEach((p, k) => {
      const n = r.prs.length
      const a = rad(n === 1 ? (i === 2 ? 20 : 15) : pos.from + ((pos.to - pos.from) * k) / (n - 1))
      prs.push({
        ...p,
        repo: r.repo,
        short: node.short,
        ri: i,
        x: pos.x + Math.cos(a) * pos.ring,
        y: pos.y + Math.sin(a) * pos.ring,
        status: p.status || 'merged',
        key: `${r.repo}#${p.n}`,
      })
    })
  })
  return { repos, prs }
}

const curve = (a, b) => {
  const mx = (a.x + b.x) / 2
  const my = (a.y + b.y) / 2
  const dx = b.x - a.x
  const dy = b.y - a.y
  return `M${a.x},${a.y} Q${mx - dy * 0.12},${my + dx * 0.12} ${b.x},${b.y}`
}

function Edge({ d, progress, range, reduced, cls }) {
  const len = useTransform(progress, range, [0, 1])
  return (
    <motion.path d={d} className={cls} style={reduced ? undefined : { pathLength: len }} />
  )
}

function Node({ progress, range, reduced, children }) {
  const o = useTransform(progress, range, [0, 1])
  return <motion.g style={reduced ? undefined : { opacity: o }}>{children}</motion.g>
}

export default function OpenSource() {
  const { repos, prs } = useMemo(build, [])
  const [active, setActive] = useState(prs[3])
  const reduced = useReduced()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.55'] })

  const total = prs.length
  return (
    <Chapter id="opensource" num="02" label="Open source" title={['Built in', 'the open.']}>
      <p className="lede">
        Contributions to the projects the industry runs on. Each line is a pull request, drawn back into the repository it landed in.
      </p>
      <div className="net" ref={ref}>
        <svg viewBox="0 0 1000 700" className="net__svg" role="group" aria-label="Network of upstream repositories and pull requests">
          <defs>
            <radialGradient id="meglow">
              <stop offset="0" stopColor="#8fd6cf" stopOpacity="0.35" />
              <stop offset="1" stopColor="#8fd6cf" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* repo -> me */}
          {repos.map((r, i) => (
            <Edge key={'h' + i} d={curve(ME, r)} progress={scrollYProgress} range={[0.02 + i * 0.04, 0.2 + i * 0.04]} reduced={reduced} cls="net__spine" />
          ))}
          {/* pr -> repo */}
          {prs.map((p, i) => {
            const s = 0.2 + (i / total) * 0.6
            const on = active.key === p.key
            return (
              <Edge key={p.key} d={curve(repos[p.ri], p)} progress={scrollYProgress} range={[s, s + 0.1]} reduced={reduced} cls={`net__edge${on ? ' is-on' : ''}${p.status === 'review' ? ' is-review' : ''}`} />
            )
          })}
          <circle cx={ME.x} cy={ME.y} r="70" fill="url(#meglow)" />
          <circle cx={ME.x} cy={ME.y} r="7" className="net__me" />
          <text x={ME.x} y={ME.y + 30} className="net__label net__label--me" textAnchor="middle">{profile.name.split(' ')[0]}</text>

          {repos.map((r, i) => (
            <Node key={r.repo} progress={scrollYProgress} range={[0.02 + i * 0.04, 0.14 + i * 0.04]} reduced={reduced}>
              <circle cx={r.x} cy={r.y} r={r.prs.length > 3 ? 11 : 8} className="net__repo" />
              <text x={r.x + (r.i === 0 ? 24 : 0)} y={r.y + (r.i === 0 ? 2 : 30)} className="net__label" textAnchor={r.i === 0 ? 'start' : 'middle'}>
                {r.short}
              </text>
              <text x={r.x + (r.i === 0 ? 24 : 0)} y={r.y + (r.i === 0 ? 24 : 50)} className="net__stars" textAnchor={r.i === 0 ? 'start' : 'middle'}>
                {r.stars} stars
              </text>
            </Node>
          ))}
          {prs.map((p, i) => {
            const s = 0.2 + (i / total) * 0.6
            const on = active.key === p.key
            return (
              <Node key={p.key} progress={scrollYProgress} range={[s + 0.06, s + 0.12]} reduced={reduced}>
                <a
                  href={`https://github.com/${p.repo}/pull/${p.n}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${p.short} pull request ${p.n}: ${p.title}${p.status === 'review' ? ' (in review)' : ''}`}
                  onMouseEnter={() => setActive(p)}
                  onFocus={() => setActive(p)}
                  onClick={(e) => { if (active.key !== p.key) { e.preventDefault(); setActive(p) } }}
                  className="net__pr"
                >
                  <circle cx={p.x} cy={p.y} r="26" fill="transparent" />
                  <circle cx={p.x} cy={p.y} r={on ? 8 : 5} className={`net__dot${on ? ' is-on' : ''}${p.status === 'review' ? ' is-review' : ''}`} />
                  {on && <circle cx={p.x} cy={p.y} r="16" className="net__ring" />}
                </a>
              </Node>
            )
          })}
        </svg>

        <div className="net__panel" aria-live="polite">
          <p className="net__panel-meta">
            {active.short} <i>·</i> #{active.n} <i>·</i> {active.date}
            {active.status === 'review' && <b>In review</b>}
          </p>
          <p className="net__panel-title">{active.title}</p>
          <a className="link" href={`https://github.com/${active.repo}/pull/${active.n}`} target="_blank" rel="noopener noreferrer">
            View pull request <span aria-hidden>↗</span>
          </a>
        </div>
      </div>

      <ul className="repos">
        {repos.map((r) => (
          <li key={r.repo}>
            <a href={`https://github.com/${r.repo}`} target="_blank" rel="noopener noreferrer">
              <span className="repos__name">{r.repo}</span>
              <span className="repos__note">{r.note}</span>
            </a>
          </li>
        ))}
      </ul>
    </Chapter>
  )
}
