"use client";

import { Float, Line, RoundedBox } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const SIGNAL_HEIGHTS = [0.34, 0.52, 0.43, 0.78, 0.58, 0.9, 0.68, 0.82, 0.48, 0.72, 0.6, 0.94];

const WORDMARK = [
  ["1110", "1001", "1110", "1001", "1110"],
  ["1111", "1000", "1110", "1000", "1111"],
  ["1001", "1101", "1011", "1001", "1001"],
  ["1111", "0110", "0110", "0110", "1111"],
  ["1111", "0110", "0110", "0110", "0110"],
];

function BenitWordmark() {
  const glow = useRef<THREE.Group>(null);
  const elapsed = useRef(0);

  useFrame((_, delta) => {
    if (!glow.current) return;
    elapsed.current += delta;
    glow.current.children.forEach((child, index) => {
      const pulse = 0.72 + Math.sin(elapsed.current * 1.5 + index * 0.12) * 0.18;
      const material = (child as THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>).material;
      material.opacity = pulse;
    });
  });

  return (
    <group position={[-1.04, 0.88, 0.19]} scale={0.09}>
      <group ref={glow}>
        {WORDMARK.flatMap((letter, letterIndex) =>
          letter.flatMap((row, rowIndex) =>
            [...row].map((cell, columnIndex) =>
              cell === "1" ? (
                <mesh
                  key={`${letterIndex}-${rowIndex}-${columnIndex}`}
                  position={[letterIndex * 5 + columnIndex, -rowIndex, 0]}
                  scale={[0.8, 0.78, 0.22]}
                >
                  <boxGeometry args={[1, 1, 1]} />
                  <meshBasicMaterial color="#f0c283" transparent opacity={0.82} />
                </mesh>
              ) : null,
            ),
          ),
        )}
      </group>
      <pointLight position={[11, -2, 1]} color="#e3a857" intensity={4.5} distance={8} />
    </group>
  );
}

