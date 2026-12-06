"use client";

import { Instance, Instances, RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { GOLD, GOLD_HOT, mat } from "./palette";

export function Keyboard() {
  const activeKeys = useRef<THREE.Group>(null);
  const elapsed = useRef(0);
  const reduce = useReducedMotion();

  const rows = useMemo(
    () => [
      { count: 12, offset: 0 },
      { count: 11, offset: 0.035 },
      { count: 10, offset: 0.075 },
      { count: 8, offset: 0.13 },
    ],
    [],
  );

  const keycap = useMemo(
    () => ({
      geometry: new RoundedBoxGeometry(0.084, 0.036, 0.074, 2, 0.008),
      material: new THREE.MeshStandardMaterial({
        color: mat.keycap.color,
        metalness: 0.08,
        roughness: 0.46,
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
    if (reduce) return;
    elapsed.current += delta;
    activeKeys.current?.children.forEach((child, index) => {
      const press = Math.max(0, Math.sin(elapsed.current * 9.2 + index * 1.7));
      child.position.y = 0.066 - press * 0.018;
      const material = (child as THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>).material;
      material.emissiveIntensity = 0.16 + press * 0.95;
    });
  });

  return (
    <group position={[0.02, -0.75, 0.44]} rotation={[-0.06, 0.36, 0]} scale={0.7}>
      {/* CNC anodized aluminum 75% keyboard chassis */}
      <RoundedBox args={[1.52, 0.095, 0.56]} radius={0.032} smoothness={4} castShadow>
        <meshPhysicalMaterial
          color="#17171c"
          metalness={0.86}
          roughness={0.26}
          clearcoat={0.35}
          clearcoatRoughness={0.3}
        />
      </RoundedBox>
      {/* Subtle warm under-keycap backlight plate */}
      <mesh position={[0, 0.048, 0]}>
        <boxGeometry args={[1.38, 0.006, 0.44]} />
        <meshStandardMaterial color="#3b2611" emissive={GOLD} emissiveIntensity={0.42} />
      </mesh>
      {/* Brushed brass rotary encoder knob (top-right corner) */}
      <mesh position={[0.65, 0.068, -0.18]} castShadow>
        <cylinderGeometry args={[0.042, 0.045, 0.05, 20]} />
        <meshStandardMaterial color={GOLD} metalness={0.9} roughness={0.22} />
      </mesh>

      <Instances geometry={keycap.geometry} material={keycap.material}>
        {rows.map((row, rowIndex) =>
          Array.from({ length: row.count }, (_, keyIndex) =>
            (keyIndex === row.count - 1 && rowIndex === 1) || (keyIndex === row.count - 1 && rowIndex === 0) ? null : (
              <Instance
                key={`${rowIndex}-${keyIndex}`}
                position={[-0.62 + row.offset + keyIndex * 0.112, 0.065, -0.17 + rowIndex * 0.112]}
              />
            ),
          ),
        )}
      </Instances>

      {/* Gold accent Enter key */}
      <RoundedBox
        position={[-0.62 + 0.035 + 10 * 0.112, 0.065, -0.17 + 0.112]}
        args={[0.1, 0.036, 0.074]}
        radius={0.008}
        smoothness={2}
      >
        <meshStandardMaterial color="#8c632e" emissive={GOLD} emissiveIntensity={0.55} metalness={0.14} roughness={0.45} />
      </RoundedBox>

      {/* Reactive backlit keys pulsing with typing rhythm */}
      <group ref={activeKeys}>
        {[
          [-0.29, -0.06],
          [-0.18, 0.05],
          [-0.06, -0.17],
          [0.05, 0.05],
          [0.17, -0.06],
          [0.29, 0.16],
        ].map(([x, z], index) => (
          <RoundedBox key={index} position={[x, 0.066, z]} args={[0.088, 0.038, 0.078]} radius={0.008} smoothness={2}>
            <meshStandardMaterial
              color="#3d2c19"
              emissive={GOLD_HOT}
              emissiveIntensity={0.22}
              metalness={0.1}
              roughness={0.44}
            />
          </RoundedBox>
        ))}
      </group>
    </group>
  );
}
