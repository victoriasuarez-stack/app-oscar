// Lógica pura del programa: semanas, bloques, descargas y progresión de peso.
import {
  START,
  TOTAL_WEEKS,
  DELOAD_WEEKS,
  BLOCK2_START,
  type Exercise,
} from "../data/plan";

export function currentWeekNum(): number {
  const ms = Date.now() - START.getTime();
  return Math.floor(ms / (7 * 24 * 3600 * 1000)) + 1;
}

export function clampWeek(w: number): number {
  return Math.max(1, Math.min(TOTAL_WEEKS, w));
}

/** índice de día de hoy: lun=0 … dom=6 */
export function todayDayIdx(): number {
  const d = new Date().getDay();
  return d === 0 ? 6 : d - 1;
}

export function weekDates(w: number): string {
  const s = new Date(START.getTime() + (w - 1) * 7 * 24 * 3600 * 1000);
  const e = new Date(s.getTime() + 6 * 24 * 3600 * 1000);
  const f = (d: Date) => d.toLocaleDateString("es-AR", { day: "numeric", month: "short" });
  return f(s) + " – " + f(e);
}

export function isDeload(w: number): boolean {
  return DELOAD_WEEKS.includes(w);
}

export function blockOf(w: number): 1 | 2 {
  return w >= BLOCK2_START ? 2 : 1;
}

/** rango de reps del ejercicio según el bloque de la semana */
export function repRange(ex: Exercise, w: number): [number | string, number] {
  return blockOf(w) === 2 ? ex.repB2 : ex.repB1;
}

/** redondea al salto mínimo configurado (ej. 2,5 kg) */
export function roundInc(v: number, inc: number): number {
  return Math.round(v / inc) * inc;
}

/** próximo peso sugerido por progresión (~+prog%, mínimo +inc kg) */
export function nextWeight(cur: number, prog: number, inc: number): number {
  return Math.max(roundInc(cur * (1 + prog / 100), inc), cur + inc);
}

/** clave de sesión "semana-dia" */
export function sessionKey(w: number, dayKey: string): string {
  return w + "-" + dayKey;
}

export { TOTAL_WEEKS };
