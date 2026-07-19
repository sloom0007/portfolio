"use client";

import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import CameraRig from "@/components/scene/CameraRig";
import NodeStructures from "@/components/scene/NodeStructures";
import Atmosphere from "@/components/scene/Atmosphere";
import { useScrollStore } from "@/lib/useScrollStore";

/**
 * Full-viewport fixed canvas behind all page content. Content scrolls in
 * normal document flow on top; the camera travels a spline through the
 * node structures, driven by scroll progress. Fog swallows distant nodes
 * so the current one is always the visual focus.
 *
 * On small screens the same scene runs on a reduced budget (dpr 1, no MSAA,
 * fewer particles/shards) instead of a separate 2D fallback — the geometry
 * is lightweight enough that this keeps mobile smooth.
 */
export default function ScrollScene() {
  const [lowPower, setLowPower] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const update = () => setLowPower(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <div className="fixed inset-0 z-0" aria-hidden>
      <Canvas
        camera={{ position: [0, 0.4, 7.5], fov: 55, near: 0.1, far: 60 }}
        gl={{ antialias: !lowPower, alpha: false, powerPreference: "high-performance" }}
        dpr={lowPower ? 1 : [1, 2]}
        onCreated={() => {
          // first frame is about to paint — release the loading screen
          requestAnimationFrame(() =>
            useScrollStore.getState().setSceneReady(),
          );
        }}
      >
        <color attach="background" args={["#07080c"]} />
        <fog attach="fog" args={["#07080c", 6, 26]} />
        <ambientLight intensity={0.15} />
        <CameraRig />
        <NodeStructures lowPower={lowPower} />
        <Atmosphere lowPower={lowPower} />
      </Canvas>
    </div>
  );
}
