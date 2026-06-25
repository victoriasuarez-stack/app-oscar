import { useEffect, useState } from "react";
import { TOTAL_WEEKS } from "./data/plan";
import { blockOf, clampWeek, currentWeekNum, isDeload, todayDayIdx, weekDates } from "./lib/program";
import { initSync, useSync } from "./state/sync";
import { supabaseEnabled } from "./lib/supabase";
import { useToast } from "./lib/toast";
import { TrainView } from "./components/TrainView";
import { ProgressView } from "./components/ProgressView";
import { InfoView } from "./components/InfoView";
import { SettingsView } from "./components/SettingsView";
import { Login } from "./components/Login";

type View = "train" | "progress" | "info" | "settings";

const NAV: { id: View; ic: string; label: string }[] = [
  { id: "train", ic: "🏋️", label: "Entrenar" },
  { id: "progress", ic: "📈", label: "Progreso" },
  { id: "info", ic: "📖", label: "Guía" },
  { id: "settings", ic: "⚙️", label: "Ajustes" },
];

function SyncBadge() {
  const status = useSync((s) => s.status);
  if (status === "off") return null;
  const dot = status === "ok" ? "ok" : status === "offline" ? "off" : "";
  const text = status === "ok" ? "Sincronizado" : status === "offline" ? "Sin conexión" : "Sincronizando…";
  return (
    <div className="sync-badge">
      <span className={"sync-dot " + dot} /> {text}
    </div>
  );
}

export default function App() {
  const [view, setView] = useState<View>("train");
  const [week, setWeek] = useState(() => clampWeek(currentWeekNum()));
  const [dayIdx, setDayIdx] = useState(() => todayDayIdx());
  const ready = useSync((s) => s.ready);
  const user = useSync((s) => s.user);
  const toastState = useToast();

  useEffect(() => {
    initSync();
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  if (supabaseEnabled && !ready) {
    return (
      <div className="login-wrap">
        <div style={{ fontSize: 54 }}>💪</div>
        <p style={{ color: "var(--muted)" }}>Cargando…</p>
      </div>
    );
  }
  if (supabaseEnabled && !user) return <Login />;

  return (
    <>
      <header>
        <h1>💪 Mi Entrenamiento</h1>
        <div className="sub">
          {blockOf(week) === 1 ? "Bloque 1 · Fundación + Hipertrofia" : "Bloque 2 · Fuerza + Potencia"}
        </div>
        <div className="weekbar">
          <button onClick={() => setWeek((w) => clampWeek(w - 1))}>‹</button>
          <div className="wk">
            <div className="big">Semana {week} de {TOTAL_WEEKS}</div>
            <div className="small">{weekDates(week)}</div>
            <div style={{ marginTop: 5 }}>
              {isDeload(week) ? (
                <span className="pill deload">🌙 Semana de descarga</span>
              ) : (
                <span className="pill normal">Carga normal</span>
              )}
            </div>
          </div>
          <button onClick={() => setWeek((w) => clampWeek(w + 1))}>›</button>
        </div>
        <SyncBadge />
      </header>

      <div className="wrap">
        {view === "train" && <TrainView week={week} dayIdx={dayIdx} setDayIdx={setDayIdx} />}
        {view === "progress" && <ProgressView />}
        {view === "info" && <InfoView />}
        {view === "settings" && <SettingsView />}
      </div>

      <div className={"toast" + (toastState.show ? " show" : "")}>{toastState.msg}</div>

      <nav className="nav">
        {NAV.map((n) => (
          <button key={n.id} className={view === n.id ? "active" : ""} onClick={() => setView(n.id)}>
            <span className="ic">{n.ic}</span>
            {n.label}
          </button>
        ))}
      </nav>
    </>
  );
}
