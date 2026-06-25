# 💪 Mi Entrenamiento

PWA del plan de fuerza y cardio de 6 meses (papá, 70 años). Funciona **offline** en
el gimnasio y **sincroniza en la nube** para ver el progreso a distancia.

Stack: Vite + React + TypeScript · vite-plugin-pwa · Supabase (Auth + Postgres) · Zustand.

## Correr en local

```bash
npm install
npm run dev      # http://localhost:5173
```

Sin variables de entorno, la app corre en **modo offline-only** (sin login ni sync),
guardando todo en el dispositivo (localStorage). Igual es 100% usable.

## Activar sync en la nube (Supabase)

1. Crear un proyecto gratis en [supabase.com](https://supabase.com).
2. En **SQL Editor**, pegar y correr [`supabase/schema.sql`](supabase/schema.sql).
3. En **Project Settings → API**, copiar la *Project URL* y la *anon public key*.
4. Crear un archivo `.env` (copiá `.env.example`) con:
   ```
   VITE_SUPABASE_URL=https://xxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJ...
   ```
5. Reiniciar `npm run dev`. Ahora pide login por **enlace mágico** (magic link) al email.

Para v1 se usa una **cuenta compartida**: papá y quien lo acompaña entran con el mismo
email y ven el mismo progreso. Los datos viven local y se espejan en la nube
(last-write-wins por `updatedAt`).

## Build y deploy

```bash
npm run build    # genera dist/ con service worker + manifest
npm run preview  # prueba la build local
```

**Deploy a Vercel:** conectar el repo en [vercel.com](https://vercel.com), framework
*Vite*. Cargar las variables `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` en
*Environment Variables*. En Supabase → Auth → URL Configuration, agregar la URL de
Vercel como *Site URL* y *Redirect URL*.

Luego: abrir la URL en el celular → Safari/Chrome → **"Agregar a inicio"**.

## Estructura

```
src/
  data/      plan.ts (rutinas), figs.ts (SVG), cues.ts (técnica)
  lib/       program.ts (semanas/progresión), supabase.ts, toast.ts
  state/     store.ts (estado offline-first), sync.ts (espejo nube)
  components/ TrainView, ExerciseCard, CardioTimer, ProgressView, InfoView, SettingsView, Login, Charts
supabase/schema.sql
```

> No reemplaza el consejo médico. Ante dolor de pecho, mareo o falta de aire, frená y consultá.
