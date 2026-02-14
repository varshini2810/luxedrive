
import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Points, PointMaterial, Instances, Instance, Float } from '@react-three/drei';
import * as THREE from 'three';

const ParticleGalaxy = () => {
    const points = useMemo(() => {
        const p = new Float32Array(2000 * 3);
        for (let i = 0; i < 2000; i++) {
            p[i * 3] = (Math.random() - 0.5) * 10;
            p[i * 3 + 1] = (Math.random() - 0.5) * 10;
            p[i * 3 + 2] = (Math.random() - 0.5) * 10;
        }
        return p;
    }, []);

    const ref = useRef<THREE.Points>(null);

    useFrame((state) => {
        if (!ref.current) return;
        ref.current.rotation.y = state.clock.getElapsedTime() * 0.05;
        ref.current.rotation.z = state.clock.getElapsedTime() * 0.03;
    });

    return (
        <Points ref={ref} positions={points} stride={3} frustumCulled={false}>
            <PointMaterial
                transparent
                color="#ffffff"
                size={0.015}
                sizeAttenuation={true}
                depthWrite={false}
                opacity={0.4}
            />
        </Points>
    );
};

const FlowGrid = () => {
    const meshRef = useRef<THREE.Mesh>(null);

    const shaderArgs = useMemo(() => ({
        uniforms: {
            uTime: { value: 0 },
            uColor: { value: new THREE.Color("#111111") },
        },
        vertexShader: `
            varying vec2 vUv;
            uniform float uTime;
            void main() {
                vUv = uv;
                vec3 pos = position;
                pos.z += sin(pos.x * 2.0 + uTime) * 0.1;
                pos.z += cos(pos.y * 2.0 + uTime) * 0.1;
                gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
            }
        `,
        fragmentShader: `
            varying vec2 vUv;
            uniform vec3 uColor;
            void main() {
                float line = step(0.98, fract(vUv.x * 20.0)) + step(0.98, fract(vUv.y * 20.0));
                gl_FragColor = vec4(uColor, line * 0.2);
            }
        `
    }), []);

    useFrame((state) => {
        if (meshRef.current) {
            (meshRef.current.material as THREE.ShaderMaterial).uniforms.uTime.value = state.clock.getElapsedTime();
        }
    });

    return (
        <mesh ref={meshRef} rotation={[-Math.PI / 2.5, 0, 0]} position={[0, -1, -2]}>
            <planeGeometry args={[10, 10, 50, 50]} />
            <shaderMaterial args={[shaderArgs]} transparent />
        </mesh>
    );
};

const LightStreaks = () => {
    const groupRef = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.children.forEach((streak: any, i) => {
                streak.position.x += 0.01 * (i + 1) * 0.5;
                if (streak.position.x > 5) streak.position.x = -5;
            });
        }
    });

    return (
        <group ref={groupRef}>
            {[...Array(5)].map((_, i) => (
                <mesh key={i} position={[Math.random() * 10 - 5, Math.random() * 4 - 2, -3]}>
                    <planeGeometry args={[2, 0.005]} />
                    <meshBasicMaterial color="#ffffff" transparent opacity={0.1} />
                </mesh>
            ))}
        </group>
    );
};

const Scene = () => {
    const { camera, mouse } = useThree();

    useFrame(() => {
        camera.position.x += (mouse.x * 0.5 - camera.position.x) * 0.05;
        camera.position.y += (mouse.y * 0.5 - camera.position.y) * 0.05;
        camera.lookAt(0, 0, 0);
    });

    return (
        <>
            <ParticleGalaxy />
            <FlowGrid />
            <LightStreaks />
            <ambientLight intensity={0.5} />
        </>
    );
};

export const CinematicBackground: React.FC = () => {
    return (
        <div className="fixed inset-0 z-0 bg-black pointer-events-none">
            <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
                <Scene />
            </Canvas>
            {/* Cinematic Vignette */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_100%)] opacity-60" />
        </div>
    );
};
