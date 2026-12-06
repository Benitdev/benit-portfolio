"use client";

import { useFrame } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { GOLD, GOLD_HOT } from "./palette";

/** Sleek articulated architect desk lamp parked far left, completely clear of the primary monitor. */
export function DeskLamp() {
  const light = useRef<THREE.SpotLight>(null);
  const target = useRef<THREE.Object3D>(null);

  useEffect(() => {
    if (light.current && target.current) {
      light.current.target = target.current;
      light.current.target.updateMatrixWorld();
    }
  }, []);

  return (
    <group position={[-2.05, -0.78, 0.24]} rotation={[0, 0.42, 0]}>
      {/* Weighted anodized base */}
      <mesh position={[0, 0.02, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.14, 0.16, 0.04, 24]} />
        <meshStandardMaterial color="#18181c" metalness={0.85} roughness={0.28} />
      </mesh>
      {/* Brass collar accent */}
      <mesh position={[0, 0.048, 0]}>
        <cylinderGeometry args={[0.036, 0.042, 0.024, 16]} />
        <meshStandardMaterial color={GOLD} metalness={0.88} roughness={0.24} />
      </mesh>
      {/* Lower arm */}
      <mesh position={[-0.08, 0.34, 0]} rotation={[0, 0, 0.28]} castShadow>
        <cylinderGeometry args={[0.016, 0.018, 0.64, 12]} />
        <meshStandardMaterial color="#1e1e22" metalness={0.85} roughness={0.3} />
      </mesh>
      {/* Brass elbow joint */}
      <mesh position={[-0.17, 0.63, 0]}>
        <sphereGeometry args={[0.028, 14, 12]} />
        <meshStandardMaterial color={GOLD} metalness={0.88} roughness={0.24} />
      </mesh>
      {/* Upper arm reaching gently over coffee/notebook */}
      <mesh position={[0.08, 0.82, 0.02]} rotation={[0, 0, -0.92]} castShadow>
        <cylinderGeometry args={[0.014, 0.015, 0.62, 12]} />
        <meshStandardMaterial color="#1e1e22" metalness={0.85} roughness={0.3} />
      </mesh>
      {/* Minimalist cylindrical lamp head */}
      <group position={[0.34, 0.96, 0.04]} rotation={[0.12, 0, -0.45]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.065, 0.11, 0.16, 22, 1, false]} />
          <meshStandardMaterial color="#17171b" metalness={0.82} roughness={0.28} />
        </mesh>
        {/* Warm brass inner rim + glowing diffuser */}
        <mesh position={[0, -0.072, 0]}>
          <cylinderGeometry args={[0.098, 0.098, 0.014, 22]} />
          <meshStandardMaterial color="#fff3d6" emissive={GOLD_HOT} emissiveIntensity={2.6} toneMapped={false} />
        </mesh>
      </group>
      <object3D ref={target} position={[0.55, -0.1, 0.25]} />
      <spotLight
        ref={light}
        position={[0.34, 0.88, 0.06]}
        color={GOLD_HOT}
        intensity={4.2}
        distance={3.2}
        angle={0.58}
        penumbra={0.9}
        decay={2}
      />
    </group>
  );
}

/** Warm architectural bias LED bar behind the desk casting an amber wash onto the fluted slats. */
export function DeskBiasLight({ isMobile }: { isMobile: boolean }) {
  return (
    <group position={[-0.1, -0.78, -0.58]}>
      <mesh>
        <boxGeometry args={[3.9, 0.016, 0.022]} />
        <meshStandardMaterial color={GOLD_HOT} emissive={GOLD} emissiveIntensity={1.9} toneMapped={false} />
      </mesh>
      <pointLight position={[-0.85, 0.26, -0.42]} color="#f0a854" intensity={6.2} distance={3.8} decay={2} />
      {!isMobile ? (
        <pointLight position={[0.85, 0.24, -0.42]} color="#e39a48" intensity={4.8} distance={3.4} decay={2} />
      ) : null}
    </group>
  );
}

