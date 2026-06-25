import { useEffect, useRef, useState } from "react";
import { CARDIO, type DayDef } from "../data/plan";
import { isDeload, sessionKey } from "../lib/program";
import { useStore } from "../state/store";
import { toast } from "../lib/toast";

interface Step {
  p: "warm" | "hard" | "easy" | "done";
  t: number;
  l: string;
}

function buildSeq(week: number): Step[] {
  const n = isDeload(week) ? 3 : 4;
  const seq: Step[] = [{ p: "warm", t: CARDIO.warm, l: "Calentamiento" }];
  for (let i = 0; i < n; i++) {
    seq.push({ p: "hard", t: CARDIO.hard, l: `Intervalo FUERTE ${i + 1}/${n}` });
    if (i < n - 1) seq.push({ p: "easy", t: CARDIO.easy, l: "Recuperá" });
  }
  seq.push({ p: "easy", t: CARDIO.cool, l: "Enfriamiento" });
  seq.push({ p: "done", t: 0, l: "¡Terminado! 🎉" });
  return seq;
}

function fmt(s: number) {
  const m = Math.floor(s / 60);
  const x = s % 60;
  return m + ":" + (x < 10 ? "0" : "") + x;
}

export function CardioTimer({ day, week }: { day: DayDef; week: number }) {
  const hrmax = useStore((s) => s.hrmax);
  const k = sessionKey(week, day.key);
  const done = useStore((s) => s.done[k]);
  const toggleDone = useStore((s) => s.toggleDone);

  const seq = buildSeq(week);
  const [step, setStep] = useState(0);
  const [left, setLeft] = useState(seq[0].t);
  const [running, setRunning] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const seqRef = useRef(seq);
  seqRef.current = seq;

  // reset cuando cambia la semana/día
  useEffect(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    setRunning(false);
    setStep(0);
    setLeft(buildSeq(week)[0].t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [week, day.key]);

  useEffect(() => () => { if (timerRef.current) clearInterval(timerRef.current); }, []);

  const z = {
    hardLo: Math.round(hrmax * 0.9),
    hardHi: Math.round(hrmax * 0.95),
    easy: Math.round(hrmax * 0.7),
  };
  const isDe = isDeload(week);
  const intervals = isDe ? 3 : 4;
  const cur = seq[step];

  const tick = () => {
    setLeft((prevLeft) => {
      if (prevLeft > 1) return prevLeft - 1;
      // cambio de fase
      try {
        navigator.vibrate && navigator.vibrate(400);
      } catch { /* ignore */ }
      setStep((prevStep) => {
        const nextStep = prevStep + 1;
        const lastIdx = seqRef.current.length - 1;
        if (nextStep >= lastIdx) {
          if (timerRef.current) clearInterval(timerRef.current);
          setRunning(false);
          setLeft(0);
          return lastIdx;
        }
        setLeft(seqRef.current[nextStep].t);
        return nextStep;
      });
      return 0;
    });
  };

  const onStart = () => {
    if (cur.p === "done") return;
    if (running) {
      if (timerRef.current) clearInterval(timerRef.current);
      setRunning(false);
      return;
    }
    setRunning(true);
    timerRef.current = setInterval(tick, 1000);
  };

  const onReset = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setRunning(false);
    setStep(0);
    setLeft(seq[0].t);
  };

  return (
    <div className="card cardio-card">
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 40 }}>{day.machine === "bici" ? "🚲" : "🏃"}</div>
        <h2 style={{ margin: "4px 0" }}>Cardio 4×4 — {day.machine === "bici" ? "Bici fija" : "Cinta"}</h2>
        <p style={{ color: "var(--muted)", margin: 0 }}>Sube tu VO₂max, el mejor predictor de vivir más y mejor.</p>
      </div>
      {isDe && (
        <div className="install-banner">
          🌙 Semana de descarga: hacé <b>3 intervalos</b> en vez de 4, o bajá un poco la intensidad.
        </div>
      )}
      <div className="hr-box">
        <div className="b">
          <div className="v">{z.hardLo}-{z.hardHi}</div>
          <div className="l">lpm en el esfuerzo (90-95%)</div>
        </div>
        <div className="b">
          <div className="v">~{z.easy}</div>
          <div className="l">lpm en recuperación</div>
        </div>
      </div>
      <div className="interval easy">
        <div className="ic">🔥</div>
        <div className="tx"><b>Calentamiento — 10 min</b><div className="s">Suave, que el cuerpo entre en calor</div></div>
      </div>
      <div className="interval hard">
        <div className="ic">💨</div>
        <div className="tx">
          <b>{intervals} × (4 min FUERTE)</b>
          <div className="s">
            Esfuerzo 7-8/10 (Borg 15-17). "Duro pero lo aguanto los 4 min".{" "}
            {day.machine === "bici" ? "Subí resistencia + cadencia" : "Subí la pendiente, caminata bien rápida"}
          </div>
        </div>
      </div>
      <div className="interval easy">
        <div className="ic">😮‍💨</div>
        <div className="tx"><b>3 min suave entre cada uno</b><div className="s">Recuperá hasta poder hablar</div></div>
      </div>
      <div className="interval easy">
        <div className="ic">🧊</div>
        <div className="tx"><b>Enfriamiento — 5 min</b><div className="s">Bajá despacio</div></div>
      </div>

      <div className={"timer-phase phase-" + cur.p}>{step === 0 && !running ? "Listo para empezar" : cur.l}</div>
      <div className="timer-display">{cur.p === "done" ? "✓" : fmt(left)}</div>
      <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
        <button className="btn btn-teal" style={{ flex: 2 }} onClick={onStart}>
          {cur.p === "done" ? "✓ Listo" : running ? "⏸️ Pausar" : step === 0 ? "▶️ Iniciar guía" : "▶️ Continuar"}
        </button>
        <button className="btn btn-ghost" style={{ flex: 1 }} onClick={onReset}>↺</button>
      </div>
      <button
        className="btn btn-ghost"
        style={{ width: "100%", marginTop: 10 }}
        onClick={() => {
          toggleDone(k);
          toast(!done ? "¡Cardio registrado! 🎉" : "Desmarcado");
        }}
      >
        {done ? "✓ Cardio hecho" : "Marcar cardio como hecho"}
      </button>
      <div className="cue" style={{ marginTop: 14 }}>
        ⚠️ <b>Seguridad:</b> Frená YA si sentís dolor o presión en el pecho, mareo, falta de aire desproporcionada o
        palpitaciones. Llevá agua. Tenés apto médico: respetá las señales de tu cuerpo.
      </div>
    </div>
  );
}
