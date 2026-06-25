import { useState } from "react";
import { signInWithEmail } from "../state/sync";

export function Login() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const submit = async () => {
    if (!email.trim()) return;
    setBusy(true);
    setErr(null);
    const error = await signInWithEmail(email.trim());
    setBusy(false);
    if (error) setErr(error);
    else setSent(true);
  };

  return (
    <div className="login-wrap">
      <div style={{ fontSize: 54 }}>💪</div>
      <div className="login-card">
        <h2>Mi Entrenamiento</h2>
        {sent ? (
          <p>
            Te enviamos un enlace a <b>{email}</b>. Abrilo desde este dispositivo para entrar.
            <br />
            <br />
            (Revisá también la carpeta de spam.)
          </p>
        ) : (
          <>
            <p>Ingresá tu email para entrar. Te mandamos un enlace mágico, sin contraseñas.</p>
            <input
              type="email"
              inputMode="email"
              placeholder="tu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && submit()}
            />
            <button className="btn btn-teal" disabled={busy} onClick={submit}>
              {busy ? "Enviando…" : "Enviar enlace"}
            </button>
            {err && <p style={{ color: "var(--red)" }}>{err}</p>}
          </>
        )}
      </div>
    </div>
  );
}
