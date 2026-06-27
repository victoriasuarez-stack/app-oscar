"use client";

import { useLanguage } from "@/contexts/language-context";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { ChevronLeft } from "lucide-react";
import {
  saveEmotion,
  getEmotionsByDate,
  type EmotionEntry,
  type ZoneKey,
} from "@/lib/storage";

const zones: { key: ZoneKey; color: string; gradient: string; emotions: string[] }[] = [
  {
    key: "very_pleasant",
    color: "#00D4AA",
    gradient: "linear-gradient(135deg, #00D4AA, #4ECDC4)",
    emotions: ["joy", "gratitude", "serenity", "hope", "pride", "inspiration", "love", "fun", "awe", "euphoria", "tenderness", "fullness"],
  },
  {
    key: "pleasant",
    color: "#7B5AFF",
    gradient: "linear-gradient(135deg, #7B5AFF, #A78BFA)",
    emotions: ["calm", "satisfaction", "curiosity", "confidence", "relief", "optimism", "connection", "sweet_nostalgia", "comfort", "enthusiasm"],
  },
  {
    key: "slightly_unpleasant",
    color: "#FFB347",
    gradient: "linear-gradient(135deg, #FFB347, #FF8C42)",
    emotions: ["boredom", "restlessness", "confusion", "impatience", "insecurity", "melancholy", "tiredness", "doubt", "discouragement", "bitter_nostalgia"],
  },
  {
    key: "unpleasant",
    color: "#FF6B6B",
    gradient: "linear-gradient(135deg, #FF6B6B, #E84545)",
    emotions: ["sadness", "anxiety", "frustration", "anger", "guilt", "shame", "loneliness", "fear", "jealousy", "helplessness", "resentment", "exhaustion"],
  },
];

const emotionData: Record<string, { emoji: string; bg: string }> = {
  // Very pleasant
  joy:         { emoji: "😊", bg: "#1A8C6E" },
  gratitude:   { emoji: "🙏", bg: "#2D7A5E" },
  serenity:    { emoji: "😌", bg: "#3A8B7A" },
  hope:        { emoji: "🌱", bg: "#2E9473" },
  pride:       { emoji: "💪", bg: "#1E7B6B" },
  inspiration: { emoji: "✨", bg: "#2A8F65" },
  love:        { emoji: "❤️", bg: "#1D856E" },
  fun:         { emoji: "🎉", bg: "#35906A" },
  awe:         { emoji: "🤩", bg: "#288768" },
  euphoria:    { emoji: "🥳", bg: "#1F9170" },
  tenderness:  { emoji: "🫶", bg: "#2B7E6C" },
  fullness:    { emoji: "😇", bg: "#329474" },
  // Pleasant
  calm:           { emoji: "🧘", bg: "#4A3D8F" },
  satisfaction:   { emoji: "😄", bg: "#5B4BA0" },
  curiosity:      { emoji: "🔍", bg: "#6352A8" },
  confidence:     { emoji: "😎", bg: "#5244A2" },
  relief:         { emoji: "😮‍💨", bg: "#4E3F96" },
  optimism:       { emoji: "🌈", bg: "#6A5AAE" },
  connection:     { emoji: "🤝", bg: "#574B9A" },
  sweet_nostalgia:{ emoji: "💭", bg: "#6050A5" },
  comfort:        { emoji: "☕", bg: "#4C429B" },
  enthusiasm:     { emoji: "🔥", bg: "#5E4EA3" },
  // Slightly unpleasant
  boredom:         { emoji: "😐", bg: "#8B6B2A" },
  restlessness:    { emoji: "😤", bg: "#9A7530" },
  confusion:       { emoji: "😕", bg: "#A07C35" },
  impatience:      { emoji: "⏳", bg: "#8E6E2E" },
  insecurity:      { emoji: "😟", bg: "#957228" },
  melancholy:      { emoji: "🥀", bg: "#7E6025" },
  tiredness:       { emoji: "😴", bg: "#876A2C" },
  doubt:           { emoji: "🤔", bg: "#937032" },
  discouragement:  { emoji: "😞", bg: "#7A5D23" },
  bitter_nostalgia:{ emoji: "🌧️", bg: "#A17E38" },
  // Unpleasant
  sadness:      { emoji: "😢", bg: "#4A5E8B" },
  anxiety:      { emoji: "😰", bg: "#8B3E3E" },
  frustration:  { emoji: "😠", bg: "#9B4040" },
  anger:        { emoji: "🤬", bg: "#A83535" },
  guilt:        { emoji: "😣", bg: "#7A4545" },
  shame:        { emoji: "😳", bg: "#8E3A50" },
  loneliness:   { emoji: "🫥", bg: "#5A5580" },
  fear:         { emoji: "😨", bg: "#6B4A7A" },
  jealousy:     { emoji: "💚", bg: "#4A7A5A" },
  helplessness: { emoji: "😶", bg: "#6A5565" },
  resentment:   { emoji: "😒", bg: "#8A4A4A" },
  exhaustion:   { emoji: "🪫", bg: "#5A5A6A" },
};

