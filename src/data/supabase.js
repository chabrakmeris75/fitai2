import { createClient } from '@supabase/supabase-js'

// Remplace ces valeurs par tes vraies clés Supabase
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || 'https://TON-PROJECT.supabase.co'
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_KEY || 'TON-ANON-KEY'

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { persistSession: false }
})

// ── Fonctions d'accès aux données ─────────────────────────────────────────────

export async function getLatestWeight() {
  const { data } = await supabase
    .from('body_metrics')
    .select('*')
    .order('date', { ascending: false })
    .limit(7)
  return data || []
}

export async function getLatestNutrition() {
  const { data } = await supabase
    .from('nutrition')
    .select('*')
    .order('date', { ascending: false })
    .limit(7)
  return data || []
}

export async function getLatestWorkouts() {
  const { data } = await supabase
    .from('workouts')
    .select('*')
    .order('date', { ascending: false })
    .limit(30)
  return data || []
}

export async function insertBodyMetrics(rows) {
  const { error } = await supabase.from('body_metrics').upsert(rows, { onConflict: 'date' })
  return !error
}

export async function insertNutrition(rows) {
  const { error } = await supabase.from('nutrition').upsert(rows, { onConflict: 'date' })
  return !error
}

export async function insertWorkouts(rows) {
  const { error } = await supabase.from('workouts').upsert(rows, { onConflict: 'date' })
  return !error
}
