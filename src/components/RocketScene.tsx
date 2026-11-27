import { useEffect, useState } from 'react'

type Props = { launching: boolean }

function Rocket({ accent }: { accent: string }) {
  return <svg className="rocket-svg" viewBox="0 0 64 110" aria-hidden="true"><defs><linearGradient id={`rocket-${accent}`} x1="0" x2="1" y1="0" y2="1"><stop stopColor="#fff" /><stop offset="1" stopColor={accent} /></linearGradient><linearGradient id="rocket-flame" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#fff1aa" /><stop offset="1" stopColor="#ff795a" /></linearGradient></defs><path className="rocket-smoke" d="M32 68 C28 82 24 91 32 105 C40 91 36 82 32 68Z" fill="url(#rocket-flame)"/><path d="M32 5 C45 17 49 34 48 59 L42 71 H22 L16 59 C15 34 19 17 32 5Z" fill={`url(#rocket-${accent})`} stroke="#e6e9ff" strokeWidth="1.5"/><path d="M18 51 6 66 21 62 M46 51 58 66 43 62" fill={accent} stroke="#e6e9ff" strokeWidth="1.5" strokeLinejoin="round"/><circle cx="32" cy="36" r="7" fill="#111522" stroke="#8ee7d7" strokeWidth="3"/><path d="M26 71 32 63 38 71" fill="#ffaa75"/><path d="M28 79 32 99 36 79" fill="#fff0ae" opacity=".95"/></svg>
}

export function RocketScene({ launching }: Props) {
  const [launched, setLaunched] = useState(false)
  useEffect(() => { if (launching) setLaunched(true) }, [launching])
  return <div className={`rocket-scene ${launched ? 'scene-launched' : ''} ${launching ? 'scene-launching' : ''}`} aria-label="Illustration animée de fusées qui décollent de Kourou et du cap Canaveral vers l’orbite" role="img"><div className="scene-stars">✦　 ·　 ✧　　·　 ✦　·　 ✧　 ·</div><div className="planet planet-back" /><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="trajectory trajectory-a" /><div className="trajectory trajectory-b"/><div className="launch launch-a"><span className="launch-label">KOUROU · FR</span><Rocket accent="#ffad7a" /><span className="launch-glow" /></div><div className="launch launch-b"><span className="launch-label">CAP CANAVERAL · US</span><Rocket accent="#9c9aff" /><span className="launch-glow" /></div><span className="satellite satellite-a">✦</span><span className="satellite satellite-b">✧</span><span className="satellite satellite-c">✦</span><div className="scene-caption"><span className="live-dot" /> {launching ? 'FUSÉES EN ASCENSION' : launched ? 'EN ORBITE · DONNÉES REÇUES' : 'MISSION PRÊTE'} <span>·</span> ORBITE TERRESTRE</div></div>
}

