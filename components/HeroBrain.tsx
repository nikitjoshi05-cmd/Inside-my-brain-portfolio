"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useBrainStore } from "@/hooks/useBrainInteraction";
import BrainScene from "./BrainScene";
import Overlay from "./Overlay";

// ----------------------------------------------------------------------------------
// ARCHITECTURE EXPLANATION:
// 1. HeroBrain acts as the primary orchestrator mounted on `page.tsx`.
// 2. Zustand (`useBrainInteraction.ts`) synchronizes cross-boundary React state
//    between DOM UI layers (`<Overlay/>`) and WebGL elements (`<BrainScene/>`).
// 3. `<BrainScene/>` houses `<ScrollControls>` which intercepts CSS scrolling allowing 
//    `ScrollZoomController` to mathematically damp the main camera closer to the Mesh.
// 4. `<Overlay/>` sits completely isolated avoiding R3F re-renders, rendering its own
//    internal canvas purely for the depth neuron particles matching the cinematic prompt.
// ----------------------------------------------------------------------------------

export default function HeroBrain() {
    const { isOverlayOpen, activeRegion } = useBrainStore();

    return (
        <main className="relative w-full h-full overflow-hidden bg-[#0B0F19] select-none text-white">

            {/* Cinematic ambient background glow */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: "radial-gradient(ellipse at center, rgba(175, 221, 47, 0.67) 0%, #0B0F19 100%)"
                }}
            />



            {/* Main 3D Canvas Context */}
            <BrainScene />

            {/* GUI Interaction Layers */}
            <Overlay />

        </main>
    );
}
