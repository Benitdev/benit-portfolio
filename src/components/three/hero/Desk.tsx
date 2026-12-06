"use client";

import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { GOLD, GOLD_HOT, mat } from "./palette";
import { Keyboard } from "./Keyboard";

/** Subtle GLSL rising steam wisps above the ceramic coffee mug. */
function CoffeeSteam() {
  const reduce = useReducedMotion();
  const matRef = useRef<THREE.ShaderMaterial | null>(null);
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uColor: { value: new THREE.Color("#f3d5a5") },
        },
        vertexShader: /* glsl */ `
          uniform float uTime;
          varying vec2 vUv;

          void main() {
            vUv = uv;
            vec3 pos = position;
            float sway = sin(uv.y * 5.0 - uTime * 1.45) * 0.024 * uv.y;
            pos.x += sway;
            pos.z += cos(uv.y * 4.2 - uTime * 1.15) * 0.016 * uv.y;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform float uTime;
          uniform vec3 uColor;
          varying vec2 vUv;

          void main() {
            float center = 1.0 - abs(vUv.x - 0.5) * 2.0;
            center = pow(max(center, 0.0), 2.2);
            float vert = smoothstep(0.0, 0.22, vUv.y) * smoothstep(1.0, 0.25, vUv.y);
            float wisp = 0.55 + 0.45 * sin(vUv.y * 9.0 - uTime * 1.8 + vUv.x * 4.0);
            float alpha = center * vert * wisp * 0.16;
            gl_FragColor = vec4(uColor, alpha);
          }
        `,
      }),
    [],
  );

  useEffect(() => {
    matRef.current = material;
    return () => {
      matRef.current = null;
      material.dispose();
    };
  }, [material]);

  useFrame((_, delta) => {
    if (!reduce && matRef.current) matRef.current.uniforms.uTime.value += delta;
  });

  if (reduce) return null;

  return (
    <group position={[0, 0.29, 0]}>
      <mesh material={material}>
        <planeGeometry args={[0.18, 0.34, 4, 12]} />
      </mesh>
      <mesh rotation={[0, Math.PI / 2, 0]} material={material}>
        <planeGeometry args={[0.18, 0.34, 4, 12]} />
      </mesh>
    </group>
  );
}

