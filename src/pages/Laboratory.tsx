import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import confetti from 'canvas-confetti'
import { AnimatePresence, motion } from 'framer-motion'
import { DeveloperAvatar } from '../components/DeveloperAvatar'
import { MissionVisual } from '../components/MissionVisual'
import { RocketScene } from '../components/RocketScene'
import { TableView } from '../components/TableView'
import { LabCompletionCharacter } from '../components/LabCompletionCharacter'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { developers } from '../data/lesson'
import { labExamples } from '../data/labExamples'

export function Laboratory() {
  const { exampleId: routeExampleId } = useParams()
  const navigate = useNavigate()
  const [exampleId, setExampleId] = useState(routeExampleId ?? labExamples[0].id)
  const [phase, setPhase] = useState<'brief' | 'coding' | 'review'>(routeExampleId ? 'coding' : 'brief')
  const [choices, setChoices] = useState<Record<string, 'oui' | 'non'>>({})
  const [showConclusion, setShowConclusion] = useState(false)
  const example = labExamples.find((item) => item.id === (routeExampleId ?? exampleId)) ?? labExamples[0]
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
    navigate(`/laboratoire/${id}`)
    setPhase('coding')
    setChoices({})
    setShowConclusion(false)
  }

  const launchMission = () => {
    setChoices({})
    setShowConclusion(false)
    setPhase('coding')
  }

  const choose = (name: string, value: 'oui' | 'non') => {
    if (choices[name]) return
    const next = { ...choices, [name]: value }
    setChoices(next)
    if (Object.keys(next).length === example.proposals.length) setShowConclusion(true)
  }

  const celebrate = () => {
    if (score === example.proposals.length) {
      confetti({ particleCount: 105, spread: 68, origin: { y: .72 }, colors: ['#d4d4d8', '#a1a1aa', '#f87171'] })
    }
  }

  if (!routeExampleId) return <main className="page inner-page laboratory-page">
    <section className="page-intro"><div><div className="eyebrow muted-eyebrow"><span className="eyebrow-dot" /> LABORATOIRE</div><h1>Choisis un <em>exemple.</em></h1><p>Clique sur un sujet : les robots vont préparer des tables à vérifier.</p></div><div className="mission-badge"><span>✦</span><small>EXEMPLES</small><b>04 LABOS</b></div></section>
    <section className="example-selector" aria-label="Choisir un labo"><div className="selector-heading"><span>CHOISIS UN SUJET</span><small>4 EXEMPLES DU QUOTIDIEN</small></div><div className="example-tabs">{labExamples.map((item, index) => <motion.button key={item.id} type="button" className="example-tab" onClick={() => selectExample(item.id)} whileTap={{ scale: .96 }}><span className="example-index">0{index + 1}</span><span className="example-emoji">{item.icon}</span><span className="example-tab-label"><small>{item.category}</small><strong>{item.title}</strong></span><span className="example-tab-arrow">↗</span></motion.button>)}</div></section>
  </main>

  return <main className="page inner-page laboratory-page">
    <section className="page-intro">
      <div><div className="eyebrow muted-eyebrow"><span className="eyebrow-dot" /> LABORATOIRE · EXEMPLES</div><h1>Les données en <em>pratique.</em></h1><p>Regarde les tableaux et dis si les informations sont bien rangées.</p></div>
      <div className="mission-badge"><span>✦</span><small>EXEMPLES</small><b>04 MISSIONS</b></div>
    </section>

    <Link to="/laboratoire" className="back-link">← Tous les labos</Link>

    <AnimatePresence mode="wait">
      <motion.div key={example.id} className="selected-mission" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: .24 }}>
        <section className={`mission-card ${phase === 'coding' ? 'mission-coding' : ''}`}>
          <div className="mission-copy"><div className="mission-label"><span>01</span> {example.category} · {example.tableName}</div><h2>{example.subtitle}</h2><p>{example.brief}</p><button className="button button-primary" disabled={phase === 'coding'} onClick={launchMission}>{phase === 'brief' ? 'Voir les robots travailler' : phase === 'coding' ? 'Les robots travaillent…' : 'Revoir les tableaux'} <span>{phase === 'coding' ? '◌' : '↗'}</span></button></div>
          {example.id === 'lancements' ? <RocketScene launching={phase === 'coding'} /> : <MissionVisual icon={example.icon} name={example.title} id={example.id} />}
          <div className="mission-stamp">DATA<br /><b>LAB · 0{labExamples.findIndex((item) => item.id === example.id) + 1}</b></div>
        </section>

        <AnimatePresence mode="wait">
          {phase === 'coding' && <motion.section key="coding" className="coding-room" initial={{ opacity: 0, height: 0, y: 15 }} animate={{ opacity: 1, height: 'auto', y: 0 }} exit={{ opacity: 0, height: 0 }}><div className="coding-header"><span className="live-dot" /> LES ROBOTS PRÉPARENT LES TABLEAUX <span className="coding-clock">00:02</span></div><div className="coding-robots">{developers.map((dev, index) => <motion.div className="coding-robot-card" key={dev.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .18 }}><div className="robot" style={{ '--robot-color': dev.color } as CSSProperties}><div className="robot-antenna" /><div className="robot-head"><i /><i /><b /></div><div className="robot-body"><span>▤</span><span>⌨</span></div></div><div className="robot-label"><strong>{dev.name}</strong><span>{index === 2 ? 'range les données' : 'prépare un tableau'}</span></div><div className="typing-lines"><i /><i /><i /></div></motion.div>)}</div><div className="coding-terminal"><span>&gt; {example.terminal}</span><span className="cursor-block">▋</span><span className="terminal-status">LES TABLEAUX ARRIVENT…</span></div></motion.section>}
          {phase === 'review' && !showConclusion && <motion.section key="review" className="proposals" initial={{ opacity: 0, y: 24, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }}>
            <div className="section-heading proposal-heading"><div><div className="eyebrow muted-eyebrow">ÉTAPE 02 · À TOI DE JOUER</div><h2>Les tableaux sont <em>prêts.</em></h2></div><p>Pour chaque tableau, réponds par oui ou non.<br /><strong>Respecte-t-il la première forme normale ?</strong></p></div>
            <p className="lab-missing-note"><strong>À savoir :</strong> une case vide ne fait pas automatiquement échouer la 1NF. Vérifie d’abord qu’il n’y a qu’une valeur par case. Les colonnes numérotées peuvent laisser des cases vides et gaspiller de l’espace : une ligne par élément est souvent une meilleure pratique.</p>
            <div className="developer-grid">{example.proposals.map((proposal, index) => { const dev = developers[index]; const selected = choices[dev.name]; const expected = proposal.verdict === 'right' ? 'oui' : 'non'; const isCorrect = selected === expected; return <motion.article className={`developer-card ${selected ? (isCorrect ? 'answer-correct' : 'answer-wrong') : ''}`} key={`${example.id}-${dev.name}`} initial={{ opacity: 0, y: 26, rotateX: 8 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ delay: index * .19, type: 'spring', stiffness: 140, damping: 18 }} layout><div className="dev-top"><DeveloperAvatar {...dev} /><span className={`verdict ${selected ? (isCorrect ? 'verdict-good' : 'verdict-bad') : ''}`}>{selected ? (isCorrect ? '✓ JUSTE' : '↻ À CORRIGER') : 'À RÉPONDRE'}</span></div><div className="proposed-label"><span>TABLEAU DE {dev.name.toUpperCase()}</span><span>{example.tableName}_{index + 1}</span></div><TableView headers={proposal.headers} rows={proposal.rows} compact highlight={Boolean(selected && proposal.verdict === 'wrong')} problemColumns={proposal.problemColumns} correct={Boolean(selected && proposal.verdict === 'right')} /><div className={`dev-explain ${selected ? (isCorrect ? 'feedback-good' : 'feedback-wrong') : ''}`} aria-live="polite"><strong>{selected ? (isCorrect ? (dev.name === 'Junior' ? 'Oui, il respecte la 1NF, mais il gaspille de l’espace mémoire.' : proposal.verdict === 'right' ? 'Oui, ce tableau respecte la première forme normale.' : 'Oui, ta réponse est juste : il ne la respecte pas.') : (proposal.verdict === 'right' ? 'Ce tableau respecte bien la première forme normale.' : 'Ce tableau ne respecte pas la première forme normale.')) : 'Ce tableau respecte-t-il la première forme normale ?'}</strong><p>{selected ? proposal.description : 'Choisis oui ou non.'}</p></div><div className="choice-row"><motion.button whileTap={{ scale: .96 }} aria-pressed={selected === 'oui'} disabled={Boolean(selected)} className={`choice-button ${selected === 'oui' ? 'picked' : ''}`} onClick={() => choose(dev.name, 'oui')}>✓ Oui, il la respecte</motion.button><motion.button whileTap={{ scale: .96 }} aria-pressed={selected === 'non'} disabled={Boolean(selected)} className={`choice-button ${selected === 'non' ? 'picked' : ''}`} onClick={() => choose(dev.name, 'non')}>× Non, il ne la respecte pas</motion.button></div></motion.article> })}</div>
            {allAnswered && <motion.div className="repair-note" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}><span>✦</span><div><strong>La bonne structure : une ligne par élément.</strong><p>{example.solution}</p></div><div className="repair-pill">{score}/{example.proposals.length} bonnes réponses</div></motion.div>}
          </motion.section>}
          {showConclusion && <motion.section key="complete" className="lab-complete-screen" onAnimationComplete={celebrate} initial={{ opacity: 0, y: 25, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: .45 }}><LabCompletionCharacter /><div className="eyebrow muted-eyebrow">PARTIE TERMINÉE · {example.category}</div><h2>{score === example.proposals.length ? 'Bravo, tu as terminé !' : 'Tu as terminé le labo !'}</h2><p>Tu as répondu aux {example.proposals.length} questions.</p><div className="lab-finish-score">{score}<span> / {example.proposals.length} bonnes réponses</span></div><p className="lab-finish-message">{score === example.proposals.length ? 'Toutes tes réponses sont justes. Excellent travail !' : 'Regarde la correction, puis tu peux essayer un autre labo.'}</p><div className="lab-finish-solution"><strong>À retenir</strong><p>{example.solution}</p></div><div className="lab-finish-actions"><Link className="button button-primary" to="/laboratoire">Retour au choix des labos <span>↗</span></Link><button className="button button-quiet" onClick={launchMission}>Recommencer ce labo <span>↻</span></button></div></motion.section>}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>

    <div className="bottom-note"><span>01 — 04</span><span>QUATRE EXEMPLES · UNE RÈGLE : UNE VALEUR PAR CELLULE.</span><span>MISSION SUIVANTE ↗</span></div>
  </main>
}