const feedbackKeys: Record<ZoneKey, string> = {
  very_pleasant: "feedback.very_pleasant",
  pleasant: "feedback.pleasant",
  slightly_unpleasant: "feedback.slightly_unpleasant",
  unpleasant: "feedback.unpleasant",
};

const intensitySizes = [24, 30, 36, 42, 48];

export default function FeelTab() {
  const { t } = useLanguage();
  const [step, setStep] = useState(1);
  const [selectedZone, setSelectedZone] = useState<ZoneKey | null>(null);
  const [selectedEmotion, setSelectedEmotion] = useState<string | null>(null);
  const [intensity, setIntensity] = useState(3);
  const [note, setNote] = useState("");
  const [todayEntries, setTodayEntries] = useState<EmotionEntry[]>([]);

  useEffect(() => {
    loadTodayEntries();
  }, []);

  const loadTodayEntries = () => {
    setTodayEntries(getEmotionsByDate());
  };

  const selectZone = (zone: ZoneKey) => {
    setSelectedZone(zone);
    setStep(2);
  };

  const selectEmotion = (emotion: string) => {
    setSelectedEmotion(emotion);
    setStep(3);
  };

  const register = () => {
    if (!selectedZone || !selectedEmotion) return;
    saveEmotion({
      zone: selectedZone,
      emotion: selectedEmotion,
      intensity,
      note,
    });
    setStep(4);
    loadTodayEntries();
  };

  const reset = () => {
    setStep(1);
    setSelectedZone(null);
    setSelectedEmotion(null);
    setIntensity(3);
    setNote("");
  };

  const getZoneData = (zone: ZoneKey) => zones.find((z) => z.key === zone);

  return (
    <div className="px-5 pt-14 pb-4 min-h-[calc(100vh-80px)]">
      <>
        {/* Step 1: Select zone */}
        {step === 1 && (
          <div>
            <h1 className="text-[22px] font-bold text-primary text-center mb-8 mt-4">
              {t("feel.title")}
            </h1>

            <div className="space-y-3 mb-8">
              {zones.map((zone, i) => (
                <motion.button
                  key={zone.key}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => selectZone(zone.key)}
                  className="w-full rounded-[16px] p-4 text-left border transition-all duration-300"
                  style={{
                    background: `linear-gradient(90deg, ${zone.color}30, ${zone.color}15)`,
                    borderColor: `${zone.color}66`,
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-3 h-3 rounded-full flex-shrink-0"
                      style={{
                        background: zone.gradient,
                        boxShadow: `0 0 8px ${zone.color}80`,
                      }}
                    />
                    <span className="text-[15px] font-semibold text-white">
                      {t(`feel.zone.${zone.key.replace(/-/g, "_")}`)}
                    </span>
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Today's history */}
            {todayEntries.length > 0 && (
              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-[2px] text-secondary mb-3">
                  {t("feel.history.title")}
                </h3>
                <div className="space-y-2">
                  {todayEntries.map((entry, i) => {
                    const zData = getZoneData(entry.zone);
                    return (
                      <div
                        key={i}
                        className="flex items-center gap-3 bg-card rounded-[14px] px-4 py-3 border border-line"
                      >
                        <div
                          className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                          style={{ backgroundColor: zData?.color || "#D0CDD6" }}
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-[13px] font-medium text-primary">
                            {emotionData[entry.emotion]?.emoji || ""} {t(`emotion.${entry.emotion}`)}
                          </p>
                          {entry.note && (
                            <p className="text-[11px] text-muted truncate">{entry.note}</p>
                          )}
                        </div>
                        <span className="text-[11px] text-muted flex-shrink-0">
                          {new Date(entry.time).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Step 2: Select specific emotion — Emoji Grid */}
        {step === 2 && (
          <div>
            <button
              onClick={reset}
              className="flex items-center gap-1 text-[13px] text-secondary mb-3"
            >
              <ChevronLeft size={16} />
              {t("common.back")}
            </button>
            <h2 className="text-[20px] font-bold text-primary text-center mb-6">
              {t("feel.step2.title")}
            </h2>

            <div className="grid grid-cols-4 gap-2.5">
              {zones.find(z => z.key === selectedZone)?.emotions.map((emotion) => {
                const isSelected = selectedEmotion === emotion;
                const ed = emotionData[emotion];
                return (
                  <motion.button
                    key={emotion}
                    whileTap={{ scale: 0.92 }}
                    onClick={() => selectEmotion(emotion)}
                    className="flex flex-col items-center justify-center gap-1 rounded-[16px] aspect-square transition-all duration-300"
                    style={{
                      background: ed?.bg || "#333",
                      border: isSelected ? "2px solid #FFFFFF" : "2px solid transparent",
                      transform: isSelected ? "scale(1.05)" : "scale(1)",
                    }}
                  >
                    <span className="text-[32px] leading-none drop-shadow-sm">
                      {ed?.emoji || "😶"}
                    </span>
                    <span className="text-[10px] font-semibold text-white leading-tight text-center px-1 mt-0.5">
                      {t(`emotion.${emotion}`)}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 3: Intensity + Note */}
        {step === 3 && (
          <div>
            <button
              onClick={() => setStep(2)}
              className="flex items-center gap-1 text-[13px] text-secondary mb-3"
            >
              <ChevronLeft size={16} />
              {t("common.back")}
            </button>
            <h2 className="text-[20px] font-bold text-primary text-center mb-6">
              {t("feel.step3.title")}
            </h2>

            {/* Selected emotion pill */}
            <div className="flex justify-center mb-6">
              <span
                className="px-5 py-2.5 rounded-pill text-[13px] font-semibold text-white"
                style={{ background: getZoneData(selectedZone!)?.gradient }}
              >
                {emotionData[selectedEmotion || ""]?.emoji || ""} {t(`emotion.${selectedEmotion}`)}
              </span>
            </div>

            {/* Intensity selector — Growing circles */}
            <div className="mb-6">
              <p className="text-[13px] text-secondary text-center mb-4">{t("feel.intensity")}</p>
              <div className="flex justify-center items-end gap-3">
                {[1, 2, 3, 4, 5].map((n) => {
                  const zoneData = getZoneData(selectedZone!);
                  const size = intensitySizes[n - 1];
                  return (
                    <motion.button
                      key={n}
                      whileTap={{ scale: 0.85 }}
                      onClick={() => setIntensity(n)}
                      className="rounded-full flex items-center justify-center font-semibold transition-all duration-300"
                      style={{
                        width: size,
                        height: size,
                        fontSize: Math.max(10, size * 0.3),
                        background: n <= intensity ? zoneData?.gradient : "rgba(255,255,255,0.06)",
                        color: n <= intensity ? "white" : "#9490A0",
                      }}
                    >
                      {n}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Note */}
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={t("feel.step3.note")}
              className="w-full h-[100px] rounded-[14px] bg-input border border-line p-4 text-[13px] text-primary placeholder:text-muted resize-none focus:outline-none focus:border-violet transition-colors mb-5 input-glow"
            />

            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={register}
              className="w-full py-3.5 rounded-[14px] text-white text-[14px] font-semibold btn-gradient"
            >
              {t("feel.step3.register")}
            </motion.button>
          </div>
        )}

        {/* Step 4: Feedback */}
        {step === 4 && (
          <div className="flex flex-col items-center justify-center min-h-[60vh]">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="w-16 h-16 rounded-full flex items-center justify-center mb-5"
              style={{ background: `${getZoneData(selectedZone!)?.color}20` }}
            >
              <div
                className="w-6 h-6 rounded-full"
                style={{ background: getZoneData(selectedZone!)?.gradient }}
              />
            </motion.div>

            <p className="text-[16px] font-medium text-primary text-center max-w-[280px] leading-relaxed mb-8">
              {t(feedbackKeys[selectedZone!])}
            </p>

            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={reset}
              className="px-6 py-3 rounded-[14px] bg-card border border-line text-[14px] font-medium text-primary"
            >
              {t("feel.step4.back")}
            </motion.button>
          </div>
        )}
      </>
    </div>
  );
}
