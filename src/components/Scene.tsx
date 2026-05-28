"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useRef } from "react";
import { Mesh } from "three";

function RotatingKnot() {
  const ref = useRef<Mesh>(null);

  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.x += 0.008;
      ref.current.rotation.y += 0.01;
      ref.current.rotation.z += 0.005;
    }
  });

  return (
    <mesh ref={ref}>
      <torusKnotGeometry args={[1.2, 0.35, 128, 32]} />
      <meshStandardMaterial
        color="#38bdf8"
        emissive="#38bdf8"
        emissiveIntensity={0.12}
        metalness={0.6}
        roughness={0.25}
      />
    </mesh>
  );
}

function FloatingRing() {
  const ref = useRef<Mesh>(null);

  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.y += 0.01;
      ref.current.position.y = Math.sin(Date.now() / 1000 * 0.8) * 0.35;
    }
  });

  return (
    <mesh ref={ref}>
      <torusGeometry args={[2.5, 0.08, 30, 120]} />
      <meshStandardMaterial
        color="#f97316"
        emissive="#f97316"
        emissiveIntensity={0.1}
        roughness={0.3}
      />
    </mesh>
  );
}

export default function Scene() {
  return (
    <div className="rounded-[2rem] overflow-hidden shadow-2xl border border-white/10 bg-slate-950/70">
      <Canvas style={{ height: "420px" }}>
        <ambientLight intensity={0.45} />
        <directionalLight position={[3, 2, 2]} intensity={1} />
        <pointLight position={[-3, 1, -2]} intensity={0.4} />
        <RotatingKnot />
        <FloatingRing />
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.45} />
      </Canvas>
    </div>
  );
}
