import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { profile, now } from '../data/profile.js'
import { GitHubIcon, LinkedInIcon, MediumIcon, ArrowIcon } from './Icons.jsx'

function useLocalTime(timeZone) {
  const fmt = () =>
    new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone }).format(new Date())
  const [time, setTime] = useState(fmt)
  useEffect(() => {
    const t = setInterval(() => setTime(fmt()), 15000)
    return () => clearInterval(t)
  }, [])
  return time
}

const rise = (delay) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
})

export default function Hero() {
  const time = useLocalTime(profile.timeZone)

  return (
    <section id="top" className="hero">
      <div className="container hero__grid">
        <div className="hero__main">
          <motion.p className="eyebrow" {...rise(0.05)}>
            <span className="pulse" aria-hidden /> {profile.location} · {time}
          </motion.p>

          <motion.h1 className="hero__name" {...rise(0.15)}>
            Chalaka
            <br />
            <em>Perera</em>
          </motion.h1>

          <motion.p className="hero__role" {...rise(0.3)}>
            {profile.title} at <strong>{profile.company}</strong>
          </motion.p>

          <motion.p className="hero__intro" {...rise(0.4)}>
            {profile.intro}
          </motion.p>

          <motion.div className="hero__links" {...rise(0.5)}>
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
        </div>

        <motion.aside className="card-now" {...rise(0.45)} aria-label="Now">
          <div className="card-now__top">
            <img src={profile.photo} alt={profile.name} width="56" height="56" />
            <div>
              <p className="card-now__name">{profile.name}</p>
              <p className="card-now__sub">Now</p>
            </div>
          </div>
          <dl className="card-now__list">
            {now.map((row) => (
              <div key={row.k}>
                <dt>{row.k}</dt>
                <dd>{row.v}</dd>
              </div>
            ))}
          </dl>
        </motion.aside>
      </div>
    </section>
  )
}
