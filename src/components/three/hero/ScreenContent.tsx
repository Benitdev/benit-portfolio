"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { CODE_PRIMARY, CODE_SECONDARY, createCodeTexture, drawCodeSurface } from "./codeSurface";
import { GOLD_HOT } from "./palette";

export function ScreenContent({ compact = false }: { compact?: boolean }) {
  const cursor = useRef<THREE.Mesh>(null);
  const scan = useRef<THREE.Mesh>(null);
  const elapsed = useRef(0);
  const surface = useMemo(() => createCodeTexture(compact), [compact]);
  const lastTyped = useRef(-1);
  const lastBlink = useRef(false);
  const totalChars = useMemo(
    () => (compact ? CODE_SECONDARY : CODE_PRIMARY).flat(2).join("").length,
    [compact],
  );

  useEffect(() => () => surface?.texture.dispose(), [surface]);

  useFrame((_, delta) => {
    elapsed.current += delta;
    if (cursor.current) cursor.current.visible = Math.sin(elapsed.current * 4.8) > -0.15;
    if (scan.current) scan.current.position.y = 0.42 - ((elapsed.current * 0.18) % 0.84);
    if (!surface) return;
    // Throttle canvas→GPU uploads: type at ~6Hz, blink only toggles caret mesh
    const start = compact ? 92 : 142;
    const phase = elapsed.current + (compact ? 4.2 : 0);
    const cycleLength = (totalChars - start) / 24 + 4.5;
    const cycleTime = phase % cycleLength;
    const cycleTyped =
      cycleTime > cycleLength - 4.5
        ? totalChars
        : Math.min(totalChars, start + Math.floor(cycleTime * 6) * 4);
    if (cycleTyped !== lastTyped.current) {
      const blink = Math.floor(phase * 2.5) % 2 === 0;
      drawCodeSurface(surface, compact, cycleTyped, blink);
      lastTyped.current = cycleTyped;
      lastBlink.current = blink;
    }
  });

  // Unit plane fills the parent active-area scale from Monitor — do not re-size
  // here or the code texture overflows the bezel (was hard-coded 1.43×0.87).
  return (
    <group>
      {surface ? (
        <mesh>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial map={surface.texture} toneMapped={false} />
        </mesh>
      ) : null}

      <mesh
        ref={cursor}
        position={[compact ? 0.28 : 0.02, compact ? -0.22 : -0.28, 0.004]}
        scale={[0.01, 0.04, 1]}
      >
        <planeGeometry />
        <meshBasicMaterial color={GOLD_HOT} />
      </mesh>
      <mesh ref={scan} position={[0, 0.38, 0.003]} scale={[0.96, 0.012, 1]}>
        <planeGeometry />
        <meshBasicMaterial color={GOLD_HOT} transparent opacity={0.08} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}
