"use client";

import { RoundedBox } from "@react-three/drei";
import { GOLD } from "./palette";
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
  // Ultra-thin desktop display: slim aluminum chassis, near-flush black bezel,
  // recessed panel glass, hinged neck + weighted foot — not a chunky TV frame.
  const panelW = compact ? 1.48 : 1.78;
  const panelH = compact ? 0.92 : 1.08;
  const panelD = 0.038;
  const bezel = compact ? 0.028 : 0.032;
  const chin = compact ? 0.055 : 0.062;
  const activeW = panelW - bezel * 2;
  const activeH = panelH - bezel - chin;
  // Active region is inset by top bezel and bottom chin
  const activeCenterY = -panelH * 0.5 + chin + activeH * 0.5;

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Outer shell — thin anodized aluminum */}
      <RoundedBox args={[panelW, panelH, panelD]} radius={0.018} smoothness={5} castShadow>
        <meshPhysicalMaterial
          color="#141416"
          metalness={0.86}
          roughness={0.28}
          clearcoat={0.35}
          clearcoatRoughness={0.4}
        />
      </RoundedBox>
      {/* Rear shell plate (slightly inset, darker) */}
      <RoundedBox position={[0, 0, -panelD * 0.42]} args={[panelW * 0.96, panelH * 0.94, panelD * 0.55]} radius={0.014} smoothness={4} castShadow>
        <meshStandardMaterial color="#0c0c0e" metalness={0.55} roughness={0.48} />
      </RoundedBox>
      {/* Matte black bezel / dead border */}
      <RoundedBox position={[0, activeCenterY, panelD * 0.52]} args={[activeW + 0.012, activeH + 0.012, 0.006]} radius={0.006} smoothness={3}>
        <meshStandardMaterial color="#050506" metalness={0.12} roughness={0.82} />
      </RoundedBox>
      {/* Panel glass — no transmission (extra full-scene pass); clearcoat reads as glass */}
      <RoundedBox position={[0, activeCenterY, panelD * 0.62]} args={[activeW, activeH, 0.004]} radius={0.004} smoothness={3}>
        <meshPhysicalMaterial
          color="#070708"
          metalness={0.04}
          roughness={0.08}
          clearcoat={1}
          clearcoatRoughness={0.04}
          transparent
          opacity={0.94}
        />
      </RoundedBox>
      {/* Active display — parent scale is the only size; ScreenContent is unit 1×1 */}
      <group position={[0, activeCenterY, panelD * 0.72]} scale={[activeW * 0.94, activeH * 0.94, 1]}>
        <ScreenContent compact={compact} />
      </group>
      {/* Bottom chin: power LED + thin speaker grille suggestion */}
      <mesh position={[0, -panelH * 0.5 + chin * 0.42, panelD * 0.55]}>
        <circleGeometry args={[0.008, 12]} />
        <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={0.55} metalness={0.4} roughness={0.35} />
      </mesh>
      {Array.from({ length: 9 }, (_, i) => (
        <mesh key={i} position={[-0.12 + i * 0.03, -panelH * 0.5 + chin * 0.38, panelD * 0.52]}>
          <boxGeometry args={[0.012, 0.004, 0.002]} />
          <meshStandardMaterial color="#1a1a1d" metalness={0.2} roughness={0.7} />
        </mesh>
      ))}
      {/* Tiny webcam on primary only */}
      {!compact ? (
        <group position={[0, panelH * 0.5 - 0.02, panelD * 0.55]}>
          <mesh>
            <cylinderGeometry args={[0.012, 0.012, 0.01, 14]} />
            <meshStandardMaterial color="#0a0a0c" metalness={0.4} roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.004, 0.004]}>
            <circleGeometry args={[0.006, 12]} />
            <meshStandardMaterial color="#111114" metalness={0.6} roughness={0.25} />
          </mesh>
        </group>
      ) : null}

      {/* Primary only: one screen spill light (secondary relies on emissive + key) */}
      {!compact ? (
        <pointLight position={[0, 0.02, 0.5]} color={GOLD} intensity={2.4} distance={2.2} decay={2} />
      ) : null}

      {/* Stand: VESA plate → continuous neck → weighted foot (all connected) */}
      <RoundedBox position={[0, -panelH * 0.18, -0.05]} args={[0.14, 0.12, 0.035]} radius={0.01} smoothness={3} castShadow>
        <meshStandardMaterial color="#1a1a1e" metalness={0.7} roughness={0.35} />
      </RoundedBox>
      {/* Neck runs from under the panel to the foot — no floating gap */}
      <mesh position={[0, -panelH * 0.5 - 0.17, -0.035]} castShadow>
        <cylinderGeometry args={[0.026, 0.032, 0.34, 16]} />
        <meshPhysicalMaterial color="#1c1c1f" metalness={0.88} roughness={0.24} clearcoat={0.35} clearcoatRoughness={0.4} />
      </mesh>
      <mesh position={[0, -panelH * 0.5 - 0.17, -0.052]}>
        <boxGeometry args={[0.012, 0.3, 0.008]} />
        <meshStandardMaterial color="#0a0a0c" metalness={0.3} roughness={0.6} />
      </mesh>
      {/* Foot sits on desk when group.y ≈ 0.03 (primary) / -0.02 (compact) */}
      <RoundedBox
        position={[0, -panelH * 0.5 - 0.35, 0.03]}
        args={[compact ? 0.52 : 0.66, 0.03, 0.28]}
        radius={0.014}
        smoothness={4}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial color="#121214" metalness={0.78} roughness={0.32} clearcoat={0.25} clearcoatRoughness={0.45} />
      </RoundedBox>
    </group>
  );
}
