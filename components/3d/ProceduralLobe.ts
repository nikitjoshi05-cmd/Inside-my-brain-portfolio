import { useMemo } from "react";
import * as THREE from "three";
import { createNoise3D } from "simplex-noise";

// We'll use simplex noise to make the lobes look organic and folded (like sulci and gyri)
const noise3D = createNoise3D();

export function createProceduralLobe(
    scale: [number, number, number],
    noiseScale: number = 3.5, // Finer noise for folds
    noiseStrength: number = 0.25 // Stronger folds
): THREE.BufferGeometry {
    // Start with a very high poly sphere for detailed folds
    const geo = new THREE.SphereGeometry(1, 128, 128);
    const posAttribute = geo.attributes.position;
    const v = new THREE.Vector3();

    for (let i = 0; i < posAttribute.count; i++) {
        v.fromBufferAttribute(posAttribute, i);

        // Apply base anatomical stretching
        v.x *= scale[0];
        v.y *= scale[1] * 0.9;
        v.z *= scale[2] * 1.1;

        // Create deeper folds using multiple frequencies of noise
        const n1 = noise3D(v.x * noiseScale, v.y * noiseScale, v.z * noiseScale);
        const n2 = Math.abs(noise3D(v.x * noiseScale * 2.5, v.y * noiseScale * 2.5, v.z * noiseScale * 2.5)) * 0.5;
        const totalNoise = (n1 + n2) * noiseStrength;

        // Apply a sharper "ridge" effect for a bone-like aesthetic
        const distortion = (Math.pow(Math.abs(totalNoise), 0.7) * (totalNoise > 0 ? 1 : -0.5));

        const norm = v.clone().normalize();

        // Push/pull along normal to create ridges
        v.add(norm.multiplyScalar(distortion));

        // Structural ridges (simulating bone seams or sutures)
        const sutures = Math.abs(noise3D(v.x * 10, v.y * 10, v.z * 10)) < 0.05 ? 0.02 : 0;
        v.add(norm.multiplyScalar(sutures));

        posAttribute.setXYZ(i, v.x, v.y, v.z);
    }

    geo.computeVertexNormals();
    return geo;
}
