"use client";

import { Float, Sparkles } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

function WireCore() {
  const coreRef = useRef<THREE.Group>(null);
  const reduce = useReducedMotion();

  useFrame((_, delta) => {
    if (!coreRef.current || reduce) return;
    coreRef.current.rotation.y += delta * 0.14;
    coreRef.current.rotation.x = Math.sin(performance.now() * 0.00025) * 0.12;
  });

  return (
    <Float speed={1.4} rotationIntensity={0.18} floatIntensity={0.35}>
      <group ref={coreRef}>
        <mesh>
          <icosahedronGeometry args={[1.25, 1]} />
          <meshBasicMaterial color="#e3a857" wireframe transparent opacity={0.42} />
        </mesh>
        <mesh rotation={[Math.PI / 2.4, 0.4, 0]}>
          <torusGeometry args={[2.05, 0.014, 12, 96]} />
          <meshBasicMaterial color="#f0c283" transparent opacity={0.5} />
        </mesh>
        <mesh rotation={[Math.PI / 3.2, 1.1, 0.6]}>
          <torusGeometry args={[2.55, 0.008, 8, 80]} />
          <meshBasicMaterial color="#a67c3a" transparent opacity={0.28} />
        </mesh>
      </group>
    </Float>
  );
}

function OrbitParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const reduce = useReducedMotion();
  const invalidate = useThree((state) => state.invalidate);
  const count = 720;

  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const angle = (i / count) * Math.PI * 2;
      const radius = 2.8 + (i % 7) * 0.04;
      const y = Math.sin(angle * 3.2) * 0.55;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useEffect(() => {
    invalidate();
    if (reduce) return;
    const id = window.setInterval(() => invalidate(), 1000 / 30);
    return () => window.clearInterval(id);
  }, [invalidate, reduce]);

  useFrame((_, delta) => {
    if (!pointsRef.current || reduce) return;
    pointsRef.current.rotation.y += delta * 0.06;
  });

  return (
    <points ref={pointsRef} geometry={geometry} frustumCulled={false}>
      <pointsMaterial
        color="#f0c283"
        size={0.028}
        transparent
        opacity={0.72}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export function HeroScene() {
  const reduce = useReducedMotion();

  return (
    <>
      <ambientLight intensity={0.35} />
      <WireCore />
      <OrbitParticles />
      {!reduce ? (
        <Sparkles
          count={48}
          scale={[9, 7, 9]}
          size={2.2}
          speed={0.22}
          opacity={0.45}
          color="#f0c283"
        />
      ) : null}
    </>
  );
}
