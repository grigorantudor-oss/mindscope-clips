// A real Earth on the stickman page: NASA Blue Marble colour, terrain bump, shiny oceans and a cloud layer (textures from
// the three-globe npm package, public/tex), rendered with @remotion/three into a transparent canvas, so the paper, the
// ink and the grain stay around and on top of it. Spin, stop, a red equator that draws itself, all a pure function of t.
import {ThreeCanvas} from '@remotion/three';
import React, {useEffect, useState} from 'react';
import {continueRender, delayRender, staticFile} from 'remotion';
import * as THREE from 'three';

type Tex = {day: THREE.Texture; bump: THREE.Texture; water: THREE.Texture; clouds: THREE.Texture};
let cache: Tex | null = null;
let pending: Promise<Tex> | null = null;
const loadAll = () => {
  if (pending) return pending;
  const L = new THREE.TextureLoader();
  const one = (u: string) => new Promise<THREE.Texture>((res, rej) => L.load(staticFile(u), res, undefined, rej));
  pending = Promise.all([one('tex/earth-day.jpg'), one('tex/earth-bump.png'), one('tex/earth-water.png'), one('tex/earth-clouds.png')]).then(([day, bump, water, clouds]) => {
    day.colorSpace = THREE.SRGBColorSpace; clouds.colorSpace = THREE.SRGBColorSpace;
    [day, bump, water, clouds].forEach((t) => (t.anisotropy = 8));
    cache = {day, bump, water, clouds};
    return cache;
  });
  return pending;
};
const useEarthTex = () => {
  const [tex, setTex] = useState<Tex | null>(cache);
  const [handle] = useState(() => (cache ? null : delayRender('earth textures')));
  useEffect(() => {
    if (tex) return;
    loadAll().then((t) => {
      setTex(t);
      if (handle !== null) continueRender(handle);
    });
  }, [tex, handle]);
  return tex;
};

/** On-screen radius (px) of a unit sphere for this canvas size, camera distance and fov. */
export const earthPx = (size: number, dist = 4.955, fov = 30) => (Math.tan(Math.asin(1 / dist)) / Math.tan(((fov / 2) * Math.PI) / 180)) * (size / 2);

const Globe: React.FC<{tex: Tex; angle: number; clouds: number; equator: number; tilt: number; lean: number}> = ({tex, angle, clouds, equator, tilt, lean}) => (
  <group rotation={[lean, 0, tilt]}>
    <mesh rotation={[0, angle, 0]}>
      <sphereGeometry args={[1, 128, 96]} />
      <meshPhongMaterial map={tex.day} bumpMap={tex.bump} bumpScale={0.035} specularMap={tex.water} specular={new THREE.Color('#5a7090')} shininess={22} />
    </mesh>
    <mesh rotation={[0, angle * 1.06 + clouds, 0]}>
      <sphereGeometry args={[1.012, 96, 72]} />
      <meshPhongMaterial map={tex.clouds} transparent opacity={0.85} depthWrite={false} />
    </mesh>
    {equator > 0 ? (
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.028, 0.016, 10, 160, Math.PI * 2 * Math.min(1, equator)]} />
        <meshBasicMaterial color="#E8352E" />
      </mesh>
    ) : null}
  </group>
);

export const Earth3D: React.FC<{
  x: number; y: number; size: number; angle: number; clouds?: number; equator?: number; tilt?: number; lean?: number; opacity?: number;
}> = ({x, y, size, angle, clouds = 0, equator = 0, tilt = -0.2, lean = 0.32, opacity = 1}) => {
  const tex = useEarthTex();
  if (!tex) return null;
  return (
    <ThreeCanvas width={size} height={size} flat gl={{alpha: true, antialias: true, premultipliedAlpha: false}} camera={{fov: 30, position: [0, 0, 4.955], near: 0.1, far: 50}}
      style={{position: 'absolute', left: x - size / 2, top: y - size / 2, opacity}}>
      <ambientLight intensity={0.45} />
      <hemisphereLight args={['#dfe9ff', '#3a2f2a', 0.35]} />
      <directionalLight position={[-2.6, 1.6, 4.2]} intensity={2.6} />
      <Globe tex={tex} angle={angle} clouds={clouds} equator={equator} tilt={tilt} lean={lean} />
    </ThreeCanvas>
  );
};
