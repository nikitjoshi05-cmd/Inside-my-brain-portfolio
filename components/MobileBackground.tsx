"use client";
// ─────────────────────────────────────────────────────────────────────────────
// MobileBackground.tsx — Lightweight animated background for mobile
//
// Replaces the 3-D WebGL canvas on mobile/tablet to preserve battery and
// performance. Uses pure CSS animations + Framer Motion for ambient movement.
// ─────────────────────────────────────────────────────────────────────────────

import { motion } from "framer-motion";
import { useMemo } from "react";

export default function MobileBackground() {
    // Generate random orb positions seeded deterministically
    const orbs = useMemo(
        () => [
            { x: "15%", y: "20%", size: 220, color: "rgba(34,211,238,0.06)", delay: 0 },
            { x: "75%", y: "15%", size: 180, color: "rgba(168,85,247,0.07)", delay: 1.2 },
            { x: "60%", y: "65%", size: 260, color: "rgba(59,130,246,0.05)", delay: 0.7 },
            { x: "20%", y: "70%", size: 160, color: "rgba(16,185,129,0.05)", delay: 2.1 },
            { x: "50%", y: "40%", size: 300, color: "rgba(34,211,238,0.04)", delay: 0.4 },
        ],
        []
    );

    return (
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
            {orbs.map((orb, i) => (
                <motion.div
                    key={i}
                    className="absolute rounded-full"
                    style={{
                        width: orb.size,
                        height: orb.size,
                        left: orb.x,
                        top: orb.y,
                        transform: "translate(-50%, -50%)",
                        background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
                        filter: "blur(2px)",
                    }}
                    animate={{
                        scale: [1, 1.15, 1],
                        opacity: [0.7, 1, 0.7],
                        x: [0, 12, -8, 0],
                        y: [0, -10, 6, 0],
                    }}
                    transition={{
                        duration: 8 + i * 1.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: orb.delay,
                    }}
                />
            ))}

            {/* Grid lines */}
            <div
                className="absolute inset-0"
                style={{
                    backgroundImage: `
            linear-gradient(rgba(34,211,238,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34,211,238,0.03) 1px, transparent 1px)
          `,
                    backgroundSize: "60px 60px",
                }}
            />
        </div>
    );
}
