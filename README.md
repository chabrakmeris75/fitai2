# FitAI v2 — Stack 100% Gratuite

## Stack
- **Frontend** : React + Vite
- **Déploiement** : Cloudflare Pages (gratuit, illimité)
- **Base de données** : Supabase (gratuit, 500MB)

---

## 1. Setup Supabase (5 min)

### Créer les tables

Dans Supabase → SQL Editor → colle et exécute ce SQL :

```sql
-- Table poids / composition corporelle (Renpho)
create table body_metrics (
  id bigserial primary key,
  date date unique not null,
  weight_kg numeric,
  fat_pct numeric,
  muscle_pct numeric,
  bmi numeric,
  water_pct numeric,
  bone_kg numeric,
  created_at timestamptz default now()
);

-- Table nutrition (Cronometer)
create table nutrition (
  id bigserial primary key,
  date date unique not null,
  calories numeric,
  protein numeric,
  carbs numeric,
  fat numeric,
  fiber numeric,
  sugar numeric,
  sodium numeric,
  water numeric,
  created_at timestamptz default now()
);

-- Table entraînements (Zepp)
create table workouts (
  id bigserial primary key,
  date date not null,
  type text,
  duration numeric,
  calories numeric,
  hr_avg numeric,
  steps numeric,
  distance numeric,
  created_at timestamptz default now()
);

-- Activer RLS et permettre les insertions publiques
alter table body_metrics enable row level security;
alter table nutrition enable row level security;
alter table workouts enable row level security;

create policy "Public insert" on body_metrics for insert with check (true);
create policy "Public select" on body_metrics for select using (true);
create policy "Public insert" on nutrition for insert with check (true);
create policy "Public select" on nutrition for select using (true);
create policy "Public insert" on workouts for insert with check (true);
create policy "Public select" on workouts for select using (true);
```

### Récupérer les clés

Supabase → Settings → API :
- **URL** : `https://xxxx.supabase.co`
- **anon public key** : `eyJ...`

---

## 2. Variables d'environnement

Crée un fichier `.env` à la racine :

```
VITE_SUPABASE_URL=https://TON-PROJECT.supabase.co
VITE_SUPABASE_KEY=TON-ANON-KEY
```

---

## 3. Lancer en local

```bash
npm install
npm run dev
```

---

## 4. Déployer sur Cloudflare Pages (gratuit, illimité)

1. Va sur **pages.cloudflare.com**
2. **Create a project** → **Connect to Git** → sélectionne le repo `fitai`
3. Settings :
   - Build command : `npm run build`
   - Build output : `dist`
4. **Environment variables** → ajoute :
   - `VITE_SUPABASE_URL` = ton URL Supabase
   - `VITE_SUPABASE_KEY` = ta clé anon
5. **Save and Deploy**

URL finale : `fitai.pages.dev` (gratuit pour toujours)

---

## 5. Workflow quotidien (2 min)

1. **Zepp** → Profil → Exporter les données → CSV
2. **Renpho** → Moi → Historique → Exporter CSV
3. **Cronometer** → Profil → Exporter → Résumé journalier CSV
4. Ouvre FitAI → onglet **Import ⬆** → glisse tes 3 CSV
5. Dashboard mis à jour instantanément ✓

---

## Gratuit pour toujours
- Cloudflare Pages : illimité
- Supabase : 500MB (suffisant pour des années de données)
- Zepp export : gratuit
- Renpho export : gratuit
- Cronometer export : gratuit
