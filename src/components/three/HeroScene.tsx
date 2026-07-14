"use client";

import { ContactShadows, Instance, Instances, Line, RoundedBox, Sparkles } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { HumanDeveloper } from "@/components/three/HumanDeveloper";

type PointerState = React.MutableRefObject<{
  x: number;
  y: number;
  lastMove: number;
}>;

const GOLD = "#e3a857";
const GOLD_HOT = "#ffd28c";
const INK = "#080808";
const METAL = "#171718";
const WOOD = "#1a1612";
const WOOD_EDGE = "#12100e";
const PLASTIC = "#141416";
const MATTE_INK = "#0c0c0e";


/** Shared PBR presets — differentiated response, not uniform plastic. */
const mat = {
  wood: { color: WOOD, metalness: 0.06, roughness: 0.62 },
  woodEdge: { color: WOOD_EDGE, metalness: 0.08, roughness: 0.55 },
  brushedMetal: { color: METAL, metalness: 0.88, roughness: 0.38 },
  chrome: { color: "#1c1c1f", metalness: 0.92, roughness: 0.18 },
  chassis: { color: "#0e0e10", metalness: 0.72, roughness: 0.28, clearcoat: 0.45, clearcoatRoughness: 0.22 },
  mattePlastic: { color: PLASTIC, metalness: 0.12, roughness: 0.58 },
  keycap: { color: "#252328", metalness: 0.08, roughness: 0.52 },
  rubber: { color: "#1a1a1d", metalness: 0.05, roughness: 0.78 },
  leather: { color: "#0f0f12", metalness: 0.08, roughness: 0.72 },
  wall: { color: MATTE_INK, metalness: 0.02, roughness: 0.92 },
  floor: { color: "#0a0a0c", metalness: 0.22, roughness: 0.42 },
} as const;

const CODE_PRIMARY = [
  ["import ", "{ useFrame }", " from ", "'@react-three/fiber'"],
  ["import ", "* as THREE", " from ", "'three'"],
  ["", "", "", ""],
  ["export function ", "DeveloperRoom", "() {", ""],
  ["  const ", "rig", " = useRef", "<THREE.Group>(null)"],
  ["  useFrame", "((state, delta)", " => {", ""],
  ["    rig.current.rotation.y = ", "THREE.MathUtils.damp", "(", ""],
  ["      rig.current.rotation.y, pointer.x * ", "0.08", ", ", "3.2"],
  ["    )", "", "", ""],
  ["  })", "", "", ""],
  ["", "", "", ""],
  ["  return ", "<Workstation", " lights={", "true"],
  ["    quality=", "\"high\"", " />", ""],
  ["}", "", "", ""],
] as const;

const CODE_SECONDARY = [
  ["const ", "pipeline", " = await ", "createSystem({"],
  ["  runtime: ", "'edge'", ",", ""],
  ["  cache: ", "new LRUCache", "({ max: ", "500"],
  ["  telemetry: ", "true", ",", ""],
  ["})", "", "", ""],
  ["", "", "", ""],
  ["pipeline.on", "('request'", ", async (ctx) => {", ""],
  ["  const data = await ", "ctx.fetch", "()", ""],
  ["  return ", "optimize", "(data)", ""],
  ["})", "", "", ""],
] as const;

type CodeSurface = {
  canvas: HTMLCanvasElement;
  context: CanvasRenderingContext2D;
  texture: THREE.CanvasTexture;
};

/**
 * Logical drawing space for the code screens. The canvas backing store is scaled
 * down from this so each redraw uploads ~36% fewer texels to the GPU while all
 * draw coordinates stay authored in the original 1280x800 space.
 */
// Backing store scaled down — fewer texels uploaded when typing redraws fire.
const CODE_SURFACE = { width: 1280, height: 800, scale: 0.55 } as const;

