import { useState, useRef } from 'react'
import { Card, SectionTitle, Spinner } from '../components/UI.jsx'
import { parseZepp, parseRenpho, parseCronometer } from '../data/parsers.js'
import { insertBodyMetrics, insertNutrition, insertWorkouts } from '../data/supabase.js'

function DropZone({ label, icon, color, onFile, status, count, loading }) {
  const ref = useRef()
  const [drag, setDrag] = useState(false)

  function handleFile(file) {
    if (!file || !file.name.endsWith('.csv')) return
    const reader = new FileReader()
    reader.onload = e => onFile(e.target.result)
    reader.readAsText(file)
  }

  return (
    <div
      onDragOver={e => { e.preventDefault(); setDrag(true) }}
      onDragLeave={() => setDrag(false)}
      onDrop={e => { e.preventDefault(); setDrag(false); handleFile(e.dataTransfer.files[0]) }}
      onClick={() => ref.current.click()}
      style={{
        border: `1.5px dashed ${drag ? color : status ? color : 'var(--border2)'}`,
        borderRadius: 14, padding: '20px 14px', cursor: 'pointer',
        background: drag ? `${color}15` : status ? `${color}08` : 'var(--bg2)',
        transition: 'all .2s', textAlign: 'center',
      }}
    >
      <input ref={ref} type="file" accept=".csv" style={{ display: 'none' }} onChange={e => handleFile(e.target.files[0])} />
      <div style={{ fontSize: 32, marginBottom: 8 }}>{loading ? '⟳' : status ? '✓' : icon}</div>
      <p style={{ margin: '0 0 4px', fontSize: 13, fontWeight: 500, color: status ? color : 'var(--text)' }}>{label}</p>
      {loading
        ? <p style={{ margin: 0, fontSize: 11, color: 'var(--text3)' }}>Envoi vers Supabase…</p>
        : status
        ? <p style={{ margin: 0, fontSize: 11, color }}>✓ {count} entrées importées</p>
        : <p style={{ margin: 0, fontSize: 11, color: 'var(--text3)' }}>Glisse ton CSV ou appuie pour choisir</p>
      }
    </div>
  )
}

