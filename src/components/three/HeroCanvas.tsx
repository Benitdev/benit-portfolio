"use client";

import { PerformanceMonitor } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Bloom, EffectComposer, ToneMapping, Vignette } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import { Suspense, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { HeroScene } from "@/components/three/HeroScene";

/** Device-clamped DPR ranges; degraded when PerformanceMonitor reports sustained low FPS. */
const DPR_FULL: [number, number] = [1, 1.25];
const DPR_DEGRADED: [number, number] = [0.7, 1];
const SMALL_VIEWPORT_QUERY = "(max-width: 767px)";

export function HeroCanvas() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);
  const [dpr, setDpr] = useState<[number, number]>(DPR_FULL);
  const [degraded, setDegraded] = useState(false);
  // WebGL antialias is fixed at context creation; seed correctly on first paint.
  // Residual: crossing the 767px boundary after mount cannot flip antialias on an existing context.
  const [isSmallViewport, setIsSmallViewport] = useState(
    () => typeof window !== "undefined" && window.matchMedia(SMALL_VIEWPORT_QUERY).matches,
  );

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry?.isIntersecting ?? false),
      { rootMargin: "160px 0px", threshold: 0.05 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const query = window.matchMedia(SMALL_VIEWPORT_QUERY);
    const update = () => setIsSmallViewport(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // Post-processing only where there's headroom: desktop, not FPS-degraded
  const postEnabled = !degraded && !isSmallViewport;

  return (
    <div ref={rootRef} className="absolute inset-0">
      <Canvas
        className="pointer-events-none size-full"
        dpr={dpr}
        // Shadows only when post is viable (desktop + healthy FPS); mobile uses ContactShadows
        shadows={postEnabled}
        frameloop={active ? "always" : "never"}
        camera={{ position: [0.2, 0.12, 7.45], fov: 39 }}
        gl={{
          // Composer provides its own AA when post is on; skip MSAA on the base pass
          antialias: !postEnabled,
          alpha: true,
          powerPreference: "high-performance",
          stencil: false,
          depth: true,
          toneMapping: THREE.ACESFilmicToneMapping,
        }}
        style={{ position: "absolute", inset: 0 }}
        onCreated={({ gl, invalidate }) => {
          gl.setClearColor(0x000000, 0);
          gl.toneMappingExposure = 1.32;
          gl.outputColorSpace = THREE.SRGBColorSpace;
          invalidate();
        }}
      >
        <PerformanceMonitor
          flipflops={2}
          onDecline={() => {
            setDpr(DPR_DEGRADED);
            setDegraded(true);
          }}
          onIncline={() => {
            setDpr(DPR_FULL);
            setDegraded(false);
          }}
          onFallback={() => {
            setDpr(DPR_DEGRADED);
            setDegraded(true);
          }}
        />
        <Suspense fallback={null}>
          <HeroScene />
          {postEnabled && (
            <EffectComposer multisampling={0} enableNormalPass={false}>
              <Bloom mipmapBlur intensity={0.42} luminanceThreshold={0.85} luminanceSmoothing={0.28} radius={0.65} />
              <Vignette offset={0.24} darkness={0.28} />
              <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
            </EffectComposer>
          )}
        </Suspense>
      </Canvas>
    </div>
  );
}
