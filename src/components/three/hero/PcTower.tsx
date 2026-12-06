"use client";

import { Instance, Instances, Line, RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { GOLD, GOLD_HOT } from "./palette";

/** Shared fan materials — avoid per-instance Material allocations. */
export const FAN_MAT = {
  frame: { color: "#141519", metalness: 0.45, roughness: 0.48 },
  ring: { color: "#26221d", metalness: 0.55, roughness: 0.35, emissive: GOLD, emissiveIntensity: 0.38 },
  blade: { color: "#2d2e35", metalness: 0.3, roughness: 0.44 },
  hub: { color: "#1e1a14", metalness: 0.6, roughness: 0.32, emissive: GOLD, emissiveIntensity: 0.85 },
} as const;

export function PcFan({
  position,
  rotation = [0, 0, 0],
  scale = 1,
  spin = 3.6,
  animate = true,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  spin?: number;
  animate?: boolean;
}) {
  const blades = useRef<THREE.Group>(null);
  const reduce = useReducedMotion();

  useFrame((_, delta) => {
    if (!reduce && animate && blades.current) blades.current.rotation.z -= delta * spin;
  });

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh>
        <boxGeometry args={[0.22, 0.22, 0.04]} />
        <meshStandardMaterial {...FAN_MAT.frame} />
      </mesh>
      <mesh position={[0, 0, 0.014]}>
        <torusGeometry args={[0.094, 0.008, 8, 24]} />
        <meshStandardMaterial {...FAN_MAT.ring} />
      </mesh>
      <group ref={blades} position={[0, 0, 0.015]}>
        {Array.from({ length: 5 }, (_, index) => (
          <mesh key={index} rotation={[0.2, 0, (index / 5) * Math.PI * 2]} position={[0.04, 0, 0]}>
            <boxGeometry args={[0.072, 0.028, 0.006]} />
            <meshStandardMaterial {...FAN_MAT.blade} />
          </mesh>
        ))}
      </group>
      <mesh position={[0, 0, 0.02]}>
        <cylinderGeometry args={[0.022, 0.022, 0.012, 14]} />
        <meshStandardMaterial {...FAN_MAT.hub} />
      </mesh>
    </group>
  );
}

