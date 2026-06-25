-- ============================================================
--  Esquema Supabase para "Mi Entrenamiento"
--  Modelo offline-first: un documento JSONB por usuario,
--  last-write-wins. Pegá este SQL en el SQL Editor de Supabase.
-- ============================================================

create table if not exists public.workout_state (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.workout_state enable row level security;

-- Cada usuario solo ve y edita su propia fila.
drop policy if exists "own_select" on public.workout_state;
create policy "own_select" on public.workout_state
  for select using (auth.uid() = user_id);

drop policy if exists "own_insert" on public.workout_state;
create policy "own_insert" on public.workout_state
  for insert with check (auth.uid() = user_id);

drop policy if exists "own_update" on public.workout_state;
create policy "own_update" on public.workout_state
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Nota: para v1 usamos una cuenta compartida (papá e hija con el mismo
-- login por magic link), así ambos ven el mismo progreso.
