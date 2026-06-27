"use client";

import { useLanguage } from "@/contexts/language-context";
import { motion } from "framer-motion";
import { useState, useRef, useEffect, useCallback } from "react";
import { ArrowUp, Plus } from "lucide-react";
import {
  getConversations,
  getActiveConversationId,
  createConversation,
  getConversation,
  addChatMessage,
  getMessagesForAPI,
  type ChatMessage,
  type Conversation,
} from "@/lib/storage";

const fallbackResponses: Record<string, string[]> = {
  es: [
    "Uf, qué garrón. Te re entiendo. Contame más, ¿qué fue lo que pasó exactamente?",
    "Es lógico que te joda eso. Cualquiera en tu lugar sentiría lo mismo. ¿Hace mucho que venís bancándote esto?",
    "Mirá, lo que sentís tiene todo el sentido del mundo. No es exagerado, es real. ¿Qué parte es la que más te pesa?",
    "Te escucho. A veces solo necesitamos que alguien nos diga 'sí, está difícil' sin minimizarnos. Y sí, está difícil. ¿Cómo venís durmiendo con todo esto?",
    "Che, eso es un montón. Bancarte todo eso no es fácil. ¿Pudiste hablar de esto con alguien más o lo venías guardando?",
    "Qué bronca, la verdad. ¿Sabés qué noto? Que a pesar de todo, estás acá buscando procesarlo. Eso ya dice mucho de vos.",
    "Te entiendo perfecto. A veces las cosas se acumulan y no hay forma linda de decirlo: es una mierda. ¿Qué es lo primero que cambiarías si pudieras?",
    "Mmm, ya veo. Eso pesa. ¿Hay algo de todo esto que sientas que está en tus manos cambiar, aunque sea chiquito?",
  ],
  en: [
    "Ugh, that's rough. I totally get it. Tell me more, what exactly happened?",
    "It makes total sense that you'd be upset about that. Anyone would feel the same. How long has this been going on?",
    "Look, what you're feeling makes perfect sense. It's not an overreaction, it's real. What part weighs on you the most?",
    "I hear you. Sometimes we just need someone to say 'yeah, that's hard' without minimizing it. And yeah, it's hard. How's your sleep been with all this?",
    "That's a lot to deal with. Handling all that isn't easy. Have you talked to anyone else about this or have you been keeping it in?",
    "That really sucks, honestly. You know what I notice? Despite everything, you're here trying to process it. That says a lot about you.",
    "I totally understand. Sometimes things pile up and there's no nice way to say it: it sucks. What's the first thing you'd change if you could?",
    "Hmm, I see. That's heavy. Is there anything in all of this that you feel is in your hands to change, even something small?",
  ],
};

export default function VentTab() {
  const { t, locale } = useLanguage();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const responseIdx = useRef(0);

  // Load or create a conversation on mount
  useEffect(() => {
    const activeId = getActiveConversationId();
    if (activeId) {
      const conv = getConversation(activeId);
      if (conv && conv.messages.length > 0) {
        setMessages(conv.messages);
        setConversationId(activeId);
        return;
      }
    }
    // Create fresh conversation with greeting
    const greeting = t("vent.initial");
    const conv = createConversation(greeting);
    setMessages(conv.messages);
    setConversationId(conv.id);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Scroll to bottom on new messages
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const startNewConversation = useCallback(() => {
    const greeting = t("vent.initial");
    const conv = createConversation(greeting);
    setMessages(conv.messages);
    setConversationId(conv.id);
    responseIdx.current = 0;
  }, [t]);

  const sendMessage = async () => {
    if (!input.trim() || isTyping || !conversationId) return;
    const userMsg = input.trim();
    setInput("");

    const userMessage: ChatMessage = { role: "user", content: userMsg };
    setMessages((prev) => [...prev, userMessage]);
    addChatMessage(conversationId, userMessage);
    setIsTyping(true);

    try {
      const apiMessages = getMessagesForAPI(conversationId);
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiMessages, locale }),
      });
      if (res.ok) {
        const data = await res.json();
        const assistantMsg: ChatMessage = { role: "assistant", content: data.reply };
        setMessages((prev) => [...prev, assistantMsg]);
        addChatMessage(conversationId, assistantMsg);
        setIsTyping(false);
        return;
      }
    } catch {
      // Fall through to fallback
    }

    setTimeout(() => {
      const responses = fallbackResponses[locale] || fallbackResponses.es;
      const reply = responses[responseIdx.current % responses.length];
      responseIdx.current++;
      const assistantMsg: ChatMessage = { role: "assistant", content: reply };
      setMessages((prev) => [...prev, assistantMsg]);
      addChatMessage(conversationId, assistantMsg);
      setIsTyping(false);
    }, 1200 + Math.random() * 800);
  };

  return (
    <div className="flex flex-col h-[calc(100dvh-72px)] md:h-[100dvh]">
      {/* Header */}
      <div className="px-5 pt-14 pb-3 flex items-start justify-between">
        <div>
          <h1 className="text-[22px] font-bold text-primary tracking-tight">
            {t("vent.title")}
          </h1>
          <p className="text-[12px] text-secondary mt-0.5">{t("vent.subtitle")}</p>
        </div>
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={startNewConversation}
          className="mt-1 p-2.5 rounded-[14px] bg-card border border-line"
          title={t("vent.new") || "Nueva conversación"}
        >
          <Plus size={16} className="text-secondary" />
        </motion.button>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 pb-3 hide-scrollbar">
        <div className="space-y-3 py-2">
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className="max-w-[82%] px-4 py-3 text-[13px] leading-relaxed"
                style={{
                  background:
                    msg.role === "user"
                      ? "linear-gradient(135deg, #7B5AFF, #00D4AA)"
                      : "#1A1A24",
                  color: msg.role === "user" ? "white" : "#FFFFFF",
                  borderRadius:
                    msg.role === "user"
                      ? "20px 20px 4px 20px"
                      : "20px 20px 20px 4px",
                  border:
                    msg.role === "assistant"
                      ? "1px solid rgba(255,255,255,0.10)"
                      : "none",
                }}
              >
                {msg.content}
              </div>
            </motion.div>
          ))}

          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-start"
            >
              <div
                className="rounded-[20px] rounded-bl-[4px] px-4 py-3 flex items-center gap-1.5"
                style={{
                  background: "#1A1A24",
                  border: "1px solid rgba(255,255,255,0.10)",
                }}
              >
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-2 h-2 rounded-full bg-secondary/70"
                    animate={{ y: [0, -4, 0], opacity: [0.7, 1, 0.7] }}
                    transition={{
                      duration: 0.7,
                      repeat: Infinity,
                      delay: i * 0.15,
                    }}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Input */}
      <div
        className="px-5 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2"
        style={{
          borderTop: "1px solid rgba(255,255,255,0.10)",
          background: "#050508",
        }}
      >
        <div className="flex items-center gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder={t("vent.placeholder")}
            className="flex-1 bg-input border border-line rounded-full px-4 py-2.5 text-[13px] text-primary placeholder:text-muted focus:outline-none focus:border-violet transition-colors input-glow"
          />
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={sendMessage}
            disabled={!input.trim() || isTyping}
            className="w-10 h-10 rounded-full flex items-center justify-center disabled:opacity-30 transition-opacity btn-gradient"
          >
            <ArrowUp size={18} className="text-white" />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
