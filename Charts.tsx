// Mini-gráficos en canvas (sin librerías), portados del prototipo.
import { useEffect, useRef } from "react";

function setupDpr(cv: HTMLCanvasElement) {
  const r = window.devicePixelRatio || 1;
  const w = cv.clientWidth;
  const h = cv.height;
  cv.width = w * r;
  cv.height = h * r;
  const ctx = cv.getContext("2d")!;
  ctx.scale(r, r);
  return { ctx, w, h };
}

function clearCanvas(cv: HTMLCanvasElement, msg: string) {
  const { ctx, w, h } = setupDpr(cv);
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#94a3b8";
  ctx.font = "14px -apple-system,sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(msg, w / 2, h / 2);
}

export function LineChart({ xs, ys, color = "#0f766e", empty }: { xs: number[]; ys: number[]; color?: string; empty: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    if (xs.length === 0) {
      clearCanvas(cv, empty);
      return;
    }
    const { ctx, w, h } = setupDpr(cv);
    ctx.clearRect(0, 0, w, h);
    const pad = { l: 40, r: 14, t: 14, b: 24 };
    const minY = Math.min(...ys) * 0.95;
    const maxY = Math.max(...ys) * 1.05 || 1;
    const X = (i: number) => pad.l + (xs.length <= 1 ? 0 : ((w - pad.l - pad.r) * i) / (xs.length - 1));
    const Y = (v: number) => h - pad.b - ((h - pad.t - pad.b) * (v - minY)) / (maxY - minY || 1);
    ctx.strokeStyle = "#eef2f7";
    ctx.fillStyle = "#94a3b8";
    ctx.font = "11px -apple-system,sans-serif";
    ctx.textAlign = "right";
    for (let g = 0; g <= 3; g++) {
      const v = minY + ((maxY - minY) * g) / 3;
      const y = Y(v);
      ctx.beginPath();
      ctx.moveTo(pad.l, y);
      ctx.lineTo(w - pad.r, y);
      ctx.stroke();
      ctx.fillText(String(Math.round(v)), pad.l - 5, y + 4);
    }
    ctx.beginPath();
    xs.forEach((_, i) => {
      const px = X(i);
      const py = Y(ys[i]);
      i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
    });
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.lineJoin = "round";
    ctx.stroke();
    xs.forEach((_, i) => {
      ctx.beginPath();
      ctx.arc(X(i), Y(ys[i]), 4, 0, 7);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.arc(X(i), Y(ys[i]), 1.8, 0, 7);
      ctx.fill();
    });
  }, [xs, ys, color, empty]);
  return <canvas ref={ref} height={180} />;
}

export function BarChart({ xs, ys, color = "#ea580c", empty }: { xs: number[]; ys: number[]; color?: string; empty: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    if (xs.length === 0) {
      clearCanvas(cv, empty);
      return;
    }
    const { ctx, w, h } = setupDpr(cv);
    ctx.clearRect(0, 0, w, h);
    const pad = { l: 44, r: 10, t: 14, b: 24 };
    const maxY = Math.max(...ys) * 1.1 || 1;
    const bw = ((w - pad.l - pad.r) / xs.length) * 0.6;
    ctx.fillStyle = "#94a3b8";
    ctx.font = "11px -apple-system,sans-serif";
    ctx.textAlign = "right";
    for (let g = 0; g <= 3; g++) {
      const v = (maxY * g) / 3;
      const y = h - pad.b - ((h - pad.t - pad.b) * g) / 3;
      ctx.strokeStyle = "#eef2f7";
      ctx.beginPath();
      ctx.moveTo(pad.l, y);
      ctx.lineTo(w - pad.r, y);
      ctx.stroke();
      ctx.fillText(String(Math.round(v)), pad.l - 5, y + 4);
    }
    xs.forEach((x, i) => {
      const cx = pad.l + ((w - pad.l - pad.r) * (i + 0.5)) / xs.length;
      const bh = ((h - pad.t - pad.b) * ys[i]) / maxY;
      ctx.fillStyle = color;
      ctx.fillRect(cx - bw / 2, h - pad.b - bh, bw, bh);
      ctx.fillStyle = "#94a3b8";
      ctx.textAlign = "center";
      ctx.fillText("S" + x, cx, h - pad.b + 14);
    });
  }, [xs, ys, color, empty]);
  return <canvas ref={ref} height={180} />;
}
