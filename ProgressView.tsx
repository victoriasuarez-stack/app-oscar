import { useMemo, useState } from "react";
import { DAYS, TOTAL_WEEKS, allWeightedExercises } from "../data/plan";
import { sessionKey } from "../lib/program";
import { useStore } from "../state/store";
import { BarChart, LineChart } from "./Charts";

export function ProgressView() {
  const log = useStore((s) => s.log);
  const done = useStore((s) => s.done);
  const prs = useStore((s) => s.prs);
  const exercises = allWeightedExercises();
  const [exId, setExId] = useState(exercises[0]?.id ?? "");

  const stats = useMemo(() => {
    let sessions = 0;
    const weeksActive = new Set<string>();
    let vol = 0;
    for (const k in done) {
      if (done[k]) {
        sessions++;
        weeksActive.add(k.split("-")[0]);
      }
    }
    for (const k in log) {
      for (const id in log[k]) {
        (log[k][id].sets || []).forEach((s) => {
          if (s && s.done) vol += (s.w || 0) * (s.r || 0);
        });
      }
    }
    return { sessions, weeks: weeksActive.size, vol: Math.round(vol), prs: Object.keys(prs).length };
  }, [log, done, prs]);

  const weightSeries = useMemo(() => {
    const pts: { w: number; v: number }[] = [];
    for (let w = 1; w <= TOTAL_WEEKS; w++) {
      for (const d of DAYS) {
        const s = log[sessionKey(w, d.key)];
        const exLog = s?.[exId];
        if (exLog?.sets) {
          const mw = Math.max(...exLog.sets.map((x) => (x ? x.w || 0 : 0)), 0);
          if (mw > 0) pts.push({ w, v: mw });
        }
      }
    }
    return pts;
  }, [log, exId]);

  const volByWeek = useMemo(() => {
    const byWeek: Record<number, number> = {};
    for (const k in log) {
      const w = +k.split("-")[0];
      byWeek[w] = byWeek[w] || 0;
      for (const id in log[k]) {
        (log[k][id].sets || []).forEach((s) => {
          if (s && s.done) byWeek[w] += (s.w || 0) * (s.r || 0);
        });
      }
    }
    const ws = Object.keys(byWeek).map(Number).sort((a, b) => a - b);
    return { ws, ys: ws.map((w) => byWeek[w]) };
  }, [log]);

  const note = (() => {
    if (weightSeries.length === 0) return "";
    const first = weightSeries[0].v;
    const last = weightSeries[weightSeries.length - 1].v;
    const pct = first > 0 ? Math.round(((last - first) / first) * 100) : 0;
    return weightSeries.length > 1 ? `De ${first} kg a ${last} kg  (${pct >= 0 ? "+" : ""}${pct}%)` : `${last} kg`;
  })();

  return (
    <>
      <div className="section-title">Tu progreso</div>
      <div className="stat-grid">
        <div className="stat"><div className="v">{stats.sessions}</div><div className="l">Sesiones hechas</div></div>
        <div className="stat"><div className="v">{stats.weeks}</div><div className="l">Semanas activas</div></div>
        <div className="stat"><div className="v">{stats.vol.toLocaleString("es-AR")}</div><div className="l">Kg movidos (total)</div></div>
        <div className="stat"><div className="v">{stats.prs}</div><div className="l">Récords (PR)</div></div>
      </div>
      <div className="chart-card">
        <h3>Evolución de carga</h3>
        <select value={exId} onChange={(e) => setExId(e.target.value)}>
          {exercises.map((e) => (
            <option key={e.id} value={e.id}>{e.name}</option>
          ))}
        </select>
        <LineChart
          xs={weightSeries.map((p) => p.w)}
          ys={weightSeries.map((p) => p.v)}
          empty="Todavía no hay datos. ¡Registrá tu primera sesión!"
        />
        <div style={{ fontSize: 13, color: "var(--muted)", textAlign: "center" }}>{note}</div>
      </div>
      <div className="chart-card">
        <h3>Volumen semanal (kg)</h3>
        <BarChart xs={volByWeek.ws} ys={volByWeek.ys} empty="Sin datos aún" />
      </div>
    </>
  );
}
