"use client";

import { Canvas } from "@react-three/fiber";
import CameraRig from "@/components/scene/CameraRig";
import NodeStructures from "@/components/scene/NodeStructures";
import Atmosphere from "@/components/scene/Atmosphere";

/**
 * Full-viewport fixed canvas behind all page content. Content scrolls in
 * normal document flow on top; the camera travels a spline through the
 * node structures, driven by scroll progress. Fog swallows distant nodes
 * so the current one is always the visual focus.
 */
export default function ScrollScene() {
  return (
    <div className="fixed inset-0 z-0" aria-hidden>
      <Canvas
        camera={{ position: [0, 0.4, 7.5], fov: 55, near: 0.1, far: 60 }}
        gl={{ antialias: true, alpha: false }}
        dpr={[1, 2]}
      >
        <color attach="background" args={["#07080c"]} />
        <fog attach="fog" args={["#07080c", 6, 26]} />
        <ambientLight intensity={0.15} />
        <CameraRig />
        <NodeStructures />
        <Atmosphere />
      </Canvas>
    </div>
  );
}
