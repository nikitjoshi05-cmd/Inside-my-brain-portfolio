"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import HeroBrain from "@/components/HeroBrain";
import LandingScreen from "@/components/LandingScreen";

export default function HomePage() {
  const [phase, setPhase] = useState<"landing" | "brain">("landing");

  return (
    <main className="fixed inset-0 w-screen h-screen overflow-hidden bg-[#0B0F19]">
      <AnimatePresence mode="wait">
        {phase === "landing" ? (
          <LandingScreen key="landing" onEnter={() => setPhase("brain")} />
        ) : (
          <motion.div
            key="brain"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full"
          >
            <HeroBrain />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
