"use client";

import { RoundedBox } from "@react-three/drei";
import { GOLD, GOLD_HOT } from "./palette";
import { ScreenContent } from "./ScreenContent";

export function Monitor({
  position,
  rotation = [0, 0, 0],
  scale = 1,
  compact = false,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  compact?: boolean;
}) {
  // Primary: sleek 16:10 / ultrawide-feel studio display. Secondary: crisp vertical-tilted telemetry screen.
  const panelW = compact ? 1.42 : 1.94;
  const panelH = compact ? 0.92 : 1.12;
  const panelD = 0.036;
  const bezel = compact ? 0.024 : 0.026;
  const chin = compact ? 0.046 : 0.052;
  const activeW = panelW - bezel * 2;
  const activeH = panelH - bezel - chin;
  const activeCenterY = -panelH * 0.5 + chin + activeH * 0.5;

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Brushed anodized aluminum unibody chassis — catches studio IBL edges */}
      <RoundedBox args={[panelW, panelH, panelD]} radius={0.02} smoothness={5} castShadow>
        <meshPhysicalMaterial
          color="#1d1e23"
          metalness={0.9}
          roughness={0.22}
          clearcoat={0.45}
          clearcoatRoughness={0.26}
        />
      </RoundedBox>
      {/* Rear aluminum plate */}
      <RoundedBox
        position={[0, 0, -panelD * 0.42]}
        args={[panelW * 0.96, panelH * 0.94, panelD * 0.55]}
        radius={0.014}
        smoothness={4}
        castShadow
      >
        <meshStandardMaterial color="#111216" metalness={0.68} roughness={0.4} />
      </RoundedBox>
      {/* Subtle rear ambient bias strip on primary display */}
      {!compact ? (
        <mesh position={[0, 0, -panelD * 0.72]}>
          <boxGeometry args={[panelW * 0.68, 0.028, 0.008]} />
          <meshStandardMaterial color={GOLD_HOT} emissive={GOLD} emissiveIntensity={1.35} toneMapped={false} />
        </mesh>
      ) : null}

      {/* Ultra-slim matte black bezel */}
      <RoundedBox
        position={[0, activeCenterY, panelD * 0.52]}
        args={[activeW + 0.01, activeH + 0.01, 0.006]}
        radius={0.006}
        smoothness={3}
      >
        <meshStandardMaterial color="#050507" metalness={0.14} roughness={0.8} />
      </RoundedBox>
      {/* Anti-reflective glass laminate */}
      <RoundedBox
        position={[0, activeCenterY, panelD * 0.62]}
        args={[activeW, activeH, 0.004]}
        radius={0.004}
        smoothness={3}
      >
        <meshPhysicalMaterial
          color="#060608"
          metalness={0.04}
          roughness={0.06}
          clearcoat={1}
          clearcoatRoughness={0.04}
          transparent
          opacity={0.94}
        />
      </RoundedBox>

      {/* Active high-DPI screen canvas */}
      <group position={[0, activeCenterY, panelD * 0.72]} scale={[activeW * 0.96, activeH * 0.96, 1]}>
        <ScreenContent compact={compact} />
      </group>

      {/* Sleek Monitor Light Bar mounted on top of the primary display */}
      {!compact ? (
        <group position={[0, panelH * 0.5 + 0.032, 0.035]}>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.019, 0.019, 0.88, 16]} />
            <meshStandardMaterial color="#1b1c20" metalness={0.88} roughness={0.26} />
          </mesh>
          {/* Warm downward LED diffuser */}
          <mesh position={[0, -0.018, 0.006]}>
            <boxGeometry args={[0.78, 0.006, 0.012]} />
            <meshStandardMaterial color="#fff3d6" emissive={GOLD_HOT} emissiveIntensity={2.2} toneMapped={false} />
          </mesh>
          {/* Clamp counter-weight */}
          <RoundedBox position={[0, -0.022, -0.045]} args={[0.12, 0.04, 0.07]} radius={0.008} smoothness={2}>
            <meshStandardMaterial color="#141418" metalness={0.8} roughness={0.35} />
          </RoundedBox>
        </group>
      ) : null}

      {/* Power status LED on bottom chin */}
      <mesh position={[0, -panelH * 0.5 + chin * 0.44, panelD * 0.55]}>
        <circleGeometry args={[0.007, 12]} />
        <meshStandardMaterial color={GOLD_HOT} emissive={GOLD} emissiveIntensity={1.1} toneMapped={false} />
      </mesh>

      {/* Soft warm screen glow spilling onto keyboard & developer's face */}
      {!compact ? (
        <pointLight position={[0, -0.02, 0.58]} color="#f2be78" intensity={3.1} distance={2.7} decay={2} />
      ) : null}

      {/* Sculpted aluminum stand */}
      <RoundedBox position={[0, -panelH * 0.16, -0.05]} args={[0.14, 0.12, 0.035]} radius={0.01} smoothness={3} castShadow>
        <meshStandardMaterial color="#1d1e23" metalness={0.84} roughness={0.28} />
      </RoundedBox>
      <mesh position={[0, -panelH * 0.5 - 0.19, -0.038]} castShadow>
        <cylinderGeometry args={[0.024, 0.03, 0.38, 18]} />
        <meshPhysicalMaterial
          color="#24252b"
          metalness={0.92}
          roughness={0.2}
          clearcoat={0.4}
          clearcoatRoughness={0.3}
        />
      </mesh>
      <RoundedBox
        position={[0, -panelH * 0.5 - 0.38, 0.02]}
        args={[compact ? 0.5 : 0.66, 0.026, 0.26]}
        radius={0.012}
        smoothness={4}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          color="#17181c"
          metalness={0.86}
          roughness={0.24}
          clearcoat={0.35}
          clearcoatRoughness={0.35}
        />
      </RoundedBox>
    </group>
  );
}
