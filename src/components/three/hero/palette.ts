import type { MutableRefObject } from "react";

export type PointerState = MutableRefObject<{
  x: number;
  y: number;
  lastMove: number;
}>;

export const GOLD = "#e3a857";
export const GOLD_HOT = "#ffd89b";
export const AMBER_DEEP = "#b5742c";
export const COOL_RIM = "#89a8db";
export const INK = "#0a0a0b";
export const METAL = "#1d1e22";
export const WOOD = "#271d16";
export const WOOD_EDGE = "#18120e";
export const PLASTIC = "#16161a";
export const MATTE_INK = "#0c0c0f";

/** Shared PBR presets calibrated for studio IBL reflections. */
export const mat = {
  wood: { color: WOOD, metalness: 0.08, roughness: 0.46 },
  woodEdge: { color: WOOD_EDGE, metalness: 0.12, roughness: 0.38 },
  woodSlat: { color: "#1c1612", metalness: 0.06, roughness: 0.56 },
  brushedMetal: { color: METAL, metalness: 0.9, roughness: 0.28 },
  chrome: { color: "#2c2e34", metalness: 0.95, roughness: 0.14 },
  chassis: { color: "#121317", metalness: 0.78, roughness: 0.24, clearcoat: 0.55, clearcoatRoughness: 0.18 },
  mattePlastic: { color: PLASTIC, metalness: 0.14, roughness: 0.52 },
  keycap: { color: "#27252b", metalness: 0.08, roughness: 0.48 },
  rubber: { color: "#161619", metalness: 0.04, roughness: 0.82 },
  leather: { color: "#131317", metalness: 0.08, roughness: 0.64 },
  wall: { color: MATTE_INK, metalness: 0.03, roughness: 0.88 },
  floor: { color: "#0c0c0f", metalness: 0.28, roughness: 0.34 },
} as const;
