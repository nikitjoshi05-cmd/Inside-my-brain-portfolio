"use client";
// ─────────────────────────────────────────────────────────────────────────────
// SectionPanel.tsx — Glassmorphism slide-in section panel
//
// Renders rich content for the 5 neural cluster sections.
// Slides in from right, blurs out the background, and closes smoothly.
// All content is driven by mock data from /data/mockData.ts.
// ─────────────────────────────────────────────────────────────────────────────

import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Circle } from "lucide-react";
import {
    SectionId,
    aboutData,
    skillsData,
    projectsData,
    researchData,
    neuralNodes,
} from "@/data/mockData";

interface SectionPanelProps {
    activeSection: SectionId | null;
    onClose: () => void;
}

// ── About Content ────────────────────────────────────────────────────────────
function AboutContent() {
    return (
        <div className="space-y-6">
            {/* Avatar */}
            <div className="flex items-center gap-4">
                <motion.div
                    className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold"
                    style={{
                        background: "linear-gradient(135deg, #22d3ee22, #a855f722)",
                        border: "2px solid rgba(34,211,238,0.4)",
                        color: "#22d3ee",
                        boxShadow: "0 0 24px rgba(34,211,238,0.2)",
                    }}
                    animate={{ boxShadow: ["0 0 24px rgba(34,211,238,0.2)", "0 0 36px rgba(34,211,238,0.35)", "0 0 24px rgba(34,211,238,0.2)"] }}
                    transition={{ duration: 2.5, repeat: Infinity }}
                >
                    {aboutData.avatarInitials}
                </motion.div>
                <div>
                    <h3 className="text-lg font-semibold text-white">{aboutData.name}</h3>
                    <p className="text-sm" style={{ color: "#22d3ee", fontFamily: "'Space Mono', monospace" }}>
                        {aboutData.title}
                    </p>
                </div>
            </div>

            {/* Bio */}
            <div
                className="p-4 rounded-xl text-sm leading-relaxed"
                style={{ background: "rgba(34,211,238,0.04)", border: "1px solid rgba(34,211,238,0.12)", color: "#94a3b8" }}
            >
                {aboutData.bio.split("\n").map((line, i) => (
                    <p key={i} className={i > 0 ? "mt-2" : ""}>{line}</p>
                ))}
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-3">
                {[
                    { label: "Years XP", value: "4+" },
                    { label: "Projects", value: "20+" },
                    { label: "Research", value: "3" },
                ].map((stat) => (
                    <div
                        key={stat.label}
                        className="rounded-xl p-3 text-center"
                        style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
                    >
                        <div className="text-xl font-bold" style={{ color: "#22d3ee" }}>{stat.value}</div>
                        <div className="text-xs mt-0.5" style={{ color: "#475569", fontFamily: "'Space Mono',monospace" }}>
                            {stat.label}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

// ── Skills Content ────────────────────────────────────────────────────────────
function SkillsContent() {
    const categoryColors: Record<string, string> = {
        language: "#22d3ee",
        framework: "#a855f7",
        tool: "#3b82f6",
        concept: "#f59e0b",
    };

    return (
        <div className="space-y-5">
            <p className="text-sm" style={{ color: "#94a3b8" }}>
                Active neural pathways — technologies shaping my cognitive toolkit.
            </p>

            {(["language", "framework", "tool", "concept"] as const).map((cat) => (
                <div key={cat}>
                    <div
                        className="mono text-[10px] uppercase tracking-widest mb-2.5"
                        style={{ color: categoryColors[cat] }}
                    >
                        ◈ {cat}
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {skillsData
                            .filter((s) => s.category === cat)
                            .map((skill) => (
                                <motion.span
                                    key={skill.name}
                                    className="tech-tag"
                                    style={{ color: categoryColors[cat], borderColor: `${categoryColors[cat]}40`, background: `${categoryColors[cat]}0d` }}
                                    whileHover={{ scale: 1.06, boxShadow: `0 0 12px ${categoryColors[cat]}40` }}
                                >
                                    {skill.name}
                                </motion.span>
                            ))}
                    </div>
                </div>
            ))}
        </div>
    );
}

// ── Projects Content ──────────────────────────────────────────────────────────
function ProjectsContent() {
    return (
        <div className="space-y-4">
            <p className="text-sm" style={{ color: "#94a3b8" }}>
                Crystallised experiences — each project a memory encoded in code.
            </p>
            {projectsData.map((project, i) => (
                <motion.div
                    key={project.id}
                    className="rounded-xl p-4 space-y-3 cursor-pointer"
                    style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ borderColor: "rgba(59,130,246,0.3)", background: "rgba(59,130,246,0.04)" }}
                >
                    {/* Header row */}
                    <div className="flex items-start justify-between gap-2">
                        <h4 className="font-semibold text-white text-sm leading-tight">{project.title}</h4>
                        <span className={`tech-tag text-[10px] shrink-0 status-${project.status}`}>
                            {project.status === "wip" ? "IN PROGRESS" : project.status.toUpperCase()}
                        </span>
                    </div>

                    {/* Description */}
                    <p className="text-xs leading-relaxed" style={{ color: "#94a3b8" }}>
                        {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                            <span
                                key={tag}
                                className="tech-tag text-[10px]"
                                style={{ color: "#3b82f6", borderColor: "rgba(59,130,246,0.25)", background: "rgba(59,130,246,0.07)" }}
                            >
                                {tag}
                            </span>
                        ))}
                    </div>

                    {project.link && (
                        <a href={project.link} className="flex items-center gap-1 text-xs" style={{ color: "#22d3ee" }}>
                            View project <ExternalLink size={10} />
                        </a>
                    )}
                </motion.div>
            ))}
        </div>
    );
}

// ── Research Content ──────────────────────────────────────────────────────────
function ResearchContent() {
    return (
        <div className="space-y-5">
            <p
                className="mono text-sm italic"
                style={{ color: "#f59e0b", borderLeft: "2px solid rgba(245,158,11,0.4)", paddingLeft: "12px" }}
            >
                &ldquo;{researchData.tagline}&rdquo;
            </p>
            {researchData.areas.map((area, i) => (
                <motion.div
                    key={i}
                    className="space-y-2 p-4 rounded-xl"
                    style={{ background: "rgba(245,158,11,0.04)", border: "1px solid rgba(245,158,11,0.12)" }}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.12 }}
                >
                    <div className="flex items-center gap-2">
                        <Circle size={6} fill="#f59e0b" color="#f59e0b" />
                        <h4 className="text-sm font-semibold text-white">{area.title}</h4>
                    </div>
                    <p className="text-xs leading-relaxed pl-4" style={{ color: "#94a3b8" }}>
                        {area.summary}
                    </p>
                </motion.div>
            ))}
        </div>
    );
}

