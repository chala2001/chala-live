import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { profile, chips } from '../data/profile.js'
import { GitHubIcon, LinkedInIcon, MediumIcon, ArrowIcon } from './Icons.jsx'
import { Letters, isMac } from './Effects.jsx'
import { openPalette } from './CommandPalette.jsx'

const ease = [0.22, 1, 0.36, 1]

function useLocalTime(timeZone) {
  const fmt = () =>
    new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone }).format(new Date())
  const [time, setTime] = useState(fmt)
  useEffect(() => {
    const t = setInterval(() => setTime(fmt()), 1000)
    return () => clearInterval(t)
  }, [])
  return time
}

const rise = (delay) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease },
})

const ChipIcon = ({ kind }) =>
  kind === 'dot' ? (
    <span className="pulse" />
  ) : kind === 'helm' ? (
    <span className="chip__glyph">⎈</span>
  ) : (
    <span className="chip__glyph">✎</span>
  )

function Portrait() {
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 120, damping: 14 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 120, damping: 14 })
  const gx = useTransform(mx, [-0.5, 0.5], ['20%', '80%'])
  const gy = useTransform(my, [-0.5, 0.5], ['20%', '80%'])
  const glare = useTransform(
    [gx, gy],
    ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgba(255,255,255,0.18), transparent 55%)`
  )

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const reset = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <motion.div
      className="portrait-stage"
      onPointerMove={onMove}
      onPointerLeave={reset}
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.1, delay: 0.2, ease }}
    >
      <motion.div className="portrait" style={{ rotateX: rx, rotateY: ry }}>
        <div className="portrait__ring" aria-hidden />
        <motion.div
          className="portrait__frame"
          initial={{ clipPath: 'inset(100% 0% 0% 0% round 28px)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0% round 28px)' }}
          transition={{ duration: 1.3, delay: 0.35, ease }}
        >
          <motion.img
            src={profile.photo}
            alt={profile.name}
            width="460"
            height="460"
            initial={{ scale: 1.25 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.8, delay: 0.35, ease }}
          />
          <motion.div
            className="portrait__glare"
            style={{ background: glare }}
          />
        </motion.div>

        {chips.map((c, i) => (
          <motion.span
            key={c.text}
            className={`chip chip--${i}`}
            style={{ z: 60 }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 + i * 0.15, ease }}
          >
            <span className="chip__float">
              <ChipIcon kind={c.icon} /> {c.text}
            </span>
          </motion.span>
        ))}
      </motion.div>
    </motion.div>
  )
}

export default function Hero() {
  const time = useLocalTime(profile.timeZone)

  return (
    <section id="top" className="hero">
      <div className="hero__grid-bg" aria-hidden />
      <div className="container hero__grid">
        <div className="hero__main">
          <motion.p className="eyebrow" {...rise(0.05)}>
            <span className="pulse" aria-hidden /> {profile.location}
            <span className="eyebrow__sep">/</span>
            <span className="eyebrow__time">{time}</span>
          </motion.p>

          <h1 className="hero__name">
            <Letters text="Chalaka" delay={0.15} />
            <Letters text="Perera" delay={0.4} className="hero__name-em" />
          </h1>

          <motion.p className="hero__role" {...rise(0.75)}>
            {profile.title} at <strong>{profile.company}</strong>
          </motion.p>

          <motion.p className="hero__intro" {...rise(0.85)}>
            {profile.intro}
          </motion.p>

          <motion.div className="hero__links" {...rise(0.95)}>
            <a href={profile.socials.github} target="_blank" rel="noreferrer" className="link-pill">
              <GitHubIcon width="16" height="16" /> GitHub
            </a>
            <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="link-pill">
              <LinkedInIcon width="16" height="16" /> LinkedIn
            </a>
            <a href={profile.socials.medium} target="_blank" rel="noreferrer" className="link-pill">
              <MediumIcon width="16" height="16" /> Medium
            </a>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="link-text">
              Résumé <ArrowIcon />
            </a>
          </motion.div>

          <motion.button className="hero__hint" onClick={openPalette} {...rise(1.1)}>
            Press <kbd>{isMac() ? '⌘' : 'Ctrl'}</kbd>
            <kbd>K</kbd> to search
          </motion.button>
        </div>

        <Portrait />
      </div>

      <motion.a
        href="#work"
        className="hero__scroll"
        aria-label="Scroll to work"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
      >
        <span />
      </motion.a>
    </section>
  )
}
