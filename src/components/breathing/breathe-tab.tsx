"use client";

import { useLanguage } from "@/contexts/language-context";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef, useCallback } from "react";
import BreathingFlower from "./breathing-flower";
import { Square, Waves, Zap, Activity, Flower2 } from "lucide-react";
import {
  saveBreathingSession,
  saveReflection as saveReflectionToStorage,
} from "@/lib/storage";

type Phase = "inhale" | "hold" | "exhale" | "hold2";

interface BreathingMode {
  id: string;
  nameKey: string;
  descKey: string;
  timingKey: string;
  icon: typeof Square;
  gradient: string;
  phases: { phase: Phase; duration: number }[];
}

const modes: BreathingMode[] = [
  {
    id: "box",
    nameKey: "breathe.box.name",
    descKey: "breathe.box.desc",
    timingKey: "breathe.box.timing",
    icon: Square,
    gradient: "linear-gradient(135deg, #4ECDC4, #7B5AFF)",
    phases: [
      { phase: "inhale", duration: 4 },
      { phase: "hold", duration: 4 },
      { phase: "exhale", duration: 4 },
      { phase: "hold2", duration: 4 },
    ],
  },
  {
    id: "478",
    nameKey: "breathe.478.name",
    descKey: "breathe.478.desc",
    timingKey: "breathe.478.timing",
    icon: Waves,
    gradient: "linear-gradient(135deg, #7B5AFF, #A78BFA)",
    phases: [
      { phase: "inhale", duration: 4 },
      { phase: "hold", duration: 7 },
      { phase: "exhale", duration: 8 },
    ],
  },
  {
    id: "energy",
    nameKey: "breathe.energy.name",
    descKey: "breathe.energy.desc",
    timingKey: "breathe.energy.timing",
    icon: Zap,
    gradient: "linear-gradient(135deg, #FFB347, #FF6B6B)",
    phases: [
      { phase: "inhale", duration: 2 },
      { phase: "exhale", duration: 2 },
    ],
  },
  {
    id: "coherence",
    nameKey: "breathe.coherence.name",
    descKey: "breathe.coherence.desc",
    timingKey: "breathe.coherence.timing",
    icon: Activity,
    gradient: "linear-gradient(135deg, #00D4AA, #4ECDC4)",
    phases: [
      { phase: "inhale", duration: 5 },
      { phase: "exhale", duration: 5 },
    ],
  },
];

const reflectionKeys = [
  "reflect.q1", "reflect.q2", "reflect.q3", "reflect.q4", "reflect.q5",
  "reflect.q6", "reflect.q7", "reflect.q8", "reflect.q9", "reflect.q10",
] as const;

