"use client";

import { Environment, PerspectiveCamera } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useEffect, useRef, useState } from "react";
import type { Group } from "three";
import { CyberGrid } from "@/components/three/CyberGrid";
import { HologramCore } from "@/components/three/HologramCore";
import { ParticleField } from "@/components/three/ParticleField";

function MouseParallax() {
  const ref = useRef<Group>(null);

  useFrame(({ pointer }) => {
    if (!ref.current) return;
    ref.current.rotation.y += (pointer.x * 0.12 - ref.current.rotation.y) * 0.035;
    ref.current.rotation.x += (-pointer.y * 0.06 - ref.current.rotation.x) * 0.035;
  });

  return (
    <group ref={ref}>
      <ParticleField mobile={typeof window !== "undefined" && window.innerWidth < 768} />
      <CyberGrid />
      <HologramCore />
    </group>
  );
}

export function HeroCanvas() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const id = window.requestIdleCallback ? window.requestIdleCallback(() => setReady(true)) : window.setTimeout(() => setReady(true), 120);
    return () => {
      if (typeof id === "number") window.clearTimeout(id);
      else window.cancelIdleCallback(id);
    };
  }, []);

  if (!ready) {
    return <div className="absolute inset-0 bg-[radial-gradient(circle_at_68%_34%,rgba(34,211,238,0.12),transparent_34%)]" />;
  }

  return (
    <Canvas dpr={[1, 1.55]} performance={{ min: 0.55 }} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}>
      <PerspectiveCamera makeDefault position={[0, 1.2, 7]} fov={54} />
      <ambientLight intensity={0.5} />
      <pointLight position={[2, 3, 4]} intensity={14} color="#22d3ee" />
      <pointLight position={[-4, 1, 2]} intensity={8} color="#d946ef" />
      <Suspense fallback={null}>
        <MouseParallax />
        <Environment preset="night" />
      </Suspense>
    </Canvas>
  );
}
