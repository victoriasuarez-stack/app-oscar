// Store offline-first: fuente de verdad local (localStorage), con hook de sync.
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { ROUTINES, findExercise, type BlockKey } from "../data/plan";
import { isDeload, nextWeight, repRange, sessionKey } from "../lib/program";

export interface SetEntry {
  w: number;
  r: number;
  done: boolean;
}
export interface ExerciseLog {
  sets: SetEntry[];
}
/** log de una sesión: exId -> ExerciseLog */
export type SessionLog = Record<string, ExerciseLog>;

export interface AppState {
  hrmax: number;
  prog: number;
  inc: number;
  weights: Record<string, number>; // id -> peso actual sugerido
  log: Record<string, SessionLog>; // "week-day" -> log
  done: Record<string, boolean>; // "week-day" -> sesión terminada
  prs: Record<string, number>; // id -> mejor peso
  /** marca de última modificación local (para sync last-write-wins) */
  updatedAt: number;
}

export const DEFAULT_STATE: AppState = {
  hrmax: 159,
  prog: 2.5,
  inc: 2.5,
  weights: {},
  log: {},
  done: {},
  prs: {},
  updatedAt: 0,
};

interface Actions {
  /** peso de arranque/actual para un ejercicio (cachea el default) */
  startWeightFor: (id: string) => number;
  saveSet: (k: string, exId: string, setIdx: number, entry: SetEntry) => void;
  toggleDone: (k: string) => void;
  finishSession: (week: number, block: BlockKey, dayKey: string) => number; // devuelve # de PRs
  setSetting: (key: "hrmax" | "prog" | "inc", value: number) => void;
  replaceState: (s: Partial<AppState>) => void;
  reset: () => void;
}

export type Store = AppState & Actions;

function stamp(partial: Partial<AppState>): Partial<AppState> {
  return { ...partial, updatedAt: Date.now() };
}

export const useStore = create<Store>()(
  persist(
    (set, get) => ({
      ...DEFAULT_STATE,

      startWeightFor(id) {
        const s = get();
        if (s.weights[id] != null) return s.weights[id];
        const ex = findExercise(id);
        const start = ex ? ex.start : 0;
        set(stamp({ weights: { ...s.weights, [id]: start } }));
        return start;
      },

      saveSet(k, exId, setIdx, entry) {
        const s = get();
        const session = { ...(s.log[k] ?? {}) };
        const exLog: ExerciseLog = { sets: [...(session[exId]?.sets ?? [])] };
        exLog.sets[setIdx] = entry;
        session[exId] = exLog;
        set(stamp({ log: { ...s.log, [k]: session } }));
      },

      toggleDone(k) {
        const s = get();
        set(stamp({ done: { ...s.done, [k]: !s.done[k] } }));
      },

      finishSession(week, block, dayKey) {
        const s = get();
        const k = sessionKey(week, dayKey);
        const exs = ROUTINES[block];
        const weights = { ...s.weights };
        const prs = { ...s.prs };
        let prCount = 0;

        exs.forEach((ex) => {
          if (ex.bw || ex.iso) return;
          const exLog = s.log[k]?.[ex.id];
          if (!exLog || !exLog.sets) return;
          const rr = repRange(ex, week);
          const cur = weights[ex.id] ?? ex.start;
          const topReps = rr[1];
          const allTop =
            exLog.sets.length >= ex.sets &&
            exLog.sets.slice(0, ex.sets).every((x) => x && x.done && x.r >= topReps);
          const maxW = Math.max(...exLog.sets.map((x) => (x ? x.w || 0 : 0)), 0);
          if (maxW > (prs[ex.id] ?? 0)) {
            prs[ex.id] = maxW;
            prCount++;
          }
          if (allTop && !isDeload(week)) {
            weights[ex.id] = nextWeight(cur, s.prog, s.inc);
          }
        });

        set(stamp({ weights, prs, done: { ...s.done, [k]: true } }));
        return prCount;
      },

      setSetting(key, value) {
        set(stamp({ [key]: value } as Partial<AppState>));
      },

      replaceState(incoming) {
        set(stamp({ ...DEFAULT_STATE, ...incoming }));
      },

      reset() {
        set(stamp({ ...DEFAULT_STATE }));
      },
    }),
    {
      name: "entreno_v1",
      partialize: (s): AppState => ({
        hrmax: s.hrmax,
        prog: s.prog,
        inc: s.inc,
        weights: s.weights,
        log: s.log,
        done: s.done,
        prs: s.prs,
        updatedAt: s.updatedAt,
      }),
    }
  )
);

/** snapshot serializable del estado (para export/sync) */
export function snapshot(s: Store): AppState {
  return {
    hrmax: s.hrmax,
    prog: s.prog,
    inc: s.inc,
    weights: s.weights,
    log: s.log,
    done: s.done,
    prs: s.prs,
    updatedAt: s.updatedAt,
  };
}
