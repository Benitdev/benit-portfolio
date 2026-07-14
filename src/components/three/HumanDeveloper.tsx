"use client";

import { useAnimations, useGLTF } from "@react-three/drei";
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

const MODEL_URL = "/models/human-developer/ManLongSleeves.glb";
const SITTING_CLIP = "HumanArmature|Man_Sitting";

/**
 * Bones driven procedurally on top of the mixer pose. GLTFLoader sanitizes the
 * exported "Shoulder.L"-style names to "ShoulderL" (dots are reserved chars).
 * Note: this skeleton has no "Spine" — the trunk chain is Hips → Abdomen → Torso.
 */
const BONE_NAMES = [
  "Head",
  "Neck",
  "Torso",
  "Abdomen",
  "Hips",
  "ShoulderL",
  "ShoulderR",
  "UpperArmL",
  "UpperArmR",
  "LowerArmL",
  "LowerArmR",
  "PalmL",
  "PalmR",
  "FingersL",
  "FingersR",
] as const;
type BoneName = (typeof BONE_NAMES)[number];
type BoneMap = Partial<Record<BoneName, THREE.Object3D>>;

// Room layout (monitors z≈-0.06, keyboard group at [-0.48, -0.63, 0.55] scale 0.76):
// Man_Sitting already places palms near the desk with natural elbow bend
// (sampled world PalmL ≈ (-0.33, -0.69, 0.77) at the rig transform below).
// y nudged up slightly so hands sit on the key surface rather than through it.
const SIT_POSITION: [number, number, number] = [0.04, -1.58, 0.58];
const SIT_ROTATION_Y = -2.05;
const SIT_SCALE = 0.43;
/** One full work loop: type → glance at second monitor → mouse → type → lean back and think. */
const WORK_CYCLE_SECONDS = 26;

/**
 * Bind-pose rotations for bones the sitting clip does NOT key (Torso, Hips,
 * Shoulder rotation, Palm). Module-level WeakMap so a remount never captures
 * an already-offset pose as "rest".
 */
const restPoseCache = new WeakMap<THREE.Object3D, THREE.Euler>();

