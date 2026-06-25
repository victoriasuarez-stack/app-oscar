import { DAYS, ROUTINES } from "../data/plan";
import { isDeload, sessionKey } from "../lib/program";
import { useStore } from "../state/store";
import { toast } from "../lib/toast";
import { ExerciseCard } from "./ExerciseCard";
import { CardioTimer } from "./CardioTimer";

export function TrainView({
  week,
  dayIdx,
  setDayIdx,
}: {
  week: number;
  dayIdx: number;
  setDayIdx: (i: number) => void;
}) {
  const day = DAYS[dayIdx];
  const k = sessionKey(week, day.key);
  const done = useStore((s) => s.done[k]);
  const log = useStore((s) => s.log);
  const finishSession = useStore((s) => s.finishSession);

  // peso de la última vez que se hizo este ejercicio (semanas anteriores)
  const lastWeightOf = (id: string): number | null => {
    for (let ww = week - 1; ww >= 1; ww--) {
      const s = log[sessionKey(ww, day.key)];
      const set0 = s?.[id]?.sets?.[0];
      if (set0) return set0.w;
    }
    return null;
  };

  const onFinish = () => {
    if (!day.block) return;
    const prs = finishSession(week, day.block, day.key);
    toast(prs > 0 ? `🏆 ¡${prs} récord(s) nuevo(s)! Bien ahí` : "✅ Sesión guardada. ¡Crack!");
  };

  return (
    <>
      <div className="days">
        {DAYS.map((d, i) => (
          <button
            key={d.key}
            className={
              "daybtn " +
              (d.type === "cardio" ? "cardio" : d.type === "rest" ? "rest" : "") +
              (i === dayIdx ? " active" : "")
            }
            onClick={() => setDayIdx(i)}
          >
            <div className="d">{d.label.slice(0, 3)}</div>
            <div className="n">{d.name}</div>
          </button>
        ))}
      </div>

      <div>
        {day.type === "rest" && (
          <div className="card cardio-card" style={{ textAlign: "center" }}>
            <div style={{ fontSize: 54 }}>🛌</div>
            <h2 style={{ margin: "6px 0" }}>Día de descanso</h2>
            <p style={{ color: "var(--muted)" }}>
              El músculo crece cuando descansás, no en el gimnasio. Hoy: caminata suave, estiramientos o simplemente
              descansar.
            </p>
            <div className="cue" style={{ textAlign: "left" }}>
              💡 <b>Tip:</b> Una caminata tranquila de 20-30 min favorece la recuperación y mantiene las articulaciones
              lubricadas.
            </div>
          </div>
        )}

        {day.type === "cardio" && <CardioTimer day={day} week={week} />}

        {day.type === "strength" && day.block && (
          <>
            {done && <div className="done-banner">✅ ¡Sesión completada! Gran trabajo 💪</div>}
            {isDeload(week) && (
              <div className="install-banner">
                🌙 <b>Semana de descarga:</b> hacé el <b>mismo peso pero 1-2 series menos</b> y dejá 3-4 reps en reserva.
                Sirve para recuperar y volver más fuerte. No fuerces.
              </div>
            )}
            {ROUTINES[day.block].map((ex, idx) => (
              <ExerciseCard
                key={ex.id}
                ex={ex}
                week={week}
                sessionKey={k}
                defaultOpen={idx === 0 && !done}
                lastWeight={lastWeightOf(ex.id)}
              />
            ))}
            <button className="btn btn-teal" style={{ margin: "6px 0 20px" }} onClick={onFinish}>
              {done ? "✓ Sesión marcada como hecha" : "Marcar sesión como terminada"}
            </button>
          </>
        )}
      </div>
    </>
  );
}
