// Capa de sincronización: espejo en la nube del estado local (last-write-wins).
// Documento JSONB por usuario en la tabla `workout_state`.
import { create } from "zustand";
import { supabase, supabaseEnabled } from "../lib/supabase";
import { snapshot, useStore, type AppState } from "./store";
import type { Session, User } from "@supabase/supabase-js";

export type SyncStatus = "off" | "offline" | "syncing" | "ok";

interface SyncState {
  status: SyncStatus;
  lastSynced: number | null;
  user: User | null;
  ready: boolean; // auth resuelto
}
export const useSync = create<SyncState>(() => ({
  status: supabaseEnabled ? "syncing" : "off",
  lastSynced: null,
  user: null,
  ready: !supabaseEnabled,
}));

const TABLE = "workout_state";
let pushTimer: ReturnType<typeof setTimeout> | null = null;
let pulledOnce = false;

function setStatus(status: SyncStatus) {
  useSync.setState({ status });
}

async function pull(userId: string) {
  if (!supabase) return;
  const { data, error } = await supabase
    .from(TABLE)
    .select("data, updated_at")
    .eq("user_id", userId)
    .maybeSingle();
  if (error) {
    setStatus("offline");
    return;
  }
  const remote = data?.data as AppState | undefined;
  const local = snapshot(useStore.getState());
  if (remote && (remote.updatedAt ?? 0) > (local.updatedAt ?? 0)) {
    // la nube tiene datos más nuevos (otro dispositivo) -> adoptarlos
    useStore.getState().replaceState(remote);
  } else if ((local.updatedAt ?? 0) > 0) {
    // lo local es más nuevo -> empujar
    await push(userId, true);
  }
  pulledOnce = true;
  useSync.setState({ status: "ok", lastSynced: Date.now() });
}

async function push(userId: string, immediate = false) {
  if (!supabase) return;
  const doPush = async () => {
    const data = snapshot(useStore.getState());
    setStatus("syncing");
    const { error } = await supabase!
      .from(TABLE)
      .upsert({ user_id: userId, data, updated_at: new Date().toISOString() });
    if (error) {
      setStatus("offline");
    } else {
      useSync.setState({ status: "ok", lastSynced: Date.now() });
    }
  };
  if (immediate) return doPush();
  if (pushTimer) clearTimeout(pushTimer);
  pushTimer = setTimeout(doPush, 1500); // debounce
}

/** Inicializa auth + sync. Llamar una vez al arrancar la app. */
export function initSync() {
  if (!supabaseEnabled || !supabase) {
    useSync.setState({ ready: true, status: "off" });
    return;
  }

  const onSession = (session: Session | null) => {
    const user = session?.user ?? null;
    useSync.setState({ user, ready: true });
    if (user) {
      pulledOnce = false;
      pull(user.id);
    } else {
      setStatus("syncing");
    }
  };

  supabase.auth.getSession().then(({ data }) => onSession(data.session));
  supabase.auth.onAuthStateChange((_e, session) => onSession(session));

  // empujar cambios locales (debounced)
  useStore.subscribe((state, prev) => {
    if (state.updatedAt === prev.updatedAt) return;
    const user = useSync.getState().user;
    if (user && pulledOnce) push(user.id);
  });

  // al recuperar conexión, re-sincronizar
  window.addEventListener("online", () => {
    const user = useSync.getState().user;
    if (user) pull(user.id);
  });
  window.addEventListener("offline", () => setStatus("offline"));
}

export async function signInWithEmail(email: string): Promise<string | null> {
  if (!supabase) return "Sync no configurado";
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: { emailRedirectTo: window.location.origin },
  });
  return error ? error.message : null;
}

export async function signOut() {
  if (supabase) await supabase.auth.signOut();
}
