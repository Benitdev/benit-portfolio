import type { MutableRefObject } from "react";

export type PointerState = MutableRefObject<{
  x: number;
  y: number;
  lastMove: number;
}>;

export const GOLD = "#e3a857";
export const GOLD_HOT = "#ffd28c";
export const INK = "#080808";
export const METAL = "#171718";
export const WOOD = "#1a1612";
export const WOOD_EDGE = "#12100e";
export const PLASTIC = "#141416";
export const MATTE_INK = "#0c0c0e";


/** Shared PBR presets — differentiated response, not uniform plastic. */
export const mat = {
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
