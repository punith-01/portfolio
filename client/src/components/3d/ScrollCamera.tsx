import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export function ScrollCamera() {
    const { camera } = useThree();

    // Disabled scroll-tied camera movement for better scrolling performance
    // Camera now stays in fixed position

    useFrame((state) => {
        // Subtle idle animation only
        camera.position.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.2;
        camera.position.y = Math.cos(state.clock.elapsedTime * 0.15) * 0.1;
    });

    return null;
}
