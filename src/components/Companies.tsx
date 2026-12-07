import { motion } from 'framer-motion'
import Tilt from './Tilt'
import { useReducedMotion } from '../hooks'

const COMPANIES = [
  {
    name: 'Fitro',
    description: 'An AI medical tutoring app.',
    status: 'Coming soon',
  },
]

export default function Companies() {
  const reduced = useReducedMotion()

  return (
    <section className="section" id="companies">
      <div className="card">
        <div className="section-body">
          <motion.div
            className="section-head"
            initial={{ opacity: 0, y: reduced ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: reduced ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="eyebrow">Under Oracade</span>
            <h2 className="section-title">Companies</h2>
          </motion.div>

          <div className="co-grid">
            {COMPANIES.map((c, i) => (
              <motion.div
                key={c.name}
                className="tilt-wrap"
                initial={{ opacity: 0, y: reduced ? 0 : 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: reduced ? 0 : 0.7,
                  delay: reduced ? 0 : i * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Tilt className="co-card" mode="local" strength={8}>
                  <h3 className="co-name">{c.name}</h3>
                  <p className="co-desc">{c.description}</p>
                  <div className="co-meta">
                    <span>Oracade</span>
                    <span className="pill">{c.status}</span>
                  </div>
                </Tilt>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
