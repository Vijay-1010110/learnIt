'use client';
import { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Line, Cone } from '@react-three/drei';
import { useSandboxStore } from '@/store/sandboxStore';
import * as THREE from 'three';
import * as math from 'mathjs';

// Configuration for surface grid
const GRID_SIZE = 30;
const GRID_MIN = -5;
const GRID_MAX = 5;

// Throttle configuration
const TARGET_FPS = 24;
const FRAME_DURATION = 1000 / TARGET_FPS;

/**
 * Parses and evaluates mathematical expressions dynamically.
 */
function ParametricSurface({ funcDef, scope }: { funcDef: any, scope: any }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Pre-compile function
  const compiledFunc = useMemo(() => {
    try {
      return math.compile(funcDef.expr);
    } catch (e) {
      return null;
    }
  }, [funcDef.expr]);

  // Generate initial geometry
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(GRID_MAX - GRID_MIN, GRID_MAX - GRID_MIN, GRID_SIZE, GRID_SIZE);
    // Rotate to lie flat on XZ plane by default
    geo.rotateX(-Math.PI / 2);
    return geo;
  }, []);

  const lastUpdate = useRef<number>(0);

  useFrame((state) => {
    const now = performance.now();
    if (now - lastUpdate.current < FRAME_DURATION) return;
    lastUpdate.current = now;

    if (!meshRef.current || !compiledFunc) return;
    
    const geo = meshRef.current.geometry as THREE.PlaneGeometry;
    const position = geo.attributes.position;
    
    // Evaluate Z for each X, Y vertex
    for (let i = 0; i < position.count; i++) {
      const x = position.getX(i);
      const z = position.getZ(i); // Since we rotated the plane, local Y became local Z
      
      try {
        const y = compiledFunc.evaluate({ ...scope, x, y: z }); // Passing 'y' as the depth coordinate for the math function
        position.setY(i, y);
      } catch (e) {
        position.setY(i, 0); // fallback
      }
    }
    
    position.needsUpdate = true;
    geo.computeVertexNormals(); // Recompute normals for accurate lighting
  });

  return (
    <mesh ref={meshRef} geometry={geometry}>
      <meshStandardMaterial 
        color={funcDef.color || "#0070f3"} 
        side={THREE.DoubleSide} 
        wireframe={false}
        transparent={funcDef.opacity < 1}
        opacity={funcDef.opacity || 1}
      />
    </mesh>
  );
}

/**
 * Renders a dynamic 3D Point
 */
function DynamicPoint3D({ pointDef, scope }: { pointDef: any, scope: any }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  const compiled = useMemo(() => {
    try {
      return {
        x: math.compile(pointDef.xExpr),
        y: math.compile(pointDef.yExpr),
        z: math.compile(pointDef.zExpr),
      };
    } catch(e) { return null; }
  }, [pointDef]);

  const lastUpdate = useRef<number>(0);

  useFrame(() => {
    const now = performance.now();
    if (now - lastUpdate.current < FRAME_DURATION) return;
    lastUpdate.current = now;

    if (!meshRef.current || !compiled) return;
    try {
      const x = compiled.x.evaluate(scope);
      const y = compiled.y.evaluate(scope);
      const z = compiled.z.evaluate(scope);
      meshRef.current.position.set(x, y, z);
    } catch(e) {}
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[0.2, 16, 16]} />
      <meshStandardMaterial color={pointDef.color || "#ff0000"} />
      {pointDef.label && (
        <Text position={[0, 0.4, 0]} fontSize={0.3} color={pointDef.color || "#000"} anchorX="center" anchorY="middle">
          {pointDef.label}
        </Text>
      )}
    </mesh>
  );
}

/**
 * Renders a dynamic 3D Vector (Line + Cone Head)
 */
function DynamicVector3D({ vectorDef, scope }: { vectorDef: any, scope: any }) {
  const lineRef = useRef<any>(null);
  const coneRef = useRef<THREE.Mesh>(null);

  const compiled = useMemo(() => {
    try {
      return {
        sx: math.compile(vectorDef.startX || '0'),
        sy: math.compile(vectorDef.startY || '0'),
        sz: math.compile(vectorDef.startZ || '0'),
        ex: math.compile(vectorDef.endX),
        ey: math.compile(vectorDef.endY),
        ez: math.compile(vectorDef.endZ),
      };
    } catch(e) { return null; }
  }, [vectorDef]);

  const lastUpdate = useRef<number>(0);
  const [points, setPoints] = useState<[number, number, number][]>([[0,0,0], [1,1,1]]);

  useFrame(() => {
    const now = performance.now();
    if (now - lastUpdate.current < FRAME_DURATION) return;
    lastUpdate.current = now;

    if (!compiled || !coneRef.current) return;
    
    try {
      const sx = compiled.sx.evaluate(scope);
      const sy = compiled.sy.evaluate(scope);
      const sz = compiled.sz.evaluate(scope);
      
      const ex = compiled.ex.evaluate(scope);
      const ey = compiled.ey.evaluate(scope);
      const ez = compiled.ez.evaluate(scope);

      setPoints([[sx, sy, sz], [ex, ey, ez]]);

      // Update Cone position and rotation
      const startVec = new THREE.Vector3(sx, sy, sz);
      const endVec = new THREE.Vector3(ex, ey, ez);
      coneRef.current.position.copy(endVec);
      
      // Orient the cone to point from start to end
      const direction = endVec.clone().sub(startVec).normalize();
      // The cone points up (Y-axis) by default, so we need to rotate it to match `direction`
      const up = new THREE.Vector3(0, 1, 0);
      const quaternion = new THREE.Quaternion().setFromUnitVectors(up, direction);
      coneRef.current.setRotationFromQuaternion(quaternion);

    } catch(e) {}
  });

  return (
    <group>
      <Line 
        ref={lineRef}
        points={points} 
        color={vectorDef.color || "#16a34a"} 
        lineWidth={3} 
      />
      <mesh ref={coneRef}>
        <coneGeometry args={[0.2, 0.6, 16]} />
        <meshStandardMaterial color={vectorDef.color || "#16a34a"} />
        {vectorDef.label && (
          <Text position={[0, 0.5, 0]} fontSize={0.3} color={vectorDef.color || "#000"} anchorX="center" anchorY="bottom">
            {vectorDef.label}
          </Text>
        )}
      </mesh>
    </group>
  );
}

