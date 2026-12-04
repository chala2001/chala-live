import { motion } from 'framer-motion'
import { ease } from '../lib/motion.js'

const wrap = { hide: {}, show: { transition: { staggerChildren: 0.12 } } }
const rise = { hide: { y: '110%' }, show: { y: 0, transition: { duration: 1.1, ease } } }
const fade = { hide: { opacity: 0 }, show: { opacity: 1, transition: { duration: 1, ease } } }

// Section opener: numbered chapter mark + a large display title revealed line by line.
export default function Chapter({ num, label, title, id, children, className = '' }) {
  return (
    <section className={`chapter ${className}`} id={id}>
      <motion.header
        className="chapter__head"
        variants={wrap}
        initial="hide"
        whileInView="show"
        viewport={{ once: true, margin: '-100px 0px' }}
      >
        <motion.p className="kicker" variants={fade}>
          <span>{num}</span> {label}
        </motion.p>
        <h2 className="chapter__title">
          {title.map((l, i) => (
            <span className="mask" key={i}>
              <motion.span variants={rise}>{l}</motion.span>
            </span>
          ))}
        </h2>
      </motion.header>
      {children}
    </section>
  )
}
