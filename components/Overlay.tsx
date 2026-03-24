import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useBrainStore } from "@/hooks/useBrainInteraction";
import SectionContent from "./SectionContent";
import { X } from "lucide-react";
import { Canvas } from "@react-three/fiber";
import OverlayNeuronField from "./3d/OverlayNeuronField";

export default function Overlay() {
    const { isOverlayOpen, activeRegion, setOverlayOpen } = useBrainStore();

    useEffect(() => {
        // Optional: lock body scroll if we had any outside, 
        // although our app is mostly fixed.
    }, [isOverlayOpen]);

    return (
        <AnimatePresence>
            {isOverlayOpen && (
                <motion.div
                    className="fixed inset-0 z-50 flex flex-col items-center justify-center p-8 md:p-24 overflow-y-auto"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                        // 70% opaque dark glass
                        backgroundColor: "rgba(11, 15, 25, 0.7)",
                        // Strong backdrop blur
                        backdropFilter: "blur(24px)",
                        WebkitBackdropFilter: "blur(24px)",
                        // Soft gradient lighting overlay
                        backgroundImage: "radial-gradient(circle at top, rgba(34, 211, 238, 0.05), transparent 70%)"
                    }}
                >
                    {/* Depth Neuron Canvas Background */}
                    <div className="fixed inset-0 pointer-events-none z-[-1]">
                        <Canvas
                            camera={{ position: [0, 0, 5], fov: 50 }}
                            gl={{ alpha: true, antialias: false }} // no need for AA on blurred particles
                        >
                            <OverlayNeuronField count={250} />
                        </Canvas>
                    </div>

                    {/* Close Button Top Right */}
                    <button
                        onClick={() => setOverlayOpen(false)}
                        className="fixed top-8 right-8 p-3 rounded-full bg-white/5 border border-white/10 text-white/50 hover:bg-white/10 hover:text-white transition-all z-10"
                        aria-label="Close Overlay"
                    >
                        <X size={24} />
                    </button>

                    {/* Content Wrapper */}
                    <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-center text-center">
                        <SectionContent region={activeRegion || ""} />
                    </div>

                </motion.div>
            )}
        </AnimatePresence>
    );
}
