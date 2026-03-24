"use client";
// ─────────────────────────────────────────────────────────────────────────────
// NavigationOverlay.tsx — HUD-style top navigation bar + mobile bottom nav
//
// Desktop: thin top bar with node labels as clickable breadcrumbs
// Mobile:  bottom-anchored pill nav with icons
// Shows the active node with a coloured indicator.
// ─────────────────────────────────────────────────────────────────────────────

import { motion, AnimatePresence } from "framer-motion";
import { neuralNodes, SectionId } from "@/data/mockData";
import { useState } from "react";

interface NavigationOverlayProps {
    activeSection: SectionId | null;
    onNodeSelect: (id: SectionId) => void;
}

// Node icon map (emoji-free, CSS shapes via text)
const NODE_SYMBOLS: Record<SectionId, string> = {
    about: "◉",
    skills: "◈",
    projects: "◆",
    research: "◎",
    contact: "◌",
};

export default function NavigationOverlay({ activeSection, onNodeSelect }: NavigationOverlayProps) {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <>
            {/* ── Desktop top HUD ── */}
            <motion.nav
                className="fixed top-0 left-0 right-0 z-ui hidden md:flex items-center justify-between px-8 py-4"
                aria-label="Primary navigation"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
            >
                {/* Logo / brain label */}
                <div className="flex items-center gap-2.5">
                    <motion.div
                        className="mono text-xs uppercase tracking-[0.25em]"
                        style={{ color: "rgba(34,211,238,0.6)" }}
                        animate={{ opacity: [0.6, 1, 0.6] }}
                        transition={{ duration: 3, repeat: Infinity }}
                    >
                        ◉ neural.os
                    </motion.div>
                </div>

                {/* Node links */}
                <div className="flex items-center gap-1">
                    {neuralNodes.map((node) => {
                        const isActive = activeSection === node.id;
                        return (
                            <motion.button
                                key={node.id}
                                onClick={() => onNodeSelect(node.id)}
                                className="relative px-3 py-1.5 rounded-lg mono text-[11px] uppercase tracking-widest transition-colors"
                                style={{
                                    color: isActive ? node.color : "rgba(148,163,184,0.6)",
                                    background: isActive ? `${node.color}12` : "transparent",
                                }}
                                whileHover={{ color: node.color, background: `${node.color}0d` }}
                                whileTap={{ scale: 0.94 }}
                                aria-current={isActive ? "page" : undefined}
                            >
                                {NODE_SYMBOLS[node.id]} {node.id}
                                {/* Active underline */}
                                {isActive && (
                                    <motion.span
                                        className="absolute bottom-0 left-2 right-2 h-px"
                                        style={{ background: node.color }}
                                        layoutId="nav-indicator"
                                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                    />
                                )}
                            </motion.button>
                        );
                    })}
                </div>

                {/* Status badge */}
                <div className="flex items-center gap-2">
                    <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ background: "#10b981", boxShadow: "0 0 8px #10b981" }}
                    />
                    <span className="mono text-[10px] uppercase tracking-widest" style={{ color: "rgba(148,163,184,0.5)" }}>
                        Online
                    </span>
                </div>
            </motion.nav>

            {/* ── Mobile bottom nav ── */}
            <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-ui md:hidden">
                <motion.div
                    className="glass rounded-full px-1 py-1 flex items-center gap-0.5"
                    style={{ border: "1px solid rgba(255,255,255,0.08)" }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                >
                    {neuralNodes.map((node) => {
                        const isActive = activeSection === node.id;
                        return (
                            <motion.button
                                key={node.id}
                                onClick={() => onNodeSelect(node.id)}
                                className="relative px-3 py-2 rounded-full flex flex-col items-center gap-0.5"
                                style={{
                                    background: isActive ? `${node.color}18` : "transparent",
                                    minWidth: 44,
                                }}
                                whileTap={{ scale: 0.88 }}
                                aria-label={node.id}
                                aria-current={isActive ? "page" : undefined}
                            >
                                <span
                                    className="text-base"
                                    style={{ color: isActive ? node.color : "rgba(148,163,184,0.5)", lineHeight: 1 }}
                                >
                                    {NODE_SYMBOLS[node.id]}
                                </span>
                                <AnimatePresence>
                                    {isActive && (
                                        <motion.span
                                            className="absolute -bottom-0.5 w-1 h-1 rounded-full"
                                            style={{ background: node.color }}
                                            initial={{ opacity: 0, scale: 0 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0 }}
                                        />
                                    )}
                                </AnimatePresence>
                            </motion.button>
                        );
                    })}
                </motion.div>
            </div>

            {/* ── Section change notification toast ── */}
            <AnimatePresence>
                {activeSection && (
                    <motion.div
                        className="fixed top-16 left-1/2 md:hidden z-ui"
                        style={{ transform: "translateX(-50%)" }}
                        initial={{ opacity: 0, y: -8, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.9 }}
                        transition={{ type: "spring", stiffness: 400, damping: 28 }}
                    >
                        {(() => {
                            const n = neuralNodes.find((x) => x.id === activeSection)!;
                            return (
                                <div
                                    className="px-4 py-1.5 rounded-full mono text-[11px] uppercase tracking-widest"
                                    style={{ color: n.color, background: `${n.color}15`, border: `1px solid ${n.color}30` }}
                                >
                                    {n.label}
                                </div>
                            );
                        })()}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
