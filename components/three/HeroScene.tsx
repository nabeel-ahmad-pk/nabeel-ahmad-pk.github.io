"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Line, Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

type NodeDef = { pos: [number, number, number]; r: number; accent?: boolean };

const NODES: NodeDef[] = [
  { pos: [0, 0, 0], r: 0.5, accent: true },
  { pos: [1.85, 0.9, 0.3], r: 0.16 },
  { pos: [-1.7, 1.25, -0.4], r: 0.12, accent: true },
  { pos: [1.5, -1.45, -0.6], r: 0.2 },
  { pos: [-1.9, -0.85, 0.5], r: 0.1 },
  { pos: [0.5, 1.95, -0.8], r: 0.09 },
  { pos: [-0.55, -2.05, 0.6], r: 0.14, accent: true },
  { pos: [2.5, -0.15, -1.2], r: 0.08 },
  { pos: [-2.55, 0.2, -0.9], r: 0.11 },
];

function Core() {
  const shell = useRef<THREE.Mesh>(null);
  const wire = useRef<THREE.Mesh>(null);
  const inner = useRef<THREE.Mesh>(null);
  const group = useRef<THREE.Group>(null);

  useFrame((state, dt) => {
    if (shell.current) {
      shell.current.rotation.y += dt * 0.12;
      shell.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.18) * 0.16;
    }
    if (wire.current) {
      wire.current.rotation.y += dt * 0.12;
      wire.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.18) * 0.16;
    }
    if (inner.current) {
      inner.current.rotation.y -= dt * 0.25;
      inner.current.rotation.z += dt * 0.06;
    }
    if (group.current) {
      group.current.rotation.y = state.pointer.x * 0.22 + state.clock.elapsedTime * 0.03;
      group.current.rotation.x = -state.pointer.y * 0.16;
    }
  });

  return (
    <group ref={group}>
      <mesh ref={shell}>
        <icosahedronGeometry args={[1.32, 1]} />
        <meshStandardMaterial
          color="#1a2129"
          metalness={0.95}
          roughness={0.22}
          flatShading
          emissive="#0a1410"
          emissiveIntensity={0.6}
        />
      </mesh>
      <mesh ref={wire} scale={1.005}>
        <icosahedronGeometry args={[1.32, 1]} />
        <meshBasicMaterial color="#c2f36b" wireframe transparent opacity={0.16} />
      </mesh>
      <mesh ref={inner}>
        <octahedronGeometry args={[0.62, 0]} />
        <meshStandardMaterial color="#c2f36b" metalness={0.4} roughness={0.25} emissive="#c2f36b" emissiveIntensity={0.5} />
      </mesh>
      <mesh scale={2.05}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshBasicMaterial color="#c2f36b" wireframe transparent opacity={0.05} />
      </mesh>
    </group>
  );
}

function Nodes() {
  const group = useRef<THREE.Group>(null);
  useFrame((state, dt) => {
    if (!group.current) return;
    group.current.rotation.y += dt * 0.07;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.12) * 0.08;
  });

  const lines = useMemo(
    () =>
      NODES.slice(1).map((n) => ({
        start: new THREE.Vector3(...NODES[0].pos),
        end: new THREE.Vector3(...n.pos),
      })),
    []
  );

  return (
    <group ref={group}>
      {NODES.map((n, i) => (
        <mesh key={i} position={n.pos}>
          <icosahedronGeometry args={[n.r, 1]} />
          <meshStandardMaterial
            color={n.accent ? "#c2f36b" : "#dfe6ee"}
            metalness={0.8}
            roughness={0.3}
            emissive={n.accent ? "#c2f36b" : "#000000"}
            emissiveIntensity={n.accent ? 0.55 : 0}
          />
        </mesh>
      ))}
      {lines.map((l, i) => (
        <Line
          key={i}
          points={[l.start, l.end]}
          color="#c2f36b"
          lineWidth={0.7}
          transparent
          opacity={0.22}
        />
      ))}
      <Line
        points={NODES.slice(1).map((n) => new THREE.Vector3(...n.pos)).concat([new THREE.Vector3(...NODES[1].pos)])}
        color="#78ddf0"
        lineWidth={0.5}
        transparent
        opacity={0.14}
      />
    </group>
  );
}

function Ring({ radius, tilt, speed, color, opacity }: { radius: number; tilt: number; speed: number; color: string; opacity: number }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.z += dt * speed;
  });
  const points = useMemo(() => {
    const p: THREE.Vector3[] = [];
    for (let i = 0; i <= 128; i++) {
      const a = (i / 128) * Math.PI * 2;
      p.push(new THREE.Vector3(Math.cos(a) * radius, Math.sin(a) * radius, 0));
    }
    return p;
  }, [radius]);
  return (
    <group ref={ref} rotation={[tilt, 0, 0]}>
      <Line points={points} color={color} lineWidth={0.6} transparent opacity={opacity} />
    </group>
  );
}

function Dust({ count = 320 }: { count?: number }) {
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3 + Math.random() * 4.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.6;
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);

  const ref = useRef<THREE.Points>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.02;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled>
      <PointMaterial transparent color="#78ddf0" size={0.02} sizeAttenuation depthWrite={false} opacity={0.55} />
    </Points>
  );
}

function CameraRig() {
  const { camera } = useThree();
  const aim = useRef(new THREE.Vector3(0, 0, 6.2));
  useFrame((state) => {
    // The camera drifts toward the pointer, slowly enough to stay calm.
    const tx = state.pointer.x * 0.55;
    const ty = state.pointer.y * 0.38;
    camera.position.x += (tx - camera.position.x) * 0.045;
    camera.position.y += (ty - camera.position.y) * 0.045;
    aim.current.set(tx * 0.15, ty * 0.15, 0);
    camera.lookAt(aim.current);
  });
  return null;
}

export default function HeroScene({ quality = "high" }: { quality?: "high" | "low" }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;

  return (
    <Canvas
      dpr={quality === "high" ? [1, 1.75] : [1, 1.25]}
      camera={{ position: [0, 0, 6.2], fov: 42 }}
      gl={{ antialias: quality === "high", alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.1;
      }}
      onError={() => setFailed(true)}
      style={{ pointerEvents: "none" }}
      aria-hidden
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 4]} intensity={2.4} color="#ffffff" />
      <directionalLight position={[-5, -2, 2]} intensity={1.6} color="#78ddf0" />
      <pointLight position={[0, 0, 2]} intensity={8} color="#c2f36b" distance={7} decay={2} />
      <Float speed={1.1} rotationIntensity={0.15} floatIntensity={0.5}>
        <Core />
        <Nodes />
        <Ring radius={2.5} tilt={Math.PI / 2.6} speed={0.06} color="#c2f36b" opacity={0.32} />
        <Ring radius={3.05} tilt={Math.PI / 1.9} speed={-0.04} color="#78ddf0" opacity={0.16} />
      </Float>
      <Dust count={quality === "high" ? 340 : 140} />
      <CameraRig />
      <fog attach="fog" args={["#07090d", 8, 16]} />
    </Canvas>
  );
}
