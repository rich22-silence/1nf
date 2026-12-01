import { motion, useReducedMotion } from 'framer-motion'

export function LabCompletionCharacter() {
  const reducedMotion = useReducedMotion()

  const bow = reducedMotion ? [0] : [0, 0, 0, 12, 0, 0, 0]
  const arm = reducedMotion
    ? ['M 118 119 C 132 121 138 132 131 140']
    : [
        'M 118 119 C 132 121 138 132 131 140',
        'M 118 119 C 130 98 135 67 119 45',
        'M 118 119 C 130 98 135 67 119 45',
        'M 118 119 C 130 98 135 67 119 45',
        'M 118 119 C 130 98 135 67 119 45',
        'M 118 119 C 130 98 135 67 119 45',
        'M 118 119 C 132 121 138 132 131 140',
      ]

  return <svg className="lab-completion-character" viewBox="0 0 180 180" role="img" aria-label="Un jeune homme lève la main, enlève son chapeau, s’incline, puis remet son chapeau">
    <ellipse cx="90" cy="163" rx="48" ry="8" fill="#0003" />
    <motion.g
      animate={{ rotate: bow }}
      transition={reducedMotion ? { duration: 0 } : { duration: 4.8, times: [0, .2, .34, .56, .72, .86, 1], ease: 'easeInOut' }}
      style={{ transformOrigin: '90px 154px' }}
    >
      <path d="M48 151c2-27 15-42 42-42s40 15 42 42v8H48z" fill="var(--mint)" />
      <path d="M81 111h18v18H81z" fill="#a76649" />
      <ellipse cx="90" cy="72" rx="34" ry="39" fill="#c98562" />
      <path d="M57 68c-1-25 12-40 34-40 23 0 37 15 35 39l-8-10-9-13c-12 10-29 15-51 15z" fill="#292522" />
      <path d="M69 72c4-3 9-3 13 0M98 72c4-3 9-3 13 0" fill="none" stroke="#32251f" strokeWidth="3" strokeLinecap="round" />
      <circle cx="77" cy="79" r="2.5" fill="#24201e" /><circle cx="105" cy="79" r="2.5" fill="#24201e" />
      <path d="M82 94c5 5 12 5 17 0" fill="none" stroke="#713e35" strokeWidth="3" strokeLinecap="round" />
      <path d="M49 135c-10-9-15-19-16-33l12-3c4 11 8 16 17 20" fill="none" stroke="#c98562" strokeWidth="12" strokeLinecap="round" />
      <motion.path d={arm[0]} animate={{ d: arm }} transition={reducedMotion ? { duration: 0 } : { duration: 4.8, times: [0, .2, .34, .56, .72, .86, 1], ease: 'easeInOut' }} fill="none" stroke="#c98562" strokeWidth="12" strokeLinecap="round" />
      <motion.g
        initial={{ x: 0, y: 0, rotate: 0 }}
        animate={reducedMotion ? { x: 0, y: 0, rotate: 0 } : { x: [0, 0, 12, 12, 12, 0, 0], y: [0, 0, -28, -28, -28, 0, 0], rotate: [0, 0, 16, 16, 16, 0, 0] }}
        transition={reducedMotion ? { duration: 0 } : { duration: 4.8, times: [0, .2, .34, .56, .72, .86, 1], ease: 'easeInOut' }}
        style={{ transformOrigin: '90px 43px' }}
      >
        <path d="M59 48c2-19 15-30 31-30s29 11 31 30z" fill="#30303d" />
        <path d="M52 48h76c0 5-4 8-10 8H62c-6 0-10-3-10-8" fill="#47465a" />
        <path d="M74 27c9-8 22-8 32 0" fill="none" stroke="#77758d" strokeWidth="2" strokeLinecap="round" />
      </motion.g>
      <motion.circle
        r="7"
        fill="#c98562"
        initial={{ cx: 131, cy: 140 }}
        animate={reducedMotion ? { cx: 131, cy: 140 } : { cx: [131, 119, 119, 119, 119, 119, 131], cy: [140, 45, 45, 45, 45, 45, 140] }}
        transition={reducedMotion ? { duration: 0 } : { duration: 4.8, times: [0, .2, .34, .56, .72, .86, 1], ease: 'easeInOut' }}
      />
    </motion.g>
    <path d="M36 41l3-6 3 6 6 3-6 3-3 6-3-6-6-3zM142 46l2-4 2 4 4 2-4 2-2 4-2-4-4-2z" fill="#f2d77b" />
  </svg>
}
