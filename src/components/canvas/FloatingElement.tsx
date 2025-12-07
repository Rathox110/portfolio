"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Mesh } from "three";

interface FloatingElementProps {
    position: [number, number, number];
    color: string;
    geometry?: "box" | "sphere" | "octahedron" | "torus";
    scale?: number;
    speed?: number;
    cursorPosition?: React.MutableRefObject<{ x: number; y: number }>;
}

export function FloatingElement({
    position,
    color,
    geometry = "box",
    scale = 1,
    speed = 1,
    cursorPosition,
}: FloatingElementProps) {
    const meshRef = useRef<Mesh>(null);

    useFrame((state) => {
        if (!meshRef.current) return;
        const time = state.clock.getElapsedTime();

        // Floating motion
        meshRef.current.position.y = position[1] + Math.sin(time * speed) * 0.2;

        // Rotation
        meshRef.current.rotation.x = time * 0.2 * speed;
        meshRef.current.rotation.y = time * 0.3 * speed;

        // Cursor interaction - smooth lerp (linear interpolation)
        // Default to 0,0 if ref is not provided
        const currentCursor = cursorPosition ? cursorPosition.current : { x: 0, y: 0 };

        const targetX = position[0] + currentCursor.x * 0.8;
        const targetZ = position[2] + currentCursor.y * 0.8;

        meshRef.current.position.x += (targetX - meshRef.current.position.x) * 0.03;
        meshRef.current.position.z += (targetZ - meshRef.current.position.z) * 0.03;

        // Tilt based on cursor position
        meshRef.current.rotation.z = currentCursor.x * 0.2;
    });

    return (
        <mesh ref={meshRef} position={position} scale={scale}>
            {geometry === "box" && <boxGeometry />}
            {geometry === "sphere" && <sphereGeometry args={[1, 32, 32]} />}
            {geometry === "octahedron" && <octahedronGeometry />}
            {geometry === "torus" && <torusGeometry args={[0.7, 0.2, 16, 100]} />}
            <meshStandardMaterial
                color={color}
                roughness={0.3}
                metalness={0.8}
                emissive={color}
                emissiveIntensity={0.2}
            />
        </mesh>
    );
}
