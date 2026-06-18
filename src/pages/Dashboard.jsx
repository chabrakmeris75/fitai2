import { useState, useEffect } from 'react'
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { Card, Badge, MetricTile, ProgressBar, ScoreRing, SectionTitle, Spinner } from '../components/UI.jsx'
import { getLatestWeight, getLatestNutrition, getLatestWorkouts } from '../data/supabase.js'
import { MOCK_WEIGHT, MOCK_NUTRITION, MOCK_WORKOUTS, MACRO_TARGETS } from '../data/mockData.js'

const TT = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background: '#1a1a24', border: '0.5px solid rgba(255,255,255,0.12)', borderRadius: 10, padding: '8px 12px', fontSize: 11 }}>
      <p style={{ color: 'var(--text3)', marginBottom: 4 }}>{label}</p>
      {payload.map((p, i) => <p key={i} style={{ color: p.color, fontWeight: 500 }}>{p.name}: {p.value}</p>)}
    </div>
  )
}

function MacroRow({ label, g, target, color }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5, fontSize: 12 }}>
        <span style={{ color: 'var(--text2)' }}>{label}</span>
        <span style={{ fontWeight: 500 }}>{g || '—'}<span style={{ color: 'var(--text3)', fontWeight: 400 }}>g / {target}g</span></span>
      </div>
      <ProgressBar value={g || 0} max={target} color={color} height={5} />
    </div>
  )
}

