import { useRef, useState, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Billboard, Text } from "@react-three/drei";
import * as THREE from "three";
import { useBrainStore } from "@/hooks/useBrainInteraction";

interface RegionMeshProps {
    id: string;
    name: string;
    position: [number, number, number];
    rotation?: [number, number, number];
    color: string;
    geometry?: THREE.BufferGeometry;
}

export default function RegionMesh({ id, name, position, rotation = [0, 0, 0], color, geometry }: RegionMeshProps) {
    const meshRef = useRef<THREE.Mesh>(null);
    const materialRef = useRef<THREE.MeshPhysicalMaterial>(null);
    const wireframeRef = useRef<THREE.MeshBasicMaterial>(null);
    const [hovered, setHovered] = useState(false);

    const { activeRegion, setActiveRegion, setOverlayOpen, isOverlayOpen, labelsVisible } = useBrainStore();

    const isDimmed = activeRegion !== null && activeRegion !== id || isOverlayOpen;

    // Bone-like tones
    const boneColor = "#fdfaf0"; // Warm ivory
    const highlightColor = color;

    // Track click reliability
    const pointerStartPos = useRef({ x: 0, y: 0 });

    const fallbackGeo = useMemo(() => new THREE.IcosahedronGeometry(1.2, 1), []);
    const actualGeo = geometry || fallbackGeo;

    useFrame((state, delta) => {
        if (!materialRef.current || !meshRef.current || !wireframeRef.current) return;

        // Bone highlight logic
        const isActive = activeRegion === id || hovered;
        const targetEmissive = isActive ? highlightColor : boneColor;
        const targetEmissiveIntensity = isActive ? 1.5 : 0.05;

        materialRef.current.emissive.lerp(new THREE.Color(targetEmissive), 0.1);
        materialRef.current.emissiveIntensity = THREE.MathUtils.damp(
            materialRef.current.emissiveIntensity,
            targetEmissiveIntensity,
            6,
            delta
        );

        // Wireframe visibility
        wireframeRef.current.opacity = THREE.MathUtils.damp(
            wireframeRef.current.opacity,
            isActive ? 0.4 : 0.15,
            4,
            delta
        );

        // Subtle organic scale pulse
        const pulse = Math.sin(state.clock.elapsedTime * 2 + position[0]) * 0.01;
        const targetScale = hovered ? 1.05 : 1.0;
        meshRef.current.scale.setScalar(THREE.MathUtils.damp(meshRef.current.scale.x, targetScale + pulse, 6, delta));
    });

    const handlePointerDown = (e: any) => {
        pointerStartPos.current = { x: e.nativeEvent.clientX, y: e.nativeEvent.clientY };
    };

    const handlePointerEnter = (e: any) => {
        e.stopPropagation();
        if (!isOverlayOpen) {
            setHovered(true);
            document.body.style.cursor = "pointer";
        }
    };

    const handlePointerLeave = (e: any) => {
        e.stopPropagation();
        setHovered(false);
        document.body.style.cursor = "auto";
    };

    const handlePointerUp = (e: any) => {
        if (e.nativeEvent.button !== 0) return;
        e.stopPropagation();

        const dx = e.nativeEvent.clientX - pointerStartPos.current.x;
        const dy = e.nativeEvent.clientY - pointerStartPos.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (!isOverlayOpen && dist < 5) {
            setActiveRegion(id);
            setOverlayOpen(true);
            document.body.style.cursor = "auto";
        }
    };

    return (
        <group position={position} rotation={rotation}>
            <mesh
                ref={meshRef}
                geometry={actualGeo}
                onPointerDown={handlePointerDown}
                onPointerEnter={handlePointerEnter}
                onPointerLeave={handlePointerLeave}
                onPointerUp={handlePointerUp}
            >
                {/* Bone Material */}
                <meshPhysicalMaterial
                    ref={materialRef}
                    color={boneColor}
                    roughness={0.95}
                    metalness={0.05}
                    clearcoat={0.1}
                    clearcoatRoughness={0.5}
                    emissive={boneColor}
                    emissiveIntensity={0.05}
                    flatShading={false}
                />
                {/* Structural Bone Wireframe */}
                <mesh
                    geometry={actualGeo}
                >
                    <meshBasicMaterial
                        ref={wireframeRef}
                        color={color}
                        wireframe
                        transparent
                        opacity={0.15}
                        depthTest={true}
                    />
                </mesh>
            </mesh>

            {/* Tight Label inside/near the mesh */}
            {!isOverlayOpen && (
                <Billboard
                    follow={true}
                    lockX={false}
                    lockY={false}
                    lockZ={false}
                    position={[0, 0, 0]} // Center inside lobe
                >
                    <Text
                        fontSize={0.25} // Slightly larger for legibility in dense brain
                        color="#3a3a3a" // Darker anatomical ink color
                        anchorX="center"
                        anchorY="middle"
                        fillOpacity={isDimmed ? 0.1 : (hovered ? 1 : 0.8)}
                    >
                        {name.toUpperCase()}
                        <meshBasicMaterial toneMapped={false} depthTest={false} />
                    </Text>
                </Billboard>
            )}
        </group>
    );
}
