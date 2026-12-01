import { useTheme } from './hooks/useTheme'
import { Navbar } from './components/Navbar'
import { Home } from './pages/Home'
import { Laboratory } from './pages/Laboratory'
import { Quiz } from './pages/Quiz'
import { AnimatePresence, motion } from 'framer-motion'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import './App.css'

function RoutedApp() {
  const { dark, toggle } = useTheme()
  const location = useLocation()
  return <><Navbar dark={dark} onTheme={toggle} /><AnimatePresence mode="wait"><motion.div key={location.pathname} className="route-view" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: .22 }}><Routes location={location}><Route path="/" element={<Home />} /><Route path="/laboratoire" element={<Laboratory />} /><Route path="/laboratoire/:exampleId" element={<Laboratory />} /><Route path="/quiz" element={<Quiz />} /><Route path="*" element={<Home />} /></Routes></motion.div></AnimatePresence></>
}

function App() { return <BrowserRouter><RoutedApp /></BrowserRouter> }
export default App
