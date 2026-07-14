"use client";

import { RoundedBox } from "@react-three/drei";
import { GOLD, mat } from "./palette";
import { Keyboard } from "./Keyboard";

export function Desk() {
  return (
    <group>
      {/* Dark stained wood top — low metalness, mid roughness */}
      <RoundedBox position={[-0.15, -0.88, 0.15]} args={[4.55, 0.18, 1.42]} radius={0.055} smoothness={5} castShadow receiveShadow>
        <meshStandardMaterial color={mat.wood.color} metalness={mat.wood.metalness} roughness={mat.wood.roughness} />
      </RoundedBox>
      {/* Subtle edge band — slightly smoother veneer lip */}
      <RoundedBox position={[-0.15, -0.965, 0.15]} args={[4.52, 0.02, 1.39]} radius={0.02} smoothness={3} receiveShadow>
        <meshStandardMaterial color={mat.woodEdge.color} metalness={0.12} roughness={0.48} />
      </RoundedBox>
      <mesh position={[-1.88, -1.47, 0.08]} castShadow>
        <boxGeometry args={[0.09, 1.08, 0.86]} />
        <meshStandardMaterial {...mat.brushedMetal} />
      </mesh>
      <mesh position={[1.55, -1.47, 0.08]} castShadow>
        <boxGeometry args={[0.09, 1.08, 0.86]} />
        <meshStandardMaterial {...mat.brushedMetal} />
      </mesh>
      <mesh position={[-0.15, -1.82, 0.08]} castShadow>
        <boxGeometry args={[3.55, 0.06, 0.52]} />
        <meshStandardMaterial color="#141416" metalness={0.86} roughness={0.32} />
      </mesh>
      <Keyboard />
      <group position={[0.48, -0.75, 0.54]}>
        {/* Soft rubber mousepad */}
        <RoundedBox args={[0.34, 0.035, 0.48]} radius={0.12} smoothness={5} castShadow receiveShadow>
          <meshStandardMaterial {...mat.rubber} />
        </RoundedBox>
        {/* Mouse shell — semi-matte plastic */}
        <mesh position={[0, 0.035, -0.03]} castShadow>
          <sphereGeometry args={[0.075, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshPhysicalMaterial color="#222226" metalness={0.18} roughness={0.42} clearcoat={0.35} clearcoatRoughness={0.45} />
        </mesh>
      </group>
    </group>
  );
}

export function DeskDetails() {
  return (
    <group>
      {/* Ceramic mug */}
      <group position={[-1.55, -0.71, 0.44]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.14, 0.12, 0.28, 28]} />
          <meshPhysicalMaterial color="#1a181a" metalness={0.08} roughness={0.35} clearcoat={0.65} clearcoatRoughness={0.25} />
        </mesh>
        <mesh position={[0.16, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.1, 0.025, 8, 20, Math.PI * 1.55]} />
          <meshPhysicalMaterial color="#211f20" metalness={0.1} roughness={0.4} clearcoat={0.5} clearcoatRoughness={0.3} />
        </mesh>
        {/* Coffee surface */}
        <mesh position={[0, 0.13, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.1, 28]} />
          <meshStandardMaterial color="#3a2414" metalness={0.05} roughness={0.25} emissive="#2a180c" emissiveIntensity={0.15} />
        </mesh>
      </group>
      {/* Notebook / mat */}
      <RoundedBox position={[-1.1, -0.75, 0.5]} rotation={[0, 0.14, 0]} args={[0.58, 0.035, 0.42]} radius={0.02} smoothness={3} castShadow receiveShadow>
        <meshStandardMaterial color="#3a3024" metalness={0.04} roughness={0.78} />
      </RoundedBox>
      <mesh position={[-0.98, -0.71, 0.52]} rotation={[-0.08, 0.14, 0.18]} castShadow>
        <cylinderGeometry args={[0.012, 0.012, 0.58, 12]} />
        <meshStandardMaterial color={GOLD} metalness={0.72} roughness={0.32} />
      </mesh>
    </group>
  );
}
