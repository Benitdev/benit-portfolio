"use client";

import { ContactShadows } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";
import { useRef } from "react";
import type * as THREE from "three";
import { HumanDeveloper } from "@/components/three/HumanDeveloper";
import type { PointerState } from "./palette";
import { Chair } from "./Chair";
import { Desk, DeskDetails } from "./Desk";
import { CeilingLamp, DeskBiasLight, DeskLamp } from "./Lamps";
import { Monitor } from "./Monitor";
import { PcTower } from "./PcTower";
import { RoomShell } from "./RoomShell";

export function DeveloperRoom({
  pointer,
  isMobile,
}: {
  pointer: PointerState;
  isMobile: boolean;
}) {
  const room = useRef<THREE.Group>(null);
  const elapsed = useRef(0);
  const reduce = useReducedMotion();

  useFrame((_, delta) => {
    if (reduce || !room.current) return;
    elapsed.current += delta;
    room.current.position.y = Math.sin(elapsed.current * 0.42) * 0.008;
  });

  return (
    <group ref={room} position={[0.14, -0.04, 0]}>
      <RoomShell />
      <Desk />
      <DeskBiasLight isMobile={isMobile} />
      {/* Dual display arc: wide primary BenCode screen on left + angled telemetry screen on right */}
      <Monitor position={[-0.72, 0.14, 0.02]} rotation={[0.02, 0.22, 0]} scale={0.98} />
      <Monitor position={[0.68, 0.06, -0.05]} rotation={[0.02, -0.32, 0]} scale={0.8} compact />
      <PcTower />
      <DeskLamp />
      <CeilingLamp castShadow={!isMobile} />
      <DeskDetails />
      <Chair />
      <HumanDeveloper pointer={pointer} />
      {/* Static baked ContactShadows (frames={1}) — high sharpness with zero per-frame reprojection cost */}
      <ContactShadows
        frames={1}
        position={[0, -1.848, 0.25]}
        opacity={isMobile ? 0.55 : 0.72}
        scale={7.6}
        blur={2.4}
        far={4.2}
        resolution={isMobile ? 256 : 512}
        color="#000000"
      />
    </group>
  );
}
