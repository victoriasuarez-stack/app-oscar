"use client";

import { useLanguage } from "@/contexts/language-context";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Plus, Lightbulb, Dumbbell, Brain } from "lucide-react";
import {
  getTasks,
  saveAllTasks,
  toggleTask as storageToggleTask,
  type Task,
} from "@/lib/storage";

const categoryColors: Record<string, string> = {
  work: "#7B5AFF",
  health: "#00D4AA",
  wellness: "#4ECDC4",
  social: "#FFB347",
};

const dayKeys = ["week.mon", "week.tue", "week.wed", "week.thu", "week.fri", "week.sat", "week.sun"] as const;

function getWeekDates() {
  const now = new Date();
  const monday = new Date(now);
  const day = now.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  monday.setDate(now.getDate() + diff);

  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d;
  });
}

export default function WeekTab() {
  const { t } = useLanguage();
  const [weekDates] = useState(getWeekDates);
  const [selectedDay, setSelectedDay] = useState(() => {
    const today = new Date().getDay();
    return today === 0 ? 6 : today - 1;
  });
  const [tasks, setTasks] = useState<Record<string, Task[]>>({});
  const [newTask, setNewTask] = useState("");

  useEffect(() => {
    setTasks(getTasks());
  }, []);

  const saveTasks = (updated: Record<string, Task[]>) => {
    setTasks(updated);
    saveAllTasks(updated);
  };

  const dayKey = weekDates[selectedDay]?.toDateString() || "";
  const dayTasks = tasks[dayKey] || [];

  const addTask = () => {
    if (!newTask.trim()) return;
    const task: Task = {
      id: Date.now().toString(),
      name: newTask.trim(),
      hour: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      category: "wellness",
      done: false,
    };
    const updated = { ...tasks, [dayKey]: [...dayTasks, task] };
    saveTasks(updated);
    setNewTask("");
  };

  const toggleTask = (taskId: string) => {
    const date = weekDates[selectedDay];
    storageToggleTask(date, taskId);
    setTasks(getTasks()); // refresh from storage
  };

  const today = new Date().toDateString();

  const insightIcons = [Lightbulb, Dumbbell, Brain];
  const insightKeys = ["insight.meetings", "insight.exercise", "insight.meditation"] as const;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-5 pt-14 pb-4"
    >
      <h1 className="text-[24px] font-bold text-primary tracking-tight mb-6">
        {t("week.title")}
      </h1>

      {/* Day selector */}
      <div className="flex gap-1.5 mb-6 overflow-x-auto hide-scrollbar">
        {weekDates.map((date, i) => {
          const isToday = date.toDateString() === today;
          const isSelected = i === selectedDay;
          const hasTasks = (tasks[date.toDateString()] || []).length > 0;

          return (
            <motion.button
              key={i}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedDay(i)}
              className="flex flex-col items-center py-2.5 px-3 rounded-[14px] flex-shrink-0 min-w-[48px] transition-all duration-300"
              style={{
                background: isSelected
                  ? "linear-gradient(135deg, #7B5AFF, #00D4AA)"
                  : isToday
                  ? "rgba(123,90,255,0.1)"
                  : "transparent",
                border: isSelected ? "none" : isToday ? "1px solid rgba(123,90,255,0.2)" : "1px solid transparent",
              }}
            >
              <span
                className="text-[10px] font-semibold uppercase"
                style={{ color: isSelected ? "#FFFFFF" : "#D0CDD6" }}
              >
                {t(dayKeys[i])}
              </span>
              <span
                className="text-[16px] font-semibold mt-0.5"
                style={{ color: isSelected ? "white" : "#FFFFFF" }}
              >
                {date.getDate()}
              </span>
              {hasTasks && !isSelected && (
                <div className="w-1 h-1 rounded-full bg-violet mt-1" />
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Task list */}
      <div className="bg-card rounded-[20px] border border-line p-4 mb-5">
        {dayTasks.length === 0 ? (
          <p className="text-[13px] text-muted text-center py-6">
            {t("week.no_tasks")}
          </p>
        ) : (
          <div className="space-y-2.5">
            {dayTasks.map((task) => (
              <motion.div
                key={task.id}
                layout
                className="flex items-center gap-3"
              >
                <motion.button
                  whileTap={{ scale: 0.8 }}
                  onClick={() => toggleTask(task.id)}
                  className="w-[22px] h-[22px] rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all"
                  style={{
                    borderColor: task.done ? categoryColors[task.category] : "rgba(255,255,255,0.12)",
                    backgroundColor: task.done ? categoryColors[task.category] : "transparent",
                  }}
                >
                  {task.done && (
                    <motion.svg
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      width="10" height="8" viewBox="0 0 10 8"
                    >
                      <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" />
                    </motion.svg>
                  )}
                </motion.button>

                <div className="flex-1 min-w-0">
                  <p
                    className="text-[13px] font-medium transition-all"
                    style={{
                      color: task.done ? "#9490A0" : "#FFFFFF",
                      textDecoration: task.done ? "line-through" : "none",
                    }}
                  >
                    {task.name}
                  </p>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: categoryColors[task.category] }}
                  />
                  <span className="text-[11px] text-muted">{task.hour}</span>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Add task */}
        <div className="flex gap-2 mt-4 pt-3 border-t border-line">
          <input
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            placeholder={t("week.add_placeholder")}
            className="flex-1 bg-transparent text-[13px] text-primary placeholder:text-muted focus:outline-none"
          />
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={addTask}
            className="w-8 h-8 rounded-full flex items-center justify-center btn-gradient"
          >
            <Plus size={16} className="text-white" />
          </motion.button>
        </div>
      </div>

      {/* Insights */}
      <h3 className="text-[11px] font-semibold uppercase tracking-[2px] text-violet mb-3">
        {t("week.insights.title")}
      </h3>
      <div className="space-y-2.5">
        {insightKeys.map((key, i) => {
          const Icon = insightIcons[i];
          return (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-card rounded-[14px] px-4 py-3 flex items-start gap-3 border border-line"
            >
              <Icon size={16} className="text-violet/80 mt-0.5 flex-shrink-0" />
              <p className="text-[12px] text-secondary leading-relaxed">{t(key)}</p>
            </motion.div>
          );
        })}
      </div>

      <div className="h-4" />
    </motion.div>
  );
}
