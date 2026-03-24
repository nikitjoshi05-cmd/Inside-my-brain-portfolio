import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function OverlayNeuronField({ count = 100 }: { count?: number }) {
    const meshRef = useRef<THREE.InstancedMesh>(null);
    const dummy = useMemo(() => new THREE.Object3D(), []);

    // Pre-calculate positions and random phases for slow drift
    const particles = useMemo(() => {
        const list = [];
        for (let i = 0; i < count; i++) {
            list.push({
                position: new THREE.Vector3(
                    (Math.random() - 0.5) * 6,
                    (Math.random() - 0.5) * 6,
                    (Math.random() - 0.5) * 2 // close z spread for overlay feel
                ),
                phase: Math.random() * Math.PI * 2,
                speed: (Math.random() * 0.1) + 0.05,
                scale: Math.random() * 0.01 + 0.005, // very small
            });
        }
        return list;
    }, [count]);

    // Abstract lines between nearby nodes
    const linesGeometry = useMemo(() => {
        const points: THREE.Vector3[] = [];

        // Simple distance-based connection logic
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dist = particles[i].position.distanceTo(particles[j].position);
                // Connect only very close particles to avoid spiderweb overload
                if (dist < 0.6) {
                    points.push(particles[i].position);
                    points.push(particles[j].position);
                }
            }
        }

        const geo = new THREE.BufferGeometry().setFromPoints(points);
        return geo;
    }, [particles]);

    const linesRef = useRef<THREE.LineSegments>(null);

    useFrame((state) => {
        if (!meshRef.current || !linesRef.current) return;
        const time = state.clock.getElapsedTime();

        particles.forEach((p, i) => {
            // Atmospheric drift
            const x = p.position.x + Math.sin(time * p.speed + p.phase) * 0.05;
            const y = p.position.y + Math.cos(time * p.speed + p.phase) * 0.05;
            const z = p.position.z + Math.sin(time * p.speed * 0.5 + p.phase) * 0.02;

            dummy.position.set(x, y, z);
            dummy.scale.setScalar(p.scale);
            dummy.updateMatrix();

            meshRef.current?.setMatrixAt(i, dummy.matrix);
        });

        meshRef.current.instanceMatrix.needsUpdate = true;

        // Slow rotation of entire atmospheric field
        meshRef.current.rotation.y = time * 0.02;
        linesRef.current.rotation.y = time * 0.02;
    });

    return (
        <group>
            <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
                <sphereGeometry args={[1, 16, 16]} />
                <meshBasicMaterial
                    color="#22d3ee"
                    transparent
                    opacity={0.3}
                    blending={THREE.AdditiveBlending}
                    depthWrite={false}
                />
            </instancedMesh>
            <lineSegments ref={linesRef} geometry={linesGeometry}>
                <lineBasicMaterial
                    color="#22d3ee"
                    transparent
                    opacity={0.08}
                    linewidth={1}
                    blending={THREE.AdditiveBlending}
                />
            </lineSegments>
        </group>
    );
}
