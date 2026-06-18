function parseCSV(text) {
  const lines = text.trim().split('\n').filter(l => l.trim())
  if (lines.length < 2) return []
  const headers = lines[0].split(',').map(h => h.trim().replace(/['"]/g, ''))
  return lines.slice(1).map(line => {
    const vals = line.split(',').map(v => v.trim().replace(/['"]/g, ''))
    const obj = {}
    headers.forEach((h, i) => { obj[h] = vals[i] || '' })
    return obj
  })
}

function toDate(str) {
  if (!str) return null
  // Handle DD/MM/YYYY format from Renpho
  if (str.match(/^\d{2}\/\d{2}\/\d{4}$/)) {
    const [d, m, y] = str.split('/')
    return `${y}-${m}-${d}`
  }
  const d = new Date(str)
  return isNaN(d) ? str.split(' ')[0] : d.toISOString().split('T')[0]
}

function num(v) {
  if (!v || v === '--' || v === '') return null
  const n = parseFloat(v)
  return isNaN(n) ? null : Math.round(n * 100) / 100
}

// ── Zepp / Amazfit ────────────────────────────────────────────────────────────
export function parseZepp(text) {
  const rows = parseCSV(text)
  return rows.map(r => ({
    date:      toDate(r['date'] || r['Date'] || r['startTime'] || r['start_time']),
    type:      r['type'] || r['Type'] || r['sport'] || 'Workout',
    duration:  num(r['duration'] || r['Duration'] || r['active_time']),
    calories:  num(r['calories'] || r['Calories'] || r['calorie']),
    hr_avg:    num(r['avgHR'] || r['avg_heart_rate'] || r['hr_avg']),
    steps:     num(r['steps'] || r['Steps']),
    distance:  num(r['distance'] || r['Distance']),
  })).filter(r => r.date)
}

// ── Renpho Health ─────────────────────────────────────────────────────────────
export function parseRenpho(text) {
  const rows = parseCSV(text)
  return rows.map(r => {
    // Renpho has Date and Time as separate columns
    const dateStr = r['Date'] || r['date'] || r['Time of Measurement'] || ''
    return {
      date:       toDate(dateStr),
      weight_kg:  num(r['Weight(kg)'] || r['weight'] || r['Weight']),
      fat_pct:    num(r['Body Fat(%)'] || r['fat_pct'] || r['Body Fat']),
      muscle_pct: num(r['Skeletal Muscle(%)'] || r['muscle'] || r['Muscle Mass']),
      bmi:        num(r['BMI'] || r['bmi']),
      water_pct:  num(r['Body Water(%)'] || r['water'] || r['Water']),
      bone_kg:    num(r['Bone Mass(kg)'] || r['bone'] || r['Bone Mass']),
      visceral_fat: num(r['Visceral Fat'] || r['visceral_fat']),
      protein_pct:  num(r['Protein(%)'] || r['Protein'] || r['protein_pct']),
      bmr:          num(r['BMR(kcal)'] || r['BMR'] || r['bmr']),
      metabolic_age: num(r['Metabolic Age'] || r['metabolic_age']),
    }
  }).filter(r => r.date && r.weight_kg > 0)
}

// ── Cronometer ────────────────────────────────────────────────────────────────
export function parseCronometer(text) {
  const rows = parseCSV(text)
  return rows.map(r => ({
    date:     toDate(r['Date'] || r['date']),
    calories: num(r['Energy (kcal)'] || r['Calories'] || r['Energy']),
    protein:  num(r['Protein (g)'] || r['Protein']),
    carbs:    num(r['Carbohydrates (g)'] || r['Carbohydrates'] || r['Net Carbs (g)']),
    fat:      num(r['Fat (g)'] || r['Fat']),
    fiber:    num(r['Fiber (g)'] || r['Fiber']),
    sugar:    num(r['Sugars (g)'] || r['Sugar']),
    sodium:   num(r['Sodium (mg)'] || r['Sodium']),
    water:    num(r['Water (g)'] || r['Water']),
  })).filter(r => r.date && r.calories > 0)
}
