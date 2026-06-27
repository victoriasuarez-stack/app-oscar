"use client";

import { useLanguage } from "@/contexts/language-context";
import { TabKey } from "@/components/bottom-nav";
import { motion } from "framer-motion";
import { Wind, Heart, CalendarDays, MessageCircle, Globe, Flame } from "lucide-react";
import { useState, useEffect } from "react";
import { getStreak } from "@/lib/storage";

function getGreetingKey(): "home.greeting.morning" | "home.greeting.afternoon" | "home.greeting.evening" {
  const h = new Date().getHours();
  if (h < 12) return "home.greeting.morning";
  if (h < 19) return "home.greeting.afternoon";
  return "home.greeting.evening";
}

const quickAccess = [
  { tab: "breathe" as TabKey, labelKey: "home.quick.breathe" as const, descKey: "home.quick.breathe.desc" as const, icon: Wind, gradient: "linear-gradient(135deg, #4ECDC4, #7B5AFF)" },
  { tab: "feel" as TabKey, labelKey: "home.quick.feel" as const, descKey: "home.quick.feel.desc" as const, icon: Heart, gradient: "linear-gradient(135deg, #FF6B6B, #FFB347)" },
  { tab: "week" as TabKey, labelKey: "home.quick.week" as const, descKey: "home.quick.week.desc" as const, icon: CalendarDays, gradient: "linear-gradient(135deg, #7B5AFF, #00D4AA)" },
  { tab: "vent" as TabKey, labelKey: "home.quick.vent" as const, descKey: "home.quick.vent.desc" as const, icon: MessageCircle, gradient: "linear-gradient(135deg, #FFB347, #FF6B6B)" },
];

interface HomeTabProps {
  onNavigate: (tab: TabKey) => void;
}

export default function HomeTab({ onNavigate }: HomeTabProps) {
  const { t, locale, setLocale } = useLanguage();
  const [streak, setStreak] = useState(0);
  const [tipIndex, setTipIndex] = useState(0);
  const [showLang, setShowLang] = useState(false);

  useEffect(() => {
    setStreak(getStreak());
    setTipIndex(new Date().getDate() % 7);
  }, []);

  const tipKeys = ["tip.1", "tip.2", "tip.3", "tip.4", "tip.5", "tip.6", "tip.7"] as const;

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.07 } },
  };
  const item = {
    hidden: { opacity: 0, y: 14 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" as const } },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="px-5 pt-14 pb-4 space-y-6"
    >
      {/* Header */}
      <motion.div variants={item} className="flex items-start justify-between">
        <div>
          <p className="text-[14px] text-secondary font-medium">{t(getGreetingKey())}</p>
          <h1 className="text-[32px] font-bold tracking-tight">
            <span className="gradient-text">Victoria</span>
          </h1>
        </div>
        <button
          onClick={() => setShowLang(!showLang)}
          className="mt-2 p-2.5 rounded-[14px] bg-card border border-line active:scale-95 transition-all"
        >
          <Globe size={18} className="text-secondary" />
        </button>
      </motion.div>

      {/* Language switcher */}
      {showLang && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="flex gap-2"
        >
          {(["es", "en"] as const).map((lang) => (
            <button
              key={lang}
              onClick={() => { setLocale(lang); setShowLang(false); }}
              className={`flex-1 py-2.5 rounded-[14px] text-[13px] font-semibold transition-all ${
                locale === lang
                  ? "btn-gradient text-white"
                  : "bg-card text-secondary border border-line"
              }`}
            >
              {lang === "es" ? "Español" : "English"}
            </button>
          ))}
        </motion.div>
      )}

      {/* Streak Hero Card */}
      <motion.div
        variants={item}
        className="relative overflow-hidden rounded-[20px] p-5"
        style={{
          background: "linear-gradient(135deg, rgba(123,90,255,0.15) 0%, rgba(0,212,170,0.1) 100%)",
          border: "1px solid rgba(123,90,255,0.2)",
        }}
      >
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-1.5">
            <Flame size={20} className="text-amber" />
            <span className="text-[32px] font-bold gradient-text">{streak} {t("home.streak")}</span>
            <span className="text-lg">{t("home.streak.fire")}</span>
          </div>
          <p className="text-[13px] text-secondary font-medium">{t("home.streak.message")}</p>
        </div>
        {/* Decorative orbs */}
        <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full" style={{ background: "radial-gradient(circle, rgba(123,90,255,0.12) 0%, transparent 70%)" }} />
        <div className="absolute -left-4 -bottom-10 w-24 h-24 rounded-full" style={{ background: "radial-gradient(circle, rgba(0,212,170,0.08) 0%, transparent 70%)" }} />
      </motion.div>

      {/* Quick Access Grid */}
      <motion.div variants={item} className="grid grid-cols-2 gap-3">
        {quickAccess.map((qa, i) => {
          const Icon = qa.icon;
          return (
            <motion.button
              key={qa.tab}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onNavigate(qa.tab)}
              className="bg-card rounded-[20px] p-4 text-left border border-line hover:border-line-hover transition-all duration-300"
            >
              <div
                className="w-10 h-10 rounded-[12px] flex items-center justify-center mb-3"
                style={{ background: qa.gradient }}
              >
                <Icon size={20} className="text-white" />
              </div>
              <h3 className="text-[14px] font-semibold text-primary">{t(qa.labelKey)}</h3>
              <p className="text-[12px] text-secondary mt-0.5 leading-snug">{t(qa.descKey)}</p>
            </motion.button>
          );
        })}
      </motion.div>

      {/* Tip of the Day */}
      <motion.div
        variants={item}
        className="rounded-[20px] p-4 bg-card border border-line relative overflow-hidden"
      >
        <div className="absolute left-0 top-0 bottom-0 w-[3px]" style={{ background: "linear-gradient(180deg, #7B5AFF, #00D4AA)" }} />
        <h3 className="text-[11px] font-semibold uppercase tracking-[2px] text-violet ml-2 mb-2">
          {t("home.tip.title")}
        </h3>
        <p className="text-[13px] text-secondary leading-relaxed ml-2">
          {t(tipKeys[tipIndex])}
        </p>
      </motion.div>

      <div className="h-4" />
    </motion.div>
  );
}
