import { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useBrainStore } from "@/hooks/useBrainInteraction";
import RegionMesh from "./RegionMesh";
import { createProceduralLobe } from "./ProceduralLobe";

export default function BrainModel() {
    const groupRef = useRef<THREE.Group>(null);
    const { isOverlayOpen } = useBrainStore();

    const regionsParams = useMemo(() => [
        {
            id: "projects",
            name: "Projects",
            pos: [0, 0.5, 1.4], // Pushed forward and up for prominence
            rot: [0, 0, 0],
            scale: [0.85, 0.85, 0.8],
            color: "#22d3ee" // Cyan
        },
        {
            id: "skills",
            name: "skills",
            pos: [0, 1.8, -0.4], // Higher top center separation
            rot: [0.2, 0, 0],
            scale: [0.8, 0.65, 0.75],
            color: "#a855f7" // Purple
        },
        {
            id: "research",
            name: "research",
            pos: [0, 0.4, -1.8], // Deep back separation
            rot: [-0.2, 0, 0],
            scale: [0.7, 0.8, 0.6],
            color: "#3b82f6" // Blue
        },
        {
            id: "about",
            name: "about",
            pos: [0, -0.2, 0.1], // Slightly lower, central expansion
            rot: [0, 0, 0],
            scale: [1.0, 0.6, 0.7],
            color: "#f59e0b" // Amber
        },
        {
            id: "contact",
            name: "contact",
            pos: [0, -1.4, -0.9], // Deep bottom-back separation
            rot: [-0.4, 0, 0],
            scale: [0.6, 0.5, 0.5],
            color: "#10b981" // Emerald
        },
    ], []);

    // Generate distinct meshes for each region so they interlock
    const regions = useMemo(() => {
        return regionsParams.map(params => {
            const geo = createProceduralLobe(
                params.scale as [number, number, number],
                4.5,  // High noise scale for deep anatomical folds
                0.35  // Significant ridge depth
            );
            return {
                ...params,
                geometry: geo
            };
        });
    }, [regionsParams]);

    const mouseRef = useRef({ down: false, button: -1, lastX: 0, lastY: 0, reset: true });

    useEffect(() => {
        const handleDown = (e: MouseEvent) => {
            mouseRef.current.down = true;
            mouseRef.current.button = e.button;
            mouseRef.current.reset = true; // Signal to sync positions on next frame
        };
        const handleUp = () => {
            mouseRef.current.down = false;
        };
        const preventCtx = (e: MouseEvent) => {
            if (e.button === 2) e.preventDefault();
        };

        window.addEventListener("mousedown", handleDown);
        window.addEventListener("mouseup", handleUp);
        window.addEventListener("contextmenu", preventCtx);
        return () => {
            window.removeEventListener("mousedown", handleDown);
            window.removeEventListener("mouseup", handleUp);
            window.removeEventListener("contextmenu", preventCtx);
        };
    }, []);

    useFrame((state, delta) => {
        if (!groupRef.current) return;

        if (!isOverlayOpen) {
            // RIGHT BUTTON (2) -> Manual 3D Control
            if (mouseRef.current.down && mouseRef.current.button === 2) {
                if (mouseRef.current.reset) {
                    mouseRef.current.lastX = state.pointer.x;
                    mouseRef.current.lastY = state.pointer.y;
                    mouseRef.current.reset = false;
                }

                // High-sensitivity manual control
                const sensitivity = 8;
                groupRef.current.rotation.y += (state.pointer.x - mouseRef.current.lastX) * sensitivity;
                groupRef.current.rotation.x -= (state.pointer.y - mouseRef.current.lastY) * (sensitivity * 0.75);

                // Update last position for next frame delta
                mouseRef.current.lastX = state.pointer.x;
                mouseRef.current.lastY = state.pointer.y;
            } else {
                // Idle state: Subtle breathing and parallax tilt
                groupRef.current.rotation.y += 0.05 * delta;

                const targetRotationX = (state.pointer.y * Math.PI) / 10;
                const targetRotationY = (state.pointer.x * Math.PI) / 10;

                groupRef.current.rotation.x = THREE.MathUtils.damp(
                    groupRef.current.rotation.x,
                    targetRotationX,
                    4,
                    delta
                );
                groupRef.current.rotation.y = THREE.MathUtils.damp(
                    groupRef.current.rotation.y,
                    groupRef.current.rotation.y + (targetRotationY * 0.1),
                    4,
                    delta
                );
            }

            // Sync last position for delta calculation
            mouseRef.current.lastX = state.pointer.x;
            mouseRef.current.lastY = state.pointer.y;

            // Subtle breathing scale
            const scale = 1 + Math.sin(state.clock.elapsedTime * 0.5) * 0.02;
            groupRef.current.scale.setScalar(scale);
        }
    });

    return (
        <group ref={groupRef} position={[0, -0.5, 0]} scale={3.8}>
            {/* The 5 sections are the brain. Removing shell for 'clean distribution' as requested */}
            {regions.map((region) => (
                <RegionMesh
                    key={region.id}
                    id={region.id}
                    name={region.name}
                    position={region.pos as [number, number, number]}
                    rotation={region.rot as [number, number, number]}
                    color={region.color}
                    geometry={region.geometry}
                />
            ))}
        </group>
    );
}
