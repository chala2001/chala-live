import { motion, useMotionValue, useSpring } from 'framer-motion'
import { profile } from '../data/profile.js'
import { ArrowIcon } from './Icons.jsx'
import { Letters, toast } from './Effects.jsx'

// A button that leans toward the pointer.
function Magnetic({ children, className, ...rest }) {
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 })
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 })
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * 0.3)
    y.set((e.clientY - r.top - r.height / 2) * 0.4)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }
  return (
    <motion.a className={className} style={{ x, y }} onPointerMove={onMove} onPointerLeave={reset} {...rest}>
      {children}
    </motion.a>
  )
}

export default function Contact() {
  const copy = () => {
    navigator.clipboard?.writeText(profile.email)
    toast('Email copied')
  }

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <span className="section__index">06</span>
        <h2 className="contact__title">
          <Letters text="Say" inView />
          <Letters text="hello." inView delay={0.15} className="contact__em" />
        </h2>
        <motion.div
          className="contact__row"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="contact__text">For infrastructure, open source, or something I wrote.</p>
          <div className="contact__actions">
            <Magnetic className="btn-solid" href={`mailto:${profile.email}`}>
              Write to me <ArrowIcon />
            </Magnetic>
            <button className="btn-ghost" onClick={copy}>
              {profile.email}
              <span className="btn-ghost__hint">copy</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