// ── Contact Content ───────────────────────────────────────────────────────────
function ContactContent() {
    return (
        <form
            className="space-y-4"
            onSubmit={(e) => e.preventDefault()}
            aria-label="Contact form"
        >
            <p className="text-sm" style={{ color: "#94a3b8" }}>
                Open a channel. All transmissions are received and acknowledged.
            </p>

            {/* Name */}
            <div className="space-y-1.5">
                <label className="mono text-[10px] uppercase tracking-widest" style={{ color: "#10b981" }}>
                    Identifier
                </label>
                <input
                    type="text"
                    placeholder="Your name"
                    className="w-full rounded-xl px-4 py-3 text-sm outline-none transition-all"
                    style={{
                        background: "rgba(16,185,129,0.05)",
                        border: "1px solid rgba(16,185,129,0.2)",
                        color: "#e2e8f0",
                    }}
                    onFocus={(e) => { e.currentTarget.style.borderColor = "rgba(16,185,129,0.5)"; e.currentTarget.style.boxShadow = "0 0 16px rgba(16,185,129,0.1)"; }}
                    onBlur={(e) => { e.currentTarget.style.borderColor = "rgba(16,185,129,0.2)"; e.currentTarget.style.boxShadow = "none"; }}
                />
            </div>

            {/* Email */}
            <div className="space-y-1.5">
                <label className="mono text-[10px] uppercase tracking-widest" style={{ color: "#10b981" }}>
                    Transmission Address
                </label>
                <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full rounded-xl px-4 py-3 text-sm outline-none transition-all"
                    style={{
                        background: "rgba(16,185,129,0.05)",
                        border: "1px solid rgba(16,185,129,0.2)",
                        color: "#e2e8f0",
                    }}
                    onFocus={(e) => { e.currentTarget.style.borderColor = "rgba(16,185,129,0.5)"; e.currentTarget.style.boxShadow = "0 0 16px rgba(16,185,129,0.1)"; }}
                    onBlur={(e) => { e.currentTarget.style.borderColor = "rgba(16,185,129,0.2)"; e.currentTarget.style.boxShadow = "none"; }}
                />
            </div>

            {/* Message */}
            <div className="space-y-1.5">
                <label className="mono text-[10px] uppercase tracking-widest" style={{ color: "#10b981" }}>
                    Signal Content
                </label>
                <textarea
                    placeholder="Your message..."
                    rows={4}
                    className="w-full rounded-xl px-4 py-3 text-sm outline-none resize-none transition-all"
                    style={{
                        background: "rgba(16,185,129,0.05)",
                        border: "1px solid rgba(16,185,129,0.2)",
                        color: "#e2e8f0",
                    }}
                    onFocus={(e) => { e.currentTarget.style.borderColor = "rgba(16,185,129,0.5)"; e.currentTarget.style.boxShadow = "0 0 16px rgba(16,185,129,0.1)"; }}
                    onBlur={(e) => { e.currentTarget.style.borderColor = "rgba(16,185,129,0.2)"; e.currentTarget.style.boxShadow = "none"; }}
                />
            </div>

            {/* Submit */}
            <motion.button
                type="submit"
                className="w-full py-3 rounded-xl font-semibold text-sm mono tracking-wider"
                style={{
                    background: "linear-gradient(135deg, rgba(16,185,129,0.18), rgba(16,185,129,0.08))",
                    border: "1px solid rgba(16,185,129,0.4)",
                    color: "#10b981",
                }}
                whileHover={{ boxShadow: "0 0 24px rgba(16,185,129,0.3)", background: "rgba(16,185,129,0.15)" }}
                whileTap={{ scale: 0.97 }}
            >
                ◈ Transmit Signal
            </motion.button>
        </form>
    );
}

