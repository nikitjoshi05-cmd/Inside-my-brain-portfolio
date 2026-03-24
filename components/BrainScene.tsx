"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";

import BrainModel from "@/components/3d/BrainModel";
import ScrollZoomController from "@/components/3d/ScrollZoomController";
import Effects from "@/components/3d/Effects";
import FloatingObjects from "@/components/3d/FloatingObjects";

export default function BrainScene() {
    return (
        <div className="fixed inset-0 w-full h-full z-0 bg-transparent">
            {/* 
         Canvas settings reflect optimal bloom settings plus high DPR for clarity 
         We don't need orbit controls because we are native window wheel listening now.
      */}
            <Canvas
                camera={{ position: [0, 0, 9], fov: 45 }}
                gl={{ antialias: true, alpha: true }}
                dpr={[1, 2]}
                className="w-full h-full block touch-none"
            >
                <ambientLight intensity={0.4} />
                <directionalLight position={[5, 10, 5]} intensity={0.8} />

                <Suspense fallback={null}>
                    <BrainModel />
                    <FloatingObjects />
                    <ScrollZoomController />
                    <Effects />
                </Suspense>
            </Canvas>
        </div>
    );
}
