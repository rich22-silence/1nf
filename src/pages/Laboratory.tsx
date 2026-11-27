import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import confetti from 'canvas-confetti'
import { AnimatePresence, motion } from 'framer-motion'
import { DeveloperAvatar } from '../components/DeveloperAvatar'
import { MissionVisual } from '../components/MissionVisual'
import { RocketScene } from '../components/RocketScene'
import { TableView } from '../components/TableView'
import { developers } from '../data/lesson'
import { labExamples } from '../data/labExamples'

export function Laboratory() {
  const [exampleId, setExampleId] = useState(labExamples[0].id)
  const [phase, setPhase] = useState<'brief' | 'coding' | 'review'>('brief')
  const [choices, setChoices] = useState<Record<string, 'oui' | 'non'>>({})
  const [showConclusion, setShowConclusion] = useState(false)
  const example = labExamples.find((item) => item.id === exampleId) ?? labExamples[0]
  const allAnswered = Object.keys(choices).length === example.proposals.length
  const score = example.proposals.reduce((total, proposal, index) => {
    const expected = proposal.verdict === 'right' ? 'oui' : 'non'
    return total + (choices[developers[index].name] === expected ? 1 : 0)
  }, 0)

  useEffect(() => {
    if (phase !== 'coding') return
    const timer = window.setTimeout(() => setPhase('review'), 2600)
    return () => window.clearTimeout(timer)
  }, [phase])

  const selectExample = (id: string) => {
    setExampleId(id)
    setPhase('brief')
    setChoices({})
    setShowConclusion(false)
  }

  const launchMission = () => {
    setChoices({})
    setShowConclusion(false)
    setPhase('coding')
  }

  const choose = (name: string, value: 'oui' | 'non') => {
    const next = { ...choices, [name]: value }
    setChoices(next)
    if (Object.keys(next).length === example.proposals.length) setShowConclusion(true)
  }

  const celebrate = () => {
    if (score === example.proposals.length) {
      confetti({ particleCount: 105, spread: 68, origin: { y: .72 }, colors: ['#d4d4d8', '#a1a1aa', '#f87171'] })
    }
  }

  return <main className="page inner-page laboratory-page">
    <section className="page-intro">
      <div><div className="eyebrow muted-eyebrow"><span className="eyebrow-dot" /> LABORATOIRE · CAS PRATIQUES</div><h1>La donnée en <em>orbite.</em></h1><p>Choisis un terrain, inspecte les tables et donne ton verdict.</p></div>
      <div className="mission-badge"><span>✦</span><small>EXEMPLES</small><b>04 MISSIONS</b></div>
    </section>

    <section className="example-selector" aria-label="Choisir un exemple du laboratoire">
      <div className="selector-heading"><span>CHOISIS TON EXEMPLE</span><small>4 SITUATIONS DU QUOTIDIEN</small></div>
      <div className="example-tabs">{labExamples.map((item, index) => <motion.button key={item.id} type="button" className={`example-tab ${item.id === exampleId ? 'selected' : ''}`} onClick={() => selectExample(item.id)} whileTap={{ scale: .96 }} aria-pressed={item.id === exampleId}><span className="example-index">0{index + 1}</span><span className="example-emoji">{item.icon}</span><span className="example-tab-label"><small>{item.category}</small><strong>{item.title}</strong></span><span className="example-tab-arrow">↗</span></motion.button>)}</div>
    </section>

    <AnimatePresence mode="wait">
      <motion.div key={example.id} className="selected-mission" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: .24 }}>
        <section className={`mission-card ${phase === 'coding' ? 'mission-coding' : ''}`}>
          <div className="mission-copy"><div className="mission-label"><span>01</span> {example.category} · {example.tableName}</div><h2>{example.subtitle}</h2><p>{example.brief}</p><button className="button button-primary" disabled={phase === 'coding'} onClick={launchMission}>{phase === 'brief' ? 'Lancer cette mission' : phase === 'coding' ? 'Les codeurs travaillent…' : 'Rejouer cette mission'} <span>{phase === 'coding' ? '◌' : '↗'}</span></button></div>
          {example.id === 'lancements' ? <RocketScene launching={phase === 'coding'} /> : <MissionVisual icon={example.icon} name={example.title} id={example.id} />}
          <div className="mission-stamp">DATA<br /><b>LAB · 0{labExamples.findIndex((item) => item.id === example.id) + 1}</b></div>
        </section>

        <AnimatePresence mode="wait">
          {phase === 'coding' && <motion.section key="coding" className="coding-room" initial={{ opacity: 0, height: 0, y: 15 }} animate={{ opacity: 1, height: 'auto', y: 0 }} exit={{ opacity: 0, height: 0 }}><div className="coding-header"><span className="live-dot" /> ATELIER DE DONNÉES EN COURS <span className="coding-clock">00:02</span></div><div className="coding-robots">{developers.map((dev, index) => <motion.div className="coding-robot-card" key={dev.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .18 }}><div className="robot" style={{ '--robot-color': dev.color } as CSSProperties}><div className="robot-antenna" /><div className="robot-head"><i /><i /><b /></div><div className="robot-body"><span>▤</span><span>⌨</span></div></div><div className="robot-label"><strong>{dev.name}</strong><span>{index === 2 ? 'normalise la table' : 'écrit une requête'}</span></div><div className="typing-lines"><i /><i /><i /></div></motion.div>)}</div><div className="coding-terminal"><span>&gt; {example.terminal}</span><span className="cursor-block">▋</span><span className="terminal-status">GÉNÉRATION DES PROPOSITIONS</span></div></motion.section>}
          {phase === 'review' && <motion.section key="review" className="proposals" initial={{ opacity: 0, y: 24, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }}>
            <div className="section-heading proposal-heading"><div><div className="eyebrow muted-eyebrow">ÉTAPE 02 · REVUE DE CODE</div><h2>Les tables sont <em>prêtes.</em></h2></div><p>Chaque table vient d’une proposition de codeur.<br /><strong>Quel est ton verdict ?</strong></p></div>
            <div className="developer-grid">{example.proposals.map((proposal, index) => { const dev = developers[index]; const selected = choices[dev.name]; const isCorrect = selected === (proposal.verdict === 'right' ? 'oui' : 'non'); return <motion.article className={`developer-card ${selected ? (isCorrect ? 'answer-correct' : 'answer-wrong') : ''}`} key={`${example.id}-${dev.name}`} initial={{ opacity: 0, y: 26, rotateX: 8 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ delay: index * .19, type: 'spring', stiffness: 140, damping: 18 }} layout><div className="dev-top"><DeveloperAvatar {...dev} /><span className={`verdict ${selected ? (isCorrect ? 'verdict-good' : 'verdict-bad') : ''}`}>{selected ? (isCorrect ? '✓ JUSTE' : '↻ À CORRIGER') : 'À ÉVALUER'}</span></div><div className="proposed-label"><span>PROPOSITION DE {dev.name.toUpperCase()}</span><span>{example.tableName}_{index + 1}</span></div><TableView headers={proposal.headers} rows={proposal.rows} compact highlight={Boolean(selected && proposal.verdict === 'wrong')} problemColumns={proposal.problemColumns} correct={Boolean(selected && proposal.verdict === 'right')} /><div className={`dev-explain ${selected ? (isCorrect ? 'feedback-good' : 'feedback-wrong') : ''}`} aria-live="polite"><strong>{selected ? (isCorrect ? (proposal.verdict === 'right' ? 'Exact, elle respecte la 1NF.' : 'Exact, elle ne respecte pas la 1NF.') : (proposal.verdict === 'right' ? 'Pas tout à fait : elle respecte la 1NF.' : 'Pas tout à fait : elle ne respecte pas la 1NF.')) : 'Quel est ton verdict ?'}</strong><p>{selected ? proposal.description : 'Cette proposition respecte-t-elle la première forme normale ?'}</p></div><div className="choice-row"><motion.button whileTap={{ scale: .96 }} aria-pressed={selected === 'oui'} className={`choice-button ${selected === 'oui' ? 'picked' : ''}`} onClick={() => choose(dev.name, 'oui')}>✓ Respecte</motion.button><motion.button whileTap={{ scale: .96 }} aria-pressed={selected === 'non'} className={`choice-button ${selected === 'non' ? 'picked' : ''}`} onClick={() => choose(dev.name, 'non')}>× Ne respecte pas</motion.button></div></motion.article> })}</div>
            {allAnswered && <motion.div className="repair-note" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}><span>✦</span><div><strong>La bonne structure : une ligne par élément.</strong><p>{example.solution}</p></div><div className="repair-pill">{score}/{example.proposals.length} réponses justes</div></motion.div>}
            {showConclusion && <motion.div className="conclusion" onAnimationComplete={celebrate} initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }}><span className="conclusion-star">✳</span><div><small>MISSION TERMINÉE · {example.category}</small><h3>{score === example.proposals.length ? 'Mission accomplie !' : 'Bien joué, tu progresses !'}</h3><p>Tu as analysé {example.proposals.length} propositions et repéré la structure qui garde chaque valeur séparée.</p></div><span className="conclusion-score">{score}<small>/ {example.proposals.length}</small></span></motion.div>}
          </motion.section>}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>

    <div className="bottom-note"><span>01 — 04</span><span>QUATRE EXEMPLES · UNE RÈGLE : UNE VALEUR PAR CELLULE.</span><span>MISSION SUIVANTE ↗</span></div>
  </main>
}
