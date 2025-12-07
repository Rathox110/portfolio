"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ParticleFieldProps {
    count?: number;
    cursorPosition: React.MutableRefObject<{ x: number; y: number }>;
}

export function ParticleField({ count = 500, cursorPosition }: ParticleFieldProps) {
    const pointsRef = useRef<THREE.Points>(null);
    const particlesPosition = useMemo(() => {
        const positions = new Float32Array(count * 3);

        for (let i = 0; i < count; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 20;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
        }

        return positions;
    }, [count]);

    useFrame((state) => {
        if (!pointsRef.current) return;

        const time = state.clock.getElapsedTime();
        const positions = pointsRef.current.geometry.attributes.position.array as Float32Array;
        const currentCursor = cursorPosition.current;

        for (let i = 0; i < count; i++) {
            const i3 = i * 3;

            // Original positions
            const x = positions[i3];
            const z = positions[i3 + 2];

            // Gentle wave motion
            positions[i3 + 1] = Math.sin(time * 0.3 + x * 0.5) * 0.5 + Math.cos(time * 0.2 + z * 0.3) * 0.5;

            // React to cursor
            const dx = x - currentCursor.x * 5;
            const dz = z - currentCursor.y * 5;
            const distance = Math.sqrt(dx * dx + dz * dz);

            if (distance < 3) {
                const force = (3 - distance) * 0.1;
                positions[i3] += dx * force * 0.01;
                positions[i3 + 2] += dz * force * 0.01;
            }
        }

        pointsRef.current.geometry.attributes.position.needsUpdate = true;
        pointsRef.current.rotation.y = time * 0.05;
    });

    return (
        <points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={count}
                    array={particlesPosition}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.05}
                color="#00f0ff"
                transparent
                opacity={0.6}
                sizeAttenuation
                blending={THREE.AdditiveBlending}
            />
        </points>
    );
}