function applyRestOffset(bone: THREE.Object3D | undefined, x: number, y: number, z: number) {
  if (!bone) return;
  const rest = restPoseCache.get(bone);
  if (!rest) return;
  bone.rotation.set(rest.x + x, rest.y + y, rest.z + z);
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
  const modelRoot = useRef<THREE.Group>(null);
  const bones = useRef<BoneMap>({});
  const gaze = useRef({ x: 0, y: 0, presence: 0 });
  const elapsed = useRef(0);
  const reduce = useReducedMotion();
  const { scene, animations } = useGLTF(MODEL_URL);
  const { mixer } = useAnimations(animations, modelRoot);

  useEffect(() => {
    const map: BoneMap = {};
    BONE_NAMES.forEach((name) => {
      const bone = scene.getObjectByName(name);
      if (!bone) return;
      map[name] = bone;
      if (!restPoseCache.has(bone)) restPoseCache.set(bone, bone.rotation.clone());
    });
    bones.current = map;

    scene.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return;
      object.castShadow = true;
      object.receiveShadow = true;

      const materials = Array.isArray(object.material) ? object.material : [object.material];
      materials.forEach((material) => {
        if (!(material instanceof THREE.MeshStandardMaterial)) return;
        if (material.name === "Shirt") {
          material.color.set("#151519");
          material.roughness = 0.72;
        } else if (material.name === "Pants") {
          material.color.set("#09090c");
          material.roughness = 0.76;
        } else if (material.name === "Skin") {
          material.color.set("#9b6f52");
          material.roughness = 0.62;
        } else if (material.name === "Hair") {
          material.color.set("#08080a");
          material.roughness = 0.8;
        } else if (material.name === "Eyes") {
          material.color.set("#070708");
          material.emissive.set("#2a1c0c");
          material.emissiveIntensity = 0.5;
        }
        material.needsUpdate = true;
      });
    });
  }, [scene]);

  useEffect(() => {
    const source = animations.find((clip) => clip.name === SITTING_CLIP);
    if (!source || !modelRoot.current) return;

    // Full sitting clip — including arms. Man_Sitting already has natural bent
    // elbows near the desk. Procedural two-bone IK on this skeleton repeatedly
    // produced straight lockouts or folded limbs; keep authoring-time arm pose.
    const sitting = mixer.clipAction(source, modelRoot.current);
    sitting.reset();
    sitting.setEffectiveTimeScale(0.55);
    sitting.setEffectiveWeight(1);
    sitting.fadeIn(0.45).play();

    return () => {
      sitting.stop();
    };
  }, [animations, mixer]);

  // Runs after useAnimations' mixer update (hook order). Body + arms come from
  // Man_Sitting; we only layer trunk lean, gaze, and light typing micro-motion.
  useFrame((_, delta) => {
    elapsed.current += delta;
    const t = elapsed.current;
    if (!rig.current) return;
    const b = bones.current;
    const live = reduce ? 0 : 1;

    const cycle = t % WORK_CYCLE_SECONDS;
    const glanceSecondary = motionWindow(cycle, 8.2, 9.2, 11.6, 12.6) * live;
    const mouseWork = motionWindow(cycle, 9.4, 10.4, 12.4, 13.4) * live;
    const stretch = motionWindow(cycle, 17.5, 19, 22.5, 24) * live;
    const typingEnergy = (1 - Math.max(mouseWork, stretch)) * live;

    const burst = 0.3 + 0.7 * THREE.MathUtils.smoothstep(Math.sin(t * 0.9) + Math.sin(t * 1.63 + 0.6), -0.5, 1.2);
    const typing = typingEnergy * burst;
    const leftStroke = Math.max(0, Math.sin(t * 8.2) + Math.sin(t * 12.1) * 0.4) * typing;
    const rightStroke = Math.max(0, Math.sin(t * 7.6 + 2.3) + Math.sin(t * 11.0 + 1.2) * 0.4) * typing;
    const mouseClick = Math.max(0, Math.sin(t * 5.2)) * mouseWork;

    const breath = Math.sin(t * 1.55) * (0.55 + live * 0.45) * (1 + stretch * 0.8);
    const sway = wander(t, 0.045, 0.11) * live;

    const gz = gaze.current;
    const sincePointer = pointer.current.lastMove === 0 ? Infinity : (performance.now() - pointer.current.lastMove) / 1000;
    const presenceTarget = THREE.MathUtils.clamp(1.8 - sincePointer * 0.55, 0, 1) * live;
    gz.presence = THREE.MathUtils.damp(gz.presence, presenceTarget, 1.6, delta);
    gz.x = THREE.MathUtils.damp(gz.x, pointer.current.x, 3.2, delta);
    gz.y = THREE.MathUtils.damp(gz.y, pointer.current.y, 3.2, delta);

    rig.current.rotation.y = THREE.MathUtils.damp(
      rig.current.rotation.y,
      SIT_ROTATION_Y + gz.x * 0.02 * gz.presence + sway * 0.008,
      2.6,
      delta,
    );
    rig.current.rotation.x = THREE.MathUtils.damp(rig.current.rotation.x, gz.y * -0.008 * gz.presence, 2.6, delta);
    rig.current.position.y = SIT_POSITION[1] + breath * 0.005;

    // Trunk — absolute rest+offset (unkeyed by sitting clip)
    applyRestOffset(
      b.Torso,
      0.04 + breath * 0.011 + typing * 0.03 - stretch * 0.1,
      glanceSecondary * 0.08 + sway * 0.012 + mouseWork * 0.05,
      sway * -0.014,
    );
    applyRestOffset(b.Hips, 0, 0, sway * 0.018);
    if (b.Abdomen) {
      b.Abdomen.rotation.x += breath * 0.006 + typing * 0.015 - stretch * 0.05;
      b.Abdomen.rotation.z += sway * 0.02;
    }

    // Gaze
    const readScan = Math.sin(t * 0.62) * 0.03 * typingEnergy;
    const microYaw = wander(t, 0.23, 0.57, 0.4) * 0.014 * live;
    const microPitch = wander(t, 0.19, 0.43, 1.2) * 0.009 * live;
    const gazeYaw = glanceSecondary * 0.34 + mouseWork * 0.1 + readScan + microYaw + gz.x * 0.06 * gz.presence;
    if (b.Head) {
      b.Head.rotation.y += gazeYaw;
      b.Head.rotation.x += microPitch + breath * 0.004 - stretch * 0.08 + gz.y * -0.03 * gz.presence;
      b.Head.rotation.z += sway * -0.006;
    }
    if (b.Neck) {
      b.Neck.rotation.y += gazeYaw * 0.45;
      b.Neck.rotation.x += -breath * 0.004 - stretch * 0.04;
    }

    // Arms stay on Man_Sitting. Layer only tiny typing micro-motion so we never
    // fight the authored elbow bend. Palm has no sitting rotation tracks.
    if (b.UpperArmL) {
      b.UpperArmL.rotation.z += Math.sin(t * 3.1) * 0.012 * typing;
      b.UpperArmL.rotation.x += leftStroke * 0.018;
    }
    if (b.UpperArmR) {
      b.UpperArmR.rotation.z -= Math.sin(t * 2.8 + 0.7) * 0.012 * typing * (1 - mouseWork);
      b.UpperArmR.rotation.x += rightStroke * 0.018 * (1 - mouseWork) + mouseWork * 0.04;
    }
    if (b.LowerArmL) {
      b.LowerArmL.rotation.x += Math.sin(t * 4.2) * 0.02 * typing + leftStroke * 0.035;
    }
    if (b.LowerArmR) {
      b.LowerArmR.rotation.x +=
        Math.sin(t * 3.9 + 1.1) * 0.02 * typing * (1 - mouseWork) + rightStroke * 0.035 * (1 - mouseWork);
    }

    // Palm — unkeyed in sitting; absolute rest + light typing flex
    applyRestOffset(
      b.PalmL,
      0.25 + leftStroke * 0.08,
      0.05 + Math.sin(t * 2.6) * 0.02 * typing,
      0.08 + leftStroke * 0.04,
    );
    applyRestOffset(
      b.PalmR,
      0.25 + rightStroke * 0.08 * (1 - mouseWork) + mouseClick * 0.05,
      -0.05 - Math.sin(t * 2.9 + 0.5) * 0.02 * typing * (1 - mouseWork),
      -0.08 - rightStroke * 0.04 * (1 - mouseWork),
    );

    // Fingers — sitting already curls them; add keystroke pulses on top
    if (b.FingersL) b.FingersL.rotation.x += leftStroke * 0.22 + typing * 0.04;
    if (b.FingersR) {
      b.FingersR.rotation.x += rightStroke * 0.22 * (1 - mouseWork) + typing * 0.04 * (1 - mouseWork) + mouseClick * 0.12;
    }
  });

  return (
    <group ref={rig} position={SIT_POSITION} rotation={[0, SIT_ROTATION_Y, 0]} scale={SIT_SCALE}>
      <group ref={modelRoot}>
        <primitive object={scene} />
      </group>
    </group>
  );
}

useGLTF.preload(MODEL_URL);
