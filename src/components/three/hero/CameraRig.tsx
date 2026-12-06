"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import type { PointerState } from "./palette";

/** Camera choreography: cinematic 3/4 studio framing, eased dolly-in, organic drift, damped pointer parallax. */
export const CAMERA_BASE = new THREE.Vector3(-0.32, 0.26, 6.45);
export const CAMERA_LOOK_AT = new THREE.Vector3(0.06, -0.24, 0.04);
export const CAMERA_INTRO_OFFSET = new THREE.Vector3(-0.35, 0.28, 0.95);
export const CAMERA_INTRO_SECONDS = 2.8;

export function CameraRig({ pointer }: { pointer: PointerState }) {
  const reduce = useReducedMotion();
  const camera = useThree((state) => state.camera);
  const elapsed = useRef(0);
  const intro = useRef(0);
  const look = useRef(CAMERA_LOOK_AT.clone());

  useEffect(() => {
    if (reduce) {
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

    intro.current = Math.min(1, intro.current + delta / CAMERA_INTRO_SECONDS);
    const settle = 1 - (1 - intro.current) ** 3;
    const introAmount = 1 - settle;

    // Slow, organic breathing drift on incommensurate frequencies
    const driftX = Math.sin(t * 0.13) * 0.065 + Math.sin(t * 0.31 + 2.1) * 0.025;
    const driftY = Math.sin(t * 0.17 + 0.7) * 0.04;
    const driftZ = Math.sin(t * 0.09 + 1.3) * 0.07;

    const targetX = CAMERA_BASE.x + CAMERA_INTRO_OFFSET.x * introAmount + driftX + pointer.current.x * 0.36;
    const targetY = CAMERA_BASE.y + CAMERA_INTRO_OFFSET.y * introAmount + driftY + pointer.current.y * 0.16;
    const targetZ = CAMERA_BASE.z + CAMERA_INTRO_OFFSET.z * introAmount + driftZ - Math.abs(pointer.current.x) * 0.08;

    cam.position.x = THREE.MathUtils.damp(cam.position.x, targetX, 2.4, delta);
    cam.position.y = THREE.MathUtils.damp(cam.position.y, targetY, 2.4, delta);
    cam.position.z = THREE.MathUtils.damp(cam.position.z, targetZ, 2.4, delta);

    look.current.x = THREE.MathUtils.damp(look.current.x, CAMERA_LOOK_AT.x + pointer.current.x * 0.14, 2.8, delta);
    look.current.y = THREE.MathUtils.damp(look.current.y, CAMERA_LOOK_AT.y + pointer.current.y * 0.07, 2.8, delta);
    cam.lookAt(look.current);
  });

  return null;
}
