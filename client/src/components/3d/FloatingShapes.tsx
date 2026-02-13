import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

// Floating Sphere
function FloatingSphere({ position, color, speed }: { position: [number, number, number]; color: string; speed: number }) {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x = state.clock.elapsedTime * speed * 0.2;
            meshRef.current.rotation.y = state.clock.elapsedTime * speed * 0.3;
        }
    });

    return (
        <Float speed={speed} rotationIntensity={0.5} floatIntensity={0.5}>
            <mesh ref={meshRef} position={position}>
                <sphereGeometry args={[1, 32, 32]} />
                <MeshDistortMaterial
                    color={color}
                    transparent
                    opacity={0.15}
                    distort={0.3}
                    speed={2}
                    wireframe
                />
            </mesh>
        </Float>
    );
}

// Floating Box
function FloatingBox({ position, color, speed }: { position: [number, number, number]; color: string; speed: number }) {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x = state.clock.elapsedTime * speed * 0.15;
            meshRef.current.rotation.y = state.clock.elapsedTime * speed * 0.25;
        }
    });

    return (
        <Float speed={speed} rotationIntensity={0.3} floatIntensity={0.4}>
            <mesh ref={meshRef} position={position}>
                <boxGeometry args={[1.5, 1.5, 1.5]} />
                <meshBasicMaterial color={color} wireframe transparent opacity={0.1} />
            </mesh>
        </Float>
    );
}

// Floating Torus
function FloatingTorus({ position, color, speed }: { position: [number, number, number]; color: string; speed: number }) {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x = state.clock.elapsedTime * speed * 0.1;
            meshRef.current.rotation.z = state.clock.elapsedTime * speed * 0.2;
        }
    });

    return (
        <Float speed={speed} rotationIntensity={0.4} floatIntensity={0.6}>
            <mesh ref={meshRef} position={position}>
                <torusGeometry args={[1, 0.4, 16, 100]} />
                <meshBasicMaterial color={color} wireframe transparent opacity={0.12} />
            </mesh>
        </Float>
    );
}

// Particles
function Particles() {
    const particlesRef = useRef<THREE.Points>(null);
    const count = 50; // Reduced from 100

    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) {
        positions[i] = (Math.random() - 0.5) * 20;
    }

    useFrame((state) => {
        if (particlesRef.current) {
            particlesRef.current.rotation.y = state.clock.elapsedTime * 0.03; // Slower rotation
        }
    });

    return (
        <points ref={particlesRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={count}
                    array={positions}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial size={0.05} color="#ffffff" transparent opacity={0.4} />
        </points>
    );
}

// Main Component
export function FloatingShapes() {
    return (
        <>
            {/* Ambient Lighting */}
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={0.6} color="#8b5cf6" />
            <pointLight position={[-10, -10, -10]} intensity={0.4} color="#3b82f6" />

            {/* Reduced number of shapes for better performance */}
            <FloatingSphere position={[3, 2, -5]} color="#8b5cf6" speed={1} />
            <FloatingSphere position={[-4, -1, -8]} color="#3b82f6" speed={0.8} />
            <FloatingBox position={[5, -2, -6]} color="#ec4899" speed={0.9} />

            {/* Particles */}
            <Particles />
        </>
    );
}
