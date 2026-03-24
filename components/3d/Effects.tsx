// @ts-nocheck
import { useRef } from "react";
import { EffectComposer, Bloom, DepthOfField, Noise, Vignette } from "@react-three/postprocessing";
import { useFrame, useThree } from "@react-three/fiber";

const CastBloom = Bloom as any;
const CastDepthOfField = DepthOfField as any;
const CastNoise = Noise as any;
const CastVignette = Vignette as any;

export default function Effects() {
    const dofRef = useRef<any>(null);
    const { camera } = useThree();

    useFrame(() => {
        if (!dofRef.current) return;

        // Progress derived purely from Z position mappings instead of native scroll 
        // bounds (9 is farthest away, < 5 is closely zoomed)
        const isZoomed = camera.position.z < 6.0;

        // Dynamic Depth of Field based on zoom
        if (isZoomed) {
            dofRef.current.focusDistance = 0.05;
            dofRef.current.focalLength = 0.1;
            dofRef.current.bokehScale = 2.0;
        } else {
            dofRef.current.focusDistance = 0.1;
            dofRef.current.focalLength = 0.04;
            dofRef.current.bokehScale = 1.0;
        }
    });

    return (
        <EffectComposer disableNormalPass multisampling={4}>
            {/* Low intensity premium bloom */}
            <CastBloom
                intensity={1.0}
                luminanceThreshold={0.5}
                luminanceSmoothing={0.9}
                mipmapBlur
            />

            {/* Dynamic DepthOfField */}
            <CastDepthOfField
                ref={dofRef}
                focusDistance={0.1}
                focalLength={0.04}
                bokehScale={1.0}
            />

            {/* Subtle Texture */}
            <CastNoise opacity={0.02} />

            {/* Subtle Vignette Framing */}
            <CastVignette eskil={false} offset={0.15} darkness={0.8} />
        </EffectComposer>
    );
}
