"use client";
// ─────────────────────────────────────────────────────────────────────────────
// NeuralNode.tsx — 2-D canvas overlay node (used on mobile / fallback)
//
// These are pure-CSS + Framer Motion nodes placed in a CSS grid / absolute
// layout on top of the animated mobile background. They match the visual
// language of the 3-D nodes but run without WebGL.
// ─────────────────────────────────────────────────────────────────────────────

import { motion } from "framer-motion";
import { SectionId, NeuralNodeData } from "@/data/mockData";

interface NeuralNodeProps {
    node: NeuralNodeData;
    onClick: (id: SectionId) => void;
    isActive: boolean;
    index: number;
}

// Pre-computed positions mapped for a 2-D radial layout
const MOBILE_POSITIONS: Record<SectionId, { top: string; left: string }> = {
    about: { top: "40%", left: "46%" },
    skills: { top: "18%", left: "65%" },
    projects: { top: "62%", left: "22%" },
    research: { top: "68%", left: "62%" },
    contact: { top: "22%", left: "24%" },
};

export default function NeuralNode({ node, onClick, isActive, index }: NeuralNodeProps) {
    const pos = MOBILE_POSITIONS[node.id];

    return (
        <motion.button
            className="absolute flex flex-col items-center gap-1.5 group"
            style={{ top: pos.top, left: pos.left, transform: "translate(-50%, -50%)" }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + index * 0.1, type: "spring", stiffness: 200, damping: 20 }}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => onClick(node.id)}
            aria-label={`Open ${node.label} section`}
        >
            {/* Outer pulse ring */}
            <motion.span
                className="absolute rounded-full"
                style={{
                    width: 52,
                    height: 52,
                    border: `1.5px solid ${node.color}`,
                    opacity: 0.35,
                }}
                animate={{
                    scale: [1, 1.55, 1],
                    opacity: [0.35, 0, 0.35],
                }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeOut", delay: index * 0.4 }}
            />

            {/* Core dot */}
            <motion.span
                className="relative z-10 rounded-full flex items-center justify-center"
                style={{
                    width: 36,
                    height: 36,
                    backgroundColor: `${node.color}1a`,
                    border: `2px solid ${node.color}`,
                    boxShadow: isActive
                        ? `0 0 20px ${node.color}90, 0 0 40px ${node.color}40`
                        : `0 0 10px ${node.color}50`,
                }}
                animate={
                    isActive
                        ? { boxShadow: [`0 0 20px ${node.color}90`, `0 0 35px ${node.color}b0`, `0 0 20px ${node.color}90`] }
                        : {}
                }
                transition={{ duration: 1.5, repeat: Infinity }}
            >
                {/* Inner bright core */}
                <span
                    className="rounded-full"
                    style={{ width: 10, height: 10, backgroundColor: node.color, boxShadow: `0 0 8px ${node.color}` }}
                />
            </motion.span>

            {/* Label */}
            <span
                className="mono text-[10px] uppercase tracking-widest transition-all duration-200 group-hover:opacity-100"
                style={{ color: node.color, opacity: isActive ? 1 : 0.6 }}
            >
                {node.id}
            </span>
        </motion.button>
    );
}
