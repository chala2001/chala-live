import { motion } from 'framer-motion'
import { profile } from '../data/profile.js'
import { ease } from '../lib/motion.js'
import { toast } from './Effects.jsx'

const wrap = { hide: {}, show: { transition: { staggerChildren: 0.14 } } }
const rise = { hide: { y: '110%' }, show: { y: 0, transition: { duration: 1.2, ease } } }
const fade = { hide: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 1, ease } } }

export default function Contact() {
  const copy = () => {
    navigator.clipboard?.writeText(profile.email)
    toast('Email copied')
  }
  return (
    <section className="contact" id="contact">
      <motion.div variants={wrap} initial="hide" whileInView="show" viewport={{ once: true, margin: '-100px 0px' }}>
        <motion.p className="kicker" variants={fade}><span>06</span> Contact</motion.p>
        <h2 className="contact__title">
          <span className="mask"><motion.span variants={rise}>Let's build</motion.span></span>
          <span className="mask"><motion.span variants={rise}><em>something solid.</em></motion.span></span>
        </h2>
        <motion.p className="contact__text" variants={fade}>
          Software, the platforms it runs on, or the pipeline in between. My inbox is open.
        </motion.p>
        <motion.div className="contact__row" variants={fade}>
          <a className="contact__mail" href={`mailto:${profile.email}`}>{profile.email}</a>
          <button className="link link--btn" onClick={copy}>Copy</button>
        </motion.div>
        <motion.ul className="contact__social" variants={fade}>
          <li><a href={profile.socials.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden>↗</span></a></li>
          <li><a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden>↗</span></a></li>
          <li><a href={profile.socials.medium} target="_blank" rel="noopener noreferrer">Medium <span aria-hidden>↗</span></a></li>
          <li><a href={profile.resume} target="_blank" rel="noopener noreferrer">Résumé <span aria-hidden>↗</span></a></li>
        </motion.ul>
      </motion.div>
      <footer className="footer">
        <span>{profile.name}</span>
        <span>Colombo, Sri Lanka</span>
      </footer>
    </section>
  )
}
