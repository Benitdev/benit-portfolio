"use client";

import { Instance, Instances, RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { GOLD, GOLD_HOT, INK, mat } from "./palette";

const SLAT_COUNT = 34;

/** Radial-fading dark studio floor so the room melts seamlessly into the page ink. */
function StudioFloor() {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: true,
        uniforms: {
          uInnerColor: { value: new THREE.Color("#141316") },
          uOuterColor: { value: new THREE.Color(INK) },
          uGlowColor: { value: new THREE.Color(GOLD) },
        },
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform vec3 uInnerColor;
          uniform vec3 uOuterColor;
          uniform vec3 uGlowColor;
          varying vec2 vUv;

          void main() {
            vec2 centered = (vUv - vec2(0.5, 0.52)) * vec2(1.45, 1.35);
            float dist = length(centered);
            float radial = smoothstep(0.95, 0.12, dist);

            // Subtle architectural floor grid lines near the workstation
            vec2 gridUv = vUv * vec2(18.0, 14.0);
            vec2 grid = abs(fract(gridUv - 0.5) - 0.5) / fwidth(gridUv);
            float line = 1.0 - min(min(grid.x, grid.y), 1.0);

            vec3 col = mix(uOuterColor, uInnerColor, radial * 0.85);
            // Soft warm bounce pool under the desk and ceiling lamp
            float pool = smoothstep(0.55, 0.0, length((vUv - vec2(0.52, 0.48)) * vec2(1.4, 1.8)));
            col += uGlowColor * pool * 0.045;
            col += vec3(1.0, 0.92, 0.8) * line * radial * 0.028;

            float alpha = smoothstep(1.05, 0.35, dist);
            gl_FragColor = vec4(col, alpha);
          }
        `,
      }),
    [],
  );

  useEffect(() => () => material.dispose(), [material]);

  return (
    <mesh position={[0, -1.86, 0.25]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={material}>
      <planeGeometry args={[9.6, 7.2]} />
    </mesh>
  );
}

/** Tiny sculptural brass wireframe polyhedron on the studio shelf — nod to WebGL/3D craft. */
function ShelfArtifact() {
  const meshRef = useRef<THREE.Mesh>(null);
  const reduce = useReducedMotion();

  useFrame((_, delta) => {
    if (reduce || !meshRef.current) return;
    meshRef.current.rotation.y += delta * 0.38;
    meshRef.current.rotation.x += delta * 0.16;
  });

  return (
    <group position={[-0.64, 0.19, 0.02]}>
      <mesh position={[0, -0.145, 0]} castShadow>
        <cylinderGeometry args={[0.075, 0.088, 0.032, 20]} />
        <meshStandardMaterial color="#18181c" metalness={0.85} roughness={0.28} />
      </mesh>
      <mesh ref={meshRef} position={[0, 0.01, 0]}>
        <icosahedronGeometry args={[0.095, 0]} />
        <meshStandardMaterial
          color={GOLD}
          emissive={GOLD}
          emissiveIntensity={0.45}
          metalness={0.85}
          roughness={0.22}
          wireframe
        />
      </mesh>
      <mesh position={[0, 0.01, 0]}>
        <octahedronGeometry args={[0.038, 0]} />
        <meshStandardMaterial color={GOLD_HOT} emissive={GOLD_HOT} emissiveIntensity={1.6} toneMapped={false} />
      </mesh>
    </group>
  );
}

/** Minimalist dark ceramic planter with stylized leaves for organic contrast. */
function StudioPlant() {
  const leaves: Array<{ pos: [number, number, number]; rot: [number, number, number]; scale: [number, number, number] }> = [
    { pos: [0.0, 0.16, 0.0], rot: [0.22, 0.1, 0.12], scale: [0.055, 0.16, 0.018] },
    { pos: [-0.04, 0.15, 0.02], rot: [0.35, 1.3, 0.42], scale: [0.05, 0.14, 0.016] },
    { pos: [0.045, 0.15, -0.01], rot: [-0.28, -0.9, -0.38], scale: [0.052, 0.15, 0.016] },
    { pos: [0.01, 0.14, 0.045], rot: [0.48, 0.4, -0.18], scale: [0.046, 0.13, 0.015] },
    { pos: [-0.025, 0.14, -0.04], rot: [-0.42, 2.1, 0.28], scale: [0.046, 0.13, 0.015] },
  ];

  return (
    <group position={[0.62, 0.11, 0.02]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.088, 0.072, 0.15, 22]} />
        <meshStandardMaterial color="#18171a" metalness={0.14} roughness={0.62} />
      </mesh>
      <mesh position={[0, 0.068, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.078, 18]} />
        <meshStandardMaterial color="#1e1712" roughness={0.95} />
      </mesh>
      {leaves.map((leaf, i) => (
        <mesh key={i} position={leaf.pos} rotation={leaf.rot} scale={leaf.scale} castShadow>
          <sphereGeometry args={[1, 10, 8]} />
          <meshStandardMaterial color={i % 2 === 0 ? "#254233" : "#2f5340"} roughness={0.68} metalness={0.05} />
        </mesh>
      ))}
    </group>
  );
}

export function RoomShell() {
  const slatGeo = useMemo(() => new THREE.BoxGeometry(0.072, 3.65, 0.07), []);
  const slatMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: mat.woodSlat.color,
        metalness: mat.woodSlat.metalness,
        roughness: mat.woodSlat.roughness,
      }),
    [],
  );

  const slatXs = useMemo(() => {
    const arr: number[] = [];
    const span = 5.4;
    for (let i = 0; i < SLAT_COUNT; i++) {
      arr.push(-span * 0.5 + (i / (SLAT_COUNT - 1)) * span);
    }
    return arr;
  }, []);

  useEffect(
    () => () => {
      slatGeo.dispose();
      slatMat.dispose();
    },
    [slatGeo, slatMat],
  );

  return (
    <group>
      {/* Matte architectural back wall */}
      <mesh position={[0, 0.25, -1.84]} receiveShadow>
        <planeGeometry args={[9.4, 5.6]} />
        <meshStandardMaterial color={mat.wall.color} metalness={mat.wall.metalness} roughness={mat.wall.roughness} />
      </mesh>

      {/* Recessed dark felt acoustic backing behind the vertical walnut slats */}
      <mesh position={[-0.1, 0.15, -1.81]} receiveShadow>
        <planeGeometry args={[5.7, 3.72]} />
        <meshStandardMaterial color="#070709" metalness={0.02} roughness={0.96} />
      </mesh>

      {/* Instanced vertical fluted walnut acoustic wall slats (1 draw call) */}
      <group position={[-0.1, 0.15, -1.76]}>
        <Instances geometry={slatGeo} material={slatMat} limit={SLAT_COUNT} castShadow receiveShadow>
          {slatXs.map((x, i) => (
            <Instance key={i} position={[x, 0, 0]} />
          ))}
        </Instances>
      </group>

      {/* Subtle architectural brass trim framing the acoustic panel */}
      <mesh position={[-2.96, 0.15, -1.73]}>
        <boxGeometry args={[0.022, 3.72, 0.08]} />
        <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={0.5} metalness={0.75} roughness={0.3} />
      </mesh>
      <mesh position={[2.76, 0.15, -1.73]}>
        <boxGeometry args={[0.016, 3.72, 0.06]} />
        <meshStandardMaterial color="#2a241c" metalness={0.7} roughness={0.38} />
      </mesh>

      {/* Floating studio shelf with warm under-shelf LED bar, books, brass artifact & plant */}
      <group position={[1.15, 1.32, -1.58]}>
        <RoundedBox args={[1.76, 0.058, 0.28]} radius={0.014} smoothness={3} castShadow receiveShadow>
          <meshStandardMaterial color="#221913" metalness={0.14} roughness={0.44} />
        </RoundedBox>
        {/* Warm under-shelf architectural LED strip */}
        <mesh position={[0, -0.032, -0.04]}>
          <boxGeometry args={[1.64, 0.012, 0.022]} />
          <meshStandardMaterial color={GOLD_HOT} emissive={GOLD} emissiveIntensity={1.65} toneMapped={false} />
        </mesh>

        {/* Minimalist engineering books */}
        {[
          { x: -0.28, h: 0.24, w: 0.065, color: "#1d1b1e", accent: false },
          { x: -0.2, h: 0.28, w: 0.06, color: "#2b241d", accent: false },
          { x: -0.125, h: 0.21, w: 0.068, color: "#5e4122", accent: true },
          { x: -0.045, h: 0.25, w: 0.058, color: "#1a1d24", accent: false },
          { x: 0.035, h: 0.22, w: 0.062, color: "#232124", accent: false },
        ].map((book, idx) => (
          <RoundedBox
            key={idx}
            position={[book.x, book.h / 2 + 0.029, 0]}
            args={[book.w, book.h, 0.19]}
            radius={0.008}
            smoothness={2}
            castShadow
          >
            <meshStandardMaterial
              color={book.color}
              metalness={book.accent ? 0.25 : 0.08}
              roughness={book.accent ? 0.45 : 0.68}
            />
          </RoundedBox>
        ))}

        {/* Small framed studio print leaning on shelf */}
        <group position={[0.31, 0.18, -0.02]} rotation={[-0.1, -0.06, 0]}>
          <RoundedBox args={[0.24, 0.3, 0.022]} radius={0.006} smoothness={2} castShadow>
            <meshStandardMaterial color="#141418" metalness={0.65} roughness={0.35} />
          </RoundedBox>
          <mesh position={[0, 0, 0.013]}>
            <planeGeometry args={[0.2, 0.26]} />
            <meshStandardMaterial color="#0e0e11" roughness={0.7} />
          </mesh>
          <mesh position={[0, 0.01, 0.015]}>
            <ringGeometry args={[0.048, 0.056, 32]} />
            <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={0.65} />
          </mesh>
        </group>

        <ShelfArtifact />
        <StudioPlant />
      </group>

      {/* Seamless radial-faded studio floor */}
      <StudioFloor />
    </group>
  );
}
