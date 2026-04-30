"use client";

import { Grid } from "@react-three/drei";

export function CyberGrid() {
  return (
    <group position={[0, -2.25, -1.5]}>
      <Grid
        args={[30, 30]}
        cellSize={0.8}
        cellThickness={0.65}
        cellColor="#0891b2"
        sectionSize={4}
        sectionThickness={1.25}
        sectionColor="#d946ef"
        fadeDistance={24}
        fadeStrength={1.4}
        infiniteGrid
      />
    </group>
  );
}
