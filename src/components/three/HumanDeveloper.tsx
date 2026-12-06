"use client";

import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import * as THREE from "three";

type HumanDeveloperProps = {
  pointer: React.MutableRefObject<{
    x: number;
    y: number;
    lastMove: number;
  }>;
};

const MODEL_URL = "/models/human-developer/benit-avatar.glb";

const BONE_NAMES = [
  "Hips",
  "Spine",
  "Spine1",
  "Spine2",
  "Neck",
  "Head",
  "LeftShoulder",
  "RightShoulder",
  "LeftArm",
  "RightArm",
  "LeftForeArm",
  "RightForeArm",
  "LeftHand",
  "RightHand",
  "LeftHandIndex1",
  "LeftHandIndex2",
  "LeftHandMiddle1",
  "LeftHandMiddle2",
  "LeftHandRing1",
  "LeftHandRing2",
  "LeftHandPinky1",
  "LeftHandPinky2",
  "RightHandIndex1",
  "RightHandIndex2",
  "RightHandMiddle1",
  "RightHandMiddle2",
  "RightHandRing1",
  "RightHandRing2",
  "RightHandPinky1",
  "RightHandPinky2",
  "LeftUpLeg",
  "RightUpLeg",
  "LeftLeg",
  "RightLeg",
  "LeftFoot",
  "RightFoot",
] as const;

type BoneName = (typeof BONE_NAMES)[number];
type BoneMap = Partial<Record<BoneName, THREE.Object3D>>;

/** Seated placement aligned to Chair ([0.14, -1.2, 0.86] rotY = 0.36 - PI) and Keyboard ([-0.14, -0.75, 0.42]). */
const SIT_POSITION: [number, number, number] = [0.12, -2.2, 0.9];
const SIT_ROTATION_Y = 0.36 - Math.PI;
const SIT_SCALE = 1.29;
/** 12s expressive work loop: active typing → turn right & mouse → lean back & think (hand to chin) → back to typing. */
const WORK_CYCLE_SECONDS = 12;

/** Store unmodified T-pose quaternions per bone so remounts never compound offsets. */
const restQuatCache = new WeakMap<THREE.Object3D, THREE.Quaternion>();
const tmpEuler = new THREE.Euler(0, 0, 0, "XYZ");
const tmpQuat = new THREE.Quaternion();

function setBoneOffset(bone: THREE.Object3D | undefined, rx: number, ry: number, rz: number) {
  if (!bone) return;
  const rest = restQuatCache.get(bone);
  if (!rest) return;
  tmpEuler.set(rx, ry, rz, "XYZ");
  tmpQuat.setFromEuler(tmpEuler);
  bone.quaternion.copy(rest).multiply(tmpQuat);
}

/** Two incommensurate sines — organic wander that never visibly repeats. */
function wander(t: number, f1: number, f2: number, phase = 0): number {
  return Math.sin(t * f1 + phase) * 0.62 + Math.sin(t * f2 + phase * 2.7 + 1.4) * 0.38;
}

/** Smooth 0 → 1 → 0 activation window between the given edges. */
function motionWindow(t: number, rise0: number, rise1: number, fall0: number, fall1: number): number {
  return THREE.MathUtils.smoothstep(t, rise0, rise1) * (1 - THREE.MathUtils.smoothstep(t, fall0, fall1));
}

