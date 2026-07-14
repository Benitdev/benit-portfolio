"use client";

import { RoundedBox } from "@react-three/drei";
import { GOLD, mat } from "./palette";

export function RoomShell() {
  return (
    <group>
      {/* Matte plaster wall */}
      <mesh position={[0, 0.2, -1.82]} receiveShadow>
        <planeGeometry args={[7.6, 5.2]} />
        <meshStandardMaterial color={mat.wall.color} metalness={mat.wall.metalness} roughness={mat.wall.roughness} />
      </mesh>
      {/* Soft side wall for bounce / enclosure */}
      <mesh position={[-3.55, 0.2, 0.1]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[5.2, 5.2]} />
        <meshStandardMaterial color="#09090b" metalness={0.02} roughness={0.94} />
      </mesh>
      {/* Polished concrete floor — standard material: it covers the most fragments,
          so a clearcoat lobe here is the priciest in the scene; lower roughness keeps the sheen */}
      <mesh position={[0, -1.86, 0.2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[7.6, 5.4]} />
        <meshStandardMaterial {...mat.floor} />
      </mesh>
      <group position={[-2.6, 0.44, -1.73]}>
        {[0, 0.46, 0.92].map((y, row) =>
          Array.from({ length: 5 }, (_, index) => (
            <RoundedBox key={`${row}-${index}`} position={[index * 0.32, y, 0]} args={[0.24, 0.12, 0.08]} radius={0.018} smoothness={2} castShadow>
              <meshStandardMaterial
                color={row === 1 && index === 3 ? "#4d3820" : "#1a1817"}
                emissive={row === 1 && index === 3 ? GOLD : "#000000"}
                emissiveIntensity={row === 1 && index === 3 ? 0.3 : 0}
                metalness={0.12}
                roughness={0.75}
              />
            </RoundedBox>
          )),
        )}
      </group>
      <group position={[1.52, 1.45, -1.7]}>
        <mesh>
          <boxGeometry args={[1.55, 0.055, 0.24]} />
          <meshStandardMaterial color="#171515" metalness={0.35} roughness={0.48} />
        </mesh>
        {[[-0.58, 0.19], [-0.28, 0.25], [0.08, 0.16], [0.38, 0.22], [0.64, 0.14]].map(([x, height], index) => (
          <mesh key={index} position={[x, height / 2 + 0.04, 0]} castShadow>
            <boxGeometry args={[0.15, height, 0.18]} />
            <meshStandardMaterial
              color={index === 3 ? "#5c4428" : "#242020"}
              metalness={index === 3 ? 0.15 : 0.08}
              roughness={index === 3 ? 0.55 : 0.72}
            />
          </mesh>
        ))}
      </group>
      <mesh position={[-2.92, 0.12, -1.68]}>
        <boxGeometry args={[0.018, 3.6, 0.08]} />
        <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={0.35} metalness={0.5} roughness={0.4} transparent opacity={0.45} />
      </mesh>
    </group>
  );
}