export function Desk() {
  return (
    <group>
      {/* Rich dark walnut desktop */}
      <RoundedBox position={[-0.12, -0.88, 0.14]} args={[4.68, 0.16, 1.48]} radius={0.042} smoothness={5} castShadow receiveShadow>
        <meshPhysicalMaterial
          color={mat.wood.color}
          metalness={mat.wood.metalness}
          roughness={mat.wood.roughness}
          clearcoat={0.22}
          clearcoatRoughness={0.38}
        />
      </RoundedBox>
      {/* Subtle chamfered under-edge lip */}
      <RoundedBox position={[-0.12, -0.96, 0.14]} args={[4.6, 0.024, 1.4]} radius={0.015} smoothness={3} receiveShadow>
        <meshStandardMaterial color={mat.woodEdge.color} metalness={0.14} roughness={0.44} />
      </RoundedBox>
      {/* Thin hairline brass inlay along the front edge */}
      <mesh position={[-0.12, -0.88, 0.883]}>
        <boxGeometry args={[4.42, 0.008, 0.006]} />
        <meshStandardMaterial color={GOLD} metalness={0.9} roughness={0.25} />
      </mesh>

      {/* Architectural steel frame legs */}
      <mesh position={[-1.94, -1.44, 0.08]} castShadow>
        <boxGeometry args={[0.085, 1.04, 0.88]} />
        <meshStandardMaterial {...mat.brushedMetal} />
      </mesh>
      <mesh position={[1.64, -1.44, 0.08]} castShadow>
        <boxGeometry args={[0.085, 1.04, 0.88]} />
        <meshStandardMaterial {...mat.brushedMetal} />
      </mesh>
      {/* Crossbar / cable tray */}
      <mesh position={[-0.15, -1.81, 0.08]} castShadow>
        <boxGeometry args={[3.68, 0.055, 0.5]} />
        <meshStandardMaterial color="#151519" metalness={0.88} roughness={0.28} />
      </mesh>

      {/* Wide matte wool/leather desk mat spanning keyboard + mouse */}
      <RoundedBox position={[0.02, -0.794, 0.46]} args={[2.05, 0.018, 0.72]} radius={0.012} smoothness={3} receiveShadow>
        <meshStandardMaterial color="#131316" metalness={0.04} roughness={0.88} />
      </RoundedBox>

      <Keyboard />

      {/* Sleek ergonomic wireless mouse with subtle gold scroll accent */}
      <group position={[0.52, -0.778, 0.38]}>
        <mesh position={[0, 0.01, -0.02]} scale={[0.85, 0.72, 1.25]} castShadow>
          <sphereGeometry args={[0.072, 22, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshPhysicalMaterial
            color="#202026"
            metalness={0.22}
            roughness={0.32}
            clearcoat={0.5}
            clearcoatRoughness={0.32}
          />
        </mesh>
        <mesh position={[0, 0.044, -0.068]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.01, 0.01, 0.012, 12]} />
          <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={0.75} metalness={0.6} roughness={0.3} />
        </mesh>
      </group>
    </group>
  );
}

export function DeskDetails() {
  return (
    <group>
      {/* Matte obsidian ceramic mug with animated coffee steam */}
      <group position={[-1.56, -0.68, 0.48]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.125, 0.11, 0.24, 28]} />
          <meshPhysicalMaterial
            color="#1b191c"
            metalness={0.08}
            roughness={0.28}
            clearcoat={0.75}
            clearcoatRoughness={0.2}
          />
        </mesh>
        {/* Subtle gold rim ring */}
        <mesh position={[0, 0.12, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.122, 0.005, 8, 28]} />
          <meshStandardMaterial color={GOLD} metalness={0.88} roughness={0.25} />
        </mesh>
        <mesh position={[0.145, 0.01, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <torusGeometry args={[0.075, 0.018, 10, 20, Math.PI * 1.15]} />
          <meshPhysicalMaterial color="#1f1d20" metalness={0.08} roughness={0.32} clearcoat={0.65} />
        </mesh>
        {/* Espresso surface */}
        <mesh position={[0, 0.11, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.105, 24]} />
          <meshStandardMaterial color="#3c2312" metalness={0.06} roughness={0.18} emissive="#2c1608" emissiveIntensity={0.25} />
        </mesh>
        <CoffeeSteam />
      </group>

      {/* Leather-bound notebook + brass fountain pen */}
      <group position={[-1.24, -0.77, 0.56]} rotation={[0, 0.18, 0]}>
        <RoundedBox args={[0.46, 0.032, 0.34]} radius={0.012} smoothness={3} castShadow receiveShadow>
          <meshStandardMaterial color="#2f241a" metalness={0.06} roughness={0.72} />
        </RoundedBox>
        {/* Brass elastic band */}
        <mesh position={[0.14, 0.002, 0]}>
          <boxGeometry args={[0.022, 0.036, 0.344]} />
          <meshStandardMaterial color={GOLD} metalness={0.72} roughness={0.35} />
        </mesh>
        <mesh position={[0.06, 0.028, 0.04]} rotation={[0, 0.24, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.01, 0.01, 0.36, 12]} />
          <meshStandardMaterial color={GOLD} metalness={0.86} roughness={0.24} />
        </mesh>
      </group>

      {/* Desktop studio audio DAC / volume controller with glowing amber ring */}
      <group position={[0.88, -0.775, 0.44]}>
        <RoundedBox args={[0.24, 0.048, 0.18]} radius={0.012} smoothness={3} castShadow receiveShadow>
          <meshStandardMaterial color="#18181d" metalness={0.84} roughness={0.28} />
        </RoundedBox>
        <mesh position={[0.04, 0.044, 0]} castShadow>
          <cylinderGeometry args={[0.044, 0.048, 0.042, 24]} />
          <meshStandardMaterial color="#24242a" metalness={0.92} roughness={0.2} />
        </mesh>
        <mesh position={[0.04, 0.027, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.048, 0.005, 8, 24]} />
          <meshStandardMaterial color={GOLD_HOT} emissive={GOLD} emissiveIntensity={1.5} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}