export default function Import({ onNavigate }) {
  const [status, setStatus] = useState({ zepp: null, renpho: null, crono: null })
  const [loading, setLoading] = useState({ zepp: false, renpho: false, crono: false })
  const [msg, setMsg] = useState(null)
  const [error, setError] = useState(null)

  async function handleZepp(text) {
    setLoading(l => ({ ...l, zepp: true }))
    setError(null)
    try {
      const rows = parseZepp(text)
      if (rows.length === 0) { setError('Zepp : aucune donnée trouvée dans ce CSV'); return }
      const ok = await insertWorkouts(rows)
      if (ok) {
        setStatus(s => ({ ...s, zepp: rows.length }))
        setMsg(`✓ Zepp : ${rows.length} entraînements envoyés vers Supabase`)
      } else setError('Zepp : erreur lors de l\'envoi vers Supabase')
    } catch(e) { setError('Zepp : ' + e.message) }
    finally { setLoading(l => ({ ...l, zepp: false })) }
  }

  async function handleRenpho(text) {
    setLoading(l => ({ ...l, renpho: true }))
    setError(null)
    try {
      const rows = parseRenpho(text)
      if (rows.length === 0) { setError('Renpho : aucune donnée trouvée'); return }
      const ok = await insertBodyMetrics(rows)
      if (ok) {
        setStatus(s => ({ ...s, renpho: rows.length }))
        setMsg(`✓ Renpho : ${rows.length} mesures envoyées vers Supabase`)
      } else setError('Renpho : erreur lors de l\'envoi')
    } catch(e) { setError('Renpho : ' + e.message) }
    finally { setLoading(l => ({ ...l, renpho: false })) }
  }

  async function handleCrono(text) {
    setLoading(l => ({ ...l, crono: true }))
    setError(null)
    try {
      const rows = parseCronometer(text)
      if (rows.length === 0) { setError('Cronometer : aucune donnée trouvée'); return }
      const ok = await insertNutrition(rows)
      if (ok) {
        setStatus(s => ({ ...s, crono: rows.length }))
        setMsg(`✓ Cronometer : ${rows.length} jours envoyés vers Supabase`)
      } else setError('Cronometer : erreur lors de l\'envoi')
    } catch(e) { setError('Cronometer : ' + e.message) }
    finally { setLoading(l => ({ ...l, crono: false })) }
  }

  const allDone = status.zepp && status.renpho && status.crono

  return (
    <div style={{ height: '100%', overflowY: 'auto', padding: '16px 16px 8px' }}>
      <div style={{ marginBottom: 18 }}>
        <p style={{ margin: '0 0 2px', fontSize: 12, color: 'var(--text3)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '.08em' }}>Import CSV</p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800 }}>Mes données</h1>
      </div>

      <Card style={{ marginBottom: 14 }}>
        <SectionTitle>Comment exporter tes CSV</SectionTitle>
        {[
          { app: 'Zepp', color: '#7c6ff7', steps: 'Profil → Paramètres → Exporter les données' },
          { app: 'Renpho', color: '#34d399', steps: 'Moi → Historique → Exporter CSV' },
          { app: 'Cronometer', color: '#fbbf24', steps: 'Profil → Exporter les données → Résumé journalier' },
        ].map((s, i) => (
          <div key={i} style={{ display: 'flex', gap: 10, padding: '8px 0', borderBottom: i < 2 ? '0.5px solid var(--border)' : 'none', alignItems: 'flex-start' }}>
            <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 20, background: `${s.color}18`, color: s.color, fontWeight: 500, flexShrink: 0, marginTop: 2 }}>{s.app}</span>
            <p style={{ margin: 0, fontSize: 12, color: 'var(--text2)', lineHeight: 1.5 }}>{s.steps}</p>
          </div>
        ))}
      </Card>

      {msg && (
        <div style={{ background: 'rgba(52,211,153,0.1)', border: '0.5px solid rgba(52,211,153,0.25)', borderRadius: 10, padding: '10px 14px', marginBottom: 12, fontSize: 13, color: 'var(--green)' }}>
          {msg}
        </div>
      )}

      {error && (
        <div style={{ background: 'rgba(248,113,113,0.1)', border: '0.5px solid rgba(248,113,113,0.25)', borderRadius: 10, padding: '10px 14px', marginBottom: 12, fontSize: 13, color: 'var(--red)' }}>
          ⚠ {error}
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 14 }}>
        <DropZone label="Zepp / Amazfit — Entraînements" icon="⌚" color="#7c6ff7"
          onFile={handleZepp} status={status.zepp} count={status.zepp} loading={loading.zepp} />
        <DropZone label="Renpho Health — Composition corporelle" icon="⚖" color="#34d399"
          onFile={handleRenpho} status={status.renpho} count={status.renpho} loading={loading.renpho} />
        <DropZone label="Cronometer — Nutrition" icon="🥗" color="#fbbf24"
          onFile={handleCrono} status={status.crono} count={status.crono} loading={loading.crono} />
      </div>

      {allDone && (
        <button onClick={() => onNavigate('dashboard')} style={{
          width: '100%', padding: '13px', borderRadius: 12, fontSize: 14, fontWeight: 600,
          background: 'var(--accent)', border: 'none', color: '#fff', cursor: 'pointer',
          fontFamily: 'var(--font)', marginBottom: 10,
        }}>
          ✓ Voir mon dashboard →
        </button>
      )}

      <div style={{ padding: '12px 14px', background: 'var(--bg3)', borderRadius: 12, border: '0.5px solid var(--border)', marginBottom: 8 }}>
        <p style={{ margin: '0 0 6px', fontSize: 12, fontWeight: 500, color: 'var(--text2)' }}>📱 Installer sur iPhone</p>
        <p style={{ margin: 0, fontSize: 11, color: 'var(--text3)', lineHeight: 1.6 }}>
          Safari → Partager ⬆ → Sur l'écran d'accueil → Ajouter
        </p>
      </div>

      <div style={{ height: 8 }} />
    </div>
  )
}
