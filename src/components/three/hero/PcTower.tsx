"use client";

import { Instance, Instances, Line, RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { GOLD, GOLD_HOT } from "./palette";

/** Shared fan materials — avoid per-instance Material allocations. */
export const FAN_MAT = {
  frame: { color: "#121214", metalness: 0.35, roughness: 0.55 },
  ring: { color: "#1c1c20", metalness: 0.45, roughness: 0.42 },
  blade: { color: "#2a2a30", metalness: 0.25, roughness: 0.5 },
  hub: { color: "#1a1814", metalness: 0.5, roughness: 0.4, emissive: GOLD, emissiveIntensity: 0.42 },
} as const;

export function PcFan({
  position,
  rotation = [0, 0, 0],
  scale = 1,
  spin = 3.2,
  animate = true,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  spin?: number;
  animate?: boolean;
}) {
  const blades = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (animate && blades.current) blades.current.rotation.z -= delta * spin;
  });

  // Compact 120mm-style fan: 5 blades, shared materials, optional spin
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh>
        <boxGeometry args={[0.22, 0.22, 0.04]} />
        <meshStandardMaterial {...FAN_MAT.frame} />
      </mesh>
      <mesh position={[0, 0, 0.012]}>
        <torusGeometry args={[0.092, 0.008, 6, 20]} />
        <meshStandardMaterial {...FAN_MAT.ring} />
      </mesh>
      <group ref={blades} position={[0, 0, 0.014]}>
        {Array.from({ length: 5 }, (_, index) => (
          <mesh key={index} rotation={[0.18, 0, (index / 5) * Math.PI * 2]} position={[0.04, 0, 0]}>
            <boxGeometry args={[0.07, 0.028, 0.006]} />
            <meshStandardMaterial {...FAN_MAT.blade} />
          </mesh>
        ))}
      </group>
      <mesh position={[0, 0, 0.018]}>
        <cylinderGeometry args={[0.022, 0.022, 0.012, 12]} />
        <meshStandardMaterial {...FAN_MAT.hub} />
      </mesh>
    </group>
  );
}

/**
 * Perforated panel via InstancedMesh (1 draw call) instead of N meshes × N materials.
 * Was 100+ draw calls on the front intake alone.
 */
export function MeshVent({
  position,
  args,
  cols = 5,
  rows = 8,
}: {
  position: [number, number, number];
  args: [number, number, number];
  cols?: number;
  rows?: number;
}) {
  const [w, h, d] = args;
  const holeGeo = useMemo(
    () => new THREE.BoxGeometry((w / cols) * 0.55, (h / rows) * 0.45, d * 0.85),
    [w, h, d, cols, rows],
  );
  const holeMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#060608", metalness: 0.2, roughness: 0.75 }),
    [],
  );
  const panelMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#101012", metalness: 0.4, roughness: 0.55 }),
    [],
  );
  const transforms = useMemo(() => {
    const list: [number, number, number][] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        list.push([-w * 0.5 + (c + 0.5) * (w / cols), -h * 0.5 + (r + 0.5) * (h / rows), d * 0.35]);
      }
    }
    return list;
  }, [w, h, d, cols, rows]);

  useEffect(
    () => () => {
      holeGeo.dispose();
      holeMat.dispose();
      panelMat.dispose();
    },
    [holeGeo, holeMat, panelMat],
  );

  return (
    <group position={position}>
      <mesh material={panelMat}>
        <boxGeometry args={[w, h, d]} />
      </mesh>
      <Instances geometry={holeGeo} material={holeMat} limit={transforms.length}>
        {transforms.map(([x, y, z], i) => (
          <Instance key={i} position={[x, y, z]} />
        ))}
      </Instances>
    </group>
  );
}

