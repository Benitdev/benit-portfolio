"use client";

import { Instance, Instances, RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { GOLD, mat } from "./palette";

export function Keyboard() {
  const activeKeys = useRef<THREE.Group>(null);
  const elapsed = useRef(0);
  const rows = useMemo(
    () => [
      { count: 12, offset: 0 },
      { count: 11, offset: 0.035 },
      { count: 10, offset: 0.075 },
      { count: 8, offset: 0.13 },
    ],
    [],
  );
  // One instanced draw call for all static keycaps instead of ~40 meshes/materials
  const keycap = useMemo(
    () => ({
      geometry: new RoundedBoxGeometry(0.085, 0.035, 0.075, 2, 0.008),
      material: new THREE.MeshStandardMaterial({
        color: mat.keycap.color,
        metalness: 0.06,
        roughness: 0.55,
      }),
    }),
    [],
  );

  useEffect(
    () => () => {
      keycap.geometry.dispose();
      keycap.material.dispose();
    },
    [keycap],
  );

  useFrame((_, delta) => {
    elapsed.current += delta;
    activeKeys.current?.children.forEach((child, index) => {
      const press = Math.max(0, Math.sin(elapsed.current * 9.2 + index * 1.7));
      child.position.y = 0.066 - press * 0.018;
      const material = (child as THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>).material;
      material.emissiveIntensity = 0.08 + press * 0.78;
    });
  });

  return (
    <group position={[-0.48, -0.63, 0.55]} rotation={[-0.08, 0.02, 0]} scale={0.76}>
      <RoundedBox args={[1.48, 0.1, 0.54]} radius={0.05} smoothness={4} castShadow>
        <meshStandardMaterial color="#0f0f11" metalness={0.22} roughness={0.48} />
      </RoundedBox>
      <Instances geometry={keycap.geometry} material={keycap.material}>
        {rows.map((row, rowIndex) =>
          Array.from({ length: row.count }, (_, keyIndex) =>
            keyIndex === row.count - 1 && rowIndex === 1 ? null : (
              <Instance
                key={`${rowIndex}-${keyIndex}`}
                position={[-0.61 + row.offset + keyIndex * 0.112, 0.065, -0.17 + rowIndex * 0.112]}
              />
            ),
          ),
        )}
      </Instances>
      {/* Gold accent key keeps its own emissive material */}
      <RoundedBox position={[-0.61 + 0.035 + 10 * 0.112, 0.065, -0.17 + 0.112]} args={[0.085, 0.035, 0.075]} radius={0.008} smoothness={2}>
        <meshStandardMaterial color="#7b5829" emissive={GOLD} emissiveIntensity={0.4} metalness={0.06} roughness={0.55} />
      </RoundedBox>
      <group ref={activeKeys}>
        {[
          [-0.29, -0.06],
          [-0.18, 0.05],
          [-0.06, -0.17],
          [0.05, 0.05],
          [0.17, -0.06],
          [0.29, 0.16],
        ].map(([x, z], index) => (
          <RoundedBox key={index} position={[x, 0.066, z]} args={[0.088, 0.037, 0.078]} radius={0.008} smoothness={2}>
            <meshStandardMaterial color="#3b2b1a" emissive={GOLD} emissiveIntensity={0.12} metalness={0.08} roughness={0.48} />
          </RoundedBox>
        ))}
      </group>
    </group>
  );
}
