"use client";

import { RoundedBox } from "@react-three/drei";
import { mat } from "./palette";

export function Chair() {
  // Behind + slightly right of HumanDeveloper (SIT ≈ [0.06, -1.7, 0.62]).
  // Seat cushion top ≈ -1.2 + 0.22 ≈ -0.98 — hips land on it.
  // Local geometry: seat front = +Z, backrest = -Z. World yaw flips that so the
  // open seat faces the desk (-Z) and the backrest sits camera-side (+Z) behind
  // the sitter. Slight left bias (~matches HumanDeveloper -2.1) toward primary monitor.
  return (
    <group position={[0.14, -1.2, 0.86]} rotation={[0, 0.36 - Math.PI, 0]} scale={0.96}>
      {/* Structural seat shell */}
      <RoundedBox position={[0, 0.1, 0.02]} args={[0.76, 0.1, 0.72]} radius={0.1} smoothness={6} castShadow receiveShadow>
        <meshPhysicalMaterial color="#0a0a0c" metalness={0.5} roughness={0.32} clearcoat={0.45} clearcoatRoughness={0.28} />
      </RoundedBox>
      {/* Soft cushion — under the thighs; front lip toward the desk */}
      <RoundedBox position={[0, 0.18, 0.05]} args={[0.7, 0.1, 0.64]} radius={0.09} smoothness={6} castShadow receiveShadow>
        <meshPhysicalMaterial color="#1a1a1e" metalness={0.04} roughness={0.74} clearcoat={0.16} clearcoatRoughness={0.62} />
      </RoundedBox>

      {/* Mid-back shell — short enough to clear shoulders/head of the seated figure */}
      <RoundedBox position={[0, 0.48, -0.3]} rotation={[-0.1, 0, 0]} args={[0.68, 0.55, 0.1]} radius={0.1} smoothness={7} castShadow receiveShadow>
        <meshPhysicalMaterial color="#0c0c0f" metalness={0.34} roughness={0.36} clearcoat={0.42} clearcoatRoughness={0.32} />
      </RoundedBox>
      <RoundedBox position={[0, 0.4, -0.22]} rotation={[-0.1, 0, 0]} args={[0.48, 0.18, 0.07]} radius={0.06} smoothness={5} castShadow>
        <meshStandardMaterial color="#222228" metalness={0.05} roughness={0.78} />
      </RoundedBox>

      {/* Arm rests frame the figure instead of vanishing into the torso */}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.45, 0.34, 0.05]}>
          <mesh position={[0, -0.1, 0]} castShadow>
            <cylinderGeometry args={[0.024, 0.032, 0.3, 14]} />
            <meshStandardMaterial {...mat.brushedMetal} />
          </mesh>
          <RoundedBox position={[0, 0.06, -0.02]} args={[0.12, 0.05, 0.34]} radius={0.022} smoothness={4} castShadow>
            <meshStandardMaterial color="#19191d" metalness={0.12} roughness={0.62} />
          </RoundedBox>
        </group>
      ))}

      {/* Gas lift + five-star base */}
      <mesh position={[0, -0.4, 0]} castShadow>
        <cylinderGeometry args={[0.055, 0.075, 0.65, 20]} />
        <meshStandardMaterial {...mat.chrome} />
      </mesh>
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (i / 5) * Math.PI * 2;
        return (
          <group key={i} rotation={[0, -a, 0]}>
            <mesh position={[0, -0.7, 0.28]} rotation={[Math.PI / 2, 0, 0]} castShadow>
              <capsuleGeometry args={[0.026, 0.48, 6, 12]} />
              <meshStandardMaterial {...mat.chrome} />
            </mesh>
            <mesh position={[0, -0.74, 0.54]} rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.05, 0.05, 0.055, 16]} />
              <meshStandardMaterial color="#111114" metalness={0.32} roughness={0.56} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
