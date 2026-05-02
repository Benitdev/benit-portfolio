"use client";

import { Environment, PerspectiveCamera } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import type { Group } from "three";
import { CyberGrid } from "@/components/three/CyberGrid";
import { DataConstellation } from "@/components/three/DataConstellation";
import { HologramCore } from "@/components/three/HologramCore";
import { ParticleField } from "@/components/three/ParticleField";

function SignalPillars({ mobile = false }: { mobile?: boolean }) {
  const group = useRef<Group>(null);
  const elapsed = useRef(0);
  const pillars = useMemo(() => {
    const count = mobile ? 8 : 14;

    return Array.from({ length: count }, (_, index) => {
      const side = index % 2 === 0 ? -1 : 1;
      const lane = Math.floor(index / 2);
      const height = 0.35 + ((index * 37) % 9) * 0.08;

      return {
        position: [side * (3.1 + lane * 0.42), -1.85 + height / 2, -1.2 - lane * 0.55] as [number, number, number],
        height,
        color: index % 3 === 0 ? "#d946ef" : "#22d3ee",
      };
    });
  }, [mobile]);

  useFrame((_, delta) => {
    if (!group.current) return;
    elapsed.current += delta;
    group.current.children.forEach((child, index) => {
      child.scale.y = 0.72 + Math.sin(elapsed.current * 1.6 + index * 0.7) * 0.18;
    });
  });

  return (
    <group ref={group}>
      {pillars.map((pillar, index) => (
        <mesh key={`${pillar.position.join("-")}-${index}`} position={pillar.position} scale={[0.08, pillar.height, 0.08]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshBasicMaterial color={pillar.color} transparent opacity={0.34} />
        </mesh>
      ))}
    </group>
  );
}

function Atmosphere() {
  return (
    <>
      <fog attach="fog" args={["#020617", 7, 18]} />
      <mesh position={[2.25, 0.1, -2.8]} scale={[6.5, 3.8, 1]}>
        <planeGeometry args={[1, 1, 1, 1]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.025} />
      </mesh>
    </>
  );
}

function MouseParallax() {
  const ref = useRef<Group>(null);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const update = () => setMobile(window.innerWidth < 768);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useFrame(({ pointer }) => {
    if (!ref.current) return;
    ref.current.rotation.y += (pointer.x * 0.1 - ref.current.rotation.y) * 0.035;
    ref.current.rotation.x += (-pointer.y * 0.05 - ref.current.rotation.x) * 0.035;
  });

  return (
    <group ref={ref}>
      <Atmosphere />
      <ParticleField mobile={mobile} />
      <CyberGrid />
      <SignalPillars mobile={mobile} />
      <DataConstellation mobile={mobile} />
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
    return <div className="absolute inset-0 bg-[radial-gradient(circle_at_68%_34%,rgba(34,211,238,0.16),transparent_34%),radial-gradient(circle_at_86%_64%,rgba(217,70,239,0.1),transparent_28%)]" />;
  }

  return (
    <Canvas dpr={[1, 1.6]} performance={{ min: 0.55 }} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}>
      <PerspectiveCamera makeDefault position={[0, 1.05, 7.2]} fov={51} />
      <ambientLight intensity={0.34} />
      <pointLight position={[2.8, 3.2, 3.6]} intensity={18} color="#22d3ee" />
      <pointLight position={[-3.8, 0.2, 2.8]} intensity={10} color="#d946ef" />
      <spotLight position={[1.5, 4.2, 3.5]} angle={0.36} penumbra={0.7} intensity={22} color="#60a5fa" />
      <Suspense fallback={null}>
        <MouseParallax />
        <Environment preset="night" />
      </Suspense>
    </Canvas>
  );
}
