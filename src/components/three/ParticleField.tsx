"use client";

import { Points, PointMaterial } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import type { Points as ThreePoints } from "three";

type ParticleFieldProps = {
  mobile?: boolean;
};

function seededNoise(index: number) {
  const value = Math.sin(index * 127.1 + 311.7) * 43758.5453123;
  return value - Math.floor(value);
}

export function ParticleField({ mobile = false }: ParticleFieldProps) {
  const ref = useRef<ThreePoints>(null);
  const elapsed = useRef(0);
  const count = mobile ? 520 : 1250;

  const positions = useMemo(() => {
    const points = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      points[i * 3] = (seededNoise(i * 3) - 0.5) * 28;
      points[i * 3 + 1] = (seededNoise(i * 3 + 1) - 0.5) * 16;
      points[i * 3 + 2] = (seededNoise(i * 3 + 2) - 0.5) * 18;
    }
    return points;
  }, [count]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    elapsed.current += delta;
    ref.current.rotation.y = elapsed.current * 0.025;
    ref.current.rotation.x = Math.sin(elapsed.current * 0.12) * 0.035;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled>
      <PointMaterial transparent color="#67e8f9" size={0.035} sizeAttenuation depthWrite={false} opacity={0.62} />
    </Points>
  );
}
