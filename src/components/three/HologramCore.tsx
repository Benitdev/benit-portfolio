"use client";

import { Float, MeshTransmissionMaterial } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";

export function HologramCore() {
  const group = useRef<Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = state.clock.elapsedTime * 0.28;
    group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.35) * 0.12;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.55}>
      <group ref={group} position={[1.8, 0.1, 0]}>
        <mesh>
          <icosahedronGeometry args={[1.15, 1]} />
          <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.54} />
        </mesh>
        <mesh scale={0.72}>
          <octahedronGeometry args={[1.2, 0]} />
          <MeshTransmissionMaterial
            backside
            samples={4}
            thickness={0.35}
            chromaticAberration={0.06}
            anisotropy={0.2}
            distortion={0.08}
            distortionScale={0.18}
            temporalDistortion={0.08}
            color="#a78bfa"
            opacity={0.72}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} scale={1.5}>
          <torusGeometry args={[1.08, 0.006, 8, 96]} />
          <meshBasicMaterial color="#f0abfc" transparent opacity={0.88} />
        </mesh>
        <mesh rotation={[0, Math.PI / 2, 0]} scale={1.35}>
          <torusGeometry args={[1.08, 0.005, 8, 96]} />
          <meshBasicMaterial color="#60a5fa" transparent opacity={0.78} />
        </mesh>
      </group>
    </Float>
  );
}
