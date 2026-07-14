import * as THREE from "three";

export const CODE_PRIMARY = [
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

export const CODE_SECONDARY = [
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

export type CodeSurface = {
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
export const CODE_SURFACE = { width: 1280, height: 800, scale: 0.55 } as const;

export function drawCodeSurface(surface: CodeSurface, compact: boolean, charBudget: number, caretVisible: boolean) {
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

export function createCodeTexture(compact: boolean): CodeSurface | null {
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