function CornerMarks() {
  const corners = [
    [-1.16, 1.46, 0.18, 0],
    [1.16, 1.46, 0.18, Math.PI / 2],
    [1.16, -1.46, 0.18, Math.PI],
    [-1.16, -1.46, 0.18, -Math.PI / 2],
  ] as const;

  return (
    <group>
      {corners.map(([x, y, z, rotation], index) => (
        <group key={index} position={[x, y, z]} rotation={[0, 0, rotation]}>
          <mesh position={[0.08, 0, 0]} scale={[0.18, 0.012, 1]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshBasicMaterial color="#e3a857" transparent opacity={0.72} />
          </mesh>
          <mesh position={[0, -0.08, 0]} scale={[0.012, 0.18, 1]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshBasicMaterial color="#e3a857" transparent opacity={0.72} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function FloatingTelemetry() {
  const group = useRef<THREE.Group>(null);
  const elapsed = useRef(0);

  useFrame((_, delta) => {
    if (!group.current) return;
    elapsed.current += delta;
    group.current.children.forEach((child, index) => {
      child.position.y += Math.sin(elapsed.current * 0.7 + index) * 0.00035;
    });
  });

  const nodes = [
    [-2.0, 1.55, -0.05, "#f0c283"],
    [1.95, 1.08, -0.2, "#80653e"],
    [2.12, -1.15, -0.1, "#e3a857"],
    [-1.85, -1.52, -0.22, "#80653e"],
  ] as const;

  return (
    <group ref={group}>
      {nodes.map(([x, y, z, color], index) => (
        <group key={index} position={[x, y, z]}>
          <mesh>
            <octahedronGeometry args={[0.065, 0]} />
            <meshBasicMaterial color={color} transparent opacity={0.75} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.17 + index * 0.025, 0.004, 6, 48]} />
            <meshBasicMaterial color={color} transparent opacity={0.25} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function SignalBars() {
  const group = useRef<THREE.Group>(null);
  const elapsed = useRef(0);

  useFrame((_, delta) => {
    if (!group.current) return;
    elapsed.current += delta;
    group.current.children.forEach((child, index) => {
      const target = SIGNAL_HEIGHTS[index] + Math.sin(elapsed.current * 1.4 + index * 0.7) * 0.08;
      child.scale.y = THREE.MathUtils.lerp(child.scale.y, target, 0.08);
    });
  });

  return (
    <group ref={group} position={[-0.76, -0.48, 0.12]}>
      {SIGNAL_HEIGHTS.map((height, index) => (
        <mesh key={index} position={[index * 0.138, height * 0.52, 0]} scale={[0.045, height, 0.035]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshBasicMaterial
            color={index === 5 || index === 11 ? "#f0c283" : "#b8843e"}
            transparent
            opacity={index === 5 || index === 11 ? 0.95 : 0.48}
          />
        </mesh>
      ))}
    </group>
  );
}

function DataPulse() {
  const pulse = useRef<THREE.Mesh>(null);
  const elapsed = useRef(0);
  const path = useMemo(
    () => [
      [-0.95, 0.72, 0.17],
      [-0.52, 0.42, 0.17],
      [-0.15, 0.57, 0.17],
      [0.25, 0.2, 0.17],
      [0.62, 0.35, 0.17],
      [0.98, -0.08, 0.17],
    ] as [number, number, number][],
    [],
  );

  useFrame((_, delta) => {
    if (!pulse.current) return;
    elapsed.current += delta;
    const progress = (elapsed.current * 0.13) % 1;
    const scaled = progress * (path.length - 1);
    const index = Math.min(Math.floor(scaled), path.length - 2);
    const local = scaled - index;
    const from = path[index];
    const to = path[index + 1];
    pulse.current.position.set(
      THREE.MathUtils.lerp(from[0], to[0], local),
      THREE.MathUtils.lerp(from[1], to[1], local),
      THREE.MathUtils.lerp(from[2], to[2], local),
    );
    pulse.current.scale.setScalar(0.8 + Math.sin(progress * Math.PI) * 0.7);
  });

  return (
    <>
      <Line points={path} color="#e3a857" lineWidth={1.2} transparent opacity={0.48} />
      <Line points={path.map(([x, y, z]) => [x, y - 0.04, z] as [number, number, number])} color="#6b5738" lineWidth={0.5} transparent opacity={0.28} />
      <mesh ref={pulse}>
        <sphereGeometry args={[0.045, 20, 20]} />
        <meshBasicMaterial color="#fff1cf" />
        <pointLight color="#e3a857" intensity={2.4} distance={1.5} />
      </mesh>
    </>
  );
}

function SystemMonolith() {
  const frame = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  const scan = useRef<THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>>(null);
  const elapsed = useRef(0);

  useFrame((_, delta) => {
    elapsed.current += delta;
    if (frame.current) frame.current.rotation.z = Math.sin(elapsed.current * 0.32) * 0.012;
    if (inner.current) inner.current.position.z = 0.055 + Math.sin(elapsed.current * 0.65) * 0.012;
    if (scan.current) {
      scan.current.position.y = -1.2 + ((elapsed.current * 0.26) % 2.4);
      scan.current.material.opacity = 0.08 + Math.sin(elapsed.current * 2.2) * 0.025;
    }
  });

  return (
    <Float speed={0.8} rotationIntensity={0.05} floatIntensity={0.18}>
      <group ref={frame}>
        <RoundedBox args={[2.75, 3.65, 0.24]} radius={0.12} smoothness={8}>
          <meshPhysicalMaterial color="#09090a" metalness={0.72} roughness={0.22} clearcoat={0.9} clearcoatRoughness={0.12} />
        </RoundedBox>

        <RoundedBox position={[0, 0, 0.135]} args={[2.5, 3.38, 0.04]} radius={0.09} smoothness={8}>
          <meshStandardMaterial color="#101012" metalness={0.45} roughness={0.3} />
        </RoundedBox>

        <group ref={inner} position={[0, 0, 0.055]}>
          <mesh position={[0, 1.31, 0.13]} scale={[2.12, 0.012, 1]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshBasicMaterial color="#e3a857" transparent opacity={0.72} />
          </mesh>
          <mesh position={[0, -1.31, 0.13]} scale={[2.12, 0.006, 1]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshBasicMaterial color="#e3a857" transparent opacity={0.28} />
          </mesh>

          <group position={[-0.94, 1.02, 0.14]}>
            {[0, 0.12, 0.24].map((x, index) => (
              <mesh key={x} position={[x, 0, 0]}>
                <circleGeometry args={[0.025, 20]} />
                <meshBasicMaterial color={index === 0 ? "#e3a857" : "#4b4133"} />
              </mesh>
            ))}
          </group>

          <BenitWordmark />
          <CornerMarks />

          <group position={[0, 0.22, 0.1]}>
            <DataPulse />
          </group>
          <group position={[0, -0.12, 0]}>
            <SignalBars />
          </group>

          <mesh ref={scan} position={[0, -1.2, 0.18]} scale={[2.15, 0.012, 1]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshBasicMaterial color="#f0c283" transparent opacity={0.08} />
          </mesh>

          <group position={[-0.95, -1.06, 0.14]}>
            {[0, 0.26, 0.52].map((x, index) => (
              <group key={x} position={[x, 0, 0]}>
                <mesh>
                  <circleGeometry args={[0.035, 24]} />
                  <meshBasicMaterial color={index === 0 ? "#e3a857" : "#27231d"} />
                </mesh>
                <mesh position={[0.1, 0, 0]} scale={[0.1, 0.012, 1]}>
                  <boxGeometry args={[1, 1, 1]} />
                  <meshBasicMaterial color="#62533d" transparent opacity={0.55} />
                </mesh>
              </group>
            ))}
          </group>
        </group>

        <mesh position={[1.44, 0.55, 0]} scale={[0.025, 0.72, 0.08]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshBasicMaterial color="#e3a857" transparent opacity={0.65} />
        </mesh>
        <mesh position={[-1.44, -0.72, 0]} scale={[0.025, 0.42, 0.08]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshBasicMaterial color="#6b5738" transparent opacity={0.48} />
        </mesh>
      </group>
    </Float>
  );
}

function OrbitFrame() {
  const rings = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!rings.current) return;
    rings.current.rotation.z += delta * 0.022;
  });

  return (
    <group ref={rings} position={[0, 0, -0.65]} rotation={[0.1, -0.2, 0]}>
      <mesh>
        <torusGeometry args={[2.55, 0.006, 6, 160]} />
        <meshBasicMaterial color="#e3a857" transparent opacity={0.18} />
      </mesh>
      <mesh rotation={[0.55, 0.25, 0.42]}>
        <torusGeometry args={[3.15, 0.003, 6, 160]} />
        <meshBasicMaterial color="#6b5738" transparent opacity={0.14} />
      </mesh>
      <mesh rotation={[0.2, 0.72, -0.35]}>
        <torusGeometry args={[2.86, 0.002, 6, 160]} />
        <meshBasicMaterial color="#f0c283" transparent opacity={0.08} />
      </mesh>
    </group>
  );
}

export function HeroScene() {
  const rig = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const reduce = useReducedMotion();
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((event.clientY / window.innerHeight) * 2 - 1);
      invalidate();
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [invalidate]);

  useEffect(() => {
    invalidate();
    if (reduce) return;
    const id = window.setInterval(() => invalidate(), 1000 / 30);
    return () => window.clearInterval(id);
  }, [invalidate, reduce]);

  useFrame((_, delta) => {
    if (!rig.current || reduce) return;
    rig.current.rotation.y = THREE.MathUtils.damp(rig.current.rotation.y, pointer.current.x * 0.22 - 0.15, 3.1, delta);
    rig.current.rotation.x = THREE.MathUtils.damp(rig.current.rotation.x, -pointer.current.y * 0.12 + 0.04, 3.1, delta);
    rig.current.position.x = THREE.MathUtils.damp(rig.current.position.x, pointer.current.x * 0.13, 2.4, delta);
    rig.current.position.y = THREE.MathUtils.damp(rig.current.position.y, pointer.current.y * 0.08, 2.4, delta);
  });

  return (
    <>
      <ambientLight intensity={0.36} />
      <directionalLight position={[2, 4, 5]} color="#fff1d5" intensity={3.2} />
      <pointLight position={[-3, -1, 2]} color="#8c6632" intensity={4} distance={7} />
      <group ref={rig} position={[0.32, 0.02, 0]} rotation={[0.04, -0.15, -0.03]} scale={0.9}>
        <OrbitFrame />
        <FloatingTelemetry />
        <SystemMonolith />
      </group>
    </>
  );
}