/**
 * Renders a dynamic 3D physics object (sphere or cube)
 */
function DynamicObject3D({ objectDef, scope, gravity = -9.8 }: { objectDef: any, scope: any, gravity?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  const [position, setPosition] = useState<[number, number, number]>(
    objectDef.initialPosition ? [objectDef.initialPosition[0], objectDef.initialPosition[1], objectDef.initialPosition[2]] : [0, 5, 0]
  );
  
  const velocity = useRef<[number, number, number]>(
    objectDef.initialVelocity ? [objectDef.initialVelocity[0], objectDef.initialVelocity[1], objectDef.initialVelocity[2]] : [0, 0, 0]
  );

  const compiledYExpr = useMemo(() => {
    if (!objectDef.yExpr) return null;
    try { return math.compile(objectDef.yExpr); } catch(e) { return null; }
  }, [objectDef.yExpr]);

  const lastUpdate = useRef<number>(0);
  const time = useRef<number>(0); // internal simulation time

  useFrame((state) => {
    const now = performance.now();
    const dt = (now - lastUpdate.current) / 1000; // delta time in seconds
    if (dt < (1 / TARGET_FPS)) return;
    lastUpdate.current = now;
    time.current += dt;

    if (!meshRef.current) return;

    if (compiledYExpr) {
      // Expression driven
      try {
        const y = compiledYExpr.evaluate({ ...scope, t: time.current });
        meshRef.current.position.setY(y);
      } catch (e) { }
    } else {
      // Physics driven
      velocity.current[1] += gravity * dt; // apply gravity
      
      const newY = meshRef.current.position.y + velocity.current[1] * dt;
      if (newY < 0.5) { // simple floor collision
        meshRef.current.position.y = 0.5;
        velocity.current[1] = -velocity.current[1] * 0.8; // bounce with dampening
      } else {
        meshRef.current.position.y = newY;
      }
      
      meshRef.current.position.x += velocity.current[0] * dt;
      meshRef.current.position.z += velocity.current[2] * dt;
    }
  });

  return (
    <mesh ref={meshRef} position={position} castShadow receiveShadow>
      {objectDef.type === 'cube' ? <boxGeometry args={[1, 1, 1]} /> : <sphereGeometry args={[0.5, 32, 32]} />}
      <meshStandardMaterial color={objectDef.color || '#f59e0b'} roughness={0.4} metalness={0.2} />
    </mesh>
  );
}

/**
 * Main 3D Engine Component
 */
export default function PhysicsGraph3D({ config }: { config?: any }) {
  const variables = useSandboxStore((state) => state.variables);
  const layout = useSandboxStore((state) => state.layout);
  
  // Build math scope from sandbox variables
  const scope = useMemo(() => {
    const s: Record<string, number> = {};
    Object.values(variables).forEach(v => {
      s[v.id] = Number(v.value);
    });
    return s;
  }, [variables]);

  // Extract config with fallbacks
  const funcs = config?.functions3d || [];
  const points = config?.points3d || [];
  const vectors = config?.vectors3d || [];
  const objects = config?.objects || [];
  const gravity = config?.gravity !== undefined ? config?.gravity : -9.8;

  return (
    <div className="card" style={{ 
      width: '100%', 
      height: layout?.height || '400px',
      position: 'relative',
      overflow: 'hidden',
      background: '#fafafa',
      padding: 0
    }}>
      <Canvas camera={{ position: [8, 8, 8], fov: 45 }}>
        <color attach="background" args={['#fafafa']} />
        
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />

        <OrbitControls enableZoom={layout?.enableZoom || false} enablePan={layout?.enableZoom || false} autoRotate={false} makeDefault />

        {/* Axes Helper */}
        <axesHelper args={[5]} />
        <gridHelper args={[10, 10, '#ddd', '#eee']} position={[0, -0.01, 0]} />

        {/* Dynamic Surfaces */}
        {funcs.map((f: any) => (
          <ParametricSurface key={f.id} funcDef={f} scope={scope} />
        ))}

        {/* Dynamic Points */}
        {points.map((p: any) => (
          <DynamicPoint3D key={p.id} pointDef={p} scope={scope} />
        ))}

        {/* Dynamic Vectors */}
        {vectors.map((v: any) => (
          <DynamicVector3D key={v.id} vectorDef={v} scope={scope} />
        ))}

        {/* Physics Objects (V2 Schema) */}
        {objects.map((obj: any, idx: number) => (
          <DynamicObject3D key={`obj-${idx}`} objectDef={obj} scope={scope} gravity={gravity} />
        ))}

      </Canvas>
    </div>
  );
}
