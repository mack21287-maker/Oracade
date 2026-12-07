import { motion } from 'framer-motion'
import { useReducedMotion } from '../hooks'

export default function Contact() {
  const reduced = useReducedMotion()

  return (
    <section className="section" id="contact">
      <div className="card">
        <div className="contact-body">
          <motion.div
            initial={{ opacity: 0, y: reduced ? 0 : 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: reduced ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="eyebrow">Contact</span>
            <p className="contact-line">Muhammad Saffan</p>
            <p className="contact-sub">Chairman, Oracade</p>
            <a className="btn" href="#home">
              Back to top <span className="arrow" aria-hidden="true">↑</span>
            </a>
            <p className="footer-note">Oracade</p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
