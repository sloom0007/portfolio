"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Mesh } from "three";
import { useScrollStore } from "@/lib/useScrollStore";

/**
 * Placeholder object proving the scroll → 3D pipeline works end to end.
 * Rotation and position are driven directly by scroll progress from the
 * Zustand store, read inside useFrame (no React re-renders per scroll tick).
 */
function PlaceholderIcosahedron() {
  const mesh = useRef<Mesh>(null);

  useFrame(() => {
    if (!mesh.current) return;
    const { progress, velocity } = useScrollStore.getState();
    mesh.current.rotation.x = progress * Math.PI * 4;
    mesh.current.rotation.y = progress * Math.PI * 2 + velocity * 0.02;
    mesh.current.position.y = -progress * 4;
    mesh.current.position.z = progress * 2;
  });

  return (
    <mesh ref={mesh}>
      <icosahedronGeometry args={[1.6, 1]} />
      <meshBasicMaterial color="#7dd3fc" wireframe />
    </mesh>
  );
}

/**
 * Full-viewport fixed canvas behind all page content. Content scrolls in
 * normal document flow on top; the canvas stays fixed and reacts to scroll.
 */
export default function ScrollScene() {
  return (
    <div className="fixed inset-0 z-0" aria-hidden>
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        gl={{ antialias: true, alpha: false }}
      >
        <color attach="background" args={["#07080c"]} />
        <PlaceholderIcosahedron />
      </Canvas>
    </div>
  );
}
