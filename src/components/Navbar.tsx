import { Link, useLocation } from 'react-router-dom'

type Props = { dark: boolean; onTheme: () => void }
const links = [{ to: '/', label: 'Accueil' }, { to: '/laboratoire', label: 'Laboratoire' }, { to: '/quiz', label: 'Quiz' }]

export function Navbar({ dark, onTheme }: Props) {
  const { pathname } = useLocation()
  return <header className="topbar"><Link className="brand" to="/" aria-label="Forme, accueil"><span className="brand-mark">f.</span><span>forme<span className="brand-dot">.</span></span></Link><nav className="nav-tabs" aria-label="Navigation principale">{links.map((link) => <Link key={link.to} className={`nav-link ${pathname === link.to ? 'active' : ''}`} to={link.to}>{link.label}{pathname === link.to && <span className="nav-indicator" />}</Link>)}</nav><button className="theme-button" onClick={onTheme} aria-label={dark ? 'Activer le thème clair' : 'Activer le thème sombre'}>{dark ? '☼' : '☾'}<span>{dark ? 'Clair' : 'Sombre'}</span></button></header>
}
