
import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  PerspectiveCamera,
  Environment,
  Float,
  ContactShadows,
  MeshReflectorMaterial,
  PresentationControls,
} from '@react-three/drei';
import * as THREE from 'three';

const AnimatedLines = () => {
  const linesCount = 8;
  const lines = useMemo(() => {
    return Array.from({ length: linesCount }).map((_, i) => {
      const points = [];
      const curveHeight = 2 + Math.random() * 4;
      const curveWidth = 15 + Math.random() * 10;
      for (let j = 0; j <= 50; j++) {
        const x = (j / 50 - 0.5) * curveWidth;
        const y = Math.sin((j / 50) * Math.PI) * curveHeight + (i - linesCount / 2) * 0.5;
        const z = Math.cos((j / 50) * Math.PI * 2) * 2;
        points.push(new THREE.Vector3(x, y, z));
      }
      return new THREE.CatmullRomCurve3(points);
    });
  }, []);

  return (
    <group position={[0, -1, -5]}>
      {lines.map((curve, i) => (
        <LineItem key={i} curve={curve} index={i} />
      ))}
    </group>
  );
};

const LineItem = ({ curve, index }: { curve: THREE.CatmullRomCurve3, index: number }) => {
  const lineRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.opacity = 0.1 + Math.sin(state.clock.getElapsedTime() + index) * 0.05;
    }
    if (lineRef.current) {
      lineRef.current.rotation.z = Math.sin(state.clock.getElapsedTime() * 0.2 + index) * 0.05;
    }
  });

  return (
    <mesh ref={lineRef}>
      <tubeGeometry args={[curve, 100, 0.015, 8, false]} />
      <meshStandardMaterial
        ref={materialRef}
        color="#D4AF37"
        emissive="#D4AF37"
        emissiveIntensity={2}
        transparent
        opacity={0.15}
      />
    </mesh>
  );
};

const ConceptualSportsCar = () => {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.getElapsedTime();
    group.current.position.y = Math.sin(t * 0.5) * 0.05;
    group.current.rotation.z = Math.sin(t * 0.5) * 0.01;
  });

  return (
    <group ref={group} dispose={null} scale={1.2}>
      {/* Lower Body / Chassis */}
      <mesh castShadow receiveShadow position={[0, 0.4, 0]}>
        <boxGeometry args={[4.2, 0.6, 2]} />
        <meshStandardMaterial color="#111111" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Main Body - Aerodynamic Shape */}
      <mesh castShadow receiveShadow position={[0, 0.8, 0]}>
        <boxGeometry args={[4, 0.5, 1.9]} />
        <meshPhysicalMaterial
          color="#f8f8f8"
          metalness={0.1}
          roughness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.05}
        />
      </mesh>

      {/* Cockpit / Glass Roof */}
      <mesh castShadow position={[-0.2, 1.2, 0]}>
        <boxGeometry args={[1.8, 0.6, 1.6]} />
        <meshPhysicalMaterial
          color="#000000"
          transparent
          opacity={0.9}
          metalness={1}
          roughness={0}
          transmission={0.3}
        />
      </mesh>

      {/* Headlights */}
      <group position={[2.05, 0.75, 0.6]}>
        <mesh>
          <boxGeometry args={[0.1, 0.1, 0.4]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={2} />
        </mesh>
      </group>
      <group position={[2.05, 0.75, -0.6]}>
        <mesh>
          <boxGeometry args={[0.1, 0.1, 0.4]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={2} />
        </mesh>
      </group>

      {/* Wheels */}
      {[[-1.3, 0.4, 1], [1.3, 0.4, 1], [-1.3, 0.4, -1], [1.3, 0.4, -1]].map((pos, idx) => (
        <group key={idx} position={pos as [number, number, number]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.4, 0.4, 0.3, 32]} />
            <meshStandardMaterial color="#111111" />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0.01, 0, 0]}>
            <cylinderGeometry args={[0.25, 0.25, 0.31, 16]} />
            <meshStandardMaterial color="#333333" metalness={1} roughness={0.3} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

const SceneContent = () => {
  const { mouse } = useThree();
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);

  useFrame((state) => {
    if (cameraRef.current) {
      cameraRef.current.position.x = THREE.MathUtils.lerp(cameraRef.current.position.x, 8 + mouse.x * 3, 0.03);
      cameraRef.current.position.y = THREE.MathUtils.lerp(cameraRef.current.position.y, 4 + mouse.y * 2, 0.03);
      cameraRef.current.lookAt(0, 0.5, 0);
    }
  });

  return (
    <>
      <PerspectiveCamera ref={cameraRef} makeDefault position={[12, 5, 12]} fov={25} />

      <Environment preset="city" />
      <ambientLight intensity={0.5} />
      <spotLight position={[15, 20, 15]} angle={0.2} penumbra={1} intensity={2} castShadow color="#ffffff" />
      <pointLight position={[-10, 10, -10]} intensity={1} color="#E5E0D8" />

      <AnimatedLines />

      {/* Premium Reflective Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[100, 100]} />
        <MeshReflectorMaterial
          blur={[300, 100]}
          resolution={1024}
          mixBlur={1}
          mixStrength={60}
          roughness={1}
          depthScale={1.2}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#fdfbf7"
          metalness={0.1}
        />
      </mesh>

      <ContactShadows
        resolution={1024}
        scale={20}
        blur={2.5}
        opacity={0.4}
        far={10}
        color="#000000"
      />

      <PresentationControls
        global
        rotation={[0, -Math.PI / 6, 0]}
        polar={[-Math.PI / 15, Math.PI / 15]}
        azimuth={[-Math.PI / 6, Math.PI / 6]}
      >
        <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.2}>
          <ConceptualSportsCar />
        </Float>
      </PresentationControls>
    </>
  );
};

export const ThreeScene: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0 bg-[#FDFBF7]">
      <Canvas shadows gl={{ antialias: true, stencil: false, depth: true }}>
        <SceneContent />
      </Canvas>
      {/* Soft Vignette for focus */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_20%,rgba(229,224,216,0.3)_100%)]"></div>
    </div>
  );
};

