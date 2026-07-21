"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import type { PointerState } from "./palette";

/** Camera choreography: eased dolly-in on load, slow autonomous drift, damped pointer parallax. */
export const CAMERA_BASE = new THREE.Vector3(0.2, 0.12, 7.45);
export const CAMERA_LOOK_AT = new THREE.Vector3(0.05, -0.28, 0);
export const CAMERA_INTRO_OFFSET = new THREE.Vector3(0.42, 0.3, 1.05);
export const CAMERA_INTRO_SECONDS = 3.4;

export function CameraRig({ pointer }: { pointer: PointerState }) {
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
