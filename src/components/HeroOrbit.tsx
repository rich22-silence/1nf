import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

function MiniRocket() {
  return <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M36.8 8.3C28 8.8 20 14 16.5 21.4l-5.7.5-5.2 5.2 9.1.5 5.7 5.7.5 9.1 5.2-5.2.5-5.7C34 28 39.2 20 39.7 11.2c.1-1.8-1.1-3-2.9-2.9Z" fill="currentColor"/><circle cx="30.7" cy="17.3" r="3.4" fill="#151922"/><path d="m13 35-6.5 6.5M9.5 33.5l-2 2" stroke="#ffbd83" strokeWidth="2" strokeLinecap="round"/></svg>
}

export function HeroOrbit() {
  const [boost, setBoost] = useState(false)
  const [logoPulse, setLogoPulse] = useState(false)
  const reducedMotion = useReducedMotion()
  const timer = useRef<number | undefined>(undefined)
  const logoTimer = useRef<number | undefined>(undefined)
  useEffect(() => () => { window.clearTimeout(timer.current); window.clearTimeout(logoTimer.current) }, [])

  const boostOrbit = () => {
    setBoost(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setBoost(false), 2100)
  }
  const turnLogo = () => {
    setLogoPulse(true)
    window.clearTimeout(logoTimer.current)
    logoTimer.current = window.setTimeout(() => setLogoPulse(false), 900)
    boostOrbit()
  }

  return <motion.div className={`hero-art ${boost ? 'is-boosted' : ''} ${reducedMotion ? 'motion-reduced' : ''}`} initial={{ opacity: 0, scale: .92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8, delay: .15 }}>
    <div className="art-glow" />
    <div className="globe-shell" aria-hidden="true"><div className="globe-latitude latitude-one" /><div className="globe-latitude latitude-two" /><div className="globe-longitude" /><svg className="globe-land" viewBox="0 0 200 200"><path d="m47 31 17-8 17 5 4 12-8 8 6 12-10 8-3 19-14 8-5 19-12 6-7-15-10-7 3-20-11-14 4-18 15-5 4-10Zm68 30 13-11 20 6 6 13 18 4 8 14-12 10-1 17-13 4-7 23-16 10-10-12-2-17-12-10 3-18-13-12Zm-31 79 13-8 13 8 4 16-11 12-16-6-7-11Z" fill="currentColor" opacity=".64" /></svg><div className="globe-shine" /></div>
    <div className="art-orbit orbit-a" /><div className="art-orbit orbit-b" /><div className="art-orbit orbit-c" />
    <motion.button type="button" className={`art-core ${logoPulse ? 'logo-pulse' : ''}`} aria-label="Faire tourner le logo 1NF" onClick={turnLogo} whileHover={{ scale: 1.08 }} whileTap={{ scale: .9, rotate: 22 }}><span className="core-one">1</span><span className="core-nf">NF</span><span className="core-label">FORME NORMALE</span></motion.button>
    {[0, 1].map((craft) => <div key={craft} className={`craft-track track-${craft + 1}`}><motion.button type="button" className={`orbit-craft craft-${craft + 1}`} aria-label={`Donner un coup d’accélérateur à la fusée ${craft + 1}`} title="Toucher pour accélérer son orbite" onClick={boostOrbit} whileTap={{ scale: .68 }}><MiniRocket /></motion.button></div>)}
    <div className="float-card card-top"><span className="mini-led" /> atomicité <strong>OK</strong></div><div className="float-card card-right">id_satellite <b>✦</b></div><div className="float-card card-bottom"><span>1</span> valeur <span className="tiny-check">✓</span></div><div className="art-micro micro-one">0x01</div><div className="art-micro micro-two">TABLE / 01</div>
    <div className="art-hint">LE 1NF TOURNE · TOUCHE UNE FUSÉE POUR L’ACCÉLÉRER <span>✦</span></div>
  </motion.div>
}