/** Custom Fresnel-faded volumetric light beam — smooth atmospheric falloff, zero hard polygon edges. */
function VolumetricBeam() {
  const reduce = useReducedMotion();
  const matRef = useRef<THREE.ShaderMaterial | null>(null);
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        uniforms: {
          uColor: { value: new THREE.Color("#f5bd6e") },
          uTime: { value: 0 },
        },
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          varying vec3 vNormal;
          varying vec3 vViewDir;

          void main() {
            vUv = uv;
            vec4 worldPos = modelMatrix * vec4(position, 1.0);
            vNormal = normalize(mat3(modelMatrix) * normal);
            vViewDir = normalize(cameraPosition - worldPos.xyz);
            gl_Position = projectionMatrix * viewMatrix * worldPos;
          }
        `,
        fragmentShader: /* glsl */ `
          uniform vec3 uColor;
          uniform float uTime;
          varying vec2 vUv;
          varying vec3 vNormal;
          varying vec3 vViewDir;

          void main() {
            // Soft silhouette fade so cone edges dissolve completely into the room
            float fresnel = pow(abs(dot(normalize(vNormal), normalize(vViewDir))), 2.1);
            // Fade softly at bottom (floor) and right under bulb rim
            float vertical = smoothstep(0.0, 0.42, vUv.y) * smoothstep(1.0, 0.86, vUv.y);
            // Subtle breathing shimmer
            float pulse = 0.92 + 0.08 * sin(uTime * 0.7 + vUv.y * 3.0);
            float alpha = fresnel * vertical * pulse * 0.055;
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

  return (
    <mesh position={[0, 0.14, 0]} material={material}>
      <cylinderGeometry args={[0.26, 1.75, 3.05, 36, 1, true]} />
    </mesh>
  );
}

export function CeilingLamp({ castShadow = true }: { castShadow?: boolean }) {
  const light = useRef<THREE.SpotLight>(null);
  const target = useRef<THREE.Object3D>(null);

  useEffect(() => {
    if (light.current && target.current) {
      light.current.target = target.current;
      light.current.target.updateMatrixWorld();
    }
  }, []);

  return (
    <group position={[0.12, 0, 0.25]}>
      {/* Braided pendant cord */}
      <mesh position={[0, 2.52, 0]}>
        <cylinderGeometry args={[0.014, 0.014, 1.3, 10]} />
        <meshStandardMaterial color="#18181b" metalness={0.65} roughness={0.4} />
      </mesh>
      {/* Brass top cap */}
      <mesh position={[0, 2.02, 0]}>
        <cylinderGeometry args={[0.045, 0.065, 0.09, 18]} />
        <meshStandardMaterial color={GOLD} metalness={0.88} roughness={0.24} />
      </mesh>
      {/* Matte obsidian outer shade */}
      <mesh position={[0, 1.82, 0]}>
        <coneGeometry args={[0.42, 0.36, 32, 1, true]} />
        <meshStandardMaterial color="#151518" metalness={0.78} roughness={0.28} side={THREE.FrontSide} />
      </mesh>
      {/* Warm brushed brass inner reflector */}
      <mesh position={[0, 1.818, 0]}>
        <coneGeometry args={[0.412, 0.352, 32, 1, true]} />
        <meshStandardMaterial
          color="#a87638"
          emissive="#4a2c0f"
          emissiveIntensity={0.45}
          metalness={0.82}
          roughness={0.32}
          side={THREE.BackSide}
        />
      </mesh>
      {/* Warm frosted filament globe */}
      <mesh position={[0, 1.7, 0]}>
        <sphereGeometry args={[0.088, 20, 16]} />
        <meshStandardMaterial color="#fff4dc" emissive={GOLD_HOT} emissiveIntensity={3.4} toneMapped={false} />
      </mesh>

      <object3D ref={target} position={[-0.14, -1.4, 0.22]} />
      <spotLight
        ref={light}
        position={[0, 1.66, 0]}
        color="#ffd8a0"
        intensity={8.8}
        angle={0.64}
        penumbra={0.92}
        distance={6.8}
        decay={2}
        castShadow={castShadow}
        shadow-mapSize-width={castShadow ? 512 : 256}
        shadow-mapSize-height={castShadow ? 512 : 256}
        shadow-bias={-0.0003}
        shadow-normalBias={0.02}
      />

      <VolumetricBeam />
    </group>
  );
}
