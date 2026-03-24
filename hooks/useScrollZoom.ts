import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useBrainStore } from "./useBrainInteraction";
import { useEffect, useRef } from "react";

export function useScrollZoom() {
    const { camera } = useThree();
    const { isOverlayOpen, setLabelsVisible } = useBrainStore();

    // Abstracted progress representing scroll
    const progressRef = useRef(0);

    useEffect(() => {
        const handleWheel = (e: WheelEvent) => {
            if (useBrainStore.getState().isOverlayOpen) return;
            e.preventDefault();
            // Scale scroll delta cautiously to progress [0, 1] allowing continuous dragging
            progressRef.current += e.deltaY * 0.0008;
            progressRef.current = THREE.MathUtils.clamp(progressRef.current, 0, 1);
        };

        let lastTouchY = 0;
        const handleTouchStart = (e: TouchEvent) => {
            if (useBrainStore.getState().isOverlayOpen) return;
            lastTouchY = e.touches[0].clientY;
        };

        const handleTouchMove = (e: TouchEvent) => {
            if (useBrainStore.getState().isOverlayOpen) return;
            e.preventDefault();
            const deltaY = lastTouchY - e.touches[0].clientY;
            lastTouchY = e.touches[0].clientY;
            progressRef.current += deltaY * 0.003;
            progressRef.current = THREE.MathUtils.clamp(progressRef.current, 0, 1);
        };

        // Attach listeners globally since the entire app is non-scrollable by default
        window.addEventListener("wheel", handleWheel, { passive: false });
        window.addEventListener("touchstart", handleTouchStart, { passive: true });
        window.addEventListener("touchmove", handleTouchMove, { passive: false });

        return () => {
            window.removeEventListener("wheel", handleWheel);
            window.removeEventListener("touchstart", handleTouchStart);
            window.removeEventListener("touchmove", handleTouchMove);
        };
    }, [setLabelsVisible]);

    useFrame((state, delta) => {
        // Freeze zoom dampening if overlay opens to retain current position
        if (isOverlayOpen) return;

        const progress = progressRef.current;

        // Start at Z=9 (far), zoom to Z=3 (close)
        const targetZ = 9 - progress * 6.5;

        // Smooth damp camera position
        camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 5, delta);

        // Fade labels based on zoom threshold mapping
        if (progress > 0.65) {
            setLabelsVisible(true);
        } else {
            setLabelsVisible(false);
        }
    });

    // We export a tiny utility to give the progress value to Effects and other components.
    return progressRef;
}
