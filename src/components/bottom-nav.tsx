"use client";

import { useLanguage } from "@/contexts/language-context";
import { motion } from "framer-motion";
import { Home, Wind, Heart, CalendarDays, MessageCircle } from "lucide-react";

const tabs = [
  { key: "home" as const, icon: Home, labelKey: "nav.home" as const },
  { key: "breathe" as const, icon: Wind, labelKey: "nav.breathe" as const },
  { key: "feel" as const, icon: Heart, labelKey: "nav.feel" as const },
  { key: "week" as const, icon: CalendarDays, labelKey: "nav.week" as const },
  { key: "vent" as const, icon: MessageCircle, labelKey: "nav.vent" as const },
];

export type TabKey = (typeof tabs)[number]["key"];

interface BottomNavProps {
  activeTab: TabKey;
  onTabChange: (tab: TabKey) => void;
}

export default function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const { t } = useLanguage();

  return (
    <>
      {/* ── Mobile: bottom bar ── */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50">
        <div className="mx-auto max-w-[420px]">
          <div
            className="flex items-center justify-around px-2 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
            style={{
              background: "rgba(17, 17, 24, 0.88)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              borderTop: "1px solid rgba(255,255,255,0.10)",
            }}
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.key;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.key}
                  onClick={() => onTabChange(tab.key)}
                  className="relative flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-colors"
                >
                  <motion.div
                    animate={{ scale: isActive ? 1 : 0.92 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  >
                    <Icon
                      size={22}
                      strokeWidth={isActive ? 2.2 : 1.5}
                      className="transition-colors duration-200"
                      style={{ color: isActive ? "#7B5AFF" : "#D0CDD6" }}
                    />
                  </motion.div>
                  <span
                    className="text-[10px] font-medium transition-colors duration-200"
                    style={{ color: isActive ? "#FFFFFF" : "#D0CDD6" }}
                  >
                    {t(tab.labelKey)}
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="nav-dot-mobile"
                      className="absolute -bottom-0.5 w-1 h-1 rounded-full"
                      style={{ background: "#7B5AFF" }}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* ── Desktop: left sidebar ── */}
      <nav
        className="hidden md:flex fixed top-0 left-0 bottom-0 w-[220px] z-50 flex-col"
        style={{
          background: "#111118",
          borderRight: "1px solid rgba(255,255,255,0.10)",
        }}
      >
        {/* Brand */}
        <div className="px-5 pt-8 pb-6">
          <h1 className="text-[20px] font-bold gradient-text leading-tight">Wellness</h1>
          <p className="text-[12px] mt-1" style={{ color: "#9490A0" }}>
            Bienestar integral
          </p>
        </div>

        {/* Nav items */}
        <div className="flex flex-col gap-1 px-3 flex-1">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.key;
            const Icon = tab.icon;
            return (
              <button
                key={tab.key}
                onClick={() => onTabChange(tab.key)}
                className="flex items-center gap-3 px-4 py-3 rounded-[14px] w-full text-left transition-all duration-200"
                style={{
                  background: isActive ? "rgba(123,90,255,0.12)" : "transparent",
                  border: isActive
                    ? "1px solid rgba(123,90,255,0.22)"
                    : "1px solid transparent",
                }}
              >
                <Icon
                  size={19}
                  strokeWidth={isActive ? 2.2 : 1.6}
                  className="flex-shrink-0 transition-colors duration-200"
                  style={{ color: isActive ? "#7B5AFF" : "#D0CDD6" }}
                />
                <span
                  className="text-[14px] font-medium flex-1 transition-colors duration-200"
                  style={{ color: isActive ? "#FFFFFF" : "#D0CDD6" }}
                >
                  {t(tab.labelKey)}
                </span>
                {isActive && (
                  <div
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ background: "#7B5AFF" }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Footer */}
        <div className="px-5 py-6">
          <p className="text-[13px] font-semibold" style={{ color: "#FFFFFF" }}>
            Victoria
          </p>
          <p className="text-[11px] mt-0.5" style={{ color: "#706D78" }}>
            Cuenta personal
          </p>
        </div>
      </nav>
    </>
  );
}
