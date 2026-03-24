"use client";
// ─────────────────────────────────────────────────────────────────────────────
// FloatingAIButton.tsx — "Ask My AI" floating button + mock chat terminal
//
// Architecture:
//  • Circular FAB with pulse glow animation
//  • On click → slide-up terminal-style chat window
//  • Mock responses keyed from mockData.ts
//  • Typing indicator animation
//  • Scanline overlay for terminal aesthetic
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Zap } from "lucide-react";
import { ChatMessage, mockAIResponses } from "@/data/mockData";

// ── Typing indicator ──────────────────────────────────────────────────────────
function TypingIndicator() {
    return (
        <div className="flex items-center gap-1 py-1">
            {[0, 1, 2].map((i) => (
                <motion.span
                    key={i}
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: "#22d3ee" }}
                    animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.1, 0.8] }}
                    transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.2 }}
                />
            ))}
        </div>
    );
}

// ── Mock AI response resolver ─────────────────────────────────────────────────
function getMockResponse(input: string): string {
    const lower = input.toLowerCase();
    for (const [key, response] of Object.entries(mockAIResponses)) {
        if (lower.includes(key)) return response;
    }
    return mockAIResponses.default;
}

// ── Chat window ───────────────────────────────────────────────────────────────
function ChatWindow({ onClose }: { onClose: () => void }) {
    const [messages, setMessages] = useState<ChatMessage[]>([
        {
            role: "assistant",
            content: "Neural interface online. I'm a simulation of Nikit's thought patterns. Ask me anything about his work, skills, or research.",
        },
    ]);
    const [input, setInput] = useState("");
    const [typing, setTyping] = useState(false);
    const bottomRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to bottom on new message
    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, typing]);

    const sendMessage = useCallback(async () => {
        const trimmed = input.trim();
        if (!trimmed) return;

        // Add user message
        setMessages((prev) => [...prev, { role: "user", content: trimmed }]);
        setInput("");
        setTyping(true);

        // Simulate AI latency (800–1600ms)
        const delay = 800 + Math.random() * 800;
        await new Promise((r) => setTimeout(r, delay));

        setTyping(false);
        setMessages((prev) => [...prev, { role: "assistant", content: getMockResponse(trimmed) }]);
    }, [input]);

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    return (
        <motion.div
            className="glass-strong scanlines overflow-hidden flex flex-col"
            style={{
                width: "min(380px, calc(100vw - 32px))",
                height: "480px",
                border: "1px solid rgba(34,211,238,0.2)",
                borderRadius: "20px",
                boxShadow: "0 0 40px rgba(34,211,238,0.12), 0 0 80px rgba(34,211,238,0.05)",
            }}
            initial={{ opacity: 0, y: 24, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.92 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
        >
            {/* Header */}
            <div
                className="flex items-center justify-between px-4 py-3 shrink-0"
                style={{
                    background: "rgba(34,211,238,0.05)",
                    borderBottom: "1px solid rgba(34,211,238,0.12)",
                }}
            >
                <div className="flex items-center gap-2.5">
                    {/* Status dots */}
                    <div className="flex gap-1">
                        {["#ef4444", "#f59e0b", "#22d3ee"].map((c) => (
                            <span key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />
                        ))}
                    </div>
                    <span className="mono text-[11px] uppercase tracking-widest" style={{ color: "#22d3ee" }}>
                        ◉ ai.neural — active
                    </span>
                </div>
                <motion.button
                    onClick={onClose}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label="Close chat"
                >
                    <X size={14} color="rgba(148,163,184,0.6)" />
                </motion.button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3 chat-terminal panel-scroll">
                {messages.map((msg, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={msg.role === "user" ? "chat-bubble-user" : "chat-bubble-ai"}
                    >
                        {msg.role === "user" ? (
                            <div className="text-right">
                                <span
                                    className="inline-block px-3 py-2 rounded-xl text-xs"
                                    style={{ background: "rgba(34,211,238,0.1)", border: "1px solid rgba(34,211,238,0.2)", color: "#22d3ee" }}
                                >
                                    {msg.content}
                                </span>
                            </div>
                        ) : (
                            <div>
                                <div className="text-[10px] uppercase tracking-widest mb-1" style={{ color: "rgba(34,211,238,0.4)" }}>
                                    █ system.ai
                                </div>
                                <p className="text-xs leading-relaxed" style={{ color: "#94a3b8" }}>
                                    {msg.content}
                                </p>
                            </div>
                        )}
                    </motion.div>
                ))}

                {typing && (
                    <div>
                        <div className="text-[10px] uppercase tracking-widest mb-1" style={{ color: "rgba(34,211,238,0.4)" }}>
                            █ system.ai
                        </div>
                        <TypingIndicator />
                    </div>
                )}

                <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div
                className="px-4 py-3 shrink-0 flex items-center gap-2"
                style={{ borderTop: "1px solid rgba(34,211,238,0.1)" }}
            >
                <span className="mono text-xs" style={{ color: "rgba(34,211,238,0.4)" }}>›</span>
                <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Type a query..."
                    className="flex-1 bg-transparent outline-none text-xs mono"
                    style={{ color: "#22d3ee" }}
                    aria-label="Chat input"
                    autoFocus
                />
                <motion.button
                    onClick={sendMessage}
                    disabled={!input.trim()}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.88 }}
                    style={{ color: input.trim() ? "#22d3ee" : "rgba(34,211,238,0.25)" }}
                    aria-label="Send message"
                >
                    <Send size={14} />
                </motion.button>
            </div>
        </motion.div>
    );
}

