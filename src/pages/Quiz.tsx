import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import confetti from 'canvas-confetti'
import { AnimatePresence, motion } from 'framer-motion'
import { ProgressBar } from '../components/ProgressBar'
import { quiz as questionBank } from '../data/quiz'
import type { QuizItem } from '../types'

const questionCounts = [5, 10, 20, 30, 40, 50]
const secondPresets = [30, 60, 120, 300]

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60).toString().padStart(2, '0')
  const remainder = (seconds % 60).toString().padStart(2, '0')
  return `${minutes}:${remainder}`
}

function shuffledQuestions(): QuizItem[] {
  const result = [...questionBank]
  for (let index = result.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1))
    ;[result[index], result[other]] = [result[other], result[index]]
  }
  return result
}

export function Quiz() {
  const [questionCount, setQuestionCount] = useState(10)
  const [timed, setTimed] = useState(false)
  const [chosenSeconds, setChosenSeconds] = useState(300)
  const [sessionSeconds, setSessionSeconds] = useState(0)
  const [secondsLeft, setSecondsLeft] = useState(0)
  const [session, setSession] = useState<QuizItem[]>([])
  const [started, setStarted] = useState(false)
  const [expired, setExpired] = useState(false)
  const [index, setIndex] = useState(0)
  const [choice, setChoice] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const finished = started && (index >= session.length || expired)
  const item = session[Math.min(index, Math.max(session.length - 1, 0))]

  useEffect(() => {
    if (!started || !timed || finished) return
    const timer = window.setTimeout(() => {
      if (secondsLeft <= 1) {
        setSecondsLeft(0)
        setExpired(true)
      } else setSecondsLeft((current) => current - 1)
    }, 1000)
    return () => window.clearTimeout(timer)
  }, [started, timed, finished, secondsLeft])

  const startQuiz = () => {
    setSession(shuffledQuestions().slice(0, questionCount))
    setIndex(0)
    setChoice(null)
    setScore(0)
    setExpired(false)
    const duration = timed ? Math.max(10, Math.min(chosenSeconds, 3600)) : 0
    setSessionSeconds(duration)
    setSecondsLeft(duration)
    setStarted(true)
  }

  const answer = (option: number) => {
    if (choice !== null || !item) return
    setChoice(option)
    if (option === item.answer) {
      setScore((value) => value + 1)
      confetti({ particleCount: 48, spread: 50, origin: { y: .72 }, colors: ['#a4e3a4', '#c3d6a6', '#e4a274'] })
    }
  }

  const next = () => { setIndex((value) => value + 1); setChoice(null) }
  const editSettings = () => { setStarted(false); setExpired(false); setChoice(null) }

  return <main className="page inner-page quiz-page">
    <div className="quiz-topline"><Link to="/laboratoire" className="back-link">← Laboratoire</Link><span>MISSION 03 <i>·</i> QUIZ</span></div>

    {!started && <motion.section className="quiz-setup" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
      <div className="setup-heading"><div className="setup-orbit">✳</div><div className="eyebrow muted-eyebrow">ENTRAÎNE-TOI À TON RYTHME</div><h1>Prépare ton <em>quiz.</em></h1><p>Choisis le nombre de questions. Tu peux aussi activer le chronomètre.</p></div>
      <div className="setup-grid">
        <section className="setup-panel"><div className="setup-step">01 <span>FORMAT DU QUIZ</span></div><h2>Combien de questions ?</h2><p>Tu peux en faire quelques-unes ou parcourir les 50.</p><div className="count-options" role="group" aria-label="Nombre de questions">{questionCounts.map((count) => <button key={count} type="button" className={`count-option ${questionCount === count ? 'active' : ''}`} onClick={() => setQuestionCount(count)} aria-pressed={questionCount === count}>{count}<small>{count === 1 ? 'question' : 'questions'}</small></button>)}</div><label className="question-range-label" htmlFor="question-count">Ou choisis ton propre nombre <strong>{questionCount}</strong></label><input id="question-count" className="question-range" type="range" min={1} max={50} value={questionCount} onChange={(event) => setQuestionCount(Number(event.target.value))} aria-label="Nombre personnalisé de questions, de 1 à 50" /><div className="range-limits"><span>1 question</span><span>50 questions</span></div><div className="bank-availability"><span>▦</span><span><strong>50 questions disponibles</strong><small>Les questions sont mélangées à chaque partie.</small></span></div></section>
        <section className="setup-panel timer-panel"><div className="setup-step">02 <span>CHRONOMÈTRE</span></div><h2>Tu veux te chronométrer ?</h2><p>À toi de choisir la durée, en secondes.</p><div className="timer-mode" role="group" aria-label="Mode du chronomètre"><button type="button" className={!timed ? 'active' : ''} onClick={() => setTimed(false)} aria-pressed={!timed}><span>∞</span><span><strong>Sans limite</strong><small>Prends ton temps</small></span></button><button type="button" className={timed ? 'active' : ''} onClick={() => setTimed(true)} aria-pressed={timed}><span>◷</span><span><strong>Chronométré</strong><small>Définis ta durée</small></span></button></div>{timed && <motion.div className="seconds-setting" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}><label htmlFor="quiz-seconds">Durée totale <span>(10 à 3 600 secondes)</span></label><div className="seconds-input-wrap"><input id="quiz-seconds" type="number" min={10} max={3600} step={1} value={chosenSeconds} onChange={(event) => setChosenSeconds(Math.trunc(Math.max(10, Math.min(3600, Number(event.target.value) || 10))))} /><span>SECONDES</span></div><div className="time-presets">{secondPresets.map((seconds) => <button type="button" key={seconds} className={chosenSeconds === seconds ? 'active' : ''} onClick={() => setChosenSeconds(seconds)}>{seconds < 60 ? `${seconds} s` : `${seconds / 60} min`}</button>)}</div></motion.div>}</section>
      </div>
      <button className="button button-primary setup-start" onClick={startQuiz}>Commencer le quiz <span>↗</span></button>
    </motion.section>}

    {started && !finished && item && <motion.section className="quiz-card" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} key={`${index}-${item.question}`}>
      <div className="quiz-meta"><span>QUESTION <b>{String(index + 1).padStart(2, '0')}</b> <i>/ {String(session.length).padStart(2, '0')}</i></span><span className="quiz-live-score">{score} ✦</span></div>
      <ProgressBar value={index + 1} max={session.length} />
      {timed && <div className={`quiz-timer ${secondsLeft <= 10 ? 'timer-urgent' : ''}`}><div className="timer-readout"><span>⏱</span> TEMPS RESTANT <strong>{formatTime(secondsLeft)}</strong></div><ProgressBar value={secondsLeft} max={sessionSeconds} /></div>}
      <div className="quiz-orbit">✳</div><div className="eyebrow muted-eyebrow">CHOISIS LA BONNE RÉPONSE</div><h1>{item.question}</h1>
      <div className="quiz-options">{item.options.map((option, optionIndex) => <button className={`quiz-option ${choice === optionIndex ? (optionIndex === item.answer ? 'option-correct' : 'option-wrong') : ''} ${choice !== null && optionIndex === item.answer ? 'option-reveal' : ''}`} key={option} onClick={() => answer(optionIndex)} disabled={choice !== null}><span className="option-letter">{String.fromCharCode(65 + optionIndex)}</span>{option}<span className="option-arrow">↗</span></button>)}</div>
      <AnimatePresence>{choice !== null && <motion.div className={`quiz-feedback ${choice === item.answer ? 'feedback-good' : 'feedback-bad'}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}><span>{choice === item.answer ? '✓' : '↗'}</span><div><strong>{choice === item.answer ? 'Exactement !' : 'À retenir'}</strong><p>{item.explanation}</p></div><button className="button button-primary" onClick={next}>{index === session.length - 1 ? 'Voir mon score' : 'Question suivante'} <span>→</span></button></motion.div>}</AnimatePresence>
      <div className="quiz-footer"><span>PREMIÈRE FORME NORMALE</span><button type="button" onClick={editSettings}>MODIFIER LES RÉGLAGES</button></div>
    </motion.section>}

    {finished && <motion.section className="quiz-result" initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }}><div className="result-orbit">✳</div><div className="eyebrow muted-eyebrow">{expired ? 'TEMPS ÉCOULÉ' : 'MISSION TERMINÉE'}</div><h1>{expired ? <>Le chrono est<br /><em>terminé.</em></> : <>Tu as fait le tour<br /><em>de l’orbite.</em></>}</h1><div className="result-score">{score}<span>/{session.length}</span></div><p>{expired ? `Tu as répondu à ${index} question${index === 1 ? '' : 's'} en ${formatTime(sessionSeconds)}.` : score === session.length ? 'Impeccable. Tes tables sont prêtes pour le décollage.' : score >= Math.ceil(session.length * .6) ? 'Belle trajectoire ! Les bases de la 1NF sont bien en place.' : 'Chaque essai compte. Repars pour un tour et tout va s’éclaircir.'}</p><div className="result-actions"><button className="button button-primary" onClick={startQuiz}>Rejouer avec ces réglages <span>↻</span></button><button className="button button-quiet" onClick={editSettings}>Modifier mes réglages</button><Link className="button button-quiet" to="/">Accueil <span>↗</span></Link></div></motion.section>}

    <div className="bottom-note"><span>50 QUESTIONS</span><span>CHOISIS TON RYTHME, TU PEUX RECOMMENCER QUAND TU VEUX.</span><span>✦ <Link to="/">RETOUR À L’ACCUEIL</Link></span></div>
  </main>
}
