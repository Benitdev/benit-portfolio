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
import { CeilingLamp, DeskLamp } from "./Lamps";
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
    room.current.position.y = Math.sin(elapsed.current * 0.42) * 0.012;
  });

  return (
    <group ref={room} position={[0.2, -0.03, 0]}>
      <RoomShell />
      <Desk />
      {/* Dual setup: moderately close, gentle V toward the sitter (~25° between faces). */}
      <Monitor position={[-0.68, 0.12, 0.02]} rotation={[0.02, 0.2, 0]} scale={0.98} />
      <Monitor position={[0.68, 0.06, -0.02]} rotation={[0.02, -0.28, 0]} scale={0.78} compact />
      <PcTower />
      <DeskLamp />
      <CeilingLamp castShadow={!isMobile} />
      <DeskDetails />
      <Chair />
      <HumanDeveloper pointer={pointer} />
      {/* Low-res contact shadow; heavy blur hides the reduced map size */}
      <ContactShadows
        position={[0, -1.845, 0.3]}
        opacity={isMobile ? 0.5 : 0.68}
        scale={7.2}
        blur={isMobile ? 2.4 : 2.8}
        far={4.2}
        resolution={isMobile ? 128 : 256}
        color="#000000"
      />
    </group>
  );
}
