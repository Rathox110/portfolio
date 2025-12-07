"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Mesh } from "three";

interface GeometricShapeProps {
    position: [number, number, number];
    color: string;
    geometry: "icosahedron" | "tetrahedron" | "dodecahedron";
    scale?: number;
    speed?: number;
    cursorPosition: React.MutableRefObject<{ x: number; y: number }>;
}

export function GeometricShape({
    position,
    color,
    geometry,
    scale = 1,
    speed = 1,
    cursorPosition,
}: GeometricShapeProps) {
    const meshRef = useRef<Mesh>(null);

    useFrame((state) => {
        if (!meshRef.current) return;
        const time = state.clock.getElapsedTime();

        // Floating motion
        meshRef.current.position.y = position[1] + Math.sin(time * speed) * 0.3;

        // Rotation
        meshRef.current.rotation.x = time * 0.15 * speed;
        meshRef.current.rotation.y = time * 0.2 * speed;
        meshRef.current.rotation.z = time * 0.1 * speed;

        // Cursor interaction - smooth lerp
        const currentCursor = cursorPosition.current;
        const targetX = position[0] + currentCursor.x * 0.5;
        const targetZ = position[2] + currentCursor.y * 0.5;

        meshRef.current.position.x += (targetX - meshRef.current.position.x) * 0.05;
        meshRef.current.position.z += (targetZ - meshRef.current.position.z) * 0.05;
    });

    return (
        <mesh ref={meshRef} position={position} scale={scale}>
            {geometry === "icosahedron" && <icosahedronGeometry args={[1, 0]} />}
            {geometry === "tetrahedron" && <tetrahedronGeometry args={[1, 0]} />}
            {geometry === "dodecahedron" && <dodecahedronGeometry args={[1, 0]} />}
            <meshStandardMaterial
                color={color}
                roughness={0.2}
                metalness={0.9}
                emissive={color}
                emissiveIntensity={0.3}
                wireframe={Math.random() > 0.5}
            />
        </mesh>
    );
}
