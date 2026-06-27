// ────────────────────────────────────────────────
// Wellness App — Centralised Storage Service
// Single point of access to all persisted data.
// Swap localStorage for a backend later by editing
// only the read() / write() helpers below.
// ────────────────────────────────────────────────

// ─── Types ───────────────────────────────────────

export type ZoneKey =
  | "very_pleasant"
  | "pleasant"
  | "slightly_unpleasant"
  | "unpleasant";

export interface BreathingSession {
  id: string;
  mode: string; // "box" | "478" | "energy" | "coherence"
  date: string; // ISO
  durationSec: number;
}

export interface Reflection {
  question: string;
  text: string;
  date: string; // ISO
}

export interface EmotionEntry {
  id: string;
  zone: ZoneKey;
  emotion: string;
  intensity: number;
  note: string;
  time: string; // ISO
}

export interface Task {
  id: string;
  name: string;
  hour: string;
  category: "work" | "health" | "wellness" | "social";
  done: boolean;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface Conversation {
  id: string;
  title: string;
  createdAt: string; // ISO
  messages: ChatMessage[];
}

interface StreakData {
  count: number;
  lastDate: string; // from Date.toDateString()
}

// ─── Storage Keys ────────────────────────────────

const KEYS = {
  streak: "wellness-streak",
  breathSessions: "wellness-breath-sessions",
  reflections: "wellness-reflections",
  emotions: "wellness-emotions",
  tasks: "wellness-tasks",
  conversations: "wellness-conversations",
  activeConversation: "wellness-active-conversation",
} as const;

// ─── Low-level helpers ───────────────────────────

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown): void {
  localStorage.setItem(key, JSON.stringify(value));
}

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

// ─── Streak ──────────────────────────────────────

/** Read the current streak count (does NOT mutate). */
export function getStreak(): number {
  const data = read<StreakData>(KEYS.streak, { count: 0, lastDate: "" });
  const today = new Date().toDateString();

  // If last activity was before yesterday the streak is broken.
  if (data.lastDate && data.lastDate !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    if (data.lastDate !== yesterday.toDateString()) {
      // Streak is broken — show 0 until next activity.
      return 0;
    }
  }
  return data.count;
}

/**
 * Call when the user performs a "significant action":
 *  – completes a breathing exercise
 *  – registers an emotion
 *  – completes a weekly task
 * Returns the new streak count.
 */
export function recordActivity(): number {
  const today = new Date().toDateString();
  const data = read<StreakData>(KEYS.streak, { count: 0, lastDate: "" });

  if (data.lastDate === today) return data.count; // already counted today

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);

  const newCount =
    data.lastDate === yesterday.toDateString() ? data.count + 1 : 1;

  write(KEYS.streak, { count: newCount, lastDate: today });
  return newCount;
}

// ─── Breathing Sessions ──────────────────────────

export function saveBreathingSession(
  mode: string,
  durationSec: number,
): BreathingSession {
  const session: BreathingSession = {
    id: generateId(),
    mode,
    date: new Date().toISOString(),
    durationSec,
  };
  const all = read<BreathingSession[]>(KEYS.breathSessions, []);
  all.push(session);
  write(KEYS.breathSessions, all);
  recordActivity();
  return session;
}

export function getBreathingSessions(): BreathingSession[] {
  return read<BreathingSession[]>(KEYS.breathSessions, []);
}

// ─── Reflections ─────────────────────────────────

export function saveReflection(question: string, text: string): Reflection {
  const entry: Reflection = {
    question,
    text,
    date: new Date().toISOString(),
  };
  const all = read<Reflection[]>(KEYS.reflections, []);
  all.push(entry);
  write(KEYS.reflections, all);
  return entry;
}

export function getReflections(): Reflection[] {
  return read<Reflection[]>(KEYS.reflections, []);
}

// ─── Emotions ────────────────────────────────────

export function saveEmotion(
  entry: Omit<EmotionEntry, "id" | "time">,
): EmotionEntry {
  const full: EmotionEntry = {
    ...entry,
    id: generateId(),
    time: new Date().toISOString(),
  };
  const all = read<EmotionEntry[]>(KEYS.emotions, []);
  all.push(full);
  write(KEYS.emotions, all);
  recordActivity();
  return full;
}

export function getEmotionsByDate(date?: Date): EmotionEntry[] {
  const all = read<EmotionEntry[]>(KEYS.emotions, []);
  const target = (date || new Date()).toDateString();
  return all.filter((e) => new Date(e.time).toDateString() === target);
}

export function getAllEmotions(): EmotionEntry[] {
  return read<EmotionEntry[]>(KEYS.emotions, []);
}

// ─── Tasks ───────────────────────────────────────

export function getTasks(): Record<string, Task[]> {
  return read<Record<string, Task[]>>(KEYS.tasks, {});
}

export function getTasksByDate(date: Date): Task[] {
  return getTasks()[date.toDateString()] || [];
}

export function saveAllTasks(tasks: Record<string, Task[]>): void {
  write(KEYS.tasks, tasks);
}

export function addTask(date: Date, task: Omit<Task, "id">): Task {
  const all = getTasks();
  const key = date.toDateString();
  const full: Task = { ...task, id: generateId() };
  all[key] = [...(all[key] || []), full];
  write(KEYS.tasks, all);
  return full;
}

export function toggleTask(date: Date, taskId: string): boolean {
  const all = getTasks();
  const key = date.toDateString();
  const tasks = all[key] || [];
  const task = tasks.find((t) => t.id === taskId);
  if (!task) return false;

  task.done = !task.done;
  write(KEYS.tasks, all);

  // Completing a task is a significant action
  if (task.done) recordActivity();
  return task.done;
}

// ─── Chat / Conversations ────────────────────────

const MAX_API_MESSAGES = 20;

export function getConversations(): Conversation[] {
  return read<Conversation[]>(KEYS.conversations, []);
}

export function getActiveConversationId(): string | null {
  return localStorage.getItem(KEYS.activeConversation) || null;
}

export function setActiveConversationId(id: string | null): void {
  if (id) localStorage.setItem(KEYS.activeConversation, id);
  else localStorage.removeItem(KEYS.activeConversation);
}

export function createConversation(
  initialAssistantMsg?: string,
): Conversation {
  const conv: Conversation = {
    id: generateId(),
    title: "",
    createdAt: new Date().toISOString(),
    messages: initialAssistantMsg
      ? [{ role: "assistant", content: initialAssistantMsg }]
      : [],
  };
  const all = getConversations();
  all.unshift(conv);
  write(KEYS.conversations, all);
  setActiveConversationId(conv.id);
  return conv;
}

export function getConversation(id: string): Conversation | null {
  return getConversations().find((c) => c.id === id) || null;
}

export function addChatMessage(
  conversationId: string,
  message: ChatMessage,
): void {
  const all = getConversations();
  const conv = all.find((c) => c.id === conversationId);
  if (!conv) return;

  conv.messages.push(message);

  // Auto-title from first user message
  if (!conv.title) {
    const firstUser = conv.messages.find((m) => m.role === "user");
    if (firstUser) conv.title = firstUser.content.slice(0, 50);
  }
  write(KEYS.conversations, all);
}

/** Trimmed message list for the API (last N messages). */
export function getMessagesForAPI(conversationId: string): ChatMessage[] {
  const conv = getConversation(conversationId);
  if (!conv) return [];
  return conv.messages.slice(-MAX_API_MESSAGES);
}

export function deleteConversation(id: string): void {
  const all = getConversations().filter((c) => c.id !== id);
  write(KEYS.conversations, all);
  if (getActiveConversationId() === id) setActiveConversationId(null);
}
