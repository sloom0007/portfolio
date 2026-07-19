"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { NODE_POSITIONS, SECTION_COLORS } from "@/lib/scenePath";

/** Shared material recipe so every node reads as one visual family:
 *  dark flat-shaded low-poly core + wireframe accent in the section color. */
function coreMaterialProps(accent: string) {
  return {
    color: "#12151f",
    emissive: accent,
    emissiveIntensity: 0.25,
    flatShading: true,
    roughness: 0.85,
    metalness: 0.15,
  } as const;
}

/** Deterministic pseudo-random generator so the graph cluster is stable. */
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

/** HERO — fractured icosahedron: wireframe shell, glowing core, orbiting shards. */
function HeroNode({ accent }: { accent: string }) {
  const group = useRef<THREE.Group>(null);
  const shards = useRef<THREE.Group>(null);

  const shardTransforms = useMemo(() => {
    const rand = mulberry32(7);
    return Array.from({ length: 10 }, () => {
      const dir = new THREE.Vector3(
        rand() * 2 - 1,
        rand() * 2 - 1,
        rand() * 2 - 1,
      ).normalize();
      return {
        position: dir.multiplyScalar(2.4 + rand() * 0.9),
        rotation: new THREE.Euler(
          rand() * Math.PI,
          rand() * Math.PI,
          rand() * Math.PI,
        ),
        scale: 0.16 + rand() * 0.22,
      };
    });
  }, []);

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y += delta * 0.12;
      group.current.rotation.x = Math.sin(t * 0.3) * 0.08;
    }
    if (shards.current) shards.current.rotation.y -= delta * 0.2;
  });

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[1.8, 1]} />
        <meshBasicMaterial color={accent} wireframe transparent opacity={0.5} />
      </mesh>
      <mesh scale={0.9}>
        <icosahedronGeometry args={[1.1, 0]} />
        <meshStandardMaterial {...coreMaterialProps(accent)} />
      </mesh>
      <group ref={shards}>
        {shardTransforms.map((s, i) => (
          <mesh
            key={i}
            position={s.position}
            rotation={s.rotation}
            scale={s.scale}
          >
            <tetrahedronGeometry args={[1, 0]} />
            <meshStandardMaterial {...coreMaterialProps(accent)} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/** ABOUT — orbital rings around a faceted core: two skill orbits, one person. */
function AboutNode({ accent }: { accent: string }) {
  const group = useRef<THREE.Group>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime;
    if (group.current) group.current.rotation.y += delta * 0.1;
    if (ringA.current) ringA.current.rotation.z += delta * 0.25;
    if (ringB.current) ringB.current.rotation.z -= delta * 0.18;
    if (group.current)
      group.current.scale.setScalar(1 + Math.sin(t * 1.2) * 0.02);
  });

  return (
    <group ref={group}>
      <mesh>
        <octahedronGeometry args={[1.2, 0]} />
        <meshStandardMaterial {...coreMaterialProps(accent)} />
      </mesh>
      <mesh ref={ringA} rotation={[Math.PI / 2.6, 0, 0]}>
        <torusGeometry args={[2.3, 0.02, 8, 64]} />
        <meshBasicMaterial color={accent} transparent opacity={0.55} />
      </mesh>
      <mesh ref={ringB} rotation={[Math.PI / 1.7, Math.PI / 4, 0]}>
        <torusGeometry args={[2.9, 0.02, 8, 64]} />
        <meshBasicMaterial color={accent} transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

/** PROJECT — a network/graph cluster: nodes on a loose sphere, linked edges.
 *  Each project gets its own seed so the three clusters are siblings,
 *  not clones. */
function ProjectNode({
  accent,
  seed = 42,
  count = 22,
}: {
  accent: string;
  seed?: number;
  count?: number;
}) {
  const group = useRef<THREE.Group>(null);

  const { points, edges } = useMemo(() => {
    const rand = mulberry32(seed);
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < count; i++) {
      const dir = new THREE.Vector3(
        rand() * 2 - 1,
        rand() * 2 - 1,
        rand() * 2 - 1,
      ).normalize();
      pts.push(dir.multiplyScalar(1.4 + rand() * 1.6));
    }
    // connect each point to its 2 nearest neighbours
    const linePositions: number[] = [];
    pts.forEach((p, i) => {
      const nearest = pts
        .map((q, j) => ({ j, d: i === j ? Infinity : p.distanceTo(q) }))
        .sort((a, b) => a.d - b.d)
        .slice(0, 2);
      nearest.forEach(({ j }) => {
        linePositions.push(p.x, p.y, p.z, pts[j].x, pts[j].y, pts[j].z);
      });
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(linePositions, 3),
    );
    return { points: pts, edges: geo };
  }, [seed, count]);

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y += delta * 0.08;
      group.current.rotation.z = Math.sin(t * 0.4) * 0.05;
    }
  });

  return (
    <group ref={group}>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color={accent} transparent opacity={0.55} />
      </lineSegments>
      {points.map((p, i) => (
        <mesh key={i} position={p} scale={0.12 + (i % 3) * 0.05}>
          <icosahedronGeometry args={[1, 0]} />
          <meshStandardMaterial {...coreMaterialProps(accent)} />
        </mesh>
      ))}
    </group>
  );
}

/** CONTACT — a quiet beacon: wireframe dodecahedron with a pulsing heart. */
function ContactNode({ accent }: { accent: string }) {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime;
    if (group.current) group.current.rotation.y += delta * 0.15;
    if (core.current) {
      const pulse = 1 + Math.sin(t * 2) * 0.12;
      core.current.scale.setScalar(pulse * 0.55);
      (core.current.material as THREE.MeshStandardMaterial).emissiveIntensity =
        0.5 + Math.sin(t * 2) * 0.3;
    }
  });

  return (
    <group ref={group}>
      <mesh>
        <dodecahedronGeometry args={[1.6, 0]} />
        <meshBasicMaterial color={accent} wireframe transparent opacity={0.5} />
      </mesh>
      <mesh ref={core}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#12151f"
          emissive={accent}
          emissiveIntensity={0.5}
          flatShading
          roughness={0.6}
        />
      </mesh>
    </group>
  );
}

export default function NodeStructures({
  lowPower = false,
}: {
  lowPower?: boolean;
}) {
  const scale = lowPower ? 0.6 : 1;
  return (
    <>
      <group position={NODE_POSITIONS[0]}>
        <HeroNode accent={SECTION_COLORS[0]} />
      </group>
      <group position={NODE_POSITIONS[1]}>
        <AboutNode accent={SECTION_COLORS[1]} />
      </group>
      {/* Agent Ops is the flagship — densest cluster of the three */}
      <group position={NODE_POSITIONS[2]}>
        <ProjectNode
          accent={SECTION_COLORS[2]}
          seed={42}
          count={Math.round(30 * scale)}
        />
      </group>
      <group position={NODE_POSITIONS[3]}>
        <ProjectNode
          accent={SECTION_COLORS[3]}
          seed={99}
          count={Math.round(18 * scale)}
        />
      </group>
      <group position={NODE_POSITIONS[4]}>
        <ProjectNode
          accent={SECTION_COLORS[4]}
          seed={7}
          count={Math.round(15 * scale)}
        />
      </group>
      <group position={NODE_POSITIONS[5]}>
        <ContactNode accent={SECTION_COLORS[5]} />
      </group>
    </>
  );
}
