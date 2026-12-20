import { Fragment } from 'react'
import { motion } from 'framer-motion'
import Logo from '../ui/Logo'

const DUA = 'اللَّهُمَّ بَارِكْ لَنَا فِي رِزْقِنَا، وَاجْعَلْ فِي كُلِّ مَا نُقَدِّمُ بَرَكَةً وَخَيْرًا.'
const ease = [0.22, 1, 0.36, 1]

export default function Finale() {
  const words = DUA.split(' ')
  return (
    <section className="chapter chapter-finale" id="barakah" data-chapter="3">
      <div className="sticky">
        <div className="finale-veil" />
        <div className="finale">
          <motion.div className="finale-brand" initial={{ opacity: 0, scale: 0.85, rotate: -12 }} whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ amount: 0.5 }} transition={{ duration: 1.6, ease }}>
            <div className="finale-logo-glow" />
            <Logo size={260} className="finale-logo" />
            <p className="finale-name">ChAhmed's Cafe</p>
            <p className="finale-tag">Artisan cookies · Specialty coffee</p>
          </motion.div>
          <div className="finale-dua">
            <p className="dua-ar" lang="ar" dir="rtl">
              {words.map((w, i) => (
                <Fragment key={i}>
                  <motion.span initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    viewport={{ amount: 0.6 }} transition={{ delay: 0.25 + i * 0.16, duration: 0.9, ease }}>
                    {w}
                  </motion.span>{' '}
                </Fragment>
              ))}
            </p>
            <motion.div className="dua-rule" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ amount: 0.6 }} transition={{ delay: 1.6, duration: 1.2, ease }} />
            <motion.p className="dua-en" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ amount: 0.6 }} transition={{ delay: 2, duration: 1, ease }}>
              “O Allah, bless our provision and place goodness and blessings in everything we offer.”
            </motion.p>
          </div>
        </div>
        <footer className="footer">
          <span>© {new Date().getFullYear()} ChAhmed's Cafe</span>
          <span>Baked with love &amp; barakah</span>
          <a href="#cookies">Back to the top ↑</a>
        </footer>
      </div>
    </section>
  )
}
