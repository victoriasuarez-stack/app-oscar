import { useRef, useState } from "react";
import { useStore, snapshot, DEFAULT_STATE, type AppState } from "../state/store";
import { useSync, signOut } from "../state/sync";
import { supabaseEnabled } from "../lib/supabase";
import { toast } from "../lib/toast";

export function SettingsView() {
  const hrmax = useStore((s) => s.hrmax);
  const prog = useStore((s) => s.prog);
  const inc = useStore((s) => s.inc);
  const setSetting = useStore((s) => s.setSetting);
  const replaceState = useStore((s) => s.replaceState);
  const reset = useStore((s) => s.reset);
  const user = useSync((s) => s.user);
  const fileRef = useRef<HTMLInputElement>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const onExport = () => {
    const data = snapshot(useStore.getState());
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "mi-entrenamiento-" + new Date().toISOString().slice(0, 10) + ".json";
    a.click();
    toast("Copia descargada 💾");
  };

  const onImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const rd = new FileReader();
    rd.onload = () => {
      try {
        const parsed = JSON.parse(String(rd.result)) as Partial<AppState>;
        replaceState({ ...DEFAULT_STATE, ...parsed });
        toast("Copia importada ✓");
      } catch {
        toast("Archivo inválido");
      }
    };
    rd.readAsText(f);
  };

  return (
    <>
      <div className="section-title">Datos y ajustes</div>

      {supabaseEnabled && (
        <div className="info-card">
          <h3>Cuenta y sincronización</h3>
          <p>
            Tu progreso se respalda en la nube{user ? <> con <b>{user.email}</b></> : ""}. Entrá con la misma cuenta en
            otro dispositivo para verlo.
          </p>
          {user && (
            <button className="btn btn-ghost" style={{ width: "100%" }} onClick={() => signOut()}>
              Cerrar sesión
            </button>
          )}
        </div>
      )}

      <div className="info-card">
        <h3>Frecuencia cardíaca</h3>
        <p>
          Ingresá la <b>FC máxima real</b> de la ergometría del apto médico. Si no la tenés, dejá la estimada.
        </p>
        <div className="num-edit">
          <label style={{ flex: "0 0 130px", fontWeight: 700 }}>FC máx (lpm)</label>
          <input type="number" inputMode="numeric" defaultValue={hrmax} onChange={(e) => setSetting("hrmax", +e.target.value || 159)} />
        </div>
        <div style={{ fontSize: 14, color: "var(--muted)" }}>Estimada para 70 años (Tanaka): <b>159 lpm</b></div>
      </div>

      <div className="info-card">
        <h3>Progresión semanal</h3>
        <p>Objetivo de subida cuando completás bien todas las series. Recomendado: <b>2,5%</b>.</p>
        <div className="num-edit">
          <label style={{ flex: "0 0 130px", fontWeight: 700 }}>% por semana</label>
          <input type="number" step="0.5" inputMode="decimal" defaultValue={prog} onChange={(e) => setSetting("prog", +e.target.value || 2.5)} />
        </div>
        <div className="num-edit">
          <label style={{ flex: "0 0 130px", fontWeight: 700 }}>Salto mínimo (kg)</label>
          <input type="number" step="0.25" inputMode="decimal" defaultValue={inc} onChange={(e) => setSetting("inc", +e.target.value || 2.5)} />
        </div>
        <div style={{ fontSize: 13, color: "var(--muted)" }}>
          El salto mínimo depende de tus discos (con discos de 1,25 kg por lado = 2,5 kg de salto).
        </div>
      </div>

      <div className="info-card">
        <h3>Copia de seguridad</h3>
        <p>Tu progreso se guarda en este dispositivo. Hacé una copia cada tanto por si borrás los datos del navegador.</p>
        <button className="btn btn-teal" onClick={onExport}>⬇️ Exportar mi progreso</button>
        <button className="btn btn-ghost" style={{ width: "100%", marginTop: 8 }} onClick={() => fileRef.current?.click()}>
          ⬆️ Importar copia
        </button>
        <input ref={fileRef} type="file" accept=".json" style={{ display: "none" }} onChange={onImport} />
        {!confirmReset ? (
          <button
            className="btn btn-ghost"
            style={{ width: "100%", marginTop: 8, color: "var(--red)", borderColor: "var(--red)" }}
            onClick={() => setConfirmReset(true)}
          >
            🗑️ Borrar todo y reiniciar
          </button>
        ) : (
          <div className="install-banner" style={{ background: "#fef2f2", borderColor: "#fecaca" }}>
            ¿Seguro? Se borrará todo tu progreso de este dispositivo.
            <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
              <button
                className="btn btn-ghost"
                style={{ flex: 1, color: "var(--red)", borderColor: "var(--red)" }}
                onClick={() => {
                  reset();
                  setConfirmReset(false);
                  toast("Datos reiniciados");
                }}
              >
                Sí, borrar
              </button>
              <button className="btn btn-ghost" style={{ flex: 1 }} onClick={() => setConfirmReset(false)}>
                Cancelar
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="info-card">
        <h3>Cómo instalarla en el teléfono / iPad</h3>
        <p>
          <b>iPhone / iPad (Safari):</b> tocá el botón <b>Compartir</b> (cuadrado con flecha hacia arriba) →{" "}
          <b>"Agregar a inicio"</b> → <b>Agregar</b>.
        </p>
        <p>
          <b>Android (Chrome):</b> menú <b>⋮</b> → <b>"Instalar app"</b> o <b>"Agregar a pantalla de inicio"</b>.
        </p>
        <p style={{ fontSize: 13, color: "var(--muted)" }}>
          Queda como un ícono más, se abre a pantalla completa y funciona sin internet.
        </p>
      </div>

      <div style={{ textAlign: "center", fontSize: 12, color: "var(--muted)", padding: "10px 0 20px" }}>
        Hecho con cariño para papá 💙<br />
        No reemplaza el consejo de tu médico. Ante dolor de pecho, mareo o falta de aire, frená y consultá.
      </div>
    </>
  );
}
