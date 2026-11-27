import { motion, useReducedMotion } from 'framer-motion'

type Props = { icon: string; name: string; id: string }

export function MissionVisual({ icon, name, id }: Props) {
  const reducedMotion = useReducedMotion()
  return <motion.div key={id} className={`mission-visual mission-${id}`} initial={{ opacity: 0, scale: .92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .55 }} role="img" aria-label={`Illustration animée : ${name}`}>
    <div className="visual-glow" />
    <div className="visual-gridline gridline-a" /><div className="visual-gridline gridline-b" />
    <motion.div className="visual-center" animate={reducedMotion ? {} : { y: [0, -7, 0], rotateY: [0, 12, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}>{icon}</motion.div>
    <motion.div className="visual-token token-a" animate={reducedMotion ? {} : { y: [0, -12, 0], rotate: [0, 8, 0] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}>✦</motion.div>
    <motion.div className="visual-token token-b" animate={reducedMotion ? {} : { y: [0, 9, 0], x: [0, 7, 0] }} transition={{ duration: 3.7, repeat: Infinity, ease: 'easeInOut' }}>◈</motion.div>
    <motion.div className="visual-token token-c" animate={reducedMotion ? {} : { y: [0, -8, 0], x: [0, -6, 0] }} transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}>●</motion.div>
    <div className="visual-orbit visual-orbit-a" /><div className="visual-orbit visual-orbit-b" />
    <div className="visual-caption"><span className="live-dot" /> CAS RÉEL · {id.toUpperCase()}</div>
  </motion.div>
}