// ── Content router ────────────────────────────────────────────────────────────
const contentMap: Record<SectionId, React.ReactNode> = {
    about: <AboutContent />,
    skills: <SkillsContent />,
    projects: <ProjectsContent />,
    research: <ResearchContent />,
    contact: <ContactContent />,
};

// ── Public component ──────────────────────────────────────────────────────────
export default function SectionPanel({ activeSection, onClose }: SectionPanelProps) {
    const node = activeSection ? neuralNodes.find((n) => n.id === activeSection) : null;

    return (
        <AnimatePresence>
            {activeSection && node && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        className="fixed inset-0 z-panel"
                        style={{ background: "rgba(11,15,25,0.55)", backdropFilter: "blur(4px)" }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        aria-hidden="true"
                    />

                    {/* Panel */}
                    <motion.aside
                        role="dialog"
                        aria-label={`${node.label} section`}
                        className="fixed top-0 right-0 h-full z-panel glass-strong panel-scroll"
                        style={{
                            width: "min(480px, 100vw)",
                            borderRight: "none",
                            borderLeft: `1px solid ${node.color}25`,
                            borderRadius: "24px 0 0 24px",
                        }}
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", stiffness: 280, damping: 32 }}
                    >
                        {/* Top gradient accent bar */}
                        <div
                            className="h-1 w-full rounded-none"
                            style={{ background: `linear-gradient(90deg, transparent, ${node.color}80, transparent)` }}
                        />

                        {/* Inner scroll area */}
                        <div className="p-6 md:p-8 space-y-6 h-full overflow-y-auto panel-scroll">
                            {/* Header */}
                            <div className="flex items-start justify-between">
                                <div>
                                    <div
                                        className="mono text-[10px] uppercase tracking-widest mb-1"
                                        style={{ color: node.color }}
                                    >
                                        Neural Cluster
                                    </div>
                                    <h2 className="text-2xl font-bold text-white">{node.label}</h2>
                                    <p className="text-sm mt-1" style={{ color: "#475569" }}>
                                        {node.description}
                                    </p>
                                </div>

                                {/* Close button */}
                                <motion.button
                                    onClick={onClose}
                                    className="rounded-xl p-2.5 mt-0.5"
                                    style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
                                    whileHover={{ background: "rgba(255,255,255,0.09)", scale: 1.05 }}
                                    whileTap={{ scale: 0.92 }}
                                    aria-label="Close panel"
                                >
                                    <X size={16} color="#94a3b8" />
                                </motion.button>
                            </div>

                            {/* Divider */}
                            <div
                                className="h-px w-full"
                                style={{ background: `linear-gradient(90deg, ${node.color}30, transparent)` }}
                            />

                            {/* Section content */}
                            <motion.div
                                key={activeSection}
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.12 }}
                            >
                                {contentMap[activeSection]}
                            </motion.div>

                            {/* Footer padder */}
                            <div className="h-8" />
                        </div>
                    </motion.aside>
                </>
            )}
        </AnimatePresence>
    );
}
