import { useState } from "react";
import type { Exercise } from "../data/plan";
import { fig } from "../data/figs";
import { cues } from "../data/cues";
import { nextWeight, repRange } from "../lib/program";
import { useStore } from "../state/store";

export function ExerciseCard({
  ex,
  week,
  sessionKey: k,
  defaultOpen,
  lastWeight,
}: {
  ex: Exercise;
  week: number;
  sessionKey: string;
  defaultOpen: boolean;
  lastWeight: number | null;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const startWeightFor = useStore((s) => s.startWeightFor);
  const saveSet = useStore((s) => s.saveSet);
  const sessionLog = useStore((s) => s.log[k]?.[ex.id]);
  const prog = useStore((s) => s.prog);
  const inc = useStore((s) => s.inc);

  const rr = repRange(ex, week);
  const isWeighted = !ex.bw && !ex.iso;
  const target = isWeighted ? startWeightFor(ex.id) : null;
  const topReps = rr[1];
  const repsStr = ex.iso ? `Mantener ${topReps}s` : `${rr[0]}${rr[1] !== rr[0] ? "-" + rr[1] : ""} reps`;
  const repTxt = ex.iso ? `${topReps} segundos` : `${rr[0]}${rr[1] !== rr[0] ? "-" + rr[1] : ""} reps`;

  const update = (setIdx: number, patch: Partial<{ w: number; r: number; done: boolean }>) => {
    const prev = sessionLog?.sets?.[setIdx] ?? { w: target ?? 0, r: 0, done: false };
    saveSet(k, ex.id, setIdx, { ...prev, ...patch });
  };

  const suggestion = () => {
    if (!isWeighted) {
      return (
        <div className="suggest">
          ⚡ <div>Cuando sea fácil, sumá <b>1 repetición</b> por serie o hacelo <b>más lento y controlado</b>.</div>
        </div>
      );
    }
    const cur = target ?? ex.start;
    const next = nextWeight(cur, prog, inc);
    return (
      <div className="suggest">
        📈
        <div>
          Si completás <b>todas las series</b> en el rango alto sin gran esfuerzo (te quedan 1-2 reps), la próxima vez
          subí a <span className="big">{cur} → {next} kg</span> (≈+{prog}%). Si te costó, repetí el mismo peso.
        </div>
      </div>
    );
  };

  return (
    <div className="card">
      <div className={"ex-head" + (open ? " open" : "")} onClick={() => setOpen((o) => !o)}>
        <div className="ex-fig" dangerouslySetInnerHTML={{ __html: fig(ex.id) }} />
        <div className="ex-meta">
          <div className="ex-name">{ex.name}</div>
          <div className="ex-tag">
            {ex.group} · {ex.sets} series · {repsStr}
            {ex.power ? " · ⚡rápido" : ""}
          </div>
          <div className="ex-target">
            Objetivo hoy: {target != null ? <b>{target} kg</b> : ex.bw ? "Peso corporal" : "—"}{" "}
            {target != null ? "× " + repTxt : ""}
          </div>
        </div>
        <div className="chev">›</div>
      </div>

      {open && (
        <div className="ex-body open">
          <div className="cue">
            <b>Cómo hacerlo bien</b>
            <ul>
              {cues(ex.id).map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </div>
          <div className="why">💡 <b>Por qué:</b> {ex.why}</div>
          <div className="sets-table">
            {Array.from({ length: ex.sets }).map((_, i) => {
              const sv = sessionLog?.sets?.[i];
              return (
                <div className="set-row" key={i}>
                  <div className="set-lbl">Serie {i + 1}</div>
                  {isWeighted && (
                    <div className="set-col">
                      <div className="cap">Kg</div>
                      <input
                        type="number"
                        inputMode="decimal"
                        defaultValue={sv?.w ?? (target ?? "")}
                        onChange={(e) => update(i, { w: parseFloat(e.target.value) || 0 })}
                      />
                    </div>
                  )}
                  <div className="set-col">
                    <div className="cap">{ex.iso ? "Seg" : "Reps"}</div>
                    <input
                      type="number"
                      inputMode="numeric"
                      placeholder={String(topReps)}
                      defaultValue={sv?.r ?? ""}
                      onChange={(e) => update(i, { r: parseFloat(e.target.value) || 0 })}
                    />
                  </div>
                  <div
                    className={"check" + (sv?.done ? " done" : "")}
                    onClick={() => update(i, { done: !sv?.done })}
                  >
                    ✓
                  </div>
                </div>
              );
            })}
          </div>
          {lastWeight != null && isWeighted && (
            <div className="why">Antes: {lastWeight || "-"} kg</div>
          )}
          {suggestion()}
        </div>
      )}
    </div>
  );
}
