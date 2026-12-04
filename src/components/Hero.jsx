import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { profile } from '../data/profile.js'
import { ease, scrollToId } from '../lib/motion.js'

function Clock() {
  const [t, setT] = useState('')
  useEffect(() => {
    const f = () =>
      setT(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: profile.timeZone }).format(new Date()))
    f()
    const i = setInterval(f, 15000)
    return () => clearInterval(i)
  }, [])
  return <span>{t}</span>
}

export default function Hero({ ready }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.14])
  const frameY = useTransform(scrollYProgress, [0, 1], ['0px', '90px'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0px', '-70px'])
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const state = ready ? 'show' : 'hide'

  const line = {
    hide: { y: '108%' },
    show: (i) => ({ y: 0, transition: { duration: 1.2, ease, delay: i * 0.12 } }),
  }
  const fade = {
    hide: { opacity: 0, y: 16 },
    show: (i) => ({ opacity: 1, y: 0, transition: { duration: 1, ease, delay: 0.35 + i * 0.1 } }),
  }

  return (
    <section className="hero" id="top" ref={ref}>
      <motion.div className="hero__text" style={{ y: textY, opacity: textOpacity }} initial="hide" animate={state}>
        <motion.p className="eyebrow" variants={fade} custom={0}>
          {profile.title} <i>/</i> {profile.company}
        </motion.p>
        <h1 className="hero__name" aria-label={profile.name}>
          <span className="mask"><motion.span variants={line} custom={0}>Chalaka</motion.span></span>
          <span className="mask"><motion.span variants={line} custom={1}><em>Perera</em></motion.span></span>
        </h1>
        <motion.p className="hero__intro" variants={fade} custom={2}>
          {profile.intro}
        </motion.p>
        <motion.div className="hero__actions" variants={fade} custom={3}>
          <a className="btn" href="#opensource" onClick={(e) => { e.preventDefault(); scrollToId('opensource') }}>
            Explore the work <span aria-hidden>↓</span>
          </a>
          <a className="btn btn--text" href={`mailto:${profile.email}`}>Say hello</a>
        </motion.div>
      </motion.div>

      <motion.figure
        className="hero__portrait"
        style={{ y: frameY }}
        initial={{ opacity: 0, scale: 1.06 }}
        animate={ready ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1.8, ease }}
      >
        <div className="hero__halo" aria-hidden />
        <div className="hero__frame">
          <motion.img
            src={profile.photo}
            alt="Portrait of Chalaka Perera"
            width="460"
            height="460"
            style={{ y: imgY, scale: imgScale }}
            fetchpriority="high"
          />
          <span className="hero__rim" aria-hidden />
        </div>
      </motion.figure>

      <div className="hero__meta" aria-hidden="false">
        <span>{profile.location} <i>·</i> <Clock /></span>
        <span className="hero__scroll">Scroll</span>
      </div>
    </section>
  )
}
