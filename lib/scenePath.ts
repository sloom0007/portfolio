import * as THREE from "three";

/**
 * World positions of the four section nodes. The journey is a descent:
 * each node sits lower and deeper than the last.
 */
export const NODE_POSITIONS = [
  new THREE.Vector3(0, 0, 0), // hero
  new THREE.Vector3(7, -16, -10), // about
  new THREE.Vector3(-8, -34, -18), // projects
  new THREE.Vector3(0, -52, -26), // contact
];

/** Accent color per section: cool → warm → violet close. */
export const SECTION_COLORS = ["#38bdf8", "#5eead4", "#f59e0b", "#a78bfa"];

/** Camera waypoints: pulled back and slightly above each node, with
 *  varied lateral offsets so the path bends instead of running straight. */
const CAMERA_OFFSETS = [
  new THREE.Vector3(0, 0.4, 7.5),
  new THREE.Vector3(3, 1.4, 8),
  new THREE.Vector3(-3, 1.8, 8.5),
  new THREE.Vector3(0, 0.6, 7.5),
];

const cameraWaypoints = NODE_POSITIONS.map((node, i) =>
  node.clone().add(CAMERA_OFFSETS[i]),
);

/** Spline the camera travels along (position). */
export const cameraCurve = new THREE.CatmullRomCurve3(
  cameraWaypoints,
  false,
  "centripetal",
  0.5,
);

/** Spline the camera looks at (target), running through the nodes themselves. */
export const targetCurve = new THREE.CatmullRomCurve3(
  NODE_POSITIONS,
  false,
  "centripetal",
  0.5,
);

/**
 * Remaps linear scroll progress so the camera eases into and lingers at
 * each node (smoothstep per segment) instead of drifting past at constant
 * speed — sections get a natural "arrival" without any scroll-jacking.
 */
export function dwellProgress(p: number): number {
  const segments = NODE_POSITIONS.length - 1;
  const t = THREE.MathUtils.clamp(p, 0, 1) * segments;
  const i = Math.min(segments - 1, Math.floor(t));
  const local = t - i;
  const eased = local * local * (3 - 2 * local);
  return (i + eased) / segments;
}

/** Interpolated accent color at a given overall progress. */
export function colorAtProgress(p: number, out: THREE.Color): THREE.Color {
  const segments = SECTION_COLORS.length - 1;
  const t = THREE.MathUtils.clamp(p, 0, 1) * segments;
  const i = Math.min(segments - 1, Math.floor(t));
  const a = new THREE.Color(SECTION_COLORS[i]);
  const b = new THREE.Color(SECTION_COLORS[i + 1]);
  return out.copy(a).lerp(b, t - i);
}
