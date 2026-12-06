"use client";

import { PerformanceMonitor } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Bloom, EffectComposer, ToneMapping, Vignette } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import { Suspense, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { HeroScene } from "@/components/three/HeroScene";
import { CAMERA_BASE } from "@/components/three/hero/CameraRig";

/** Device-clamped DPR ranges; degraded when PerformanceMonitor reports sustained low FPS. */
const DPR_FULL: [number, number] = [1, 1.5];
const DPR_DEGRADED: [number, number] = [0.75, 1];
const SMALL_VIEWPORT_QUERY = "(max-width: 767px)";

export function HeroCanvas() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);
  const [dpr, setDpr] = useState<[number, number]>(DPR_FULL);
  const [degraded, setDegraded] = useState(false);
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
        shadows={postEnabled ? "percentage" : false}
        frameloop={active ? "always" : "never"}
        camera={{ position: [CAMERA_BASE.x, CAMERA_BASE.y, CAMERA_BASE.z], fov: 36 }}
        gl={{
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
          gl.toneMappingExposure = 1.24;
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
            <EffectComposer multisampling={4} enableNormalPass={false}>
              <Bloom
                mipmapBlur
                intensity={0.52}
                luminanceThreshold={0.82}
                luminanceSmoothing={0.32}
                radius={0.72}
              />
              <Vignette offset={0.28} darkness={0.34} />
              <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
            </EffectComposer>
          )}
        </Suspense>
      </Canvas>
    </div>
  );
}
