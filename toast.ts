import { create } from "zustand";

interface ToastState {
  msg: string;
  show: boolean;
}
export const useToast = create<ToastState>(() => ({ msg: "", show: false }));

let timer: ReturnType<typeof setTimeout> | null = null;
export function toast(msg: string) {
  useToast.setState({ msg, show: true });
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => useToast.setState({ show: false }), 2200);
}
