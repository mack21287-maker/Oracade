import { motion } from 'framer-motion'
import Tilt from './Tilt'
import { useReducedMotion } from '../hooks'

const NAME = 'MUHAMMAD SAFFAN'

export default function Hero() {
  const reduced = useReducedMotion()
  const d = (s: number) => (reduced ? 0 : s)

  return (
    <section className="section" id="home">
      <div className="card">
        <a className="wordmark" href="#home">
          <span className="dot" aria-hidden="true" />
          Oracade
        </a>

        <div className="hero-grid">
          <motion.div
            className="portrait-wrap"
            initial={{ opacity: 0, x: reduced ? 0 : -46 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: d(0.9), ease: [0.22, 1, 0.36, 1] }}
          >
            <Tilt className="portrait" strength={9} mode="global">
              <img
                src="/saffan.jpg"
                alt="Portrait of Muhammad Saffan, Chairman of Oracade, seated in a study"
                width={768}
                height={960}
                decoding="async"
              />
              <span className="portrait-frame" aria-hidden="true" />
              <span className="gold-corner" aria-hidden="true" />
            </Tilt>
          </motion.div>

          <div className="hero-copy">
            <motion.div
              className="gold-rule"
              initial={{ scaleX: 0, originX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: d(0.6), delay: d(0.5), ease: 'easeOut' }}
            />

            <h1 className="name" aria-label={NAME}>
              {NAME.split(' ').map((word, w, words) => {
                const before = words.slice(0, w).join(' ').length + (w ? 1 : 0)
                return (
                  <span className="word" key={word} aria-hidden="true">
                    {word.split('').map((ch, i) => (
                      <motion.span
                        key={`${ch}-${i}`}
                        className="char"
                        initial={{ opacity: 0, y: reduced ? 0 : 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: d(0.45),
                          delay: d(0.7 + (before + i) * 0.035),
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        {ch}
                      </motion.span>
                    ))}
                  </span>
                )
              })}
            </h1>

            <motion.p
              className="role"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: d(0.6), delay: d(1.3) }}
            >
              Chairman, Oracade
            </motion.p>

            <motion.p
              className="vision"
              initial={{ opacity: 0, y: reduced ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: d(0.8), delay: d(1.5), ease: [0.22, 1, 0.36, 1] }}
            >
              “To build this duniya and more akhirah through businesses.{' '}
              <span className="ameen">Ameen.</span>”
            </motion.p>

            <motion.div
              className="hero-foot"
              initial={{ opacity: 0, y: reduced ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: d(0.7), delay: d(1.8) }}
            >
              <a className="btn" href="#companies">
                Companies <span className="arrow" aria-hidden="true">→</span>
              </a>
              <a className="btn" href="#contact">
                Contact
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
