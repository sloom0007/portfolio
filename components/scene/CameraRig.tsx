"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useScrollStore } from "@/lib/useScrollStore";
import {
  cameraCurve,
  targetCurve,
  dwellProgress,
  colorAtProgress,
} from "@/lib/scenePath";

/**
 * Drives the camera along the spline from scroll progress, and carries two
 * point lights with it whose color shifts per section. Lenis already smooths
 * scroll, so positions are set directly — adding damping here would double
 * up the lag and make the camera feel detached.
 */
export default function CameraRig() {
  const keyLight = useRef<THREE.PointLight>(null);
  const fillLight = useRef<THREE.PointLight>(null);

  const pos = useRef(new THREE.Vector3());
  const target = useRef(new THREE.Vector3());
  const color = useRef(new THREE.Color());

  useFrame(({ camera }) => {
    const { progress } = useScrollStore.getState();
    const t = dwellProgress(progress);

    cameraCurve.getPoint(t, pos.current);
    targetCurve.getPoint(t, target.current);
    camera.position.copy(pos.current);
    camera.lookAt(target.current);

    colorAtProgress(progress, color.current);
    if (keyLight.current) {
      keyLight.current.position
        .copy(pos.current)
        .add(new THREE.Vector3(2, 3, 1));
      keyLight.current.color.copy(color.current);
    }
    if (fillLight.current) {
      fillLight.current.position
        .copy(target.current)
        .add(new THREE.Vector3(-3, -1, 4));
      fillLight.current.color.copy(color.current);
    }
  });

  return (
    <>
      <pointLight ref={keyLight} intensity={60} distance={30} decay={2} />
      <pointLight
        ref={fillLight}
        intensity={25}
        distance={24}
        decay={2}
        color="#ffffff"
      />
    </>
  );
}
