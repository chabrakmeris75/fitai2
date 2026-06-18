export const MOCK_WEIGHT = [
  { date: '2026-06-01', weight_kg: 83.2, fat_pct: 18.4, muscle_pct: 41.1 },
  { date: '2026-06-04', weight_kg: 82.8, fat_pct: 18.1, muscle_pct: 41.4 },
  { date: '2026-06-07', weight_kg: 82.3, fat_pct: 17.8, muscle_pct: 41.7 },
  { date: '2026-06-10', weight_kg: 80.9, fat_pct: 16.9, muscle_pct: 42.5 },
]

export const MOCK_NUTRITION = [
  { date: '2026-06-10', calories: 2200, protein: 178, carbs: 242, fat: 68 },
  { date: '2026-06-09', calories: 2450, protein: 192, carbs: 265, fat: 72 },
  { date: '2026-06-08', calories: 1980, protein: 155, carbs: 210, fat: 65 },
  { date: '2026-06-07', calories: 2560, protein: 204, carbs: 280, fat: 75 },
  { date: '2026-06-06', calories: 2100, protein: 168, carbs: 225, fat: 70 },
  { date: '2026-06-05', calories: 2340, protein: 185, carbs: 255, fat: 68 },
  { date: '2026-06-04', calories: 2800, protein: 210, carbs: 310, fat: 80 },
]

export const MOCK_WORKOUTS = [
  { date: '2026-06-10', type: 'Push', duration: 58, calories: 420, steps: 0 },
  { date: '2026-06-08', type: 'Pull', duration: 65, calories: 380, steps: 0 },
  { date: '2026-06-06', type: 'Legs', duration: 72, calories: 510, steps: 0 },
  { date: '2026-06-04', type: 'Push', duration: 52, calories: 360, steps: 0 },
]

export const MACRO_TARGETS = {
  calories: 2400,
  protein: 200,
  carbs: 280,
  fat: 75,
}

export const EXERCISE_LIBRARY = [
  'Développé couché','Développé incliné','Écarté câble','Dips',
  'Développé militaire','Élévations latérales','Face pull',
  'Tractions','Rowing barre','Tirage poulie','Soulevé de terre',
  'Curl haltères','Curl barre','Curl marteau',
  'Squat barre','Presse à cuisses','Leg curl','Leg extension','Fentes','Mollets debout',
  'Triceps poulie','Extensions triceps','Crunch','Gainage','Ab wheel',
]

export const MUSCLE_VOLUME = [
  { name: 'Pectoraux', sets: 18, target: 20 },
  { name: 'Dos',       sets: 22, target: 20 },
  { name: 'Épaules',   sets: 15, target: 18 },
  { name: 'Biceps',    sets: 12, target: 12 },
  { name: 'Triceps',   sets: 14, target: 12 },
  { name: 'Jambes',    sets: 10, target: 20 },
  { name: 'Abdos',     sets: 6,  target: 12 },
]

export const WORKOUTS = [
  { id:1, date:'07/06', type:'Push', name:'Push — Poitrine & Épaules', duration:58, volume:8240, pr:true, exercises:[] },
  { id:2, date:'06/06', type:'Pull', name:'Pull — Dos & Biceps', duration:65, volume:9120, pr:false, exercises:[] },
  { id:3, date:'04/06', type:'Legs', name:'Legs — Quadriceps', duration:72, volume:12400, pr:false, exercises:[] },
]

export const WEEKLY_PLAN = [
  { day:'Lundi',    type:'Repos',  done:true,  rest:true  },
  { day:'Mardi',    type:'Push',   done:true,  rest:false, exercises:['Dév. couché','Dév. incliné','Écarté','Dév. mil.'] },
  { day:'Mercredi', type:'Pull',   done:true,  rest:false, exercises:['Tractions','Rowing barre','Tirage','Curl'] },
  { day:'Jeudi',    type:'Repos',  done:true,  rest:true  },
  { day:'Vendredi', type:'Legs',   done:false, rest:false, today:true, exercises:['Squat barre','Presse','Leg curl','Fentes'] },
  { day:'Samedi',   type:'Push',   done:false, rest:false, exercises:['Dév. mil.','Élév. lat.','Dips','Triceps'] },
  { day:'Dimanche', type:'Repos',  done:false, rest:true  },
]
