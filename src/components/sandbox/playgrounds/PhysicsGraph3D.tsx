'use client';
import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useSandboxStore } from '@/store/sandboxStore';
import * as THREE from 'three';

function AnimatedBox() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Read rotation variables from the sandbox engine (defined by the Admin JSON)
  const rotX = useSandboxStore((state) => state.variables['rotX']?.value ?? 0);
  const rotY = useSandboxStore((state) => state.variables['rotY']?.value ?? 0);
  const rotZ = useSandboxStore((state) => state.variables['rotZ']?.value ?? 0);

  useFrame(() => {
    if (meshRef.current) {
      // Directly apply the rotation from the sliders
      meshRef.current.rotation.x = rotX;
      meshRef.current.rotation.y = rotY;
      meshRef.current.rotation.z = rotZ;
      
      // Keep a static scale for this demonstration
      meshRef.current.scale.set(1.5, 1.5, 1.5);
    }
  });

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color="#0070f3" wireframe={true} />
      <meshStandardMaterial color="#0070f3" transparent opacity={0.8} />
    </mesh>
  );
}

export default function PhysicsGraph3D() {
  return (
    <div style={{ width: '100%', height: '400px', border: '1px solid #eaeaea', borderRadius: '12px', background: 'var(--background)', overflow: 'hidden' }}>
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        <AnimatedBox />
        <OrbitControls enableZoom={false} autoRotate={false} />
      </Canvas>
    </div>
  );
}
