"use client";

import { Float, MeshTransmissionMaterial } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { DoubleSide } from "three";
import type { Group } from "three";

export function HologramCore() {
  const group = useRef<Group>(null);
  const inner = useRef<Group>(null);
  const rings = useRef<Group>(null);
  const scanner = useRef<Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = state.clock.elapsedTime * 0.16;
    group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.35) * 0.08;

    if (inner.current) {
      inner.current.rotation.y = -state.clock.elapsedTime * 0.42;
      inner.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }

    if (rings.current) {
      rings.current.rotation.x = state.clock.elapsedTime * 0.18;
      rings.current.rotation.y = -state.clock.elapsedTime * 0.24;
    }

    if (scanner.current) {
      scanner.current.position.y = Math.sin(state.clock.elapsedTime * 1.15) * 0.82;
      scanner.current.rotation.y = state.clock.elapsedTime * 0.65;
    }
  });

  return (
    <Float speed={1.25} rotationIntensity={0.2} floatIntensity={0.42}>
      <group ref={group} position={[1.75, 0.05, 0]}>
        <mesh scale={1.42}>
          <icosahedronGeometry args={[1.15, 2]} />
          <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.2} />
        </mesh>

        <group ref={inner}>
          <mesh scale={0.82}>
            <octahedronGeometry args={[1.18, 0]} />
            <MeshTransmissionMaterial
              backside
              samples={4}
              thickness={0.42}
              chromaticAberration={0.055}
              anisotropy={0.18}
              distortion={0.08}
              distortionScale={0.16}
              temporalDistortion={0.08}
              color="#a78bfa"
              opacity={0.68}
            />
          </mesh>
          <mesh scale={0.34}>
            <dodecahedronGeometry args={[1, 0]} />
            <meshBasicMaterial color="#67e8f9" wireframe transparent opacity={0.75} />
          </mesh>
        </group>

        <group ref={rings}>
          <mesh rotation={[Math.PI / 2, 0, 0]} scale={1.72}>
            <torusGeometry args={[1.08, 0.006, 8, 128]} />
            <meshBasicMaterial color="#f0abfc" transparent opacity={0.72} />
          </mesh>
          <mesh rotation={[0.85, 0.25, 0]} scale={1.52}>
            <torusGeometry args={[1.08, 0.005, 8, 128]} />
            <meshBasicMaterial color="#60a5fa" transparent opacity={0.68} />
          </mesh>
          <mesh rotation={[0, Math.PI / 2, 0.4]} scale={1.35}>
            <torusGeometry args={[1.08, 0.004, 8, 128]} />
            <meshBasicMaterial color="#22d3ee" transparent opacity={0.72} />
          </mesh>
        </group>

        <group ref={scanner}>
          <mesh rotation={[Math.PI / 2, 0, 0]} scale={[1.55, 1.55, 1]}>
            <ringGeometry args={[0.72, 0.74, 96]} />
            <meshBasicMaterial color="#67e8f9" transparent opacity={0.42} side={DoubleSide} />
          </mesh>
          <mesh scale={[2.3, 0.002, 2.3]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshBasicMaterial color="#22d3ee" transparent opacity={0.08} />
          </mesh>
        </group>

        {[-1.85, 1.85].map((x) => (
          <mesh key={x} position={[x, -1.05, -0.18]} rotation={[0, 0, Math.PI / 2]} scale={[0.7, 0.7, 0.7]}>
            <coneGeometry args={[0.18, 0.46, 5]} />
            <meshBasicMaterial color={x < 0 ? "#d946ef" : "#22d3ee"} wireframe transparent opacity={0.52} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}
