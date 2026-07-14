"use client";

import { Sparkles } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { CameraRig } from "./hero/CameraRig";
import { DeveloperRoom } from "./hero/DeveloperRoom";
import { GOLD, INK } from "./hero/palette";

export function HeroScene() {
  const pointer = useRef({ x: 0, y: 0, lastMove: 0 });
  const reduce = useReducedMotion();
  const invalidate = useThree((state) => state.invalidate);
  const viewportWidth = useThree((state) => state.size.width);
  const isMobile = viewportWidth < 768;

  useEffect(() => {
    // Under reduced-motion: zero pointer and do not track — character + camera stay still
    if (reduce) {
      pointer.current.x = 0;
      pointer.current.y = 0;
      pointer.current.lastMove = 0;
      return;
    }

    const onPointerMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((event.clientY / window.innerHeight) * 2 - 1);
      pointer.current.lastMove = performance.now();
      invalidate();
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [invalidate, reduce]);

  return (
    <>
      {/* Lean light set: every punctual light multiplies all lit fragments.
          Ambient + hemi + one key directional. Ceiling/desk spots live in-room. */}
      <ambientLight intensity={0.28} color="#cfc6b8" />
      <hemisphereLight color="#d4b892" groundColor="#060606" intensity={0.52} />
      <directionalLight position={[-3.2, 5.2, 4.8]} color="#fff1da" intensity={1.35} />
      {!isMobile ? (
        <directionalLight position={[2.4, 1.2, 2.2]} color="#8a90a8" intensity={0.28} />
      ) : null}

      <CameraRig pointer={pointer} />

      {/* No Float wrapper — DeveloperRoom already has a subtle bob; Float + ContactShadows
          forced a shadow reproject every frame for almost no visual gain. */}
      <group position={[0.08, -0.02, 0]} rotation={[0.03, -0.08, 0]} scale={isMobile ? 0.76 : 0.88}>
        <DeveloperRoom pointer={pointer} isMobile={isMobile} />
      </group>

      {!reduce ? (
        <Sparkles
          count={isMobile ? 12 : 24}
          scale={[6, 4.5, 3]}
          size={isMobile ? 1.0 : 1.25}
          speed={0.08}
          opacity={0.14}
          color={GOLD}
          noise={0.7}
        />
      ) : null}
      <fog attach="fog" args={[INK, 8, 13.5]} />
    </>
  );
}