/** Perforated vent panel via InstancedMesh (1 draw call). */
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
    () => new THREE.BoxGeometry((w / cols) * 0.56, (h / rows) * 0.44, d * 0.85),
    [w, h, d, cols, rows],
  );
  const holeMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#060608", metalness: 0.25, roughness: 0.72 }),
    [],
  );
  const panelMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#141519", metalness: 0.52, roughness: 0.42 }),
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
  const gpuBar = useRef<THREE.MeshStandardMaterial>(null);
  const reduce = useReducedMotion();

  useFrame((state) => {
    if (reduce || !gpuBar.current) return;
    const t = state.clock.getElapsedTime();
    gpuBar.current.emissiveIntensity = 1.25 + Math.sin(t * 1.4) * 0.25;
  });

  // Mid-tower ATX angled slightly toward the viewer so the tempered glass interior & front fans shine.
  return (
    <group position={[1.56, -0.18, -0.12]} rotation={[0, -0.58, 0]} scale={0.86}>
      {/* Gunmetal anodized chassis */}
      <RoundedBox args={[0.72, 1.54, 0.88]} radius={0.028} smoothness={5} castShadow>
        <meshPhysicalMaterial
          color="#18191f"
          metalness={0.76}
          roughness={0.28}
          clearcoat={0.35}
          clearcoatRoughness={0.28}
        />
      </RoundedBox>

      {/* Front intake panel */}
      <RoundedBox position={[0, 0.02, 0.45]} args={[0.68, 1.42, 0.04]} radius={0.02} smoothness={4} castShadow>
        <meshStandardMaterial color="#1a1b21" metalness={0.48} roughness={0.42} />
      </RoundedBox>

      {/* Hairline amber LED accent strips flanking front intake */}
      <mesh position={[-0.315, 0.14, 0.474]}>
        <boxGeometry args={[0.012, 1.06, 0.012]} />
        <meshStandardMaterial color={GOLD_HOT} emissive={GOLD} emissiveIntensity={1.45} toneMapped={false} />
      </mesh>
      <mesh position={[0.315, 0.14, 0.474]}>
        <boxGeometry args={[0.012, 1.06, 0.012]} />
        <meshStandardMaterial color={GOLD_HOT} emissive={GOLD} emissiveIntensity={1.45} toneMapped={false} />
      </mesh>

      <MeshVent position={[0, 0.18, 0.472]} args={[0.56, 0.95, 0.018]} cols={5} rows={8} />

      {/* Dual glowing front intake fans softly visible behind mesh */}
      <PcFan position={[0, 0.36, 0.43]} scale={1.1} spin={3.2} />
      <PcFan position={[0, 0.0, 0.43]} scale={1.1} spin={2.9} />

      <RoundedBox position={[0, -0.58, 0.475]} args={[0.58, 0.28, 0.022]} radius={0.01} smoothness={3}>
        <meshStandardMaterial color="#1e1f25" metalness={0.5} roughness={0.4} />
      </RoundedBox>
      <MeshVent position={[0, -0.58, 0.49]} args={[0.42, 0.16, 0.012]} cols={4} rows={2} />

      {/* Top front I/O */}
      <RoundedBox position={[0, 0.68, 0.48]} args={[0.52, 0.08, 0.03]} radius={0.008} smoothness={3}>
        <meshStandardMaterial color="#22232a" metalness={0.6} roughness={0.34} />
      </RoundedBox>
      <mesh position={[-0.18, 0.68, 0.506]}>
        <circleGeometry args={[0.01, 14]} />
        <meshStandardMaterial color={GOLD_HOT} emissive={GOLD} emissiveIntensity={1.6} toneMapped={false} />
      </mesh>

      {/* Tempered glass side panel — clear specular highlight with warm interior visibility */}
      <RoundedBox position={[-0.365, 0.02, 0]} args={[0.014, 1.38, 0.78]} radius={0.012} smoothness={4}>
        <meshPhysicalMaterial
          color="#161412"
          transparent
          opacity={0.24}
          roughness={0.04}
          metalness={0.08}
          clearcoat={1}
          clearcoatRoughness={0.03}
        />
      </RoundedBox>

      {/* Interior motherboard & components visible from the 3/4 left-facing tempered glass */}
      <mesh position={[0.1, 0.08, -0.06]}>
        <boxGeometry args={[0.04, 1.15, 0.62]} />
        <meshStandardMaterial color="#141819" metalness={0.24} roughness={0.56} />
      </mesh>

      {/* AIO CPU waterblock with glowing gold halo ring */}
      <group position={[-0.04, 0.32, 0.02]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh>
          <cylinderGeometry args={[0.085, 0.085, 0.08, 22]} />
          <meshStandardMaterial color="#1e1f24" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0, 0.045]}>
          <torusGeometry args={[0.056, 0.009, 10, 28]} />
          <meshStandardMaterial color={GOLD_HOT} emissive={GOLD} emissiveIntensity={2.0} toneMapped={false} />
        </mesh>
      </group>

      {/* Illuminated DDR5 RAM sticks */}
      {[-0.12, -0.06].map((z, i) => (
        <RoundedBox key={z} position={[0.02, 0.34, z]} args={[0.06, 0.24, 0.016]} radius={0.004} smoothness={2}>
          <meshStandardMaterial
            color="#222228"
            metalness={0.55}
            roughness={0.34}
            emissive={GOLD}
            emissiveIntensity={i === 0 ? 0.9 : 0.6}
          />
        </RoundedBox>
      ))}

      {/* Heavy workstation GPU with breathing gold accent bar */}
      <RoundedBox position={[-0.04, -0.1, 0.02]} args={[0.32, 0.12, 0.58]} radius={0.014} smoothness={3}>
        <meshStandardMaterial color="#1c1d22" metalness={0.75} roughness={0.28} />
      </RoundedBox>
      <mesh position={[-0.205, -0.1, 0.02]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[0.42, 0.028]} />
        <meshStandardMaterial ref={gpuBar} color={GOLD_HOT} emissive={GOLD} emissiveIntensity={1.35} toneMapped={false} />
      </mesh>

      {/* PSU shroud */}
      <RoundedBox position={[0, -0.58, 0.02]} args={[0.58, 0.28, 0.74]} radius={0.016} smoothness={3}>
        <meshStandardMaterial color="#16171c" metalness={0.55} roughness={0.4} />
      </RoundedBox>

      {/* Braided AIO coolant tubes */}
      <Line
        points={[
          [-0.06, 0.32, 0.04],
          [-0.14, 0.22, 0.2],
          [-0.14, 0.06, 0.32],
          [-0.04, -0.04, 0.36],
        ]}
        color="#c89e64"
        lineWidth={1.8}
        transparent
        opacity={0.75}
      />

      <group position={[0, 0.785, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <MeshVent position={[0, 0, 0]} args={[0.55, 0.55, 0.02]} cols={5} rows={5} />
      </group>

      {/* Warm internal amber showcase fill */}
      <pointLight position={[-0.22, 0.12, 0.08]} color={GOLD} intensity={2.8} distance={1.9} decay={2} />

      {/* Rubberized feet */}
      {[[-0.28, -0.32], [0.28, -0.32], [-0.28, 0.32], [0.28, 0.32]].map(([x, z]) => (
        <mesh key={`${x}-${z}`} position={[x, -0.79, z]} castShadow>
          <cylinderGeometry args={[0.03, 0.034, 0.04, 14]} />
          <meshStandardMaterial color="#18181d" metalness={0.5} roughness={0.48} />
        </mesh>
      ))}
    </group>
  );
}