function drawCodeSurface(surface: CodeSurface, compact: boolean, charBudget: number, caretVisible: boolean) {
  const { context } = surface;
  const code = compact ? CODE_SECONDARY : CODE_PRIMARY;
  const colors = ["#c7c1b8", "#e3a857", "#77706a", "#9f7aea"];
  const fontSize = compact ? 31 : 29;
  const lineHeight = compact ? 57 : 48;

  context.clearRect(0, 0, CODE_SURFACE.width, CODE_SURFACE.height);
  context.fillStyle = "#080808";
  context.fillRect(0, 0, CODE_SURFACE.width, CODE_SURFACE.height);

  const glow = context.createRadialGradient(820, 380, 40, 820, 380, 620);
  glow.addColorStop(0, "rgba(227,168,87,0.075)");
  glow.addColorStop(1, "rgba(0,0,0,0)");
  context.fillStyle = glow;
  context.fillRect(0, 0, CODE_SURFACE.width, CODE_SURFACE.height);

  context.fillStyle = "#111112";
  context.fillRect(0, 0, CODE_SURFACE.width, 78);
  context.fillStyle = "#e3a857";
  context.beginPath();
  context.arc(38, 39, 8, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = "#4b443d";
  context.beginPath();
  context.arc(68, 39, 8, 0, Math.PI * 2);
  context.arc(98, 39, 8, 0, Math.PI * 2);
  context.fill();
  context.font = "24px ui-monospace, SFMono-Regular, Menlo, monospace";
  context.fillStyle = "#8d867d";
  context.fillText(compact ? "runtime.ts" : "DeveloperRoom.tsx", 144, 49);
  context.fillStyle = "#5d574f";
  context.fillText("UTF-8   TypeScript   Ln 12, Col 28", 780, 49);

  context.fillStyle = "#0d0d0e";
  context.fillRect(0, 78, 74, CODE_SURFACE.height - 126);
  context.font = `${fontSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;

  let remaining = charBudget;
  let caretX = 98;
  let caretY = 124;
  let exhausted = false;

  code.forEach((segments, index) => {
    const y = 124 + index * lineHeight;
    context.fillStyle = "#48433e";
    context.textAlign = "right";
    context.fillText(String(index + 1).padStart(2, "0"), 53, y);
    context.textAlign = "left";
    let x = 98;

    segments.forEach((segment, segmentIndex) => {
      if (exhausted) return;
      const visible = segment.slice(0, Math.max(0, remaining));
      context.fillStyle = colors[segmentIndex];
      context.fillText(visible, x, y);
      x += context.measureText(visible).width;
      remaining -= visible.length;
      caretX = x;
      caretY = y;
      if (visible.length < segment.length) exhausted = true;
    });

    if (!exhausted && remaining > 0) remaining -= 1;
  });

  if (caretVisible) {
    context.fillStyle = "#ffd28c";
    context.fillRect(caretX + 3, caretY - fontSize + 3, 5, fontSize + 5);
  }

  context.fillStyle = "#141210";
  context.fillRect(0, CODE_SURFACE.height - 48, CODE_SURFACE.width, 48);
  context.fillStyle = "#e3a857";
  context.fillRect(0, CODE_SURFACE.height - 48, 7, 48);
  context.font = "21px ui-monospace, SFMono-Regular, Menlo, monospace";
  context.fillStyle = "#7f776f";
  context.fillText("main*     0 errors     0 warnings", 28, CODE_SURFACE.height - 17);
  context.fillStyle = "#b89462";
  context.fillText(compact ? "API  42ms" : "RENDER  30 FPS", 1010, CODE_SURFACE.height - 17);
  surface.texture.needsUpdate = true;
}

function createCodeTexture(compact: boolean): CodeSurface | null {
  if (typeof document === "undefined") return null;

  const canvas = document.createElement("canvas");
  canvas.width = CODE_SURFACE.width * CODE_SURFACE.scale;
  canvas.height = CODE_SURFACE.height * CODE_SURFACE.scale;
  const context = canvas.getContext("2d");
  if (!context) return null;
  context.scale(CODE_SURFACE.scale, CODE_SURFACE.scale);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  // No mipmaps: typing redraws would rebuild the full chain every few frames
  texture.generateMipmaps = false;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.anisotropy = 1;
  const surface = { canvas, context, texture };
  drawCodeSurface(surface, compact, compact ? 92 : 142, true);
  return surface;
}

function ScreenContent({ compact = false }: { compact?: boolean }) {
  const cursor = useRef<THREE.Mesh>(null);
  const scan = useRef<THREE.Mesh>(null);
  const elapsed = useRef(0);
  const surface = useMemo(() => createCodeTexture(compact), [compact]);
  const lastTyped = useRef(-1);
  const lastBlink = useRef(false);
  const totalChars = useMemo(
    () => (compact ? CODE_SECONDARY : CODE_PRIMARY).flat(2).join("").length,
    [compact],
  );

  useEffect(() => () => surface?.texture.dispose(), [surface]);

  useFrame((_, delta) => {
    elapsed.current += delta;
    if (cursor.current) cursor.current.visible = Math.sin(elapsed.current * 4.8) > -0.15;
    if (scan.current) scan.current.position.y = 0.42 - ((elapsed.current * 0.18) % 0.84);
    if (!surface) return;
    // Throttle canvas→GPU uploads: type at ~6Hz, blink only toggles caret mesh
    const start = compact ? 92 : 142;
    const phase = elapsed.current + (compact ? 4.2 : 0);
    const cycleLength = (totalChars - start) / 24 + 4.5;
    const cycleTime = phase % cycleLength;
    const cycleTyped =
      cycleTime > cycleLength - 4.5
        ? totalChars
        : Math.min(totalChars, start + Math.floor(cycleTime * 6) * 4);
    if (cycleTyped !== lastTyped.current) {
      const blink = Math.floor(phase * 2.5) % 2 === 0;
      drawCodeSurface(surface, compact, cycleTyped, blink);
      lastTyped.current = cycleTyped;
      lastBlink.current = blink;
    }
  });

  // Unit plane fills the parent active-area scale from Monitor — do not re-size
  // here or the code texture overflows the bezel (was hard-coded 1.43×0.87).
  return (
    <group>
      {surface ? (
        <mesh>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial map={surface.texture} toneMapped={false} />
        </mesh>
      ) : null}

      <mesh
        ref={cursor}
        position={[compact ? 0.28 : 0.02, compact ? -0.22 : -0.28, 0.004]}
        scale={[0.01, 0.04, 1]}
      >
        <planeGeometry />
        <meshBasicMaterial color={GOLD_HOT} />
      </mesh>
      <mesh ref={scan} position={[0, 0.38, 0.003]} scale={[0.96, 0.012, 1]}>
        <planeGeometry />
        <meshBasicMaterial color={GOLD_HOT} transparent opacity={0.08} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}

function Monitor({
  position,
  rotation = [0, 0, 0],
  scale = 1,
  compact = false,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  compact?: boolean;
}) {
  // Ultra-thin desktop display: slim aluminum chassis, near-flush black bezel,
  // recessed panel glass, hinged neck + weighted foot — not a chunky TV frame.
  const panelW = compact ? 1.48 : 1.78;
  const panelH = compact ? 0.92 : 1.08;
  const panelD = 0.038;
  const bezel = compact ? 0.028 : 0.032;
  const chin = compact ? 0.055 : 0.062;
  const activeW = panelW - bezel * 2;
  const activeH = panelH - bezel - chin;
  // Active region is inset by top bezel and bottom chin
  const activeCenterY = -panelH * 0.5 + chin + activeH * 0.5;

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Outer shell — thin anodized aluminum */}
      <RoundedBox args={[panelW, panelH, panelD]} radius={0.018} smoothness={5} castShadow>
        <meshPhysicalMaterial
          color="#141416"
          metalness={0.86}
          roughness={0.28}
          clearcoat={0.35}
          clearcoatRoughness={0.4}
        />
      </RoundedBox>
      {/* Rear shell plate (slightly inset, darker) */}
      <RoundedBox position={[0, 0, -panelD * 0.42]} args={[panelW * 0.96, panelH * 0.94, panelD * 0.55]} radius={0.014} smoothness={4} castShadow>
        <meshStandardMaterial color="#0c0c0e" metalness={0.55} roughness={0.48} />
      </RoundedBox>
      {/* Matte black bezel / dead border */}
      <RoundedBox position={[0, activeCenterY, panelD * 0.52]} args={[activeW + 0.012, activeH + 0.012, 0.006]} radius={0.006} smoothness={3}>
        <meshStandardMaterial color="#050506" metalness={0.12} roughness={0.82} />
      </RoundedBox>
      {/* Panel glass — no transmission (extra full-scene pass); clearcoat reads as glass */}
      <RoundedBox position={[0, activeCenterY, panelD * 0.62]} args={[activeW, activeH, 0.004]} radius={0.004} smoothness={3}>
        <meshPhysicalMaterial
          color="#070708"
          metalness={0.04}
          roughness={0.08}
          clearcoat={1}
          clearcoatRoughness={0.04}
          transparent
          opacity={0.94}
        />
      </RoundedBox>
      {/* Active display — parent scale is the only size; ScreenContent is unit 1×1 */}
      <group position={[0, activeCenterY, panelD * 0.72]} scale={[activeW * 0.94, activeH * 0.94, 1]}>
        <ScreenContent compact={compact} />
      </group>
      {/* Bottom chin: power LED + thin speaker grille suggestion */}
      <mesh position={[0, -panelH * 0.5 + chin * 0.42, panelD * 0.55]}>
        <circleGeometry args={[0.008, 12]} />
        <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={0.55} metalness={0.4} roughness={0.35} />
      </mesh>
      {Array.from({ length: 9 }, (_, i) => (
        <mesh key={i} position={[-0.12 + i * 0.03, -panelH * 0.5 + chin * 0.38, panelD * 0.52]}>
          <boxGeometry args={[0.012, 0.004, 0.002]} />
          <meshStandardMaterial color="#1a1a1d" metalness={0.2} roughness={0.7} />
        </mesh>
      ))}
      {/* Tiny webcam on primary only */}
      {!compact ? (
        <group position={[0, panelH * 0.5 - 0.02, panelD * 0.55]}>
          <mesh>
            <cylinderGeometry args={[0.012, 0.012, 0.01, 14]} />
            <meshStandardMaterial color="#0a0a0c" metalness={0.4} roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.004, 0.004]}>
            <circleGeometry args={[0.006, 12]} />
            <meshStandardMaterial color="#111114" metalness={0.6} roughness={0.25} />
          </mesh>
        </group>
      ) : null}

      {/* Primary only: one screen spill light (secondary relies on emissive + key) */}
      {!compact ? (
        <pointLight position={[0, 0.02, 0.5]} color={GOLD} intensity={2.4} distance={2.2} decay={2} />
      ) : null}

      {/* Stand: VESA plate → continuous neck → weighted foot (all connected) */}
      <RoundedBox position={[0, -panelH * 0.18, -0.05]} args={[0.14, 0.12, 0.035]} radius={0.01} smoothness={3} castShadow>
        <meshStandardMaterial color="#1a1a1e" metalness={0.7} roughness={0.35} />
      </RoundedBox>
      {/* Neck runs from under the panel to the foot — no floating gap */}
      <mesh position={[0, -panelH * 0.5 - 0.17, -0.035]} castShadow>
        <cylinderGeometry args={[0.026, 0.032, 0.34, 16]} />
        <meshPhysicalMaterial color="#1c1c1f" metalness={0.88} roughness={0.24} clearcoat={0.35} clearcoatRoughness={0.4} />
      </mesh>
      <mesh position={[0, -panelH * 0.5 - 0.17, -0.052]}>
        <boxGeometry args={[0.012, 0.3, 0.008]} />
        <meshStandardMaterial color="#0a0a0c" metalness={0.3} roughness={0.6} />
      </mesh>
      {/* Foot sits on desk when group.y ≈ 0.03 (primary) / -0.02 (compact) */}
      <RoundedBox
        position={[0, -panelH * 0.5 - 0.35, 0.03]}
        args={[compact ? 0.52 : 0.66, 0.03, 0.28]}
        radius={0.014}
        smoothness={4}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial color="#121214" metalness={0.78} roughness={0.32} clearcoat={0.25} clearcoatRoughness={0.45} />
      </RoundedBox>
    </group>
  );
}

function Keyboard() {
  const activeKeys = useRef<THREE.Group>(null);
  const elapsed = useRef(0);
  const rows = useMemo(
    () => [
      { count: 12, offset: 0 },
      { count: 11, offset: 0.035 },
      { count: 10, offset: 0.075 },
      { count: 8, offset: 0.13 },
    ],
    [],
  );
  // One instanced draw call for all static keycaps instead of ~40 meshes/materials
  const keycap = useMemo(
    () => ({
      geometry: new RoundedBoxGeometry(0.085, 0.035, 0.075, 2, 0.008),
      material: new THREE.MeshStandardMaterial({
        color: mat.keycap.color,
        metalness: 0.06,
        roughness: 0.55,
      }),
    }),
    [],
  );

  useEffect(
    () => () => {
      keycap.geometry.dispose();
      keycap.material.dispose();
    },
    [keycap],
  );

  useFrame((_, delta) => {
    elapsed.current += delta;
    activeKeys.current?.children.forEach((child, index) => {
      const press = Math.max(0, Math.sin(elapsed.current * 9.2 + index * 1.7));
      child.position.y = 0.066 - press * 0.018;
      const material = (child as THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>).material;
      material.emissiveIntensity = 0.08 + press * 0.78;
    });
  });

  return (
    <group position={[-0.48, -0.63, 0.55]} rotation={[-0.08, 0.02, 0]} scale={0.76}>
      <RoundedBox args={[1.48, 0.1, 0.54]} radius={0.05} smoothness={4} castShadow>
        <meshStandardMaterial color="#0f0f11" metalness={0.22} roughness={0.48} />
      </RoundedBox>
      <Instances geometry={keycap.geometry} material={keycap.material}>
        {rows.map((row, rowIndex) =>
          Array.from({ length: row.count }, (_, keyIndex) =>
            keyIndex === row.count - 1 && rowIndex === 1 ? null : (
              <Instance
                key={`${rowIndex}-${keyIndex}`}
                position={[-0.61 + row.offset + keyIndex * 0.112, 0.065, -0.17 + rowIndex * 0.112]}
              />
            ),
          ),
        )}
      </Instances>
      {/* Gold accent key keeps its own emissive material */}
      <RoundedBox position={[-0.61 + 0.035 + 10 * 0.112, 0.065, -0.17 + 0.112]} args={[0.085, 0.035, 0.075]} radius={0.008} smoothness={2}>
        <meshStandardMaterial color="#7b5829" emissive={GOLD} emissiveIntensity={0.4} metalness={0.06} roughness={0.55} />
      </RoundedBox>
      <group ref={activeKeys}>
        {[
          [-0.29, -0.06],
          [-0.18, 0.05],
          [-0.06, -0.17],
          [0.05, 0.05],
          [0.17, -0.06],
          [0.29, 0.16],
        ].map(([x, z], index) => (
          <RoundedBox key={index} position={[x, 0.066, z]} args={[0.088, 0.037, 0.078]} radius={0.008} smoothness={2}>
            <meshStandardMaterial color="#3b2b1a" emissive={GOLD} emissiveIntensity={0.12} metalness={0.08} roughness={0.48} />
          </RoundedBox>
        ))}
      </group>
    </group>
  );
}

function Desk() {
  return (
    <group>
      {/* Dark stained wood top — low metalness, mid roughness */}
      <RoundedBox position={[-0.15, -0.88, 0.15]} args={[4.55, 0.18, 1.42]} radius={0.055} smoothness={5} castShadow receiveShadow>
        <meshStandardMaterial color={mat.wood.color} metalness={mat.wood.metalness} roughness={mat.wood.roughness} />
      </RoundedBox>
      {/* Subtle edge band — slightly smoother veneer lip */}
      <RoundedBox position={[-0.15, -0.965, 0.15]} args={[4.52, 0.02, 1.39]} radius={0.02} smoothness={3} receiveShadow>
        <meshStandardMaterial color={mat.woodEdge.color} metalness={0.12} roughness={0.48} />
      </RoundedBox>
      <mesh position={[-1.88, -1.47, 0.08]} castShadow>
        <boxGeometry args={[0.09, 1.08, 0.86]} />
        <meshStandardMaterial {...mat.brushedMetal} />
      </mesh>
      <mesh position={[1.55, -1.47, 0.08]} castShadow>
        <boxGeometry args={[0.09, 1.08, 0.86]} />
        <meshStandardMaterial {...mat.brushedMetal} />
      </mesh>
      <mesh position={[-0.15, -1.82, 0.08]} castShadow>
        <boxGeometry args={[3.55, 0.06, 0.52]} />
        <meshStandardMaterial color="#141416" metalness={0.86} roughness={0.32} />
      </mesh>
      <Keyboard />
      <group position={[0.48, -0.75, 0.54]}>
        {/* Soft rubber mousepad */}
        <RoundedBox args={[0.34, 0.035, 0.48]} radius={0.12} smoothness={5} castShadow receiveShadow>
          <meshStandardMaterial {...mat.rubber} />
        </RoundedBox>
        {/* Mouse shell — semi-matte plastic */}
        <mesh position={[0, 0.035, -0.03]} castShadow>
          <sphereGeometry args={[0.075, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshPhysicalMaterial color="#222226" metalness={0.18} roughness={0.42} clearcoat={0.35} clearcoatRoughness={0.45} />
        </mesh>
      </group>
    </group>
  );
}

/** Shared fan materials — avoid per-instance Material allocations. */
const FAN_MAT = {
  frame: { color: "#121214", metalness: 0.35, roughness: 0.55 },
  ring: { color: "#1c1c20", metalness: 0.45, roughness: 0.42 },
  blade: { color: "#2a2a30", metalness: 0.25, roughness: 0.5 },
  hub: { color: "#1a1814", metalness: 0.5, roughness: 0.4, emissive: GOLD, emissiveIntensity: 0.42 },
} as const;

function PcFan({
  position,
  rotation = [0, 0, 0],
  scale = 1,
  spin = 3.2,
  animate = true,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  spin?: number;
  animate?: boolean;
}) {
  const blades = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (animate && blades.current) blades.current.rotation.z -= delta * spin;
  });

  // Compact 120mm-style fan: 5 blades, shared materials, optional spin
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh>
        <boxGeometry args={[0.22, 0.22, 0.04]} />
        <meshStandardMaterial {...FAN_MAT.frame} />
      </mesh>
      <mesh position={[0, 0, 0.012]}>
        <torusGeometry args={[0.092, 0.008, 6, 20]} />
        <meshStandardMaterial {...FAN_MAT.ring} />
      </mesh>
      <group ref={blades} position={[0, 0, 0.014]}>
        {Array.from({ length: 5 }, (_, index) => (
          <mesh key={index} rotation={[0.18, 0, (index / 5) * Math.PI * 2]} position={[0.04, 0, 0]}>
            <boxGeometry args={[0.07, 0.028, 0.006]} />
            <meshStandardMaterial {...FAN_MAT.blade} />
          </mesh>
        ))}
      </group>
      <mesh position={[0, 0, 0.018]}>
        <cylinderGeometry args={[0.022, 0.022, 0.012, 12]} />
        <meshStandardMaterial {...FAN_MAT.hub} />
      </mesh>
    </group>
  );
}

/**
 * Perforated panel via InstancedMesh (1 draw call) instead of N meshes × N materials.
 * Was 100+ draw calls on the front intake alone.
 */
function MeshVent({
  position,
  args,
  cols = 5,
  rows = 8,
}: {
  position: [number, number, number];
  args: [number, number, number];
  cols?: number;
  rows?: number;
}) {
  const [w, h, d] = args;
  const holeGeo = useMemo(
    () => new THREE.BoxGeometry((w / cols) * 0.55, (h / rows) * 0.45, d * 0.85),
    [w, h, d, cols, rows],
  );
  const holeMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#060608", metalness: 0.2, roughness: 0.75 }),
    [],
  );
  const panelMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#101012", metalness: 0.4, roughness: 0.55 }),
    [],
  );
  const transforms = useMemo(() => {
    const list: [number, number, number][] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        list.push([-w * 0.5 + (c + 0.5) * (w / cols), -h * 0.5 + (r + 0.5) * (h / rows), d * 0.35]);
      }
    }
    return list;
  }, [w, h, d, cols, rows]);

  useEffect(
    () => () => {
      holeGeo.dispose();
      holeMat.dispose();
      panelMat.dispose();
    },
    [holeGeo, holeMat, panelMat],
  );

  return (
    <group position={position}>
      <mesh material={panelMat}>
        <boxGeometry args={[w, h, d]} />
      </mesh>
      <Instances geometry={holeGeo} material={holeMat} limit={transforms.length}>
        {transforms.map(([x, y, z], i) => (
          <Instance key={i} position={[x, y, z]} />
        ))}
      </Instances>
    </group>
  );
}

function PcTower() {
  // Mid-tower ATX: glass side toward camera, warm amber interior so the case
  // reads against the dark room (not a black silhouette).
  return (
    <group position={[1.58, -0.22, -0.14]} rotation={[0, -0.24, 0]} scale={0.9}>
      {/* Chassis — slightly lifted off pure ink so edges catch key light */}
      <RoundedBox args={[0.72, 1.55, 0.88]} radius={0.028} smoothness={5} castShadow>
        <meshStandardMaterial color="#141418" metalness={0.55} roughness={0.42} />
      </RoundedBox>

      {/* Front panel */}
      <RoundedBox position={[0, 0.02, 0.45]} args={[0.68, 1.42, 0.04]} radius={0.02} smoothness={4} castShadow>
        <meshStandardMaterial color="#18181c" metalness={0.32} roughness={0.5} />
      </RoundedBox>

      <MeshVent position={[0, 0.18, 0.475]} args={[0.58, 0.95, 0.02]} cols={5} rows={8} />

      <RoundedBox position={[0, -0.58, 0.475]} args={[0.58, 0.28, 0.022]} radius={0.01} smoothness={3}>
        <meshStandardMaterial color="#1a1a1e" metalness={0.38} roughness={0.48} />
      </RoundedBox>
      <MeshVent position={[0, -0.58, 0.49]} args={[0.42, 0.16, 0.012]} cols={4} rows={2} />

      {/* Front I/O */}
      <RoundedBox position={[0, 0.68, 0.48]} args={[0.52, 0.08, 0.03]} radius={0.008} smoothness={3}>
        <meshStandardMaterial color="#1e1e22" metalness={0.5} roughness={0.4} />
      </RoundedBox>
      <mesh position={[-0.18, 0.68, 0.5]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.018, 0.018, 0.012, 16]} />
        <meshStandardMaterial color="#222228" metalness={0.55} roughness={0.35} />
      </mesh>
      <mesh position={[-0.18, 0.68, 0.508]}>
        <circleGeometry args={[0.008, 12]} />
        <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={0.85} metalness={0.4} roughness={0.35} />
      </mesh>
      {[-0.05, 0.02, 0.09].map((x) => (
        <RoundedBox key={x} position={[x, 0.68, 0.498]} args={[0.04, 0.018, 0.01]} radius={0.002} smoothness={2}>
          <meshStandardMaterial color="#0c0c0e" metalness={0.25} roughness={0.65} />
        </RoundedBox>
      ))}
      <mesh position={[0.18, 0.68, 0.5]}>
        <circleGeometry args={[0.01, 12]} />
        <meshStandardMaterial color="#121214" metalness={0.3} roughness={0.55} />
      </mesh>

      {/* Side glass — clearer so interior amber reads through */}
      <RoundedBox position={[0.365, 0.02, 0]} args={[0.016, 1.38, 0.78]} radius={0.012} smoothness={4}>
        <meshPhysicalMaterial
          color="#1a1612"
          transparent
          opacity={0.22}
          roughness={0.04}
          metalness={0.04}
          clearcoat={1}
          clearcoatRoughness={0.04}
          emissive="#2a1c0c"
          emissiveIntensity={0.15}
        />
      </RoundedBox>
      <mesh position={[0.372, 0.02, 0]}>
        <boxGeometry args={[0.004, 1.4, 0.8]} />
        <meshStandardMaterial color="#242428" metalness={0.65} roughness={0.35} />
      </mesh>

      {/* Interior */}
      <mesh position={[-0.08, 0.08, -0.08]}>
        <boxGeometry args={[0.04, 1.15, 0.62]} />
        <meshStandardMaterial color="#1a2218" metalness={0.12} roughness={0.62} emissive="#0c1810" emissiveIntensity={0.2} />
      </mesh>
      <mesh position={[-0.055, 0.12, -0.08]}>
        <planeGeometry args={[0.01, 0.95]} />
        <meshStandardMaterial color="#2a3a28" metalness={0.2} roughness={0.5} emissive="#1a2a14" emissiveIntensity={0.25} />
      </mesh>
      <RoundedBox position={[-0.02, 0.32, 0.05]} args={[0.14, 0.14, 0.14]} radius={0.012} smoothness={3}>
        <meshStandardMaterial color="#28282e" metalness={0.5} roughness={0.4} />
      </RoundedBox>
      <PcFan position={[-0.02, 0.32, 0.14]} scale={0.72} spin={2.8} />
      {[0.14, 0.2].map((z, i) => (
        <RoundedBox key={z} position={[-0.02, 0.38, z]} args={[0.08, 0.22, 0.018]} radius={0.004} smoothness={2}>
          <meshStandardMaterial
            color="#222228"
            metalness={0.45}
            roughness={0.38}
            emissive={GOLD}
            emissiveIntensity={i === 0 ? 0.55 : 0.35}
          />
        </RoundedBox>
      ))}
      <RoundedBox position={[0.08, -0.12, 0.02]} args={[0.42, 0.12, 0.55]} radius={0.014} smoothness={3}>
        <meshStandardMaterial color="#1c1c20" metalness={0.65} roughness={0.34} emissive="#1a140c" emissiveIntensity={0.25} />
      </RoundedBox>
      <mesh position={[0.08, -0.12, 0.3]}>
        <planeGeometry args={[0.34, 0.055]} />
        <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={0.7} metalness={0.45} roughness={0.32} transparent opacity={0.85} />
      </mesh>
      <PcFan position={[0.08, -0.12, 0.28]} rotation={[0, Math.PI / 2, 0]} scale={0.5} animate={false} />
      <RoundedBox position={[0.02, -0.58, 0.02]} args={[0.55, 0.28, 0.72]} radius={0.016} smoothness={3}>
        <meshStandardMaterial color="#16161a" metalness={0.48} roughness={0.45} />
      </RoundedBox>
      <Line
        points={[
          [-0.02, 0.2, 0.12],
          [0.12, 0.08, 0.18],
          [0.14, -0.05, 0.2],
          [0.08, -0.2, 0.22],
        ]}
        color="#c4a06a"
        lineWidth={1.5}
        transparent
        opacity={0.72}
      />

      <group position={[0, 0.785, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <MeshVent position={[0, 0, 0]} args={[0.55, 0.55, 0.02]} cols={5} rows={5} />
      </group>

      {/* Soft amber fill inside the glass — one short-range light, cheap enough */}
      <pointLight position={[0.1, 0.08, 0.12]} color={GOLD} intensity={2.4} distance={1.6} decay={2} />
      <pointLight position={[0.18, -0.05, 0.05]} color={GOLD_HOT} intensity={1.1} distance={1.2} decay={2} />

      {/* Rear I/O plate (facing away / slightly visible) */}
      <mesh position={[0, 0.25, -0.445]}>
        <boxGeometry args={[0.55, 0.55, 0.02]} />
        <meshStandardMaterial color="#1a1a1e" metalness={0.55} roughness={0.45} />
      </mesh>
      {[-0.15, -0.05, 0.05, 0.15].map((x, i) => (
        <mesh key={x} position={[x, 0.35 - i * 0.08, -0.458]}>
          <boxGeometry args={[0.06, 0.035, 0.008]} />
          <meshStandardMaterial color="#08080a" metalness={0.3} roughness={0.6} />
        </mesh>
      ))}

      {/* Feet */}
      {[[-0.28, -0.32], [0.28, -0.32], [-0.28, 0.32], [0.28, 0.32]].map(([x, z]) => (
        <mesh key={`${x}-${z}`} position={[x, -0.8, z]} castShadow>
          <cylinderGeometry args={[0.028, 0.032, 0.04, 12]} />
          <meshStandardMaterial color="#1a1a1e" metalness={0.4} roughness={0.55} />
        </mesh>
      ))}

      {/* Interior glow is emissive-only (no extra punctual light) */}
    </group>
  );
}

function Chair() {
  // Behind + slightly right of HumanDeveloper (SIT ≈ [0.06, -1.7, 0.62]).
  // Seat cushion top ≈ -1.2 + 0.22 ≈ -0.98 — hips land on it.
  // Local geometry: seat front = +Z, backrest = -Z. World yaw flips that so the
  // open seat faces the desk (-Z) and the backrest sits camera-side (+Z) behind
  // the sitter. Slight left bias (~matches HumanDeveloper -2.1) toward primary monitor.
  return (
    <group position={[0.2, -1.2, 0.8]} rotation={[0, 0.52 - Math.PI, 0]} scale={0.96}>
      {/* Structural seat shell */}
      <RoundedBox position={[0, 0.1, 0.02]} args={[0.76, 0.1, 0.72]} radius={0.1} smoothness={6} castShadow receiveShadow>
        <meshPhysicalMaterial color="#0a0a0c" metalness={0.5} roughness={0.32} clearcoat={0.45} clearcoatRoughness={0.28} />
      </RoundedBox>
      {/* Soft cushion — under the thighs; front lip toward the desk */}
      <RoundedBox position={[0, 0.18, 0.05]} args={[0.7, 0.1, 0.64]} radius={0.09} smoothness={6} castShadow receiveShadow>
        <meshPhysicalMaterial color="#1a1a1e" metalness={0.04} roughness={0.74} clearcoat={0.16} clearcoatRoughness={0.62} />
      </RoundedBox>

      {/* Mid-back shell — short enough to clear shoulders/head of the seated figure */}
      <RoundedBox position={[0, 0.48, -0.3]} rotation={[-0.1, 0, 0]} args={[0.68, 0.55, 0.1]} radius={0.1} smoothness={7} castShadow receiveShadow>
        <meshPhysicalMaterial color="#0c0c0f" metalness={0.34} roughness={0.36} clearcoat={0.42} clearcoatRoughness={0.32} />
      </RoundedBox>
      <RoundedBox position={[0, 0.4, -0.22]} rotation={[-0.1, 0, 0]} args={[0.48, 0.18, 0.07]} radius={0.06} smoothness={5} castShadow>
        <meshStandardMaterial color="#222228" metalness={0.05} roughness={0.78} />
      </RoundedBox>

      {/* Arm rests frame the figure instead of vanishing into the torso */}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.45, 0.34, 0.05]}>
          <mesh position={[0, -0.1, 0]} castShadow>
            <cylinderGeometry args={[0.024, 0.032, 0.3, 14]} />
            <meshStandardMaterial {...mat.brushedMetal} />
          </mesh>
          <RoundedBox position={[0, 0.06, -0.02]} args={[0.12, 0.05, 0.34]} radius={0.022} smoothness={4} castShadow>
            <meshStandardMaterial color="#19191d" metalness={0.12} roughness={0.62} />
          </RoundedBox>
        </group>
      ))}

      {/* Gas lift + five-star base */}
      <mesh position={[0, -0.4, 0]} castShadow>
        <cylinderGeometry args={[0.055, 0.075, 0.65, 20]} />
        <meshStandardMaterial {...mat.chrome} />
      </mesh>
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (i / 5) * Math.PI * 2;
        return (
          <group key={i} rotation={[0, -a, 0]}>
            <mesh position={[0, -0.7, 0.28]} rotation={[Math.PI / 2, 0, 0]} castShadow>
              <capsuleGeometry args={[0.026, 0.48, 6, 12]} />
              <meshStandardMaterial {...mat.chrome} />
            </mesh>
            <mesh position={[0, -0.74, 0.54]} rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.05, 0.05, 0.055, 16]} />
              <meshStandardMaterial color="#111114" metalness={0.32} roughness={0.56} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function RoomShell() {
  return (
    <group>
      {/* Matte plaster wall */}
      <mesh position={[0, 0.2, -1.82]} receiveShadow>
        <planeGeometry args={[7.6, 5.2]} />
        <meshStandardMaterial color={mat.wall.color} metalness={mat.wall.metalness} roughness={mat.wall.roughness} />
      </mesh>
      {/* Soft side wall for bounce / enclosure */}
      <mesh position={[-3.55, 0.2, 0.1]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[5.2, 5.2]} />
        <meshStandardMaterial color="#09090b" metalness={0.02} roughness={0.94} />
      </mesh>
      {/* Polished concrete floor — standard material: it covers the most fragments,
          so a clearcoat lobe here is the priciest in the scene; lower roughness keeps the sheen */}
      <mesh position={[0, -1.86, 0.2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[7.6, 5.4]} />
        <meshStandardMaterial {...mat.floor} />
      </mesh>
      <group position={[-2.6, 0.44, -1.73]}>
        {[0, 0.46, 0.92].map((y, row) =>
          Array.from({ length: 5 }, (_, index) => (
            <RoundedBox key={`${row}-${index}`} position={[index * 0.32, y, 0]} args={[0.24, 0.12, 0.08]} radius={0.018} smoothness={2} castShadow>
              <meshStandardMaterial
                color={row === 1 && index === 3 ? "#4d3820" : "#1a1817"}
                emissive={row === 1 && index === 3 ? GOLD : "#000000"}
                emissiveIntensity={row === 1 && index === 3 ? 0.3 : 0}
                metalness={0.12}
                roughness={0.75}
              />
            </RoundedBox>
          )),
        )}
      </group>
      <group position={[1.52, 1.45, -1.7]}>
        <mesh>
          <boxGeometry args={[1.55, 0.055, 0.24]} />
          <meshStandardMaterial color="#171515" metalness={0.35} roughness={0.48} />
        </mesh>
        {[[-0.58, 0.19], [-0.28, 0.25], [0.08, 0.16], [0.38, 0.22], [0.64, 0.14]].map(([x, height], index) => (
          <mesh key={index} position={[x, height / 2 + 0.04, 0]} castShadow>
            <boxGeometry args={[0.15, height, 0.18]} />
            <meshStandardMaterial
              color={index === 3 ? "#5c4428" : "#242020"}
              metalness={index === 3 ? 0.15 : 0.08}
              roughness={index === 3 ? 0.55 : 0.72}
            />
          </mesh>
        ))}
      </group>
      <mesh position={[-2.92, 0.12, -1.68]}>
        <boxGeometry args={[0.018, 3.6, 0.08]} />
        <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={0.35} metalness={0.5} roughness={0.4} transparent opacity={0.45} />
      </mesh>
    </group>
  );
}

function DeskLamp() {
  const light = useRef<THREE.SpotLight>(null);
  const target = useRef<THREE.Object3D>(null);

  useEffect(() => {
    if (light.current && target.current) {
      light.current.target = target.current;
      light.current.target.updateMatrixWorld();
    }
  }, []);

  // Parked left of the dual-monitor stack so it no longer stabs through the secondary.
  return (
    <group position={[-1.35, -0.67, 0.12]} rotation={[0, 0.55, 0]}>
      <mesh position={[0, 0.42, 0]} rotation={[0, 0, -0.38]} castShadow>
        <cylinderGeometry args={[0.025, 0.025, 0.92, 12]} />
        <meshStandardMaterial color="#2a2628" metalness={0.82} roughness={0.32} />
      </mesh>
      <mesh position={[0.22, 0.82, 0]} rotation={[0, 0, 0.38]} castShadow>
        <coneGeometry args={[0.23, 0.32, 20, 1, true]} />
        <meshStandardMaterial color="#222024" metalness={0.7} roughness={0.4} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0.18, 0.72, 0.05]}>
        <sphereGeometry args={[0.04, 12, 10]} />
        <meshStandardMaterial color="#fff1d0" emissive={GOLD_HOT} emissiveIntensity={2.4} toneMapped={false} />
      </mesh>
      <object3D ref={target} position={[0.65, -0.45, 0.35]} />
      <spotLight
        ref={light}
        position={[0.18, 0.68, 0.12]}
        color={GOLD_HOT}
        intensity={5.2}
        distance={3.6}
        angle={0.54}
        penumbra={0.85}
        decay={2}
      />
    </group>
  );
}

function CeilingLamp({ castShadow = true }: { castShadow?: boolean }) {
  const light = useRef<THREE.SpotLight>(null);
  const target = useRef<THREE.Object3D>(null);

  useEffect(() => {
    if (light.current && target.current) {
      light.current.target = target.current;
      light.current.target.updateMatrixWorld();
    }
  }, []);

  return (
    <group position={[0.25, 0, 0.35]}>
      <mesh position={[0, 2.48, 0]}>
        <cylinderGeometry args={[0.018, 0.018, 1.22, 10]} />
        <meshStandardMaterial color="#1c1a19" metalness={0.78} roughness={0.35} />
      </mesh>
      <mesh position={[0, 1.82, 0]}>
        <coneGeometry args={[0.42, 0.42, 24, 1, true]} />
        <meshStandardMaterial color="#181617" metalness={0.75} roughness={0.35} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 1.68, 0]}>
        <sphereGeometry args={[0.09, 16, 12]} />
        <meshStandardMaterial color="#fff1d0" emissive={GOLD_HOT} emissiveIntensity={3.2} toneMapped={false} />
      </mesh>
      <object3D ref={target} position={[-0.18, -1.4, 0.25]} />
      {/* One key spot only — emissive bulb sells local glow; 512² shadow on desktop */}
      <spotLight
        ref={light}
        position={[0, 1.68, 0]}
        color="#ffd59a"
        intensity={8.4}
        angle={0.58}
        penumbra={0.88}
        distance={6.2}
        decay={2}
        castShadow={castShadow}
        shadow-mapSize-width={castShadow ? 512 : 256}
        shadow-mapSize-height={castShadow ? 512 : 256}
        shadow-bias={-0.0003}
        shadow-normalBias={0.02}
      />
      <mesh position={[0, 0.05, 0]}>
        <coneGeometry args={[1.65, 3.25, 28, 1, true]} />
        <meshBasicMaterial
          color="#f4b75f"
          transparent
          opacity={0.02}
          depthWrite={false}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

function DeskDetails() {
  return (
    <group>
      {/* Ceramic mug */}
      <group position={[-1.55, -0.71, 0.44]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.14, 0.12, 0.28, 28]} />
          <meshPhysicalMaterial color="#1a181a" metalness={0.08} roughness={0.35} clearcoat={0.65} clearcoatRoughness={0.25} />
        </mesh>
        <mesh position={[0.16, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.1, 0.025, 8, 20, Math.PI * 1.55]} />
          <meshPhysicalMaterial color="#211f20" metalness={0.1} roughness={0.4} clearcoat={0.5} clearcoatRoughness={0.3} />
        </mesh>
        {/* Coffee surface */}
        <mesh position={[0, 0.13, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.1, 28]} />
          <meshStandardMaterial color="#3a2414" metalness={0.05} roughness={0.25} emissive="#2a180c" emissiveIntensity={0.15} />
        </mesh>
      </group>
      {/* Notebook / mat */}
      <RoundedBox position={[-1.1, -0.75, 0.5]} rotation={[0, 0.14, 0]} args={[0.58, 0.035, 0.42]} radius={0.02} smoothness={3} castShadow receiveShadow>
        <meshStandardMaterial color="#3a3024" metalness={0.04} roughness={0.78} />
      </RoundedBox>
      <mesh position={[-0.98, -0.71, 0.52]} rotation={[-0.08, 0.14, 0.18]} castShadow>
        <cylinderGeometry args={[0.012, 0.012, 0.58, 12]} />
        <meshStandardMaterial color={GOLD} metalness={0.72} roughness={0.32} />
      </mesh>
    </group>
  );
}

function DeveloperRoom({
  pointer,
  isMobile,
}: {
  pointer: PointerState;
  isMobile: boolean;
}) {
  const room = useRef<THREE.Group>(null);
  const elapsed = useRef(0);

  const reduce = useReducedMotion();

  useFrame((_, delta) => {
    if (reduce || !room.current) return;
    elapsed.current += delta;
    room.current.position.y = Math.sin(elapsed.current * 0.42) * 0.012;
  });

  return (
    <group ref={room} position={[0.2, -0.03, 0]}>
      <RoomShell />
      <Desk />
      {/* Dual setup: moderately close, gentle V toward the sitter (~25° between faces). */}
      <Monitor position={[-0.68, 0.12, 0.02]} rotation={[0.02, 0.2, 0]} scale={0.98} />
      <Monitor position={[0.68, 0.06, -0.02]} rotation={[0.02, -0.28, 0]} scale={0.78} compact />
      <PcTower />
      <DeskLamp />
      <CeilingLamp castShadow={!isMobile} />
      <DeskDetails />
      <Chair />
      <HumanDeveloper pointer={pointer} />
      {/* Low-res contact shadow; heavy blur hides the reduced map size */}
      <ContactShadows
        position={[0, -1.845, 0.3]}
        opacity={isMobile ? 0.5 : 0.68}
        scale={7.2}
        blur={isMobile ? 2.4 : 2.8}
        far={4.2}
        resolution={isMobile ? 128 : 256}
        color="#000000"
      />
    </group>
  );
}

/** Camera choreography: eased dolly-in on load, slow autonomous drift, damped pointer parallax. */
const CAMERA_BASE = new THREE.Vector3(0.2, 0.15, 7.7);
const CAMERA_LOOK_AT = new THREE.Vector3(0.05, -0.28, 0);
const CAMERA_INTRO_OFFSET = new THREE.Vector3(0.42, 0.3, 1.05);
const CAMERA_INTRO_SECONDS = 3.4;

function CameraRig({ pointer }: { pointer: PointerState }) {
  const reduce = useReducedMotion();
  const camera = useThree((state) => state.camera);
  const elapsed = useRef(0);
  const intro = useRef(0);
  const look = useRef(CAMERA_LOOK_AT.clone());

  useEffect(() => {
    if (reduce) {
      // Static, composed frame under reduced motion
      camera.position.copy(CAMERA_BASE);
      camera.lookAt(CAMERA_LOOK_AT);
      return;
    }
    camera.position.copy(CAMERA_BASE).add(CAMERA_INTRO_OFFSET);
    camera.lookAt(CAMERA_LOOK_AT);
  }, [camera, reduce]);

  useFrame((state, delta) => {
    if (reduce) return;
    const cam = state.camera;
    elapsed.current += delta;
    const t = elapsed.current;

    // Cubic ease-out settle from the pulled-back intro framing
    intro.current = Math.min(1, intro.current + delta / CAMERA_INTRO_SECONDS);
    const settle = 1 - (1 - intro.current) ** 3;
    const introAmount = 1 - settle;

    // Slow drift on incommensurate frequencies — organic, never visibly loops
    const driftX = Math.sin(t * 0.12) * 0.055 + Math.sin(t * 0.29 + 2.1) * 0.026;
    const driftY = Math.sin(t * 0.16 + 0.7) * 0.038;
    const driftZ = Math.sin(t * 0.08 + 1.3) * 0.065;

    const targetX = CAMERA_BASE.x + CAMERA_INTRO_OFFSET.x * introAmount + driftX + pointer.current.x * 0.22;
    const targetY = CAMERA_BASE.y + CAMERA_INTRO_OFFSET.y * introAmount + driftY + pointer.current.y * 0.1;
    const targetZ = CAMERA_BASE.z + CAMERA_INTRO_OFFSET.z * introAmount + driftZ;

    cam.position.x = THREE.MathUtils.damp(cam.position.x, targetX, 2.2, delta);
    cam.position.y = THREE.MathUtils.damp(cam.position.y, targetY, 2.2, delta);
    cam.position.z = THREE.MathUtils.damp(cam.position.z, targetZ, 2.2, delta);

    // Look-at leads slightly with the pointer so parallax reads in both layers
    look.current.x = THREE.MathUtils.damp(look.current.x, CAMERA_LOOK_AT.x + pointer.current.x * 0.11, 2.6, delta);
    look.current.y = THREE.MathUtils.damp(look.current.y, CAMERA_LOOK_AT.y + pointer.current.y * 0.06, 2.6, delta);
    cam.lookAt(look.current);
  });

  return null;
}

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
