"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

/*
  Lightweight particle field — sin/cos vertex drift only (no simplex noise).
  Renders on demand at ~30fps and skips pointer repulsion to keep fill rate low.
*/

const VERTEX = /* glsl */ `
uniform float uTime;
uniform float uSize;
uniform float uReduced;
attribute float aScale;
attribute float aSeed;
varying float vGlow;

void main() {
  vec3 pos = position;
  float t = uTime * 0.22 + aSeed * 6.2831;
  float amp = mix(0.28, 0.0, uReduced);

  pos.x += sin(pos.y * 1.6 + t) * amp;
  pos.y += cos(pos.z * 1.2 + t * 0.85) * amp * 0.8;
  pos.z += sin(pos.x * 1.1 + t * 0.6) * amp * 0.5;

  vGlow = 0.45 + 0.55 * (0.5 + 0.5 * sin(t + aSeed * 12.0));

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * aScale * (240.0 / -mv.z);
}
`;

const FRAGMENT = /* glsl */ `
precision mediump float;
uniform vec3 uColorDim;
uniform vec3 uColorHot;
varying float vGlow;

void main() {
  vec2 uv = gl_PointCoord - 0.5;
  float dist = length(uv);
  if (dist > 0.5) discard;
  float alpha = smoothstep(0.5, 0.08, dist);
  vec3 col = mix(uColorDim, uColorHot, vGlow);
  gl_FragColor = vec4(col, alpha * 0.78);
}
`;

function makeRng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type ParticleFieldProps = {
  count?: number;
};

export function ParticleField({ count = 1400 }: ParticleFieldProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const reduce = useReducedMotion();
  const invalidate = useThree((state) => state.invalidate);

  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const seeds = new Float32Array(count);
    const rand = makeRng(0x9e3779b9 ^ count);

    for (let i = 0; i < count; i += 1) {
      const r = 1.5 + Math.cbrt(rand()) * 1.9;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi) * 0.72;
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
      scales[i] = 0.55 + rand() * 0.95;
      seeds[i] = rand();
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
    geo.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
    return geo;
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSize: { value: 18 },
      uReduced: { value: reduce ? 1 : 0 },
      uColorDim: { value: new THREE.Color("#4a4338") },
      uColorHot: { value: new THREE.Color("#f0c283") },
    }),
    [reduce],
  );

  useEffect(() => () => geometry.dispose(), [geometry]);

  useEffect(() => {
    invalidate();
    if (reduce) return;
    const id = window.setInterval(() => invalidate(), 1000 / 30);
    return () => window.clearInterval(id);
  }, [invalidate, reduce]);

  useFrame((_, delta) => {
    const mat = materialRef.current;
    const pts = pointsRef.current;
    if (!mat || !pts) return;

    mat.uniforms.uReduced.value = reduce ? 1 : 0;
    if (reduce) return;

    mat.uniforms.uTime.value += delta;
    pts.rotation.y += delta * 0.02;
  });

  return (
    <points ref={pointsRef} geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={VERTEX}
        fragmentShader={FRAGMENT}
        transparent
        depthWrite={false}
        blending={THREE.NormalBlending}
      />
    </points>
  );
}
