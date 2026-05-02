"use client";

import { Line } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import type { Group } from "three";

function signalNoise(index: number) {
  const value = Math.sin(index * 91.73 + 17.31) * 24634.6345;
  return value - Math.floor(value);
}

type Node = {
  position: [number, number, number];
  scale: number;
  color: string;
};

export function DataConstellation({ mobile = false }: { mobile?: boolean }) {
  const group = useRef<Group>(null);
  const elapsed = useRef(0);
  const nodeCount = mobile ? 10 : 16;

  const nodes = useMemo<Node[]>(() => {
    return Array.from({ length: nodeCount }, (_, index) => {
      const angle = (index / nodeCount) * Math.PI * 2;
      const radius = 2.45 + signalNoise(index) * 1.45;
      const y = (signalNoise(index + 33) - 0.5) * 3.4;

      return {
        position: [Math.cos(angle) * radius + 1.15, y, Math.sin(angle) * radius - 0.2],
        scale: 0.035 + signalNoise(index + 82) * 0.05,
        color: index % 3 === 0 ? "#d946ef" : index % 2 === 0 ? "#60a5fa" : "#22d3ee",
      };
    });
  }, [nodeCount]);

  const links = useMemo(() => {
    return nodes.slice(0, -1).map((node, index) => [node.position, nodes[index + 1].position] as const);
  }, [nodes]);

  useFrame((_, delta) => {
    if (!group.current) return;
    elapsed.current += delta;
    group.current.rotation.y = elapsed.current * 0.055;
    group.current.position.y = Math.sin(elapsed.current * 0.45) * 0.08;
  });

  return (
    <group ref={group} position={[1.2, 0.1, -0.25]}>
      {links.map(([start, end], index) => (
        <Line
          key={`${start.join("-")}-${end.join("-")}`}
          points={[start, end]}
          color={index % 2 ? "#22d3ee" : "#d946ef"}
          lineWidth={0.7}
          transparent
          opacity={0.18}
        />
      ))}

      {nodes.map((node, index) => (
        <mesh key={`${node.position.join("-")}-${index}`} position={node.position} scale={node.scale}>
          <sphereGeometry args={[1, 12, 12]} />
          <meshBasicMaterial color={node.color} transparent opacity={0.82} />
        </mesh>
      ))}
    </group>
  );
}
