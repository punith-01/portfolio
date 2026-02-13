import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import type { Mesh } from 'three';

function GradientSphere() {
  const meshRef = useRef<Mesh>(null);
  const mesh2Ref = useRef<Mesh>(null);
  const mesh3Ref = useRef<Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.15;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.2;
    }
    if (mesh2Ref.current) {
      mesh2Ref.current.rotation.x = state.clock.getElapsedTime() * -0.1;
      mesh2Ref.current.rotation.y = state.clock.getElapsedTime() * -0.15;
    }
    if (mesh3Ref.current) {
      mesh3Ref.current.rotation.x = state.clock.getElapsedTime() * 0.08;
      mesh3Ref.current.rotation.z = state.clock.getElapsedTime() * 0.12;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
      {/* Main sphere - Blue */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[2.5, 1]} />
        <meshBasicMaterial color="#3b82f6" wireframe transparent opacity={0.15} />
      </mesh>

      {/* Second sphere - Purple */}
      <mesh ref={mesh2Ref} scale={[0.7, 0.7, 0.7]}>
        <icosahedronGeometry args={[2.5, 1]} />
        <meshBasicMaterial color="#8b5cf6" wireframe transparent opacity={0.2} />
      </mesh>

      {/* Third sphere - Pink */}
      <mesh ref={mesh3Ref} scale={[0.4, 0.4, 0.4]}>
        <dodecahedronGeometry args={[2.5, 0]} />
        <meshBasicMaterial color="#ec4899" wireframe transparent opacity={0.25} />
      </mesh>

      {/* Outer ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3.5, 0.02, 16, 100]} />
        <meshBasicMaterial color="#06b6d4" transparent opacity={0.3} />
      </mesh>

      {/* Second ring */}
      <mesh rotation={[Math.PI / 3, Math.PI / 4, 0]}>
        <torusGeometry args={[3.2, 0.02, 16, 100]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={0.2} />
      </mesh>
    </Float>
  );
}

// Floating particles
function FloatingParticles() {
  const particles = useRef<Mesh[]>([]);

  return (
    <>
      {[...Array(20)].map((_, i) => {
        const x = (Math.random() - 0.5) * 15;
        const y = (Math.random() - 0.5) * 15;
        const z = (Math.random() - 0.5) * 10;
        const scale = Math.random() * 0.1 + 0.02;
        const colors = ['#3b82f6', '#8b5cf6', '#ec4899', '#06b6d4', '#10b981'];
        const color = colors[Math.floor(Math.random() * colors.length)];

        return (
          <Float key={i} speed={1 + Math.random()} floatIntensity={0.5}>
            <mesh position={[x, y, z]} scale={[scale, scale, scale]}>
              <sphereGeometry args={[1, 8, 8]} />
              <meshBasicMaterial color={color} transparent opacity={0.6} />
            </mesh>
          </Float>
        );
      })}
    </>
  );
}

export function HeroScene() {
  return (
    <>
      <ambientLight intensity={0.8} />
      <pointLight position={[10, 10, 10]} intensity={0.5} />
      <pointLight position={[-10, -10, -10]} intensity={0.3} color="#ec4899" />
      <GradientSphere />
      <FloatingParticles />
    </>
  );
}
