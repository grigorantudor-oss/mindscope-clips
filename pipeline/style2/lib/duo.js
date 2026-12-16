// Leo & Ava, the two hosts of the dialogue Shorts. Leo asks (voice P), Ava explains (voice N). Both are clay people from
// K.person, posed with KIT_MASCOT.stand, with a mouth that opens with their own voice (window.TALK_P / TALK_N, 24 fps,
// written by tools/talkenv.py) and their own blinks. Outfits change per clip: KIT_DUO(K, {leo: {...}, ava: {...}}).
//   const D = window.KIT_DUO(K, {...}); D.leo / D.ava = {P, W (world group), J}; each frame: D.pose(D.leo, t, {...stand opts})
window.KIT_DUO = function (K, o = {}) {
  const { THREE, S, V3 } = K;
  const mk = (base, over, extra) => {
    const P = K.person(Object.assign({}, base, over || {}));
    const W = new THREE.Group(); W.add(P.g); S.add(W);
    P.eyes(true);
    if (extra) extra(P, K);
    return { P, W, J: null };
  };
  const leo = mk({ skin: 0xf2c6a2, shirt: 0xffb43b, pants: 0x34495e, hair: 0x5a3a22, hairStyle: 'short', shoes: 0x3b2f3a, headS: 0.9 }, o.leo, o.leoExtra);
  const ava = mk({ skin: 0xb9805e, shirt: 0x3fb8a0, pants: 0x2b3a5c, hair: 0x22160f, hairStyle: 'pony', shoes: 0x2b2140, glasses: true, headS: 0.88 }, o.ava, o.avaExtra);
  leo.voice = 'P'; ava.voice = 'N'; leo.seed = 1.3; ava.seed = 2.9;
  const env = (arr, t) => { if (!arr || !arr.length) return 0; const f = t * 24, i = Math.floor(f), u = f - i; const a = arr[Math.max(0, Math.min(arr.length - 1, i))] || 0, b = arr[Math.max(0, Math.min(arr.length - 1, i + 1))] || 0; return a + (b - a) * u; };
  const talkOf = (who, t) => env(who.voice === 'P' ? window.TALK_P : window.TALK_N, t);
  function face(who, t, mood) {
    const P = who.P, v = Math.min(1, talkOf(who, t) * 1.25);
    const open = v > 0.1 || mood === 'wow';
    P.mouthO.visible = open; P.mouth.visible = !open;
    const w = mood === 'wow' ? 1.25 : 1;
    P.mouthO.scale.set(w * (0.85 + 0.25 * v), 0.35 + 0.95 * v + (mood === 'wow' ? 0.6 : 0), 0.4);
    P.mouth.rotation.z = mood === 'sad' ? 0 : Math.PI; P.mouth.position.y = mood === 'sad' ? -0.18 : -0.15;
    // blinks: a 0.12 s close every ~3.4-4.4 s, different per host
    const per = 3.4 + who.seed % 1.0, ph = ((t + who.seed * 1.7) % per);
    P.eyes(!(ph < 0.12));
    P.eyesO.forEach(e => { if (e.userData.bs) e.scale.copy(e.userData.bs).multiplyScalar(mood === 'wow' ? 1.35 : 1); });
    return v;
  }
  /** Pose a host for this frame. x, z, ry = where they stand; the rest goes to KIT_MASCOT.stand (lean, look, turn, tilt, hand, pole, step, crouch). */
  function pose(who, t, s = {}) {
    who.W.position.set(s.x || 0, s.y || 0, s.z || 0); who.W.rotation.y = s.ry || 0; who.W.scale.setScalar(s.scale || 1);
    const v = face(who, t, s.mood);
    // talking body: small nods on the voice and a slow breath
    const nod = 0.05 * v * Math.sin(t * 9 + who.seed), breathe = 0.012 * Math.sin(t * 1.6 + who.seed);
    who.J = window.KIT_MASCOT.stand(K, who.P, Object.assign({}, s, { look: (s.look || 0) + nod, lean: (s.lean || 0) + breathe }));
    return who.J;
  }
  /** Hand targets for common gestures (in the host's own space). */
  const G = {
    point: (side = 1, up = 0.25) => ({ hand: [side < 0 ? V3(-0.55, 1.35 + up, 0.35) : null, side > 0 ? V3(0.55, 1.35 + up, 0.35) : null], pole: [V3(-1, -0.3, -0.3), V3(1, -0.3, -0.3)] }),
    explain: (u) => ({ hand: [V3(-0.38, 0.95 + 0.06 * Math.sin(u * 5), 0.42), V3(0.38, 0.95 + 0.06 * Math.sin(u * 5 + 1.3), 0.42)], pole: [V3(-0.8, -0.6, 0), V3(0.8, -0.6, 0)] }),
    shrug: () => ({ hand: [V3(-0.55, 1.05, 0.3), V3(0.55, 1.05, 0.3)], pole: [V3(-0.7, -0.8, 0), V3(0.7, -0.8, 0)] }),
    hold: (y = 1.0) => ({ hand: [V3(-0.22, y, 0.4), V3(0.22, y, 0.4)], pole: [V3(-0.8, -0.5, 0), V3(0.8, -0.5, 0)] }),
    cheer: () => ({ hand: [V3(-0.5, 1.95, 0.1), V3(0.5, 1.95, 0.1)], pole: [V3(-1, 0, -0.3), V3(1, 0, -0.3)] }),
    head: () => ({ hand: [V3(-0.3, 1.75, 0.18), V3(0.3, 1.75, 0.18)], pole: [V3(-1, 0.2, -0.2), V3(1, 0.2, -0.2)] }),
    chin: () => ({ hand: [null, V3(0.06, 1.38, 0.34)], pole: [V3(-1, -0.3, 0), V3(0.8, -0.7, 0)] }),
  };
  /** Blend two gesture sets: k = 0 -> a (or rest), 1 -> b. */
  const blend = (a, b, k) => {
    const rest = [V3(-0.42, 0.66, 0.08), V3(0.42, 0.66, 0.08)], restP = [V3(-0.6, -0.3, -1), V3(0.6, -0.3, -1)];
    const H = [0, 1].map(s => ((a && a.hand && a.hand[s]) || rest[s]).clone().lerp((b && b.hand && b.hand[s]) || rest[s], k));
    const Pl = [0, 1].map(s => ((a && a.pole && a.pole[s]) || restP[s]).clone().lerp((b && b.pole && b.pole[s]) || restP[s], k));
    return { hand: H, pole: Pl };
  };
  return { leo, ava, pose, G, blend, talkOf };
};
