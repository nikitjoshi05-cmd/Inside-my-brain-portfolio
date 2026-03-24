"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

export default function LandingScreen({ onEnter }: { onEnter: () => void }) {
    const [hovered, setHovered] = useState(false);
    const [loadingProgress, setLoadingProgress] = useState(-1);

    const handleEnter = () => {
        if (loadingProgress > -1) return; // Prevent double clicks
        setLoadingProgress(0);

        // Fake loading simulation
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.floor(Math.random() * 15) + 5;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                setTimeout(() => {
                    onEnter();
                }, 400); // Slight delay after hitting 100
            }
            setLoadingProgress(progress);
        }, 120);
    };

    return (
        <motion.div
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B0F19] text-center px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.96, filter: "blur(12px)" }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
        >
            <div className="relative mb-20">
                <motion.div
                    className="absolute inset-0 pointer-events-none blur-[60px]"
                    style={{
                        background: "radial-gradient(ellipse, rgba(34,211,238,0.15) 0%, transparent 70%)",
                        transform: "scale(1.6)",
                    }}
                    animate={{ opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 4, repeat: Infinity }}
                />

                <motion.h1
                    className="relative font-bold text-[clamp(48px,10vw,96px)] leading-[1.05] tracking-tight text-white mb-10"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                >
                    Inside<br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-br from-cyan-400 via-purple-500 to-blue-500 drop-shadow-[0_0_30px_rgba(34,211,238,0.5)]">
                        My Brain
                    </span>
                </motion.h1>
            </div>

            <motion.p
                className="text-[clamp(14px,2vw,18px)] text-slate-400/75 max-w-[420px] leading-relaxed mb-24"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.75, duration: 0.7 }}
            >
                Explore the architecture of my thoughts.
            </motion.p>

            <motion.button
                onClick={handleEnter}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                className="relative overflow-hidden cursor-pointer font-mono text-[13px] uppercase tracking-[0.2em] font-medium px-10 py-5 rounded-full border-[1.5px] border-cyan-400/50 text-cyan-400 transition-all duration-300 min-w-[240px]"
                style={{
                    background: hovered ? "rgba(34,211,238,0.1)" : "rgba(34,211,238,0.04)",
                    boxShadow: hovered
                        ? "0 0 40px rgba(34,211,238,0.3), 0 0 80px rgba(34,211,238,0.1)"
                        : "0 0 20px rgba(34,211,238,0.12)",
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0, duration: 0.6 }}
                whileTap={loadingProgress > -1 ? undefined : { scale: 0.95 }}
            >
                {loadingProgress === -1 && (
                    <motion.span
                        className="absolute inset-0 rounded-full"
                        style={{
                            background: "linear-gradient(105deg, transparent 40%, rgba(34,211,238,0.1) 50%, transparent 60%)",
                        }}
                        animate={{ x: ["-100%", "200%"] }}
                        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.8 }}
                    />
                )}

                {loadingProgress > -1 ? (
                    <div className="flex items-center justify-center space-x-3 text-white">
                        <span>{loadingProgress}%</span>
                        <motion.div
                            className="w-4 h-4 rounded-full border-t-2 border-r-2 border-white"
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                        />
                    </div>
                ) : (
                    "◈ Enter the Mind"
                )}
            </motion.button>
        </motion.div>
    );
}
