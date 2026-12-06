"use client";

import { Environment, Lightformer, Sparkles } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { CameraRig } from "./hero/CameraRig";
import { DeveloperRoom } from "./hero/DeveloperRoom";
import { GOLD, GOLD_HOT, INK } from "./hero/palette";

export function HeroScene() {
  const pointer = useRef({ x: 0, y: 0, lastMove: 0 });
  const reduce = useReducedMotion();
  const invalidate = useThree((state) => state.invalidate);
  const viewportWidth = useThree((state) => state.size.width);
  const isMobile = viewportWidth < 768;

  useEffect(() => {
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
      {/* Procedural studio IBL baked once (frames={1}) — zero external HDR fetch and zero per-frame cost.
          Gives brushed aluminum, tempered glass, leather, and walnut real specular edge highlights. */}
      <Environment resolution={256} frames={1} environmentIntensity={0.72}>
        <Lightformer
          form="rect"
          intensity={2.6}
          color="#ffe0ad"
          position={[-3.5, 4.5, 3.5]}
          rotation={[Math.PI / 4, -Math.PI / 4, 0]}
          scale={[6, 2.2, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.9}
          color="#9cb7e8"
          position={[4.8, 2.2, -1.8]}
          rotation={[0, -Math.PI / 2.3, 0]}
          scale={[5.5, 2.6, 1]}
        />
        <Lightformer
          form="ring"
          intensity={2.2}
          color={GOLD}
          position={[0.2, 5.2, 0.5]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[3.2, 3.2, 1]}
        />
        <Lightformer
          form="rect"
          intensity={0.9}
          color="#3a4c6e"
          position={[-5, 1, -2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[4, 4, 1]}
        />
        <Lightformer
          form="rect"
          intensity={0.6}
          color="#1f1811"
          position={[0, -4, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[10, 10, 1]}
        />
      </Environment>

      {/* Studio 3-point + atmospheric fill */}
      <ambientLight intensity={0.28} color="#cfc8be" />
      <hemisphereLight color="#ebd1ab" groundColor="#090a0f" intensity={0.58} />
      <directionalLight
        position={[-3.6, 5.4, 4.2]}
        color="#fff0d8"
        intensity={1.65}
        castShadow={!isMobile}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={16}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-3}
        shadow-bias={-0.0004}
        shadow-normalBias={0.025}
      />
      {/* Cool architectural rim light separating silhouettes from the dark obsidian room */}
      {!isMobile ? (
        <>
          <directionalLight position={[3.8, 2.6, -2.4]} color="#89a8db" intensity={0.95} />
          <pointLight position={[2.2, 1.35, -1.2]} color="#7f9fd4" intensity={6.5} distance={5.4} decay={2} />
        </>
      ) : null}

      <CameraRig pointer={pointer} />

      <group position={[0.02, -0.06, 0]} rotation={[0.02, -0.14, 0]} scale={isMobile ? 0.72 : 0.98}>
        <DeveloperRoom pointer={pointer} isMobile={isMobile} />
      </group>

      {!reduce ? (
        <Sparkles
          count={isMobile ? 16 : 36}
          scale={[5.6, 3.8, 3.2]}
          position={[0.1, 0.25, 0.2]}
          size={isMobile ? 1.1 : 1.45}
          speed={0.14}
          opacity={0.24}
          color={GOLD_HOT}
          noise={0.9}
        />
      ) : null}
      <fog attach="fog" args={[INK, 7.6, 13.4]} />
    </>
  );
}
