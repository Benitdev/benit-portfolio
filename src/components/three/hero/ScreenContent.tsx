"use client";

import { useFrame } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { createCodeTexture, drawCodeSurface } from "./codeSurface";
import { GOLD_HOT } from "./palette";

export function ScreenContent({ compact = false }: { compact?: boolean }) {
  const scan = useRef<THREE.Mesh>(null);
  const elapsed = useRef(0);
  const lastRedraw = useRef(-1);
  const reduce = useReducedMotion();
  const surface = useMemo(() => createCodeTexture(compact), [compact]);

  useEffect(() => () => surface?.texture.dispose(), [surface]);

  useFrame((_, delta) => {
    if (reduce) return;
    elapsed.current += delta;
    if (scan.current) scan.current.position.y = 0.44 - ((elapsed.current * 0.16) % 0.88);
    if (!surface) return;

    // Throttle canvas→GPU uploads to ~6 Hz for smooth live BenCode streaming + composer typing + GPU bars
    const tick = Math.floor(elapsed.current * 6);
    if (tick === lastRedraw.current) return;
    lastRedraw.current = tick;

    const phase = elapsed.current + (compact ? 2.4 : 0);
    const blink = Math.floor(phase * 2.4) % 2 === 0;
    drawCodeSurface(surface, compact, 0, blink, phase);
  });

  return (
    <group>
      {surface ? (
        <mesh>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial map={surface.texture} toneMapped={false} />
        </mesh>
      ) : null}

      {/* Ultra-subtle glass scan sheen */}
      <mesh ref={scan} position={[0, 0.38, 0.003]} scale={[0.98, 0.01, 1]}>
        <planeGeometry />
        <meshBasicMaterial color={GOLD_HOT} transparent opacity={0.045} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}