export default function Dashboard({ onNavigate }) {
  const [loading, setLoading] = useState(true)
  const [weight, setWeight] = useState(null)
  const [nutrition, setNutrition] = useState(null)
  const [workouts, setWorkouts] = useState(null)
  const [hasRealData, setHasRealData] = useState(false)

  async function fetchData() {
    setLoading(true)
    try {
      const [w, n, wk] = await Promise.all([
        getLatestWeight(),
        getLatestNutrition(),
        getLatestWorkouts(),
      ])
      if (w.length > 0 || n.length > 0 || wk.length > 0) {
        setWeight(w.length > 0 ? w : MOCK_WEIGHT)
        setNutrition(n.length > 0 ? n : MOCK_NUTRITION)
        setWorkouts(wk.length > 0 ? wk : MOCK_WORKOUTS)
        setHasRealData(w.length > 0 || n.length > 0)
      } else {
        setWeight(MOCK_WEIGHT)
        setNutrition(MOCK_NUTRITION)
        setWorkouts(MOCK_WORKOUTS)
      }
    } catch {
      setWeight(MOCK_WEIGHT)
      setNutrition(MOCK_NUTRITION)
      setWorkouts(MOCK_WORKOUTS)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchData() }, [])

  const latest = weight?.[0]
  const todayNutrition = nutrition?.[0]
  const recentWorkouts = workouts?.slice(0, 4) || []

  const score = (() => {
    let s = 70
    if (latest?.weight_kg && latest.weight_kg < 85) s += 8
    if (todayNutrition?.protein && todayNutrition.protein >= 150) s += 12
    if (todayNutrition?.calories && todayNutrition.calories >= 1800) s += 10
    return Math.min(100, s)
  })()

  const today = new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })

  if (loading) return (
    <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 12 }}>
      <Spinner />
      <p style={{ fontSize: 13, color: 'var(--text3)' }}>Chargement des données…</p>
    </div>
  )

  return (
    <div style={{ height: '100%', overflowY: 'auto', padding: '16px 16px 8px' }}>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 }}>
        <div>
          <p style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '.08em' }}>{today}</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 800, letterSpacing: '-.02em', marginTop: 2 }}>Tableau de bord</h1>
        </div>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          {hasRealData && <Badge type="ok">Données réelles</Badge>}
          <button onClick={fetchData} style={{ background: 'none', border: 'none', color: 'var(--accent2)', cursor: 'pointer', fontSize: 18 }}>⟳</button>
        </div>
      </div>

      {!hasRealData && (
        <div style={{ background: 'rgba(124,111,247,0.08)', border: '0.5px solid rgba(124,111,247,0.2)', borderRadius: 10, padding: '10px 14px', marginBottom: 14, fontSize: 12, color: 'var(--accent2)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>◎ Données simulées — importe tes CSV pour voir tes vraies données</span>
          <button onClick={() => onNavigate('import')} style={{ background: 'none', border: 'none', color: 'var(--accent2)', cursor: 'pointer', fontSize: 12, fontFamily: 'var(--font)', textDecoration: 'underline', flexShrink: 0, marginLeft: 8 }}>Import →</button>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '88px 1fr 1fr', gap: 10, marginBottom: 12 }}>
        <Card glow style={{ padding: 14, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
          <div style={{ position: 'relative', width: 64, height: 64 }}>
            <ScoreRing score={score} />
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 700 }}>{score}</span>
            </div>
          </div>
          <span style={{ fontSize: 10, color: 'var(--green)', fontFamily: 'var(--font-mono)' }}>FORME</span>
        </Card>
        <MetricTile label="Poids" value={latest?.weight_kg?.toFixed(1) || '—'} unit="kg" delta={`${latest?.fat_pct || '—'}% graisse`} />
        <MetricTile label="Muscle" value={latest?.muscle_pct?.toFixed(1) || '—'} unit="%" delta={latest?.bmi ? `IMC ${latest.bmi.toFixed(1)}` : '—'} deltaUp />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 18 }}>
        <MetricTile label="Calories" value={todayNutrition?.calories ? Math.round(todayNutrition.calories) : '—'} unit="kcal" />
        <MetricTile label="Protéines" value={todayNutrition?.protein ? Math.round(todayNutrition.protein) : '—'} unit="g" deltaUp />
        <MetricTile label="Séances" value={workouts?.length || '—'} delta="30 derniers jours" deltaUp />
      </div>

      <div style={{ marginBottom: 14 }}>
        <Card>
          <SectionTitle>Composition corporelle</SectionTitle>
          <ResponsiveContainer width="100%" height={130}>
            <AreaChart data={weight?.slice().reverse()}>
              <defs>
                <linearGradient id="gW" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7c6ff7" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#7c6ff7" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gF" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f87171" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#f87171" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="date" tick={{ fill: 'rgba(240,240,245,.25)', fontSize: 9 }} axisLine={false} tickLine={false} />
              <Tooltip content={<TT />} />
              <Area type="monotone" dataKey="weight_kg" name="Poids (kg)" stroke="#7c6ff7" strokeWidth={2} fill="url(#gW)" dot={false} />
              <Area type="monotone" dataKey="fat_pct" name="Graisse (%)" stroke="#f87171" strokeWidth={1.5} fill="url(#gF)" dot={false} strokeDasharray="4 2" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div style={{ marginBottom: 14 }}>
        <Card>
          <SectionTitle>Macros du jour</SectionTitle>
          <MacroRow label="Protéines" g={todayNutrition?.protein ? Math.round(todayNutrition.protein) : null} target={MACRO_TARGETS.protein} color="var(--accent2)" />
          <MacroRow label="Glucides" g={todayNutrition?.carbs ? Math.round(todayNutrition.carbs) : null} target={MACRO_TARGETS.carbs} color="var(--blue)" />
          <MacroRow label="Lipides" g={todayNutrition?.fat ? Math.round(todayNutrition.fat) : null} target={MACRO_TARGETS.fat} color="var(--amber)" />
        </Card>
      </div>

      <div style={{ marginBottom: 14 }}>
        <Card>
          <SectionTitle action={() => onNavigate('workout')} actionLabel="Voir tout">Séances récentes</SectionTitle>
          {recentWorkouts.map((w, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: i < recentWorkouts.length - 1 ? '0.5px solid var(--border)' : 'none' }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--bg3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0 }}>
                {w.type === 'Push' ? '⬆' : w.type === 'Pull' ? '⬇' : '⬡'}
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontWeight: 500, fontSize: 13 }}>{w.type}</p>
                <p style={{ fontSize: 11, color: 'var(--text3)' }}>{w.date} · {w.duration} min · {w.calories} kcal</p>
              </div>
            </div>
          ))}
        </Card>
      </div>

      <Card glow style={{ marginBottom: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <SectionTitle style={{ margin: 0 }}>Insights IA</SectionTitle>
          <Badge type="info">Claude</Badge>
        </div>
        {[
          { icon: '◎', text: hasRealData ? `Poids actuel ${latest?.weight_kg?.toFixed(1)} kg — recomposition en bonne voie.` : 'Importe tes CSV pour des insights personnalisés.' },
          { icon: '✦', text: `Protéines aujourd'hui : ${todayNutrition?.protein ? Math.round(todayNutrition.protein) + 'g' : '—'} (objectif ${MACRO_TARGETS.protein}g)` },
          { icon: '⚡', text: `${workouts?.length || 0} séances enregistrées — continue sur cette lancée !` },
        ].map((a, i) => (
          <div key={i} style={{ display: 'flex', gap: 10, padding: '9px 0', borderBottom: i < 2 ? '0.5px solid var(--border)' : 'none' }}>
            <span style={{ fontSize: 16, flexShrink: 0 }}>{a.icon}</span>
            <p style={{ fontSize: 12, color: 'var(--text2)', lineHeight: 1.5 }}>{a.text}</p>
          </div>
        ))}
        <button onClick={() => onNavigate('coach')} style={{ marginTop: 12, width: '100%', padding: '9px', borderRadius: 10, background: 'rgba(124,111,247,0.12)', border: '0.5px solid rgba(124,111,247,0.25)', color: 'var(--accent2)', fontSize: 13, fontWeight: 500, cursor: 'pointer', fontFamily: 'var(--font)' }}>
          Parler au Coach IA →
        </button>
      </Card>

      <div style={{ height: 8 }} />
    </div>
  )
}
