
import React, { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, MeshTransmissionMaterial, Float, FloatProps, PresentationControls } from '@react-three/drei';
import * as THREE from 'three';

interface RareCar3DProps {
    color: string;
    isHovered?: boolean;
}

const CarBody = ({ color, isHovered }: RareCar3DProps) => {
    const meshRef = useRef<THREE.Mesh>(null);

    // Luxury Color Palette Map
    const colors: Record<string, string> = {
        red: "#8B0000",      // Performance Red
        blue: "#001F3F",     // Electric Blue
        gold: "#D4AF37",     // Luxury Gold
        green: "#013220",    // Racing Green
        white: "#F5F5F5",    // Pearl White
    };

    const activeColor = colors[color] || color;

    useFrame((state) => {
        if (!meshRef.current) return;
        const t = state.clock.getElapsedTime();
        // Subtle floating idle motion
        meshRef.current.position.y = Math.sin(t * 0.5) * 0.05;
        meshRef.current.rotation.y += 0.002;
    });

    return (
        <group>
            {/* Main Body - Placeholder primitive that looks sleek */}
            <mesh ref={meshRef}>
                <capsuleGeometry args={[0.5, 1.5, 32, 32]} />
                <meshPhysicalMaterial
                    color={activeColor}
                    metalness={0.9}
                    roughness={0.1}
                    clearcoat={1.0}
                    clearcoatRoughness={0.1}
                    reflectivity={1.0}
                    envMapIntensity={2.0}
                    emissive={isHovered ? activeColor : "#000000"}
                    emissiveIntensity={isHovered ? 0.2 : 0}
                />
            </mesh>

            {/* Soft Ground Reflection / Glow */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.6, 0]}>
                <planeGeometry args={[4, 4]} />
                <meshBasicMaterial
                    color={activeColor}
                    transparent
                    opacity={0.05}
                    alphaMap={new THREE.TextureLoader().load('https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/gradient.png')}
                />
            </mesh>
        </group>
    );
};

export const RareCar3D: React.FC<RareCar3DProps> = ({ color }) => {
    const [hovered, setHovered] = useState(false);

    return (
        <div
            className="w-full h-full relative"
            onPointerEnter={() => setHovered(true)}
            onPointerLeave={() => setHovered(false)}
        >
            <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
                <PresentationControls
                    global
                    snap
                    rotation={[0, 0.3, 0]}
                    polar={[-Math.PI / 3, Math.PI / 3]}
                    azimuth={[-Math.PI / 1.4, Math.PI / 1.4]}
                >
                    <CarBody color={color} isHovered={hovered} />
                </PresentationControls>

                {/* Studio Lighting */}
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} castShadow />
                <pointLight position={[-10, -10, -10]} intensity={1} color={color} />
                <Environment preset="studio" />
            </Canvas>
        </div>
    );
};