export default function BreatheTab() {
  const { t } = useLanguage();
  const [activeMode, setActiveMode] = useState<BreathingMode | null>(null);
  const [showReflection, setShowReflection] = useState(false);
  const [reflectionIdx, setReflectionIdx] = useState(0);
  const [reflectionText, setReflectionText] = useState("");
  const [reflectionSaved, setReflectionSaved] = useState(false);

  const [phaseIndex, setPhaseIndex] = useState(0);
  const [countdown, setCountdown] = useState(0);
  const [flowerProgress, setFlowerProgress] = useState(0);
  const [cycleCount, setCycleCount] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const tickRef = useRef(0);
  const sessionStartRef = useRef<number>(0);

  useEffect(() => {
    setReflectionIdx(Math.floor(Math.random() * reflectionKeys.length));
  }, []);

  const startSession = useCallback((mode: BreathingMode) => {
    setActiveMode(mode);
    setPhaseIndex(0);
    setCycleCount(0);
    tickRef.current = 0;
    sessionStartRef.current = Date.now();
    const firstPhase = mode.phases[0];
    setCountdown(firstPhase.duration);
    setFlowerProgress(firstPhase.phase === "inhale" ? 0 : 1);
  }, []);

  useEffect(() => {
    if (!activeMode) return;

    intervalRef.current = setInterval(() => {
      tickRef.current += 0.05;
      const currentPhase = activeMode.phases[phaseIndex];
      const elapsed = tickRef.current;
      const remaining = Math.max(0, currentPhase.duration - elapsed);

      setCountdown(Math.ceil(remaining));

      const phaseFraction = elapsed / currentPhase.duration;
      if (currentPhase.phase === "inhale") {
        setFlowerProgress(Math.min(1, phaseFraction));
      } else if (currentPhase.phase === "exhale") {
        setFlowerProgress(Math.max(0, 1 - phaseFraction));
      }

      if (remaining <= 0) {
        tickRef.current = 0;
        const nextIdx = phaseIndex + 1;
        if (nextIdx >= activeMode.phases.length) {
          setPhaseIndex(0);
          setCycleCount((c) => c + 1);
          const next = activeMode.phases[0];
          setCountdown(next.duration);
        } else {
          setPhaseIndex(nextIdx);
          const next = activeMode.phases[nextIdx];
          setCountdown(next.duration);
        }
      }
    }, 50);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [activeMode, phaseIndex]);

  const stopSession = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (activeMode && sessionStartRef.current) {
      const durationSec = Math.round((Date.now() - sessionStartRef.current) / 1000);
      if (durationSec >= 5) {
        saveBreathingSession(activeMode.id, durationSec);
      }
    }
    setActiveMode(null);
    setPhaseIndex(0);
    tickRef.current = 0;
  };

  const getPhaseLabel = (phase: Phase) => {
    if (phase === "inhale") return t("breathe.inhale");
    if (phase === "exhale") return t("breathe.exhale");
    return t("breathe.hold");
  };

  const handleSaveReflection = () => {
    if (!reflectionText.trim()) return;
    saveReflectionToStorage(t(reflectionKeys[reflectionIdx]), reflectionText);
    setReflectionSaved(true);
    setTimeout(() => {
      setReflectionSaved(false);
      setReflectionText("");
      setShowReflection(false);
    }, 1500);
  };

  // Active breathing session
  if (activeMode) {
    const currentPhase = activeMode.phases[phaseIndex];
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] px-5"
      >
        <AnimatePresence mode="wait">
          <motion.p
            key={currentPhase.phase + phaseIndex}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="text-[18px] font-medium text-violet mb-8 tracking-wide"
          >
            {getPhaseLabel(currentPhase.phase)}
          </motion.p>
        </AnimatePresence>

        <BreathingFlower
          progress={flowerProgress}
          size={270}
          countdown={countdown}
        />

        <div className="mt-8 flex items-center gap-2 text-[13px] text-secondary">
          <span>{t("breathe.cycle")} {cycleCount + 1}</span>
        </div>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={stopSession}
          className="mt-10 px-8 py-3 rounded-[14px] text-[14px] font-medium text-secondary bg-card border border-line"
        >
          {t("breathe.finish")}
        </motion.button>
      </motion.div>
    );
  }

  // Reflection screen
  if (showReflection) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] px-6"
      >
        <Flower2 size={32} className="text-violet/80 mb-6" />
        <motion.p
          key={reflectionIdx}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-[20px] font-medium text-primary text-center leading-relaxed mb-8 max-w-[300px]"
        >
          {t(reflectionKeys[reflectionIdx])}
        </motion.p>

        <textarea
          value={reflectionText}
          onChange={(e) => setReflectionText(e.target.value)}
          placeholder={t("breathe.reflect.placeholder")}
          className="w-full max-w-[340px] h-[140px] rounded-[14px] bg-input border border-line p-4 text-[14px] text-primary resize-none focus:outline-none focus:border-violet transition-colors input-glow"
        />

        <div className="flex gap-3 mt-6">
          <button
            onClick={() => setReflectionIdx((reflectionIdx + 1) % reflectionKeys.length)}
            className="px-5 py-2.5 rounded-[14px] text-[13px] font-medium text-secondary bg-card border border-line"
          >
            {t("breathe.reflect.another")}
          </button>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleSaveReflection}
            className="px-6 py-2.5 rounded-[14px] text-[13px] font-semibold text-white btn-gradient"
          >
            {reflectionSaved ? t("breathe.reflect.saved") : t("breathe.reflect.save")}
          </motion.button>
        </div>

        <button
          onClick={() => setShowReflection(false)}
          className="mt-4 text-[12px] text-muted hover:text-secondary transition-colors"
        >
          ← {t("breathe.title")}
        </button>
      </motion.div>
    );
  }

  // Mode selection
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-5 pt-14 pb-4"
    >
      <h1 className="text-[24px] font-bold text-primary tracking-tight mb-6">
        {t("breathe.title")}
      </h1>

      <div className="space-y-3">
        {modes.map((mode, i) => {
          const Icon = mode.icon;
          return (
            <motion.button
              key={mode.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => startSession(mode)}
              className="w-full bg-card rounded-[20px] p-4 flex items-center gap-4 border border-line hover:border-line-hover transition-all duration-300 text-left"
            >
              <div
                className="w-11 h-11 rounded-[12px] flex items-center justify-center flex-shrink-0"
                style={{ background: mode.gradient }}
              >
                <Icon size={20} className="text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-[14px] font-semibold text-primary">{t(mode.nameKey)}</h3>
                <p className="text-[12px] text-secondary mt-0.5">{t(mode.descKey)}</p>
              </div>
              <span className="text-[11px] text-muted font-medium whitespace-nowrap">
                {t(mode.timingKey)}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Reflection Card */}
      <motion.button
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setShowReflection(true)}
        className="w-full mt-5 rounded-[20px] p-5 text-left relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, rgba(123,90,255,0.12) 0%, rgba(0,212,170,0.08) 100%)",
          border: "1px solid rgba(123,90,255,0.15)",
        }}
      >
        <div className="flex items-center gap-3">
          <Flower2 size={24} className="text-violet/80" />
          <div>
            <h3 className="text-[15px] font-semibold text-primary">{t("breathe.reflect.title")}</h3>
            <p className="text-[12px] text-secondary mt-0.5">{t("breathe.reflect.subtitle")}</p>
          </div>
        </div>
      </motion.button>

      <div className="h-4" />
    </motion.div>
  );
}
