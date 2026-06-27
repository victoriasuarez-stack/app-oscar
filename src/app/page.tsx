"use client";

import { useState } from "react";
import { LanguageProvider } from "@/contexts/language-context";
import BottomNav, { TabKey } from "@/components/bottom-nav";
import HomeTab from "@/components/home/home-tab";
import BreatheTab from "@/components/breathing/breathe-tab";
import FeelTab from "@/components/emotion/feel-tab";
import WeekTab from "@/components/weekly/week-tab";
import VentTab from "@/components/chat/vent-tab";

export default function App() {
  const [activeTab, setActiveTab] = useState<TabKey>("home");

  return (
    <LanguageProvider>
      <div className="min-h-[100dvh] bg-deep">
        {/* Navigation — bottom bar on mobile, sidebar on desktop */}
        <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Content area */}
        <div className="md:ml-[220px]">
          <div
            className={`
              mx-auto max-w-[420px]
              md:max-w-[720px] md:mx-0
              ${activeTab === "vent" ? "" : "pb-20 md:pb-0"}
            `}
          >
            {activeTab === "home" && <HomeTab onNavigate={setActiveTab} />}
            {activeTab === "breathe" && <BreatheTab />}
            {activeTab === "feel" && <FeelTab />}
            {activeTab === "week" && <WeekTab />}
            {activeTab === "vent" && <VentTab />}
          </div>
        </div>
      </div>
    </LanguageProvider>
  );
}
