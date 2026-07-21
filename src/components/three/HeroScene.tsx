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
      <ambientLight intensity={0.46} color="#d9d2c8" />
      <hemisphereLight color="#e2c9a5" groundColor="#060606" intensity={0.8} />
      <directionalLight position={[-3.2, 5.2, 4.8]} color="#fff1da" intensity={1.85} />
      <pointLight position={[0.2, 0.15, 2.7]} color="#ffd7a0" intensity={10.5} distance={5.2} decay={2} />
      {!isMobile ? (
        <>
          <directionalLight position={[2.4, 1.2, 2.2]} color="#a8b2c5" intensity={0.38} />
          <pointLight position={[1.8, 1.15, -1.1]} color="#8fa4c4" intensity={7.5} distance={4.6} decay={2} />
        </>
      ) : null}

      <CameraRig pointer={pointer} />

      {/* No Float wrapper — DeveloperRoom already has a subtle bob; Float + ContactShadows
          forced a shadow reproject every frame for almost no visual gain. */}
      <group position={[0.12, -0.02, 0]} rotation={[0.03, -0.08, 0]} scale={isMobile ? 0.72 : 0.94}>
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
