"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GOLD_HOT } from "./palette";

export function DeskLamp() {
  const light = useRef<THREE.SpotLight>(null);
  const target = useRef<THREE.Object3D>(null);

  useEffect(() => {
    if (light.current && target.current) {
      light.current.target = target.current;
      light.current.target.updateMatrixWorld();
    }
  }, []);

  // Parked left of the dual-monitor stack so it no longer stabs through the secondary.
  return (
    <group position={[-1.35, -0.67, 0.12]} rotation={[0, 0.55, 0]}>
      <mesh position={[0, 0.42, 0]} rotation={[0, 0, -0.38]} castShadow>
        <cylinderGeometry args={[0.025, 0.025, 0.92, 12]} />
        <meshStandardMaterial color="#2a2628" metalness={0.82} roughness={0.32} />
      </mesh>
      <mesh position={[0.22, 0.82, 0]} rotation={[0, 0, 0.38]} castShadow>
        <coneGeometry args={[0.23, 0.32, 20, 1, true]} />
        <meshStandardMaterial color="#222024" metalness={0.7} roughness={0.4} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0.18, 0.72, 0.05]}>
        <sphereGeometry args={[0.04, 12, 10]} />
        <meshStandardMaterial color="#fff1d0" emissive={GOLD_HOT} emissiveIntensity={2.4} toneMapped={false} />
      </mesh>
      <object3D ref={target} position={[0.65, -0.45, 0.35]} />
      <spotLight
        ref={light}
        position={[0.18, 0.68, 0.12]}
        color={GOLD_HOT}
        intensity={5.2}
        distance={3.6}
        angle={0.54}
        penumbra={0.85}
        decay={2}
      />
    </group>
  );
}

export function CeilingLamp({ castShadow = true }: { castShadow?: boolean }) {
  const light = useRef<THREE.SpotLight>(null);
  const target = useRef<THREE.Object3D>(null);

  useEffect(() => {
    if (light.current && target.current) {
      light.current.target = target.current;
      light.current.target.updateMatrixWorld();
    }
  }, []);

  return (
    <group position={[0.25, 0, 0.35]}>
      <mesh position={[0, 2.48, 0]}>
        <cylinderGeometry args={[0.018, 0.018, 1.22, 10]} />
        <meshStandardMaterial color="#1c1a19" metalness={0.78} roughness={0.35} />
      </mesh>
      <mesh position={[0, 1.82, 0]}>
        <coneGeometry args={[0.42, 0.42, 24, 1, true]} />
        <meshStandardMaterial color="#181617" metalness={0.75} roughness={0.35} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 1.68, 0]}>
        <sphereGeometry args={[0.09, 16, 12]} />
        <meshStandardMaterial color="#fff1d0" emissive={GOLD_HOT} emissiveIntensity={3.2} toneMapped={false} />
      </mesh>
      <object3D ref={target} position={[-0.18, -1.4, 0.25]} />
      {/* One key spot only — emissive bulb sells local glow; 512² shadow on desktop */}
      <spotLight
        ref={light}
        position={[0, 1.68, 0]}
        color="#ffd59a"
        intensity={8.4}
        angle={0.58}
        penumbra={0.88}
        distance={6.2}
        decay={2}
        castShadow={castShadow}
        shadow-mapSize-width={castShadow ? 512 : 256}
        shadow-mapSize-height={castShadow ? 512 : 256}
        shadow-bias={-0.0003}
        shadow-normalBias={0.02}
      />
      <mesh position={[0, 0.05, 0]}>
        <coneGeometry args={[1.65, 3.25, 28, 1, true]} />
        <meshBasicMaterial
          color="#f4b75f"
          transparent
          opacity={0.02}
          depthWrite={false}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}
