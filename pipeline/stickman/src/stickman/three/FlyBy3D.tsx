// Real 3D things on the stickman page: a car, a tree, a house and a mailbox that get flung across the frame (left -> right,
// "east"), tumbling, rendered with @remotion/three into a transparent full-frame canvas that sits BEHIND the ink layer.
// Each item enters at its own moment; position and spin are pure functions of t (no physics state).
import {ThreeCanvas} from '@remotion/three';
import React from 'react';
import {useVideoConfig} from 'remotion';
import * as THREE from 'three';

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const M = (c: string, r = 0.55, m = 0) => <meshStandardMaterial color={c} roughness={r} metalness={m} />;

const Car: React.FC = () => (
  <group scale={0.62}>
    <mesh position={[0, 0.32, 0]}><boxGeometry args={[1.9, 0.5, 0.95]} />{M('#d9363e', 0.35, 0.2)}</mesh>
    <mesh position={[-0.1, 0.75, 0]}><boxGeometry args={[1.05, 0.45, 0.85]} />{M('#d9363e', 0.35, 0.2)}</mesh>
    <mesh position={[0.43, 0.75, 0]}><boxGeometry args={[0.02, 0.36, 0.78]} />{M('#bfe3ff', 0.1, 0.3)}</mesh>
    <mesh position={[-0.1, 0.76, 0.43]}><boxGeometry args={[0.9, 0.32, 0.02]} />{M('#bfe3ff', 0.1, 0.3)}</mesh>
    {[[-0.6, 0.48], [0.6, 0.48], [-0.6, -0.48], [0.6, -0.48]].map(([x, z], i) => (
      <mesh key={i} position={[x, 0.14, z]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.22, 0.22, 0.16, 20]} />{M('#222')}</mesh>
    ))}
    <mesh position={[0.96, 0.36, 0.3]}><sphereGeometry args={[0.07, 12, 8]} />{M('#fff6c0', 0.2)}</mesh>
    <mesh position={[0.96, 0.36, -0.3]}><sphereGeometry args={[0.07, 12, 8]} />{M('#fff6c0', 0.2)}</mesh>
  </group>
);
const Tree: React.FC = () => (
  <group scale={0.7}>
    <mesh position={[0, 0.35, 0]}><cylinderGeometry args={[0.09, 0.12, 0.7, 10]} />{M('#7a4a2a', 0.8)}</mesh>
    <mesh position={[0, 1.0, 0]}><coneGeometry args={[0.55, 0.9, 14]} />{M('#2f8a46', 0.7)}</mesh>
    <mesh position={[0, 1.45, 0]}><coneGeometry args={[0.42, 0.75, 14]} />{M('#38a052', 0.7)}</mesh>
  </group>
);
const House: React.FC = () => (
  <group scale={0.62}>
    <mesh position={[0, 0.5, 0]}><boxGeometry args={[1.2, 1.0, 1.0]} />{M('#f2e3c4', 0.8)}</mesh>
    <mesh position={[0, 1.28, 0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[0.98, 0.65, 4]} />{M('#b8452e', 0.7)}</mesh>
    <mesh position={[0, 0.32, 0.505]}><boxGeometry args={[0.28, 0.6, 0.02]} />{M('#6b3f22', 0.7)}</mesh>
    <mesh position={[0.34, 0.62, 0.505]}><boxGeometry args={[0.26, 0.26, 0.02]} />{M('#9fd6ff', 0.2)}</mesh>
  </group>
);
const Mailbox: React.FC = () => (
  <group scale={0.7}>
    <mesh position={[0, 0.45, 0]}><cylinderGeometry args={[0.04, 0.04, 0.9, 8]} />{M('#555')}</mesh>
    <mesh position={[0, 0.98, 0]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.2, 0.2, 0.55, 16, 1, false, 0, Math.PI]} />{M('#2d7ff9', 0.4)}</mesh>
    <mesh position={[0, 0.88, 0]}><boxGeometry args={[0.4, 0.2, 0.55]} />{M('#2d7ff9', 0.4)}</mesh>
    <mesh position={[0.22, 1.05, -0.1]}><boxGeometry args={[0.03, 0.28, 0.08]} />{M('#e8352e', 0.4)}</mesh>
  </group>
);

export type FlyItem = {kind: 'car' | 'tree' | 'house' | 'mailbox'; at: number; dur: number; y: number; z?: number; spin?: [number, number, number]; lift?: number};

/** items fly from off-screen left to off-screen right; y in screen pixels; at/dur in frames. */
export const FlyBy3D: React.FC<{t: number; items: FlyItem[]}> = ({t, items}) => {
  const {width, height} = useVideoConfig();
  const live = items.filter((it) => t >= it.at && t <= it.at + it.dur);
  if (!live.length) return null;
  const FOV = 35, Z = 12, unit = height / (2 * Z * Math.tan(((FOV / 2) * Math.PI) / 180)); // px per world unit at z = 0
  const halfW = width / 2 / unit + 1.6;
  return (
    <ThreeCanvas width={width} height={height} flat gl={{alpha: true, antialias: true}} camera={{fov: FOV, position: [0, 0, Z], near: 0.1, far: 60}}
      style={{position: 'absolute', left: 0, top: 0}}>
      <ambientLight intensity={0.55} />
      <directionalLight position={[-4, 6, 8]} intensity={2.2} />
      <hemisphereLight args={['#ffffff', '#806a5a', 0.4]} />
      {live.map((it, i) => {
        const u = clamp01((t - it.at) / it.dur);
        const x = -halfW + 2 * halfW * u, y = (height / 2 - it.y) / unit + (it.lift ?? 0.6) * Math.sin(Math.PI * u);
        const [rx, ry, rz] = it.spin ?? [1.5, 2.5, -4];
        const K = it.kind === 'car' ? Car : it.kind === 'tree' ? Tree : it.kind === 'house' ? House : Mailbox;
        return (
          <group key={i} position={[x, y, it.z ?? 0]} rotation={new THREE.Euler(rx * u, ry * u, rz * u)}>
            <K />
          </group>
        );
      })}
    </ThreeCanvas>
  );
};