// ── Public component ──────────────────────────────────────────────────────────
export default function FloatingAIButton() {
    const [open, setOpen] = useState(false);

    return (
        <div className="fixed bottom-8 right-6 z-overlay flex flex-col items-end gap-4">
            {/* Chat window */}
            <AnimatePresence>{open && <ChatWindow onClose={() => setOpen(false)} />}</AnimatePresence>

            {/* FAB */}
            <motion.button
                onClick={() => setOpen((v) => !v)}
                className="relative w-14 h-14 rounded-full flex items-center justify-center"
                style={{
                    background: "linear-gradient(135deg, rgba(34,211,238,0.2), rgba(168,85,247,0.15))",
                    border: "1.5px solid rgba(34,211,238,0.45)",
                    boxShadow: "0 0 24px rgba(34,211,238,0.3), 0 0 50px rgba(34,211,238,0.1)",
                }}
                whileHover={{
                    scale: 1.1,
                    boxShadow: "0 0 32px rgba(34,211,238,0.5), 0 0 70px rgba(34,211,238,0.2)",
                }}
                whileTap={{ scale: 0.92 }}
                aria-label="Open AI chat"
                aria-expanded={open}
            >
                {/* Pulse ring */}
                <motion.span
                    className="absolute inset-0 rounded-full"
                    style={{ border: "1.5px solid rgba(34,211,238,0.3)" }}
                    animate={{ scale: [1, 1.55], opacity: [0.5, 0] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
                />
                <motion.span
                    className="absolute inset-0 rounded-full"
                    style={{ border: "1.5px solid rgba(168,85,247,0.25)" }}
                    animate={{ scale: [1, 1.8], opacity: [0.4, 0] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
                />

                {/* Icon */}
                <AnimatePresence mode="wait">
                    {open ? (
                        <motion.div
                            key="close"
                            initial={{ rotate: -90, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={{ rotate: 90, opacity: 0 }}
                            transition={{ duration: 0.18 }}
                        >
                            <X size={20} color="#22d3ee" />
                        </motion.div>
                    ) : (
                        <motion.div
                            key="open"
                            initial={{ rotate: 90, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={{ rotate: -90, opacity: 0 }}
                            transition={{ duration: 0.18 }}
                        >
                            <Zap size={20} color="#22d3ee" fill="rgba(34,211,238,0.2)" />
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.button>

            {/* Label tooltip */}
            <AnimatePresence>
                {!open && (
                    <motion.div
                        className="absolute right-16 bottom-3 mono text-[10px] uppercase tracking-widest whitespace-nowrap py-1.5 px-3 rounded-full"
                        style={{
                            color: "#22d3ee",
                            background: "rgba(34,211,238,0.08)",
                            border: "1px solid rgba(34,211,238,0.2)",
                        }}
                        initial={{ opacity: 0, x: 8 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 8 }}
                        transition={{ delay: 1.5 }}
                    >
                        Ask My AI
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
