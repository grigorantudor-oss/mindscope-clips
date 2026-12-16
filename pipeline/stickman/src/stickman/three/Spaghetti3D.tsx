// A real 3D plate of spaghetti (the "spaghettification" gag): a white plate, a messy nest of noodles (tubes along
// seeded random curves), tomato sauce and three meatballs, and a fork stuck in it. It pops in with a little bounce,
// turns slowly and pops out. Everything is a pure function of t (frames); the canvas is only as big as the plate.
import {ThreeCanvas} from '@remotion/three';
import React, {useMemo} from 'react';
import * as THREE from 'three';

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const backOut = (x: number) => {
  const c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};
const rng = (seed: number) => () => {
  seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const Noodles: React.FC = () => {
  const geos = useMemo(() => {
    const R = rng(7), out: THREE.TubeGeometry[] = [];
    for (let k = 0; k < 34; k++) {
      const pts: THREE.Vector3[] = [];
      const a0 = R() * Math.PI * 2, turns = 0.8 + R() * 1.6, r0 = 0.15 + R() * 0.55, h0 = 0.1 + R() * 0.12;
      for (let i = 0; i < 14; i++) {
        const u = i / 13, a = a0 + u * turns * Math.PI * 2;
        const r = Math.max(0.08, r0 + 0.35 * Math.sin(u * 5 + k) * (R() * 0.5 + 0.5));
        const pile = 0.42 * (1 - Math.min(1, r / 1.05)) ** 0.8;
        pts.push(new THREE.Vector3(Math.cos(a) * r, h0 + pile * (0.6 + 0.4 * R()) + 0.05 * Math.sin(u * 9 + k), Math.sin(a) * r));
      }
      out.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 90, 0.03, 7, false));
    }
    return out;
  }, []);
  return (
    <group>
      {geos.map((g, i) => (
        <mesh key={i} geometry={g}><meshStandardMaterial color={i % 5 === 0 ? '#e9b84a' : '#f4cc63'} roughness={0.5} /></mesh>
      ))}
    </group>
  );
};

const Fork: React.FC = () => (
  <group position={[0.35, 0.55, 0.15]} rotation={[0.2, 0.4, -0.75]}>
    <mesh position={[0, 0.75, 0]}><boxGeometry args={[0.09, 1.2, 0.03]} /><meshStandardMaterial color="#c9ccd2" metalness={0.85} roughness={0.25} /></mesh>
    <mesh position={[0, 0.12, 0]}><boxGeometry args={[0.2, 0.12, 0.03]} /><meshStandardMaterial color="#c9ccd2" metalness={0.85} roughness={0.25} /></mesh>
    {[-0.075, -0.025, 0.025, 0.075].map((x, i) => (
      <mesh key={i} position={[x, -0.1, 0]}><boxGeometry args={[0.025, 0.34, 0.025]} /><meshStandardMaterial color="#c9ccd2" metalness={0.85} roughness={0.25} /></mesh>
    ))}
  </group>
);

/** x, y = centre in composition pixels; size = canvas side; at/out in frames. */
export const Spaghetti3D: React.FC<{t: number; at: number; out: number; x: number; y: number; size?: number}> = ({t, at, out, x, y, size = 460}) => {
  if (t < at || t > out + 10) return null;
  const pin = backOut(clamp01((t - at) / 16)), pout = 1 - clamp01((t - out) / 10) ** 2;
  const k = Math.max(0.001, pin * pout), spin = (t - at) * 0.012;
  return (
    <ThreeCanvas width={size} height={size} flat gl={{alpha: true, antialias: true}} camera={{fov: 34, position: [0, 2.6, 4.2], near: 0.1, far: 40}}
      style={{position: 'absolute', left: x - size / 2, top: y - size / 2}} onCreated={({camera}) => camera.lookAt(0, 0.25, 0)}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[-3, 6, 5]} intensity={2.4} />
      <hemisphereLight args={['#ffffff', '#8a6a50', 0.5]} />
      <group scale={k} rotation={[0, spin, 0]}>
        <mesh position={[0, 0, 0]}><cylinderGeometry args={[1.3, 1.1, 0.1, 48]} /><meshStandardMaterial color="#fbfbf7" roughness={0.35} /></mesh>
        <mesh position={[0, 0.06, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[1.22, 0.06, 10, 64]} /><meshStandardMaterial color="#ffffff" roughness={0.3} /></mesh>
        <Noodles />
        {[[0.0, 0.62, 0.05, 0.36], [-0.32, 0.5, 0.25, 0.26], [0.3, 0.5, -0.22, 0.24]].map(([px, py, pz, r], i) => (
          <mesh key={`s${i}`} position={[px, py, pz]} scale={[1, 0.35, 1]}><sphereGeometry args={[r, 24, 14]} /><meshStandardMaterial color="#c9301c" roughness={0.45} /></mesh>
        ))}
        {[[0.05, 0.74, 0.0], [-0.3, 0.62, 0.3], [0.32, 0.6, -0.25]].map(([px, py, pz], i) => (
          <mesh key={`m${i}`} position={[px, py, pz]}><icosahedronGeometry args={[0.2, 2]} /><meshStandardMaterial color="#7a3f22" roughness={0.9} flatShading /></mesh>
        ))}
        <Fork />
      </group>
    </ThreeCanvas>
  );
};