export function HumanDeveloper({ pointer }: HumanDeveloperProps) {
  const rig = useRef<THREE.Group>(null);
  const bones = useRef<BoneMap>({});
  const gaze = useRef({ x: 0, y: 0, presence: 0 });
  const elapsed = useRef(0);
  const reduce = useReducedMotion();
  const { scene } = useGLTF(MODEL_URL);

  useEffect(() => {
    const map: BoneMap = {};
    BONE_NAMES.forEach((name) => {
      const bone = scene.getObjectByName(name);
      if (!bone) return;
      map[name] = bone;
      if (!restQuatCache.has(bone)) restQuatCache.set(bone, bone.quaternion.clone());
    });
    bones.current = map;

    scene.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return;
      object.castShadow = true;
      object.receiveShadow = true;
      // Skinned meshes animated procedurally can extend past bind-pose frustum bounds
      object.frustumCulled = false;

      const materials = Array.isArray(object.material) ? object.material : [object.material];
      materials.forEach((material) => {
        if (!(material instanceof THREE.MeshStandardMaterial)) return;
        material.envMapIntensity = 0.82;
        if (material.name.includes("body")) {
          // Keep baked realistic face/skin texture; dial down oily sheen under bright screen glow
          material.roughness = Math.max(material.roughness, 0.58);
          material.metalness = 0.02;
        } else if (material.name.includes("hair")) {
          material.roughness = Math.max(material.roughness, 0.68);
          material.metalness = 0.04;
        } else if (material.name.includes("look")) {
          material.roughness = Math.max(material.roughness, 0.72);
          material.metalness = 0.04;
        }
        material.needsUpdate = true;
      });
    });

    // Apply initial seated pose immediately so first frame never flashes T-pose
    setBoneOffset(map.LeftUpLeg, 1.44, 0.05, -0.11);
    setBoneOffset(map.RightUpLeg, 1.44, -0.05, 0.11);
    setBoneOffset(map.LeftLeg, -1.24, 0, 0);
    setBoneOffset(map.RightLeg, -1.24, 0, 0);
    setBoneOffset(map.LeftFoot, -0.12, 0, 0);
    setBoneOffset(map.RightFoot, -0.12, 0, 0);
    setBoneOffset(map.Spine, 0.08, 0, 0);
    setBoneOffset(map.Spine1, 0.07, 0, 0);
    setBoneOffset(map.Spine2, 0.05, 0, 0);
    setBoneOffset(map.LeftShoulder, 0.0, 0, 0.04);
    setBoneOffset(map.RightShoulder, 0.0, 0, -0.04);
    setBoneOffset(map.LeftArm, 1.22, -0.14, 0.52);
    setBoneOffset(map.LeftForeArm, 0.1, 0.28, 1.12);
    setBoneOffset(map.LeftHand, -0.04, 0.0, -0.08);
    setBoneOffset(map.RightArm, 1.22, 0.14, -0.52);
    setBoneOffset(map.RightForeArm, 0.1, -0.28, -1.12);
    setBoneOffset(map.RightHand, -0.04, 0.0, 0.08);
  }, [scene]);

  useFrame((_, delta) => {
    elapsed.current += delta;
    const t = elapsed.current;
    if (!rig.current) return;
    const b = bones.current;
    const live = reduce ? 0 : 1;

    const cycle = t % WORK_CYCLE_SECONDS;
    // Act 1 (0–3.6s & 10.2–12s): Lively typing on primary BenCode screen
    // Act 2 (3.5–6.8s): Clear turn right to inspect telemetry/Git screen + mouse control
    // Act 3 (6.6–10.4s): Lean back thoughtfully into chair + left hand raised toward chin
    const glanceSecondary = motionWindow(cycle, 3.3, 4.3, 6.2, 7.1) * live;
    const mouseWork = motionWindow(cycle, 3.4, 4.3, 6.3, 7.1) * live;
    const thinkPose = motionWindow(cycle, 6.8, 7.8, 9.6, 10.6) * live;
    const typingEnergy = (1 - Math.max(mouseWork * 0.85, thinkPose)) * live;

    // Lively alternating typing bursts clearly visible on elbows, shoulders, and wrists
    const burst = 0.6 + 0.4 * THREE.MathUtils.smoothstep(Math.sin(t * 1.6) + Math.sin(t * 2.5 + 0.6), -0.4, 1.0);
    const typing = typingEnergy * burst;
    const leftBeat = Math.sin(t * 10.2) * 0.68 + Math.sin(t * 15.0 + 0.7) * 0.32;
    const rightBeat = Math.sin(t * 9.8 + Math.PI) * 0.68 + Math.sin(t * 14.1 + 1.9) * 0.32;
    const leftStroke = Math.max(0, leftBeat) * typing;
    const rightStroke = Math.max(0, rightBeat) * typing;
    const mouseSweep = Math.sin(t * 3.4) * mouseWork;
    const mouseClick = Math.max(0, Math.sin(t * 7.2)) * mouseWork;

    // Organic breathing, coding groove, and approving micro-nod
    const breath = Math.sin(t * 2.0) * (0.45 + live * 0.55) * (1 + thinkPose * 0.7);
    const sway = wander(t, 0.35, 0.75) * live;
    const thinkNod = Math.sin(t * 3.2) * 0.08 * thinkPose;
    const codingNod = Math.max(0, Math.sin(t * 2.8)) * 0.06 * typingEnergy;
    const footTap = Math.max(0, Math.sin(t * 4.8)) * 0.14 * typingEnergy;

    const gz = gaze.current;
    const sincePointer = pointer.current.lastMove === 0 ? Infinity : (performance.now() - pointer.current.lastMove) / 1000;
    const presenceTarget = THREE.MathUtils.clamp(2.4 - sincePointer * 0.45, 0, 1) * live;
    gz.presence = THREE.MathUtils.damp(gz.presence, presenceTarget, 2.4, delta);
    gz.x = THREE.MathUtils.damp(gz.x, pointer.current.x, 4.0, delta);
    gz.y = THREE.MathUtils.damp(gz.y, pointer.current.y, 4.0, delta);

    rig.current.rotation.y = THREE.MathUtils.damp(
      rig.current.rotation.y,
      SIT_ROTATION_Y + gz.x * 0.075 * gz.presence + sway * 0.03,
      3.4,
      delta,
    );
    rig.current.position.y = SIT_POSITION[1] + breath * 0.01;
    rig.current.position.z = THREE.MathUtils.damp(
      rig.current.position.z,
      SIT_POSITION[2] + thinkPose * 0.055,
      3.5,
      delta,
    );

    // Legs planted comfortably forward under the desk with subtle foot tap while coding
    setBoneOffset(b.LeftUpLeg, 1.44, 0.05, -0.11);
    setBoneOffset(b.RightUpLeg, 1.44, -0.05, 0.11);
    setBoneOffset(b.LeftLeg, -1.24, 0, 0);
    setBoneOffset(b.RightLeg, -1.24, 0, 0);
    setBoneOffset(b.LeftFoot, -0.12 + footTap, 0, 0);
    setBoneOffset(b.RightFoot, -0.12 - breath * 0.03, 0, 0);

    // Unmistakable trunk choreography: lean in typing → twist right for telemetry → lean back thinking
    const spinePitch = THREE.MathUtils.lerp(0.1 + typing * 0.04, -0.13, thinkPose);
    const spineYaw = -glanceSecondary * 0.24 - mouseWork * 0.08 + sway * 0.045 - gz.x * 0.08 * gz.presence;
    setBoneOffset(b.Hips, 0, 0, sway * 0.02);
    setBoneOffset(b.Spine, spinePitch, spineYaw * 0.36, sway * 0.02);
    setBoneOffset(b.Spine1, spinePitch * 0.95 + breath * 0.026, spineYaw * 0.44, -sway * 0.015);
    setBoneOffset(b.Spine2, THREE.MathUtils.lerp(0.06, -0.1, thinkPose) + breath * 0.032, spineYaw * 0.56, thinkPose * 0.06);

    // Expressive head & neck choreography: scan BenCode → clear 48° turn right → thoughtful tilt & nod
    const readScan = Math.sin(t * 1.45) * 0.14 * typingEnergy;
    const microYaw = wander(t, 0.55, 1.15, 0.4) * 0.05 * live;
    const microPitch = wander(t, 0.45, 0.9, 1.1) * 0.04 * live;
    const headYaw =
      0.18 - glanceSecondary * 0.86 - mouseWork * 0.12 + readScan + microYaw - gz.x * 0.36 * gz.presence;
    const headPitch = -0.03 + codingNod + thinkNod + microPitch - thinkPose * 0.2 - gz.y * 0.15 * gz.presence;
    const headRoll = thinkPose * 0.16 + glanceSecondary * -0.09 - sway * 0.035;

    setBoneOffset(b.Neck, headPitch * 0.42 - breath * 0.016, headYaw * 0.44, headRoll * 0.42);
    setBoneOffset(b.Head, headPitch * 0.68, headYaw * 0.68, headRoll * 0.62);

    // Shoulders animate visibly across typing, mouse reach, and left-arm chin-rest gesture
    setBoneOffset(
      b.LeftShoulder,
      THREE.MathUtils.lerp(0.02 + breath * 0.028 + leftStroke * 0.04, -0.08, thinkPose),
      0,
      THREE.MathUtils.lerp(0.1, -0.05, thinkPose),
    );
    setBoneOffset(
      b.RightShoulder,
      0.02 + breath * 0.028 + rightStroke * 0.04 * (1 - mouseWork) + mouseWork * 0.05,
      -mouseWork * 0.1,
      -0.1 - mouseWork * 0.05 - thinkPose * 0.04,
    );

    // Left arm: elbows open slightly so wrist & fingers visibly arc OVER the left keycaps → natural chin-rest in thinkPose
    const leftSweep = Math.sin(t * 3.6) * 0.08 * typing;
    setBoneOffset(
      b.LeftArm,
      THREE.MathUtils.lerp(1.22 + leftStroke * 0.06, 1.04, thinkPose),
      THREE.MathUtils.lerp(-0.14 + leftSweep, -0.26 + Math.sin(t * 1.8) * 0.04, thinkPose),
      THREE.MathUtils.lerp(0.52 + Math.sin(t * 4.2) * 0.06 * typing, 0.76, thinkPose),
    );
    setBoneOffset(
      b.LeftForeArm,
      THREE.MathUtils.lerp(0.1 + leftStroke * 0.12, 0.12, thinkPose),
      THREE.MathUtils.lerp(0.28 + leftSweep * 0.4, 0.36, thinkPose),
      THREE.MathUtils.lerp(1.12 + Math.sin(t * 5.2) * 0.08 * typing, 1.56, thinkPose),
    );
    setBoneOffset(
      b.LeftHand,
      THREE.MathUtils.lerp(-0.04 + leftStroke * 0.14, 0.08, thinkPose),
      THREE.MathUtils.lerp(Math.sin(t * 3.8) * 0.07 * typing, 0.08, thinkPose),
      THREE.MathUtils.lerp(-0.08, -0.06, thinkPose),
    );

    // Right arm: fingers visibly typing on right half of keyboard → swings OUTWARD onto mouse → relaxes in thinkPose
    const rightSweep = Math.sin(t * 3.4 + 0.8) * 0.08 * typing * (1 - mouseWork);
    setBoneOffset(
      b.RightArm,
      THREE.MathUtils.lerp(1.22 + rightStroke * 0.06 * (1 - mouseWork) - mouseWork * 0.06, 1.24, thinkPose),
      THREE.MathUtils.lerp(0.14 - mouseWork * 0.36 - rightSweep + mouseSweep * 0.1, 0.24, thinkPose),
      THREE.MathUtils.lerp(-0.52 - mouseWork * 0.2 - Math.sin(t * 3.9 + 0.5) * 0.06 * typing, -0.46, thinkPose),
    );
    setBoneOffset(
      b.RightForeArm,
      THREE.MathUtils.lerp(0.1 + rightStroke * 0.12 * (1 - mouseWork), 0.12, thinkPose),
      THREE.MathUtils.lerp(-0.28 + mouseWork * 0.34 + mouseSweep * 0.1, -0.2, thinkPose),
      THREE.MathUtils.lerp(-1.12 + mouseWork * 0.34 - Math.sin(t * 5.0 + 1.1) * 0.08 * typing, -1.0, thinkPose),
    );
    setBoneOffset(
      b.RightHand,
      -0.04 + rightStroke * 0.14 * (1 - mouseWork) + mouseClick * 0.12,
      -Math.sin(t * 3.5 + 0.4) * 0.07 * typing * (1 - mouseWork) + mouseSweep * 0.08,
      0.08,
    );

    // Relaxed curled typing fingers with crisp asynchronous keystroke taps
    const lIdx = 0.42 + leftStroke * 0.42;
    const lMid = 0.46 + Math.max(0, Math.sin(t * 11.2 + 1.2)) * 0.42 * typing;
    const lRng = 0.5 + Math.max(0, Math.sin(t * 9.4 + 2.4)) * 0.35 * typing;
    setBoneOffset(b.LeftHandIndex1, lIdx, 0, 0);
    setBoneOffset(b.LeftHandIndex2, 0.35 + leftStroke * 0.26, 0, 0);
    setBoneOffset(b.LeftHandMiddle1, lMid, 0, 0);
    setBoneOffset(b.LeftHandMiddle2, 0.38, 0, 0);
    setBoneOffset(b.LeftHandRing1, lRng, 0, 0);
    setBoneOffset(b.LeftHandRing2, 0.4, 0, 0);
    setBoneOffset(b.LeftHandPinky1, 0.48, 0, 0);
    setBoneOffset(b.LeftHandPinky2, 0.38, 0, 0);

    const rIdx = 0.42 + rightStroke * 0.42 * (1 - mouseWork) + mouseClick * 0.4;
    const rMid = 0.46 + Math.max(0, Math.sin(t * 10.6 + 0.8)) * 0.42 * typing * (1 - mouseWork);
    const rRng = 0.5 + Math.max(0, Math.sin(t * 8.8 + 2.1)) * 0.35 * typing * (1 - mouseWork);
    setBoneOffset(b.RightHandIndex1, rIdx, 0, 0);
    setBoneOffset(b.RightHandIndex2, 0.35 + mouseClick * 0.28, 0, 0);
    setBoneOffset(b.RightHandMiddle1, rMid, 0, 0);
    setBoneOffset(b.RightHandMiddle2, 0.38, 0, 0);
    setBoneOffset(b.RightHandRing1, rRng, 0, 0);
    setBoneOffset(b.RightHandRing2, 0.4, 0, 0);
    setBoneOffset(b.RightHandPinky1, 0.48, 0, 0);
    setBoneOffset(b.RightHandPinky2, 0.38, 0, 0);
  });

  return (
    <group ref={rig} position={SIT_POSITION} rotation={[0, SIT_ROTATION_Y, 0]} scale={SIT_SCALE}>
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload(MODEL_URL);
