"use client";

import { Float, Line, Sparkles } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const NODE_POSITIONS: [number, number, number][] = [
  [-2.35, 1.25, -0.45],
  [-2.65, -0.7, 0.3],
  [-1.05, -1.75, -0.15],
  [1.25, -1.62, 0.2],
  [2.55, -0.42, -0.3],
  [2.25, 1.35, 0.15],
  [0.55, 2.05, -0.35],
];

function Core() {
  const core = useRef<THREE.Group>(null);
  const outer = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (!core.current || !outer.current) return;
    core.current.rotation.y += delta * 0.16;
    outer.current.rotation.x -= delta * 0.11;
    outer.current.rotation.z += delta * 0.08;
  });

  return (
    <Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.18}>
      <group ref={core}>
        <mesh>
          <icosahedronGeometry args={[0.78, 2]} />
          <meshPhysicalMaterial
            color="#17130d"
            emissive="#3b2710"
            emissiveIntensity={0.5}
            metalness={0.82}
            roughness={0.2}
            clearcoat={0.9}
            clearcoatRoughness={0.12}
          />
        </mesh>
        <mesh ref={outer} scale={1.18}>
          <icosahedronGeometry args={[0.8, 1]} />
          <meshBasicMaterial color="#f0c283" wireframe transparent opacity={0.42} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.13, 0.012, 8, 96]} />
          <meshBasicMaterial color="#e3a857" transparent opacity={0.72} />
        </mesh>
        <mesh rotation={[0.7, 0.4, 0.3]}>
          <torusGeometry args={[1.42, 0.006, 8, 96]} />
          <meshBasicMaterial color="#f0c283" transparent opacity={0.28} />
        </mesh>
        <pointLight color="#e3a857" intensity={7} distance={4.5} decay={2} />
      </group>
    </Float>
  );
}

function ServiceNode({ position, index }: { position: [number, number, number]; index: number }) {
  const ref = useRef<THREE.Group>(null);
  const elapsed = useRef(0);

  useFrame((_, delta) => {
    if (!ref.current) return;
    elapsed.current += delta;
    const pulse = 1 + Math.sin(elapsed.current * 1.4 + index * 0.9) * 0.08;
    ref.current.scale.setScalar(pulse);
  });

  return (
    <group ref={ref} position={position}>
      <mesh>
        <octahedronGeometry args={[index % 3 === 0 ? 0.16 : 0.12, 0]} />
        <meshStandardMaterial
          color="#111113"
          emissive="#e3a857"
          emissiveIntensity={index % 3 === 0 ? 0.5 : 0.22}
          metalness={0.75}
          roughness={0.28}
        />
      </mesh>
      <mesh scale={1.55}>
        <octahedronGeometry args={[index % 3 === 0 ? 0.16 : 0.12, 0]} />
        <meshBasicMaterial color="#f0c283" wireframe transparent opacity={0.34} />
      </mesh>
    </group>
  );
}

function DataPaths() {
  const packets = useRef<THREE.Group>(null);
  const elapsed = useRef(0);
  const paths = useMemo(
    () =>
      NODE_POSITIONS.map((position, index) => {
        const midpoint: [number, number, number] = [
          position[0] * 0.48 + Math.sin(index) * 0.2,
          position[1] * 0.48 + Math.cos(index) * 0.18,
          position[2] + 0.18,
        ];
        return [[0, 0, 0], midpoint, position] as [number, number, number][];
      }),
    [],
  );

  useFrame((_, delta) => {
    if (!packets.current) return;
    elapsed.current += delta;
    packets.current.children.forEach((packet, index) => {
      const target = NODE_POSITIONS[index];
      const progress = (elapsed.current * (0.16 + index * 0.006) + index * 0.13) % 1;
      const eased = progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;
      packet.position.set(target[0] * eased, target[1] * eased, target[2] * eased);
      packet.scale.setScalar(0.75 + Math.sin(progress * Math.PI) * 0.8);
    });
  });

  return (
    <>
      {paths.map((points, index) => (
        <Line
          key={index}
          points={points}
          color={index % 3 === 0 ? "#f0c283" : "#6f5a3a"}
          lineWidth={index % 3 === 0 ? 1.1 : 0.65}
          transparent
          opacity={index % 3 === 0 ? 0.42 : 0.24}
        />
      ))}
      <group ref={packets}>
        {NODE_POSITIONS.map((_, index) => (
          <mesh key={index}>
            <sphereGeometry args={[0.035, 12, 12]} />
            <meshBasicMaterial color="#fff3d6" transparent opacity={0.9} />
          </mesh>
        ))}
      </group>
    </>
  );
}

function ArchitectureRings() {
  const rings = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!rings.current) return;
    rings.current.rotation.z -= delta * 0.025;
  });

  return (
    <group ref={rings} rotation={[0.12, -0.18, 0]}>
      {[1.9, 2.75, 3.45].map((radius, index) => (
        <mesh key={radius} rotation={[Math.PI / 2, 0, index * 0.3]}>
          <torusGeometry args={[radius, index === 0 ? 0.007 : 0.004, 6, 128]} />
          <meshBasicMaterial color={index === 0 ? "#e3a857" : "#6b5738"} transparent opacity={0.16 - index * 0.025} />
        </mesh>
      ))}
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
    rig.current.rotation.y = THREE.MathUtils.damp(rig.current.rotation.y, pointer.current.x * 0.16, 3.2, delta);
    rig.current.rotation.x = THREE.MathUtils.damp(rig.current.rotation.x, -pointer.current.y * 0.09, 3.2, delta);
    rig.current.position.x = THREE.MathUtils.damp(rig.current.position.x, pointer.current.x * 0.12, 2.5, delta);
    rig.current.position.y = THREE.MathUtils.damp(rig.current.position.y, pointer.current.y * 0.08, 2.5, delta);
  });

  return (
    <>
      <ambientLight intensity={0.42} />
      <directionalLight position={[3, 4, 5]} color="#fff0d2" intensity={2.8} />
      <group ref={rig} position={[0.15, 0, 0]} scale={0.78}>
        <ArchitectureRings />
        <DataPaths />
        {NODE_POSITIONS.map((position, index) => (
          <ServiceNode key={index} position={position} index={index} />
        ))}
        <Core />
      </group>
      {!reduce ? <Sparkles count={34} scale={[8, 6, 5]} size={1.7} speed={0.16} opacity={0.28} color="#f0c283" /> : null}
    </>
  );
}
