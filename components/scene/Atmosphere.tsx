"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";
import { NODE_POSITIONS, targetCurve } from "@/lib/scenePath";

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Connective tissue between nodes so transits never go fully dark:
 * a faint line tracing the journey path, and a sparse particle field
 * scattered along the whole route (fog fades the distant ones).
 */
export default function Atmosphere({ lowPower = false }: { lowPower?: boolean }) {
  const points = useRef<THREE.Points>(null);

  const pathPoints = useMemo(() => targetCurve.getPoints(120), []);

  const perSegment = lowPower ? 50 : 140;
  const particleGeometry = useMemo(() => {
    const rand = mulberry32(1337);
    const positions: number[] = [];
    // scatter particles in loose shells around each segment of the route
    for (let s = 0; s < NODE_POSITIONS.length - 1; s++) {
      const a = NODE_POSITIONS[s];
      const b = NODE_POSITIONS[s + 1];
      for (let i = 0; i < perSegment; i++) {
        const t = rand();
        const spread = 7 + rand() * 6;
        positions.push(
          THREE.MathUtils.lerp(a.x, b.x, t) + (rand() * 2 - 1) * spread,
          THREE.MathUtils.lerp(a.y, b.y, t) + (rand() * 2 - 1) * spread,
          THREE.MathUtils.lerp(a.z, b.z, t) + (rand() * 2 - 1) * spread,
        );
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3),
    );
    return geo;
  }, [perSegment]);

  useFrame(({ clock }) => {
    if (points.current) {
      points.current.rotation.y = Math.sin(clock.elapsedTime * 0.02) * 0.05;
    }
  });

  return (
    <>
      <Line
        points={pathPoints}
        color="#94a3b8"
        transparent
        opacity={0.12}
        lineWidth={1}
      />
      <points ref={points} geometry={particleGeometry}>
        <pointsMaterial
          color="#8b9cb8"
          size={0.05}
          sizeAttenuation
          transparent
          opacity={0.7}
        />
      </points>
    </>
  );
}