export function PcTower() {
  // Mid-tower ATX: glass side toward camera, warm amber interior so the case
  // reads against the dark room (not a black silhouette).
  return (
    <group position={[1.58, -0.22, -0.14]} rotation={[0, -0.24, 0]} scale={0.9}>
      {/* Chassis — slightly lifted off pure ink so edges catch key light */}
      <RoundedBox args={[0.72, 1.55, 0.88]} radius={0.028} smoothness={5} castShadow>
        <meshStandardMaterial color="#141418" metalness={0.55} roughness={0.42} />
      </RoundedBox>

      {/* Front panel */}
      <RoundedBox position={[0, 0.02, 0.45]} args={[0.68, 1.42, 0.04]} radius={0.02} smoothness={4} castShadow>
        <meshStandardMaterial color="#18181c" metalness={0.32} roughness={0.5} />
      </RoundedBox>

      <MeshVent position={[0, 0.18, 0.475]} args={[0.58, 0.95, 0.02]} cols={5} rows={8} />

      <RoundedBox position={[0, -0.58, 0.475]} args={[0.58, 0.28, 0.022]} radius={0.01} smoothness={3}>
        <meshStandardMaterial color="#1a1a1e" metalness={0.38} roughness={0.48} />
      </RoundedBox>
      <MeshVent position={[0, -0.58, 0.49]} args={[0.42, 0.16, 0.012]} cols={4} rows={2} />

      {/* Front I/O */}
      <RoundedBox position={[0, 0.68, 0.48]} args={[0.52, 0.08, 0.03]} radius={0.008} smoothness={3}>
        <meshStandardMaterial color="#1e1e22" metalness={0.5} roughness={0.4} />
      </RoundedBox>
      <mesh position={[-0.18, 0.68, 0.5]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.018, 0.018, 0.012, 16]} />
        <meshStandardMaterial color="#222228" metalness={0.55} roughness={0.35} />
      </mesh>
      <mesh position={[-0.18, 0.68, 0.508]}>
        <circleGeometry args={[0.008, 12]} />
        <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={0.85} metalness={0.4} roughness={0.35} />
      </mesh>
      {[-0.05, 0.02, 0.09].map((x) => (
        <RoundedBox key={x} position={[x, 0.68, 0.498]} args={[0.04, 0.018, 0.01]} radius={0.002} smoothness={2}>
          <meshStandardMaterial color="#0c0c0e" metalness={0.25} roughness={0.65} />
        </RoundedBox>
      ))}
      <mesh position={[0.18, 0.68, 0.5]}>
        <circleGeometry args={[0.01, 12]} />
        <meshStandardMaterial color="#121214" metalness={0.3} roughness={0.55} />
      </mesh>

      {/* Side glass — clearer so interior amber reads through */}
      <RoundedBox position={[0.365, 0.02, 0]} args={[0.016, 1.38, 0.78]} radius={0.012} smoothness={4}>
        <meshPhysicalMaterial
          color="#1a1612"
          transparent
          opacity={0.22}
          roughness={0.04}
          metalness={0.04}
          clearcoat={1}
          clearcoatRoughness={0.04}
          emissive="#2a1c0c"
          emissiveIntensity={0.15}
        />
      </RoundedBox>
      <mesh position={[0.372, 0.02, 0]}>
        <boxGeometry args={[0.004, 1.4, 0.8]} />
        <meshStandardMaterial color="#242428" metalness={0.65} roughness={0.35} />
      </mesh>

      {/* Interior */}
      <mesh position={[-0.08, 0.08, -0.08]}>
        <boxGeometry args={[0.04, 1.15, 0.62]} />
        <meshStandardMaterial color="#1a2218" metalness={0.12} roughness={0.62} emissive="#0c1810" emissiveIntensity={0.2} />
      </mesh>
      <mesh position={[-0.055, 0.12, -0.08]}>
        <planeGeometry args={[0.01, 0.95]} />
        <meshStandardMaterial color="#2a3a28" metalness={0.2} roughness={0.5} emissive="#1a2a14" emissiveIntensity={0.25} />
      </mesh>
      <RoundedBox position={[-0.02, 0.32, 0.05]} args={[0.14, 0.14, 0.14]} radius={0.012} smoothness={3}>
        <meshStandardMaterial color="#28282e" metalness={0.5} roughness={0.4} />
      </RoundedBox>
      <PcFan position={[-0.02, 0.32, 0.14]} scale={0.72} spin={2.8} />
      {[0.14, 0.2].map((z, i) => (
        <RoundedBox key={z} position={[-0.02, 0.38, z]} args={[0.08, 0.22, 0.018]} radius={0.004} smoothness={2}>
          <meshStandardMaterial
            color="#222228"
            metalness={0.45}
            roughness={0.38}
            emissive={GOLD}
            emissiveIntensity={i === 0 ? 0.55 : 0.35}
          />
        </RoundedBox>
      ))}
      <RoundedBox position={[0.08, -0.12, 0.02]} args={[0.42, 0.12, 0.55]} radius={0.014} smoothness={3}>
        <meshStandardMaterial color="#1c1c20" metalness={0.65} roughness={0.34} emissive="#1a140c" emissiveIntensity={0.25} />
      </RoundedBox>
      <mesh position={[0.08, -0.12, 0.3]}>
        <planeGeometry args={[0.34, 0.055]} />
        <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={0.7} metalness={0.45} roughness={0.32} transparent opacity={0.85} />
      </mesh>
      <PcFan position={[0.08, -0.12, 0.28]} rotation={[0, Math.PI / 2, 0]} scale={0.5} animate={false} />
      <RoundedBox position={[0.02, -0.58, 0.02]} args={[0.55, 0.28, 0.72]} radius={0.016} smoothness={3}>
        <meshStandardMaterial color="#16161a" metalness={0.48} roughness={0.45} />
      </RoundedBox>
      <Line
        points={[
          [-0.02, 0.2, 0.12],
          [0.12, 0.08, 0.18],
          [0.14, -0.05, 0.2],
          [0.08, -0.2, 0.22],
        ]}
        color="#c4a06a"
        lineWidth={1.5}
        transparent
        opacity={0.72}
      />

      <group position={[0, 0.785, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <MeshVent position={[0, 0, 0]} args={[0.55, 0.55, 0.02]} cols={5} rows={5} />
      </group>

      {/* Soft amber fill inside the glass — one short-range light, cheap enough */}
      <pointLight position={[0.1, 0.08, 0.12]} color={GOLD} intensity={2.4} distance={1.6} decay={2} />
      <pointLight position={[0.18, -0.05, 0.05]} color={GOLD_HOT} intensity={1.1} distance={1.2} decay={2} />

      {/* Rear I/O plate (facing away / slightly visible) */}
      <mesh position={[0, 0.25, -0.445]}>
        <boxGeometry args={[0.55, 0.55, 0.02]} />
        <meshStandardMaterial color="#1a1a1e" metalness={0.55} roughness={0.45} />
      </mesh>
      {[-0.15, -0.05, 0.05, 0.15].map((x, i) => (
        <mesh key={x} position={[x, 0.35 - i * 0.08, -0.458]}>
          <boxGeometry args={[0.06, 0.035, 0.008]} />
          <meshStandardMaterial color="#08080a" metalness={0.3} roughness={0.6} />
        </mesh>
      ))}

      {/* Feet */}
      {[[-0.28, -0.32], [0.28, -0.32], [-0.28, 0.32], [0.28, 0.32]].map(([x, z]) => (
        <mesh key={`${x}-${z}`} position={[x, -0.8, z]} castShadow>
          <cylinderGeometry args={[0.028, 0.032, 0.04, 12]} />
          <meshStandardMaterial color="#1a1a1e" metalness={0.4} roughness={0.55} />
        </mesh>
      ))}

      {/* Interior glow is emissive-only (no extra punctual light) */}
    </group>
  );
}
