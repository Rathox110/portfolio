"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { Suspense, useRef } from "react";
import { FloatingElement } from "./FloatingElement";
import { ParticleField } from "./ParticleField";
import { GeometricShape } from "./GeometricShapes";
import { useCursorTracking } from "@/hooks/useCursorTracking";

// Separate component for cursor light to avoid re-renders
function CursorLight({ cursorRef }: { cursorRef: React.MutableRefObject<{ x: number; y: number }> }) {
    const lightRef = useRef<any>(null);

    useFrame(() => {
        if (lightRef.current) {
            lightRef.current.position.x = cursorRef.current.x * 5;
            lightRef.current.position.y = cursorRef.current.y * 5;
        }
    });

    return (
        <pointLight
            ref={lightRef}
            position={[0, 0, 5]}
            intensity={0.8}
            color="#ffffff"
            distance={15}
        />
    );
}

export default function Scene() {
    const cursorRef = useCursorTracking();

    return (
        <div className="fixed inset-0 z-0">
            <Canvas
                camera={{ position: [0, 0, 10], fov: 45 }}
                dpr={[1, 2]} // Handle high DPI screens
                performance={{ min: 0.5 }} // Allow downgrading on slow devices
            >
                <Suspense fallback={null}>
                    <ambientLight intensity={0.5} />
                    <pointLight position={[10, 10, 10]} intensity={1} color="#00f0ff" />
                    <pointLight position={[-10, -10, -10]} intensity={1} color="#7000ff" />

                    {/* Dynamic cursor-following light */}
                    <CursorLight cursorRef={cursorRef} />

                    {/* Particle Field */}
                    <ParticleField count={500} cursorPosition={cursorRef} />

                    {/* Original Floating Elements with cursor interaction */}
                    <FloatingElement
                        position={[4, 2, 0]}
                        color="#00f0ff"
                        geometry="octahedron"
                        scale={0.8}
                        speed={0.8}
                        cursorPosition={cursorRef}
                    />

                    <FloatingElement
                        position={[-4, -1, -2]}
                        color="#7000ff"
                        geometry="box"
                        scale={0.6}
                        speed={0.6}
                        cursorPosition={cursorRef}
                    />

                    <FloatingElement
                        position={[3, -3, -1]}
                        color="#00ff00"
                        geometry="torus"
                        scale={0.5}
                        speed={0.5}
                        cursorPosition={cursorRef}
                    />

                    <FloatingElement
                        position={[-3, 3, -3]}
                        color="#ff00ff"
                        geometry="sphere"
                        scale={0.4}
                        speed={0.7}
                        cursorPosition={cursorRef}
                    />

                    {/* New Geometric Shapes */}
                    <GeometricShape
                        position={[5, -2, -2]}
                        color="#ff6b00"
                        geometry="icosahedron"
                        scale={0.5}
                        speed={0.6}
                        cursorPosition={cursorRef}
                    />

                    <GeometricShape
                        position={[-5, 1, -1]}
                        color="#00ffff"
                        geometry="dodecahedron"
                        scale={0.4}
                        speed={0.5}
                        cursorPosition={cursorRef}
                    />

                    <GeometricShape
                        position={[2, 4, -3]}
                        color="#ff00aa"
                        geometry="tetrahedron"
                        scale={0.6}
                        speed={0.8}
                        cursorPosition={cursorRef}
                    />

                    <GeometricShape
                        position={[-2, -4, 1]}
                        color="#aaff00"
                        geometry="icosahedron"
                        scale={0.45}
                        speed={0.7}
                        cursorPosition={cursorRef}
                    />

                    <Environment preset="city" />
                </Suspense>
            </Canvas>
        </div>
    );
}
