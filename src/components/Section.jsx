import { motion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

// Every section shares one header: a number, a title that rises out of a mask,
// a rule that draws across, and an optional aside.
export default function Section({ id, index, title, aside, children }) {
  return (
    <section id={id} className="section">
      <div className="container">
        <motion.header
          className="section__head"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
        >
          <span className="section__index">{index}</span>
          <h2 className="section__title">
            <motion.span
              variants={{ hidden: { y: '105%' }, show: { y: 0 } }}
              transition={{ duration: 0.9, ease }}
            >
              {title}
            </motion.span>
          </h2>
          {aside && (
            <motion.span
              className="section__aside"
              variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              {aside}
            </motion.span>
          )}
          <motion.span
            className="section__rule"
            variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1 } }}
            transition={{ duration: 1.2, ease }}
            aria-hidden
          />
        </motion.header>
        {children}
      </div>
    </section>
  )
}
