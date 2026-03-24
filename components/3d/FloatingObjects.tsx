import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Icosahedron, Torus, Tetrahedron } from "@react-three/drei";

export default function FloatingObjects() {
    const leftShape1 = useRef<THREE.Mesh>(null);
    const leftShape2 = useRef<THREE.Mesh>(null);
    const rightShape = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        const t = state.clock.getElapsedTime();

        // Animate Left Shape 1 (Torus)
        if (leftShape1.current) {
            leftShape1.current.position.y = Math.sin(t * 0.8) * 0.15;
            leftShape1.current.rotation.x = t * 0.2;
            leftShape1.current.rotation.y = t * 0.3;
        }

        // Animate Left Shape 2 (Icosahedron)
        if (leftShape2.current) {
            leftShape2.current.position.y = -1.5 + Math.sin(t * 0.6 + Math.PI) * 0.15;
            leftShape2.current.rotation.y = t * -0.15;
            leftShape2.current.rotation.z = t * 0.1;
        }

        // Animate Right Shape (Tetrahedron)
        if (rightShape.current) {
            rightShape.current.position.y = Math.cos(t * 0.7) * 0.15;
            rightShape.current.rotation.x = t * -0.2;
            rightShape.current.rotation.y = t * 0.25;
        }
    });

    return (
        <group>
            {/* LEFT SIDE GEOMETRIES */}
            <group position={[-3.5, 1.0, 0]}>
                <Torus ref={leftShape1} args={[0.5, 0.05, 16, 32]}>
                    <meshPhysicalMaterial
                        color="#22d3ee"
                        transparent
                        opacity={0.15}
                        wireframe
                        roughness={0.1}
                    />
                </Torus>
                {/* Adding a gentle point light to link the aesthetic to the brain */}
                <pointLight color="#22d3ee" intensity={0.5} distance={2} />
            </group>

            <group position={[-4.5, -0.5, 0]}>
                <Icosahedron ref={leftShape2} args={[0.4, 0]}>
                    <meshPhysicalMaterial
                        color="#a855f7"
                        transparent
                        opacity={0.3}
                        wireframe
                        roughness={0.2}
                    />
                </Icosahedron>
            </group>

            {/* RIGHT SIDE GEOMETRIES */}
            <group position={[3.5, 0.5, 0]}>
                <Tetrahedron ref={rightShape} args={[0.6, 0]}>
                    <meshPhysicalMaterial
                        color="#f59e0b"
                        transparent
                        opacity={0.15}
                        wireframe
                        roughness={0.1}
                    />
                </Tetrahedron>
                <pointLight color="#f59e0b" intensity={0.3} distance={2} />
            </group>
        </group>
    );
}
