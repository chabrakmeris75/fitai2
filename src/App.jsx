import { useState } from 'react'
import { BottomNav } from './components/UI.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Workout from './pages/Workout.jsx'
import Coach from './pages/Coach.jsx'
import Program from './pages/Program.jsx'
import Import from './pages/Import.jsx'

export default function App() {
  const [page, setPage] = useState('dashboard')
  const pages = {
    dashboard: <Dashboard onNavigate={setPage} />,
    workout:   <Workout />,
    coach:     <Coach />,
    program:   <Program onNavigate={setPage} />,
    import:    <Import onNavigate={setPage} />,
  }
  return (
    <div style={{ height: '100dvh', display: 'flex', flexDirection: 'column', maxWidth: 430, margin: '0 auto', background: 'var(--bg)' }}>
      <div style={{ height: 'env(safe-area-inset-top)', flexShrink: 0, background: 'var(--bg)' }} />
      <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
        {Object.entries(pages).map(([id, comp]) => (
          <div key={id} style={{ position: 'absolute', inset: 0, opacity: page === id ? 1 : 0, pointerEvents: page === id ? 'auto' : 'none', transition: 'opacity .2s' }}>
            {comp}
          </div>
        ))}
      </div>
      <BottomNav active={page} onChange={setPage} />
    </div>
  )
}
