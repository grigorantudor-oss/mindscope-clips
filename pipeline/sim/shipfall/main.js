// "What if you fell off a cruise ship at night?" POV simulation. Deterministic: window.renderFrame(n) renders t = n / fps.
import * as THREE from 'three';
import { C } from './cues.js';
import { makeWaves, waveGLSL, height, oceanGeo, noiseTex } from './ocean.js';
import { buildShip, DECK } from './ship.js';

const Q = new URLSearchParams(location.search);
const W = +(Q.get('w') || 1080), H = +(Q.get('h') || 1920), FPS = +(Q.get('fps') || 60), SC = +(Q.get('sc') || 0.75), KMAX = +(Q.get('k') || 3);
const N = Math.round(C.T * FPS), W0 = (N - 1) / FPS, L = C.L, K = C.K;
const v3 = (x, y, z) => new THREE.Vector3(x, y, z), lerp = (a, b, u) => a + (b - a) * u, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const seg = (t, a, b) => clamp((t - a) / (b - a)), ease = u => u * u * (3 - 2 * u), e3 = u => u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
let seed = 77; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

// ---------- renderer & targets ----------
const canvas = document.createElement('canvas'); document.body.appendChild(canvas);
const R = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
R.setPixelRatio(1); R.setSize(W, H, false); R.outputColorSpace = THREE.LinearSRGBColorSpace; R.toneMapping = THREE.NoToneMapping; R.autoClear = true;
const SW = Math.round(W * SC), SH = Math.round(H * SC);
const RT = (w, h, s = 0) => new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: s, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
const sceneRT = RT(SW, SH, 4), underRT = RT(SW, SH, 4), accRT = RT(SW, SH), compRT = RT(SW, SH), reflRT = RT(Math.round(SW / 3), Math.round(SH / 3));
const b1 = [RT(SW >> 2, SH >> 2), RT(SW >> 2, SH >> 2)], b2 = [RT(SW >> 3, SH >> 3), RT(SW >> 3, SH >> 3)], st2 = [RT(SW >> 3, SH >> 3), RT(SW >> 3, SH >> 3)];

// ---------- world ----------
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(60, W / H, 0.05, 40000), rcam = cam.clone();
const WAVES = makeWaves(), NOISE = noiseTex(THREE), Hh = (x, z, w) => height(WAVES, x, z, w);
const MOON = v3(-0.72, 0.62, -0.31).normalize();
const fogA = new THREE.FogExp2(0x0a0f17, 0.00032), fogU = new THREE.FogExp2(0x010b0d, 0.11);
const moon = new THREE.DirectionalLight(0x9db4d8, 0.55); moon.position.copy(MOON).multiplyScalar(100); scene.add(moon);
scene.add(new THREE.HemisphereLight(0x1b2738, 0x020406, 0.35));
{ // dim night environment for reflections on steel, glass, skin
  const es = new THREE.Scene(), sg = new THREE.SphereGeometry(10, 32, 16), cols = [];
  for (let i = 0; i < sg.attributes.position.count; i++) { const y = sg.attributes.position.getY(i) / 10; const c = y > 0 ? [0.012 + 0.02 * (1 - y), 0.016 + 0.024 * (1 - y), 0.028 + 0.03 * (1 - y)] : [0.004, 0.008, 0.012]; cols.push(...c); }
  sg.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); es.add(new THREE.Mesh(sg, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
  for (let i = 0; i < 8; i++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.6), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 1.9, 1.0), side: THREE.DoubleSide })); const a = i / 8 * 6.28; p.position.set(Math.cos(a) * 8, 0.5 + (i % 3), Math.sin(a) * 8); p.lookAt(0, 0, 0); es.add(p); }
  scene.environment = new THREE.PMREMGenerator(R).fromScene(es, 0.02).texture; scene.environmentIntensity = 0.6;
}
const U = { uT: { value: 0 }, uNoise: { value: NOISE }, uMoon: { value: MOON }, uCam: { value: v3(0, 0, 0) }, uFogCol: { value: new THREE.Color(0x0a0f17) }, uFogDen: { value: 0.00032 }, uUnder: { value: 0 } };
// sky
const sky = new THREE.Mesh(new THREE.SphereGeometry(30000, 48, 24), new THREE.ShaderMaterial({ uniforms: U, side: THREE.BackSide, depthWrite: false, fog: false,
  vertexShader: `varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=p.xyww;}`,
  fragmentShader: `uniform sampler2D uNoise;uniform vec3 uMoon,uFogCol;uniform float uT;varying vec3 vD;
  float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  void main(){vec3 d=normalize(vD);float h=d.y,md=max(dot(d,uMoon),0.);
    vec3 c=mix(vec3(0.02,0.027,0.038),vec3(0.003,0.005,0.011),smoothstep(0.,.5,h));
    vec2 uv=d.xz/(max(h,0.)+0.1)*0.16+vec2(uT*0.006,uT*0.002);
    float n=texture(uNoise,uv).b*.55+texture(uNoise,uv*2.7+.31).b*.3+texture(uNoise,uv*6.3+.7).a*.15,cov=smoothstep(.36,.66,n);
    vec3 moon=vec3(1.5,1.55,1.65)*smoothstep(.99955,.9997,md)*7.*(1.-cov*.9)+vec3(.3,.36,.46)*pow(md,50.)*(1.-cov*.6);
    float star=step(.9975,hs(floor(d.xz/(h+.35)*380.)))*(1.-cov)*smoothstep(.05,.3,h)*.7;
    vec3 cl=vec3(.024,.03,.04)+vec3(.45,.52,.64)*pow(md,12.)*.55+vec3(.3,.33,.4)*pow(md,3.)*.09;
    c=mix(c+moon+star,cl,cov*smoothstep(-.02,.1,h))+vec3(.6,.66,.8)*pow(md,30.)*cov*(1.-cov)*2.5;
    if(h<0.)c=vec3(.012,.016,.022);c=mix(c,uFogCol,(1.-smoothstep(0.,.12,h))*.55);gl_FragColor=vec4(c,1.);}` }));
sky.frustumCulled = false; scene.add(sky);
// far snowy coast
{ const pos = [], col = [], S = 180; for (let i = 0; i <= S; i++) { const a = 1.9 + i / S * 2.6, r = 3600, h = 25 + 90 * Math.abs(Math.sin(i * 0.11) * Math.sin(i * 0.037 + 1)) + 18 * Math.abs(Math.sin(i * 0.9) * Math.sin(i * 0.31)); pos.push(Math.cos(a) * r, -30, Math.sin(a) * r, Math.cos(a) * r, h, Math.sin(a) * r); col.push(0.006, 0.008, 0.011, 0.022, 0.026, 0.032); }
  const g = new THREE.BufferGeometry(), idx = []; for (let i = 0; i < S; i++) idx.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3);
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx);
  var coast = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide })); scene.add(coast); }
// ocean
const OU = { ...U, uRefl: { value: reflRT.texture }, uRM: { value: new THREE.Matrix4() }, uReflOn: { value: 1 }, uRain: { value: 1 }, uShipInv: { value: new THREE.Matrix4() },
  uSP: { value: v3(0, 0, 0) }, uSD: { value: v3(0, -1, 0) }, uSCos: { value: 0.999 }, uSOn: { value: 0 } };
const ocean = new THREE.Mesh(oceanGeo(THREE), new THREE.ShaderMaterial({ uniforms: OU, side: THREE.DoubleSide, fog: false,
  vertexShader: waveGLSL(WAVES) + `attribute float sp;uniform vec3 uCam;uniform float uT;varying vec3 vW,vN;varying float vJ;
  void main(){vec2 p=position.xz+uCam.xz;vec3 n;float j;vec3 d=gerst(p,uT,sp,n,j);vW=vec3(p.x+d.x,d.y,p.y+d.z);vN=n;vJ=j;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,
  fragmentShader: `uniform sampler2D uNoise,uRefl;uniform mat4 uRM,uShipInv;uniform float uT,uReflOn,uRain,uUnder,uFogDen,uSCos,uSOn;uniform vec3 uCam,uMoon,uFogCol,uSP,uSD;varying vec3 vW,vN;varying float vJ;
  vec3 skyc(vec3 d){float h=max(d.y,0.),md=max(dot(d,uMoon),0.);return mix(vec3(.02,.027,.038),vec3(.003,.005,.011),smoothstep(0.,.5,h))+vec3(.3,.36,.46)*pow(md,50.)*.6+vec3(.15,.17,.22)*pow(md,5.)*.12;}
  float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  vec2 rip(vec2 p,float t){vec2 g=p*1.7,id=floor(g),f=fract(g)-.5;float h=hs(id),ph=fract(t*1.4+h);vec2 o=(vec2(hs(id+3.1),hs(id+7.7))-.5)*.6;float d=length(f-o),r=ph*.45;
    return (f-o)/max(d,1e-3)*sin((d-r)*60.)*exp(-ph*3.5)*smoothstep(.08,0.,abs(d-r))*.5;}
  void main(){float dist=length(vW-uCam),fd=exp(-dist*.012);
    vec2 s=(texture(uNoise,vW.xz*.05+uT*vec2(.011,.006)).rg*2.-1.)*.22+(texture(uNoise,vW.xz*.17-uT*vec2(.017,-.012)).rg*2.-1.)*.2+(texture(uNoise,vW.xz*.55+uT*vec2(.03,.021)).rg*2.-1.)*.15;
    s*=mix(.3,1.,fd);if(uRain>0.)s+=rip(vW.xz,uT)*uRain*fd;
    vec3 n=normalize(vN+vec3(s.x,0.,s.y));
    vec3 lp=(uShipInv*vec4(vW,1.)).xyz;float side=abs(lp.z)-18.,along=smoothstep(-175.,-148.,lp.x)*smoothstep(172.,146.,lp.x);
    float glow=exp(-max(side,0.)/15.)*along*step(-.5,side)*(lp.x<150.?1.:0.);
    float fn=texture(uNoise,vW.xz*.07+uT*.01).b,fn2=texture(uNoise,vW.xz*.29-uT*.02).a;
    float back=-150.-lp.x,ww=17.+back*.2;
    float wake=back>0.?smoothstep(ww,ww*.45,abs(lp.z))*exp(-back/380.)*smoothstep(.3,.72,fn*.6+fn2*.6):0.;
    float hullF=along*smoothstep(3.,0.,abs(side))*smoothstep(.25,.7,fn2);
    float foam=clamp(smoothstep(.3,-.1,vJ)*smoothstep(.55,.85,fn2)*.6+wake*1.2+hullF*.7,0.,1.);
    vec3 warm=vec3(1.,.6,.28),col;
    if(uUnder<.5){vec3 V=normalize(uCam-vW);float F=.02+.98*pow(1.-max(dot(n,V),0.),5.);vec3 R=reflect(-V,n);R.y=abs(R.y);
      vec3 rc=skyc(R);
      if(uReflOn>.5){vec4 q=uRM*vec4(vW.x,0.,vW.z,1.);vec3 nv=(viewMatrix*vec4(n,0.)).xyz;vec2 ruv=q.xy/q.w+vec2(nv.x*.035,nv.y*.0+nv.z*.0)+vec2(0.,(n.x+n.z)*.0);
        ruv+=vec2(nv.x*.02,(nv.y-1.)*.0);ruv.y+=dot(n.xz,normalize(uCam.xz-vW.xz+1e-4))*.16*fd;rc=max(rc,texture(uRefl,clamp(ruv,.001,.999)).rgb);}
      vec3 body=vec3(.001,.005,.008)+warm*glow*.025*(.5+.5*n.y)+vec3(0.,.012,.011)*smoothstep(.4,1.6,vW.y)*(.2+glow*.6);
      col=mix(body,rc,F)+vec3(.8,.85,1.)*pow(max(dot(R,uMoon),0.),420.)*3.5;
      col=mix(col,vec3(.3,.34,.38)*(.06+glow*.3)+warm*glow*.05,foam*.8);
      if(uSOn>0.){vec3 sd=normalize(vW-uSP);float cc=smoothstep(uSCos,uSCos+(1.-uSCos)*.7,dot(sd,uSD));col+=vec3(.85,.9,1.)*cc*uSOn*(.3+3.*pow(max(dot(reflect(sd,n),V),0.),60.)+foam);}
      col=mix(col,uFogCol,1.-exp(-pow(uFogDen*dist,2.)));
    }else{vec3 I=normalize(vW-uCam);vec3 Tr=refract(I,-n,1.33);float ci=dot(I,n);
      if(dot(Tr,Tr)<.01)col=vec3(.003,.024,.028)*(1.+glow*4.);
      else col=skyc(Tr)*1.6+warm*glow*.05+vec3(.5,.55,.6)*foam*.08+vec3(.05,.12,.12)*smoothstep(.66,.7,ci)*.0+vec3(.2,.32,.34)*smoothstep(.72,.664,ci)*.25;
      col=mix(col,uFogCol,1.-exp(-uFogDen*dist*.6));}
    gl_FragColor=vec4(col,1.);}` }));
ocean.frustumCulled = false; scene.add(ocean);
// ship + local lights near the fall balcony
const ship = buildShip(THREE, rnd); scene.add(ship.g); if (Q.get('noship')) ship.g.visible = false; if (Q.get('hide')) for (const k of Q.get('hide').split(',')) window.setTimeout(() => {}, 0);
const VS = 10.3, tStern = K.minute + 0.5, Lf = -126.5 + 3 * Math.round((VS * (tStern - K.hits) - 150 + 126.5) / 3), RY = DECK(1) + 1.08;
for (const [x, y, z, i] of [[Lf - 6, 24, 22, 70], [Lf + 14, 18.5, 21.5, 55], [Lf - 26, 12, 21, 45], [Lf + 40, 30, 22, 60]]) { const pl = new THREE.PointLight(0xffb070, 0.3 * i * (Q.get('nopl') ? 0 : 1), 70, 2); pl.position.set(x, y, z); ship.g.add(pl); }
// rain streaks
const RN = 7000, rg = new THREE.InstancedBufferGeometry(); rg.index = new THREE.PlaneGeometry(1, 1).index; rg.setAttribute('position', new THREE.PlaneGeometry(1, 1).attributes.position);
rg.setAttribute('seed', new THREE.InstancedBufferAttribute(new Float32Array(Array.from({ length: RN * 4 }, rnd)), 4)); rg.instanceCount = RN;
const RU = { ...U, uVel: { value: v3(0, 0, 0) }, uLit: { value: 0.3 }, uNear: { value: 0.3 } };
const rain = new THREE.Mesh(rg, new THREE.ShaderMaterial({ uniforms: RU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
  vertexShader: `attribute vec4 seed;uniform vec3 uCam,uVel;uniform float uT,uNear;varying float vA,vX;
  void main(){float B=26.;vec3 vel=vec3(1.4,-9.,.7);vec3 p=mod(seed.xyz*B+vel*uT-uCam+B*.5,B)-B*.5+uCam;vec3 rel=vel-uVel;
    vec4 a=viewMatrix*vec4(p,1.),b=viewMatrix*vec4(p-rel*(.028+seed.w*.01),1.);vec3 ax=b.xyz-a.xyz;vec3 sd=normalize(cross(ax,vec3(0.,0.,1.))+1e-5)*(.0035+(-a.z)*.0006);
    vec3 q=mix(a.xyz,b.xyz,position.y+.5)+sd*position.x*2.;vX=position.x*2.;float d=length(p-uCam);vA=smoothstep(uNear,uNear+1.,d)*smoothstep(13.,6.,d)*(.5+.5*seed.w);gl_Position=projectionMatrix*vec4(q,1.);}`,
  fragmentShader: `uniform float uLit;varying float vA,vX;void main(){gl_FragColor=vec4(vec3(.55,.62,.72)*uLit*vA*(1.-abs(vX)),1.);}` }));
rain.frustumCulled = false; scene.add(rain);
// bubbles (underwater)
const BN = 420, bub = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
  vertexShader: `varying float vR;void main(){vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vec3 n=normalize(mat3(modelMatrix*instanceMatrix)*normal);vec3 v=normalize(cameraPosition-w.xyz);vR=1.-abs(dot(n,v));gl_Position=projectionMatrix*viewMatrix*w;}`,
  fragmentShader: `varying float vR;void main(){gl_FragColor=vec4(vec3(.5,.75,.8)*(pow(vR,2.)*1.6+.05),1.);}` }), BN);
bub.frustumCulled = false; scene.add(bub);
const bseed = Array.from({ length: BN }, () => [rnd(), rnd(), rnd(), rnd(), rnd()]);
// additive cones: god rays underwater, searchlight beam
const coneMat = (c, k) => new THREE.ShaderMaterial({ uniforms: { uC: { value: new THREE.Color(...c) }, uK: { value: k } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
  vertexShader: `varying float vL,vF;void main(){vL=uv.y;vec4 w=modelMatrix*vec4(position,1.);vec3 n=normalize(mat3(modelMatrix)*normal);vF=abs(dot(n,normalize(cameraPosition-w.xyz)));gl_Position=projectionMatrix*viewMatrix*w;}`,
  fragmentShader: `uniform vec3 uC;uniform float uK;varying float vL,vF;void main(){gl_FragColor=vec4(uC*uK*pow(vF,2.)*pow(vL,1.6),1.);}` });
const coneGeo = (r0, r1) => new THREE.CylinderGeometry(r0, r1, 1, 24, 1, true).translate(0, -0.5, 0);
const rays = []; for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(coneGeo(0.6, 3.5), coneMat([0.35, 0.55, 0.5], 0.012)); m.scale.set(1, 16, 1); rays.push(m); scene.add(m); }
const beam = new THREE.Mesh(coneGeo(0.5, 38), coneMat([0.8, 0.86, 1], 0.12)); scene.add(beam);
// lifebuoy, marker light, smoke, head, knees, hands
const std = (c, r, m = 0) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
const ringG = new THREE.TorusGeometry(0.36, 0.085, 18, 64), rc = []; for (let i = 0; i < ringG.attributes.position.count; i++) { const x = ringG.attributes.position.getX(i), y = ringG.attributes.position.getY(i), a = Math.atan2(y, x); const w = Math.cos(a * 4) > 0.86; rc.push(...(w ? [2.2, 2.2, 2.2] : [0.85, 0.12, 0.03])); }
ringG.setAttribute('color', new THREE.Float32BufferAttribute(rc, 3));
const ring = new THREE.Group(); ring.add(new THREE.Mesh(ringG, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.32 })), new THREE.Mesh(new THREE.TorusGeometry(0.47, 0.011, 6, 64), std(0xd8cfa8, 0.8)));
ring.children.forEach(m => m.rotation.x = Math.PI / 2); scene.add(ring);
const marker = new THREE.Group(), bulbMat = new THREE.MeshBasicMaterial({ color: 0xffffff }); marker.add(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.5, 12).translate(0, 0.1, 0), std(0xff6a1a, 0.5)), new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 8).translate(0, 0.4, 0), bulbMat)); scene.add(marker);
const gcv = document.createElement('canvas'); gcv.width = gcv.height = 64; { const x = gcv.getContext('2d'), gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,255,255,0.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); }
const glow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(gcv), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: new THREE.Color(6, 6, 5.5), fog: false })); scene.add(glow);
const SN = 170, sg = new THREE.InstancedBufferGeometry(); sg.index = new THREE.PlaneGeometry(1, 1).index; sg.setAttribute('position', new THREE.PlaneGeometry(1, 1).attributes.position); sg.setAttribute('uv', new THREE.PlaneGeometry(1, 1).attributes.uv);
const sP = new THREE.InstancedBufferAttribute(new Float32Array(SN * 4), 4), sL = new THREE.InstancedBufferAttribute(new Float32Array(SN * 2), 2); sg.setAttribute('ip', sP); sg.setAttribute('il', sL); sg.instanceCount = SN;
const SU = { ...U, uLight: { value: v3(0, 0, 0) }, uBlink: { value: 0 } };
const smoke = new THREE.Mesh(sg, new THREE.ShaderMaterial({ uniforms: SU, transparent: true, depthWrite: false, fog: false, premultipliedAlpha: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
  vertexShader: `attribute vec4 ip;attribute vec2 il;uniform vec3 uLight;uniform float uBlink;varying vec2 vU;varying float vA,vL,vS;
  void main(){vU=uv;vA=il.x;vS=il.y;vec4 v=viewMatrix*vec4(ip.xyz,1.);v.xy+=position.xy*ip.w;float d=length(ip.xyz-uLight);vL=.08+uBlink*1.6*exp(-d/2.5)+.06*exp(-d/6.);gl_Position=projectionMatrix*v;}`,
  fragmentShader: `uniform sampler2D uNoise;uniform vec3 uFogCol;varying vec2 vU;varying float vA,vL,vS;
  void main(){float r=length(vU-.5)*2.;float n=texture(uNoise,vU*.6+vS).b;float a=smoothstep(1.,.15,r)*(.45+.75*n)*vA;vec3 c=mix(vec3(.55,.22,.06),vec3(1.,.62,.3),clamp(vL,0.,1.))*vL;gl_FragColor=vec4(c*a,a);}` }));
smoke.frustumCulled = false; scene.add(smoke);
const skin = new THREE.MeshPhysicalMaterial({ color: 0x7d5040, roughness: 0.42, clearcoat: 0.6, clearcoatRoughness: 0.25 }), sleeve = std(0x12161e, 0.7), denim = std(0x1b2433, 0.8);
const head = new THREE.Group(); head.add(new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), skin), new THREE.Mesh(new THREE.SphereGeometry(0.115, 16, 12, 0, 6.3, 0, 1.4).translate(0, 0.012, -0.01), std(0x1a120c, 0.5)), new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 8).scale(1.1, 0.3, 0.7).translate(0, -0.16, 0), sleeve)); scene.add(head);
const knees = new THREE.Group(); for (const s of [-1, 1]) { const k = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.36, 4, 10), denim); k.position.x = s * 0.13; k.rotation.x = -0.5; knees.add(k); } scene.add(knees);
function makeHand() {
  const G = new THREE.Group(), cap = (r, l) => new THREE.CapsuleGeometry(r, l, 3, 8).rotateX(Math.PI / 2);
  const fa = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.032, 0.3, 12).rotateX(Math.PI / 2).translate(0, 0, 0.2), skin), sl = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.052, 0.34, 12, 1, true).rotateX(Math.PI / 2).translate(0, 0, 0.44), sleeve);
  const palm = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 10).scale(0.046, 0.018, 0.052), skin); G.add(fa, sl, palm);
  const fingers = []; for (let i = 0; i < 4; i++) { const f = new THREE.Group(); f.position.set(-0.03 + i * 0.02, 0, -0.045); const a = new THREE.Mesh(cap(0.0095, 0.035), skin); a.position.z = -0.022; const j = new THREE.Group(); j.position.z = -0.045; const b = new THREE.Mesh(cap(0.0088, 0.03), skin); b.position.z = -0.018; j.add(b); f.add(a, j); f.userData.j = j; G.add(f); fingers.push(f); }
  const th = new THREE.Mesh(cap(0.011, 0.04), skin); th.position.set(0.048, -0.01, -0.01); th.rotation.set(0.4, -0.7, 0); G.add(th);
  G.traverse(o => { if (o.isMesh) o.frustumCulled = false; }); scene.add(G); return { G, fingers };
}
const hands = [makeHand(), makeHand()];
function poseHand(h, grip, elbow, point = false, curl = 1) { h.G.visible = true; h.G.position.copy(grip); h.G.lookAt(elbow); h.fingers.forEach((f, i) => { const p = point && i === 1; f.rotation.x = p ? 0.05 : -0.9 * curl; f.userData.j.rotation.x = p ? 0 : -1.3 * curl; }); }

// ---------- story geometry ----------
const tN = K.night, tF = K.hits - 2.04, tH = K.hits, S = i => L[i - 1][0];
const tLoop = S(14), wt = t => t < tLoop ? t : t - W0;
const shipAt = t => { if (t >= tLoop) return { x: VS * wt(t), yaw: 0 }; let x = VS * t; if (t > tStern) x += 0.6 * (t - tStern) ** 2; const ty = 47.5; let yaw = 0; if (t > ty) { yaw = ease(seg(t, ty, 60)) * 2.3; x = VS * ty + 0.6 * (ty - tStern) ** 2 + 9 * (t - ty); } return { x, yaw }; };
const xP = VS * tH + Lf, zP0 = 20.3, zP = 26.1, Pp = v3(xP, 0, zP);
const M = v3(xP - 20, 0, zP + 22), RG = v3(M.x + 1.8, 0, M.z - 1.3), dirR = RG.clone().sub(Pp).setY(0).normalize(), perp = v3(-dirR.z, 0, dirR.x);
const M14l = v3(Lf - 70, 0, 72);
const RAILP = v3(Lf + 0.5, RY + 0.42, 18.74), RAILT = v3(Lf - 40, 5, 23.5);
const railPose = tl => ({ P: RAILP.clone().add(v3(0.025 * Math.sin(tl * 0.9), 0.012 * Math.sin(tl * 1.57), 0.015 * Math.sin(tl * 0.7))), T: RAILT.clone().add(v3(-1.4 * Math.sin(tl * 0.35), 0.4 * Math.sin(tl * 0.5), 0.5 * Math.sin(tl * 0.27))) });
const ringY = t => Hh(RG.x, RG.z, wt(t)) + 0.03;
const wcam = (x, z, t, off, lag = 0.12) => 0.55 * Hh(x, z, wt(t) - lag) + 0.45 * Hh(x, z, wt(t)) + off;
const dirYP = (yaw, pitch) => v3(Math.cos(yaw) * Math.cos(pitch), Math.sin(pitch), Math.sin(yaw) * Math.cos(pitch));
const nlerp = (a, b, u) => a.clone().lerp(b, u).normalize();
const sweepAt = (t, tc) => (t > tc - 0.2 && t < tc + 0.2) ? (t - tc + 0.2) / 0.4 : -1;

function shot(t) {
  const st = { fov: 60, roll: 0, K: 1, wet: 0.2, flash: 0, sweep: -1, exp: 1, rainLit: 0.3, near: 0.3, refl: 1, hands: null, marker: 0, smoke: 0, m14: 0, head: 0, knees: 0, beam: 0, under: false };
  const sh = shipAt(t), sx = sh.x, toW = p => v3(p.x + sx, p.y, p.z);
  let P, D;
  const rail = (tl, Tl) => { const r = railPose(tl); P = toW(r.P); D = toW(Tl || r.T).sub(P).normalize(); };
  if (t < tF) { // S1: at the rail; slip on "night?"
    rail(t); st.fov = 58; st.rainLit = 0.4; st.exp = 1.05;
    if (t > tN) { const u = e3(seg(t, tN, tF)); P.add(v3(0, -0.35 * u, 0.9 * u)); D = nlerp(D, toW(v3(Lf - 8, 0, 30)).sub(P).normalize(), u); st.roll = 0.25 * u; st.K = 2; st.handsU = u; }
  } else if (t < tH) { // S2: the fall
    const u = (t - tF) / 2.04, P0 = RAILP.clone().add(v3(0, -0.35, 0.9)), hI = Hh(xP, zP0, wt(tH));
    P = toW(v3(Lf, P0.y - (P0.y - hI) * u * u, lerp(P0.z, zP0, u)));
    const d0 = v3(-0.4, -0.85, 0.35).normalize(), d1 = v3(-0.15, -0.55, 0.8).normalize(), d2 = v3(0.25, 0.75, -0.6).normalize();
    D = u < 0.45 ? nlerp(d0, d1, ease(u / 0.45)) : nlerp(d1, d2, ease((u - 0.45) / 0.55));
    st.roll = 0.7 * Math.sin(u * Math.PI) + 0.06 * Math.sin(t * 9); st.fov = 72; st.K = 3; st.wet = 0.35; st.rainLit = 0.6;
  } else if (t < S(4)) { // S3: underwater
    const tau = t - tH, y = -3.1 * (1 - Math.exp(-tau * 2.4)) + 2.5 * ease(seg(t, tH + 2, S(4)));
    P = v3(xP + 0.3 * Math.sin(tau * 0.5), y, zP0); D = nlerp(v3(0.3, -0.75, -0.5), v3(0.15, 0.6, -0.78), ease(seg(tau, 0.2, 2.4))).add(v3(0.04 * Math.sin(tau * 0.7), 0, 0)).normalize();
    st.fov = 75; st.under = true; st.flash = tau < 0.45 ? 1 - tau / 0.45 : 0; st.exp = 1.25; st.K = tau < 0.5 ? 2 : 1;
  } else if (t < S(5)) { // S4: surface beside the hull, stern passes, wake lifts you
    const tau = t - S(4), z = lerp(zP0, zP, ease(seg(t, S(4), tStern + 1.5)));
    const off = lerp(-0.6, 0.08, ease(seg(tau, 0, 0.6))) + 0.55 * Math.exp(-(((t - tStern - 1.3) / 0.9) ** 2)) + 0.03 * Math.sin(t * 2.1);
    P = v3(xP, wcam(xP, z, t, off), z);
    const hx = clamp(xP + 6, sx - 146, sx + 150), lk = t < tStern + 1 ? v3(hx, lerp(10, 6, seg(t, tStern - 2, tStern + 1)), 18) : v3(sx - 150, 10, 0);
    D = lk.sub(P).normalize(); if (t > tStern) D = nlerp(v3(hx, 6, 18).sub(P).normalize(), D, ease(seg(t, tStern, tStern + 2.5)));
    st.fov = 66; st.K = 2; st.split = 1; st.wet = lerp(1, 0.5, seg(tau, 0, 3)); st.rainLit = 0.45; st.sweep = sweepAt(t, S(5));
  } else if (t < S(6)) { // S5: telephoto on the party deck
    P = v3(xP, wcam(xP, zP, t, 0.3), zP); D = v3(sx - 10 + 4 * Math.sin(t * 0.2), 30, 0).sub(P).normalize();
    st.fov = lerp(30, 25, seg(t, S(5), S(6))); st.near = 6; st.wet = 0.25; st.exp = 1.1; st.sweep = Math.max(sweepAt(t, S(5)), sweepAt(t, S(6)));
  } else if (t < S(7)) { // S6: cold shock, then float on your back
    const tau = t - S(6), sk = 1 - ease(seg(t, K.float_ - 0.2, K.float_ + 1.5));
    const off = 0.07 + sk * (0.1 * Math.sin(tau * 5.3) + 0.06 * Math.sin(tau * 8.9 + 1)) + (1 - sk) * 0.12;
    P = v3(xP, wcam(xP, zP, t, off), zP);
    const yaw = lerp(3.49, 2.5 + 0.25 * Math.sin(tau * 1.9) + 0.12 * Math.sin(tau * 3.7), sk), pitch = lerp(1.12, 0.04 + 0.08 * Math.sin(tau * 2.6), sk) + 0.012 * Math.sin(tau * (sk > 0.5 ? 7 : 2.2));
    D = dirYP(yaw, pitch); st.roll = sk * 0.12 * Math.sin(tau * 2.2); st.fov = 70; st.K = sk > 0.3 ? 2 : 1; st.wet = 0.6 + 0.4 * (1 - sk); st.sweep = sweepAt(t, S(6));
  } else if (t < S(8)) { // S7: low between swells, the ship a cluster of lights
    P = v3(xP, wcam(xP, zP, t, 0.1), zP); D = v3(sx - 90, 22, 0).sub(P).normalize(); D.y += 0.02 * Math.sin(t * 0.8); D.normalize(); st.fov = 34; st.wet = 0.35; st.sweep = sweepAt(t, S(8));
  } else if (t < S(9)) { // S8: reverse high shot, just a head in the waves
    const u = ease(seg(t, S(8), S(9))), hp = v3(xP, Hh(xP, zP, wt(t)) + 0.04, zP), from = v3(0.85, 0, -0.5).normalize();
    P = hp.clone().add(from.multiplyScalar(lerp(70, 42, u))).add(v3(0, lerp(22, 13, u), 0)); D = hp.clone().sub(P).normalize();
    st.fov = lerp(20, 16.5, u); st.head = 1; st.refl = 0; st.exp = 1.25; st.wet = 0; st.sweep = Math.max(sweepAt(t, S(8)), sweepAt(t, S(9)));
  } else if (t < K.kick) { // S9 + S10: the light, the smoke, swim to it
    const u = e3(seg(t, S(10), K.kick)), pxz = Pp.clone().lerp(RG.clone().sub(dirR.clone().multiplyScalar(1.5)), u);
    const sw = t > S(10) ? 0.07 * Math.sin(t * 5) : 0.02 * Math.sin(t * 2);
    P = v3(pxz.x, wcam(pxz.x, pxz.z, t, 0.08 + sw), pxz.z); D = v3(t < S(10) ? M.x : RG.x, 0.5, t < S(10) ? M.z : RG.z).sub(P).normalize();
    st.fov = t < S(10) ? lerp(42, 34, seg(t, S(9), S(10))) : 56; st.K = t > S(10) ? 2 : 1; st.wet = t > S(10) ? 0.6 : 0.4; st.marker = 1; st.smoke = 1; st.sweep = sweepAt(t, S(9));
  } else if (t < S(12)) { // S11: grab the ring, arms through, knees up, stay still
    const ry = ringY(t), pA = RG.clone().sub(dirR.clone().multiplyScalar(1.5)), pB = RG.clone().sub(dirR.clone().multiplyScalar(0.55));
    const u1 = e3(seg(t, K.kick, K.arms)), u2 = e3(seg(t, K.arms + 0.3, K.arms + 1.1)), pxz = pA.clone().lerp(pB, u1).lerp(RG, u2);
    P = v3(pxz.x, lerp(wcam(pxz.x, pxz.z, t, 0.08), ry + 0.32, u2), pxz.z);
    const fwd = v3(1, -0.1, 0.15).normalize(), toRing = v3(RG.x, ry, RG.z).sub(P).normalize(), down = v3(0.35, -1.6, 0.1).normalize();
    D = nlerp(toRing, fwd, ease(seg(t, K.arms + 0.4, K.arms + 1.2))); const kd = ease(seg(t, K.knees - 0.1, K.knees + 0.4)) * (1 - ease(seg(t, K.knees + 1.3, K.knees + 1.9))); D = nlerp(D, down, kd);
    st.fov = 60; st.K = t < K.arms + 1.1 ? 2 : 1; st.wet = 0.45; st.hands = t > K.arms - 0.15 ? 'ring' : null; st.knees = 1; st.marker = 1; st.smoke = 1; st.ry = ry;
  } else if (t < S(13)) { // S12: far away, the ship turns, searchlight
    const ry = ringY(t); P = v3(RG.x, ry + 0.32, RG.z); D = v3(sx, 22, 0).sub(P).normalize(); st.fov = lerp(24, 21, seg(t, S(12), S(13))); st.beam = 1; st.marker = 1; st.smoke = 1; st.wet = 0.3; st.ry = ry;
  } else if (t < tLoop) { // S13: beam passes, pull up to the wide sober shot
    const u = e3(seg(t, S(13), tLoop)), ry = ringY(t), P0 = v3(RG.x, ry + 0.32, RG.z);
    P = P0.clone().lerp(P0.clone().add(v3(-38, 58, 30)), u); const tg = v3(sx, 22, 0).lerp(M.clone().add(v3(0, 0.5, 0)), ease(seg(t, S(13), S(13) + 2.6)));
    D = tg.sub(P).normalize(); st.fov = lerp(24, 46, ease(seg(t, S(13), S(13) + 2.2))); st.beam = 1 - seg(t, tLoop - 1.5, tLoop); st.marker = 1; st.smoke = 1; st.refl = u > 0.4 ? 0 : 1; st.exp = 1.15; st.wet = 0.2 * (1 - u); st.ry = ry;
  } else { // S14 + S15: a passenger points at the light; ease back to frame 0
    const tl = t - W0, u = e3(seg(t, S(15), W0));
    rail(tl, M14l.clone().add(v3(0, 0.5, 0)).lerp(railPose(tl).T, u));
    st.fov = lerp(52, 58, u); st.rainLit = 0.4; st.exp = lerp(1, 1.05, u); st.m14 = 1 - ease(seg(t, S(15), S(15) + 2.4));
    st.hands = t < S(15) + 0.8 ? 'point' : null; st.pointU = 1 - ease(seg(t, S(15), S(15) + 0.8)); st.railU = 1 - ease(seg(t, S(15) + 0.6, S(15) + 1.6)); st.flash = t < tLoop + 0.35 ? 0.9 * (1 - (t - tLoop) / 0.35) : 0;
  }
  st.P = P; st.D = D; st.sh = sh; return st;
}

// ---------- per-frame world update ----------
const _m = new THREE.Matrix4(), _o = new THREE.Object3D();
function world(t, st) {
  const w = wt(t);
  ship.g.position.set(st.sh.x, 0, 0); ship.g.rotation.y = st.sh.yaw; ship.g.updateMatrixWorld(true); ship.update(w);
  OU.uShipInv.value.copy(ship.g.matrixWorld).invert();
  U.uT.value = w; U.uCam.value.copy(st.P);
  // camera
  cam.fov = st.fov; cam.updateProjectionMatrix(); cam.position.copy(st.P); cam.up.set(0, 1, 0); cam.lookAt(st.P.clone().add(st.D)); if (st.roll) cam.rotateZ(st.roll); cam.updateMatrixWorld();
  RU.uLit.value = st.rainLit; RU.uNear.value = st.near;
  // bubbles from the impact
  const bt = t - tH; bub.visible = bt > 0 && bt < 6.5;
  if (bub.visible) bseed.forEach((s, i) => { const a = bt - s[4] * 0.25; const r = 0.3 + s[0] * 1.6, an = s[1] * 6.28, d0 = -0.4 - s[2] * 2.8, sz = 0.006 + s[3] * s[3] * 0.035;
    const up = Math.max(0, a) * (0.35 + s[3] * 1.1); _o.position.set(xP + Math.cos(an) * r * (1 + a * 0.2) + 0.08 * Math.sin(a * 6 + i), Math.min(-0.05, d0 + up), zP0 + Math.sin(an) * r + 0.08 * Math.cos(a * 5 + i)); _o.scale.setScalar(a > 0 ? sz : 0.0001); _o.updateMatrix(); bub.setMatrixAt(i, _o.matrix); });
  bub.instanceMatrix.needsUpdate = true;
  // god rays from the ship's lit side (underwater shots)
  rays.forEach((m, i) => { m.position.set(xP - 6 + i * 3.1, 0.2, 18.6 + (i % 2) * 1.2); m.rotation.set(0.25, 0, 0.12 * (i - 2.5)); });
  // ring, marker, smoke
  const ry = Hh(RG.x, RG.z, w) + 0.03, sx = (Hh(RG.x + 0.6, RG.z, w) - Hh(RG.x - 0.6, RG.z, w)) / 1.2, sz = (Hh(RG.x, RG.z + 0.6, w) - Hh(RG.x, RG.z - 0.6, w)) / 1.2;
  ring.visible = t > S(9) - 0.5 && t < tLoop; ring.position.set(RG.x, ry, RG.z); ring.rotation.set(sz * 0.8, 0.4, -sx * 0.8);
  let mk = null, sm = null;
  if (st.marker || st.smoke) { mk = v3(M.x, Hh(M.x, M.z, w) + 0.05, M.z); sm = { E: mk, t0: K.smoke - 0.2, a: 1 }; }
  if (st.m14 > 0) { const p = v3(M14l.x + st.sh.x, 0, M14l.z); mk = v3(p.x, Hh(p.x, p.z, w) + 0.05, p.z); sm = { E: mk, t0: t - 30, a: st.m14 }; }
  const on = mk && t > K.light - 0.3, blink = on && ((t - K.light + 0.3) * 0.95) % 1 < 0.22 ? 1 : 0;
  marker.visible = !!mk && on; if (mk) marker.position.copy(mk);
  bulbMat.color.setScalar(blink ? 9 : 0.3); glow.visible = !!blink; if (mk) { glow.position.copy(mk).add(v3(0, 0.4, 0)); glow.quaternion.copy(cam.quaternion); const d = cam.position.distanceTo(glow.position); glow.scale.setScalar(Math.max(0.6, d * 0.025)); }
  SU.uLight.value.copy(mk || v3(0, -999, 0)).add(v3(0, 0.4, 0)); SU.uBlink.value = blink * (sm ? sm.a : 0);
  smoke.visible = !!sm && t > (sm ? sm.t0 : 1e9);
  if (smoke.visible) { const life = 9, wind = v3(-0.75, 0, 0.62).normalize(); for (let i = 0; i < SN; i++) { const age = ((t - sm.t0) - i * life / SN), a = ((age % life) + life) % life;
      const ok = age > 0, p = sm.E.clone().add(wind.clone().multiplyScalar(a * 1.5)).add(v3(0.3 * Math.sin(a * 1.3 + i), 0.25 + a * 0.5 + a * a * 0.03, 0.3 * Math.cos(a * 1.1 + i * 0.7)));
      sP.setXYZW(i, p.x, p.y, p.z, 0.5 + a * 0.9); sL.setXY(i, ok ? smoothstep01(a / 0.5) * (1 - a / life) * 0.85 * sm.a : 0, (i * 0.137) % 1); }
    sP.needsUpdate = sL.needsUpdate = true; }
  // head (reverse shot), knees, hands
  head.visible = !!st.head; if (st.head) head.position.set(xP, Hh(xP, zP, w) + 0.04, zP);
  knees.visible = !!st.knees && t > K.knees - 0.3; if (knees.visible) { knees.position.set(st.P.x + 0.22, st.P.y - 0.85, st.P.z + 0.03); knees.lookAt(st.P.x + 2, st.P.y - 0.85, st.P.z); knees.rotateY(-Math.PI / 2); }
  hands.forEach(h => h.G.visible = false);
  const right = v3(0, 0, 0).crossVectors(st.D, v3(0, 1, 0)).normalize();
  if (st.hands === 'rail') { const u = (st.handsU || 0) + (st.railU || 0); [[-0.02, 18.62, 0.32, 18.28], [-0.48, 18.68, 0.12, 19.0]].forEach((q, i) => { const g = toWorld(v3(Lf + q[0], RY + 0.04, q[1]), st), e = toWorld(v3(Lf + q[2], RY - 0.3, q[3]), st); g.y -= u * 0.5; e.y -= u * 0.5; poseHand(hands[i], g, e); }); }
  if (st.hands === 'point') { const u = st.pointU ?? 1, g = st.P.clone().add(st.D.clone().multiplyScalar(0.55 * u + 0.1)).add(right.clone().multiplyScalar(0.12)).add(v3(0, -0.2 - 0.3 * (1 - u), 0)), e = st.P.clone().add(right.clone().multiplyScalar(0.28)).add(v3(0, -0.45, 0)); poseHand(hands[1], g, e, true); }
  if (st.hands === 'ring') { const u = ease(seg(t, K.arms - 0.15, K.arms + 0.35)); const rp = perp.clone(); [-1, 1].forEach((s, i) => { const tgt = v3(RG.x, st.ry + 0.06, RG.z).add(rp.clone().multiplyScalar(s * 0.33)).sub(dirR.clone().multiplyScalar(0.12)); const st0 = st.P.clone().add(v3(0, -0.6, 0)).add(rp.clone().multiplyScalar(s * 0.2)); const g = st0.lerp(tgt, u), e = st.P.clone().add(rp.clone().multiplyScalar(s * 0.24)).add(v3(0, -0.42, 0)).sub(dirR.clone().multiplyScalar(0.12)); poseHand(hands[i], g, e, false, 0.6 + 0.4 * u); }); }
  // searchlight
  beam.visible = false; OU.uSOn.value = 0;
  if (st.beam > 0) { const o = v3(112, 47, 22).applyMatrix4(ship.g.matrixWorld), sw = lerp(-170, 70, ease(seg(t, S(12), tLoop))), tg = v3(xP + sw, 0, zP + 10 + 0.15 * sw);
    const d = tg.clone().sub(o), len = d.length(); d.normalize(); beam.position.copy(o); beam.scale.set(1, len * 1.15, 1); beam.quaternion.setFromUnitVectors(v3(0, -1, 0), d); beam.material.uniforms.uK.value = 0.025 * st.beam;
    OU.uSP.value.copy(o); OU.uSD.value.copy(d); OU.uSCos.value = Math.cos(Math.atan(12 / len)); OU.uSOn.value = 0.35 * st.beam; }
}
const smoothstep01 = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const toWorld = (p, st) => v3(p.x + st.sh.x, p.y, p.z);

// ---------- post ----------
const fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), fsScene = new THREE.Scene(), fsQ = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); fsScene.add(fsQ);
const VSH = `varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const mk = (fs, u) => new THREE.ShaderMaterial({ uniforms: u, vertexShader: VSH, fragmentShader: fs, depthTest: false, depthWrite: false });
const pass = (mat, target) => { fsQ.material = mat; R.setRenderTarget(target); R.render(fsScene, fsCam); };
const HASH = `float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}`;
const copyM = mk(`uniform sampler2D t;uniform float k;varying vec2 vUv;void main(){gl_FragColor=vec4(texture(t,vUv).rgb*k,1.);}`, { t: { value: null }, k: { value: 1 } });
const compM = mk(HASH + `uniform sampler2D tA,tB;uniform float uSplit,uLine,uTilt,uT,uWet,uSweep,uFlash,uUnder,uAsp;varying vec2 vUv;
  vec2 drops(vec2 uv){vec2 o=vec2(0.);for(int l=0;l<2;l++){vec2 sc=l==0?vec2(6.,6.*uAsp):vec2(13.,13.*uAsp);vec2 g=uv*sc,id=floor(g),f=fract(g)-.5;float h=hs(id+float(l)*17.),life=fract(uT*.22+h*3.);
    vec2 c=(vec2(hs(id+3.1),hs(id+5.3))-.5)*.5;c.y-=life*.3*step(.75,h);float r=(.1+.2*hs(id+9.))*(l==0?1.:.75),d=length(f-c);
    float m=smoothstep(r,r*.5,d)*step(h,uWet*.35)*(1.-smoothstep(.8,1.,life));o+=(f-c)*m*.9/sc;}return o;}
  vec3 grade(vec3 c){return c*vec3(.45,.85,1.)+vec3(0.,.004,.005);}
  void main(){vec2 dr=drops(vUv);vec2 uv=vUv+dr*.9;
    float line=uLine+uTilt*(uv.x-.5)+.006*sin(uv.x*7.3+uT*2.1)+.004*sin(uv.x*17.9-uT*3.3+1.)+.002*sin(uv.x*41.-uT*5.7);
    bool below=uSplit>.5&&uv.y<line;float sw=uSweep*1.4-.2+.03*sin(uv.x*13.+uT*9.);bool swb=uSweep>=0.&&uv.y<sw&&uv.y>sw-.5;
    vec2 wob=vec2(sin(uv.y*40.+uT*6.),cos(uv.x*35.+uT*5.))*.005;vec3 c;
    if(below)c=grade(texture(tB,uv+wob).rgb);else if(swb)c=grade(texture(tA,uv+wob*2.).rgb)*.7;else c=texture(tA,uv).rgb;
    if(uUnder>.5)c=grade(c);
    if(uSplit>.5){float dl=uv.y-line;c=mix(c,c*.25,smoothstep(.014,0.,abs(dl))*.7);c+=vec3(.3,.35,.37)*smoothstep(.004,0.,abs(dl-.005))*.15;}
    c+=vec3(.012,.014,.016)*smoothstep(.0,.004,length(dr))*uWet;
    c=mix(c,vec3(4.),uFlash);gl_FragColor=vec4(c,1.);}`,
  { tA: { value: null }, tB: { value: null }, uSplit: { value: 0 }, uLine: { value: 0.5 }, uTilt: { value: 0 }, uT: { value: 0 }, uWet: { value: 0 }, uSweep: { value: -1 }, uFlash: { value: 0 }, uUnder: { value: 0 }, uAsp: { value: H / W } });
const brightM = mk(`uniform sampler2D t;varying vec2 vUv;void main(){vec3 c=texture(t,vUv).rgb;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.8,2.4,l),1.);}`, { t: { value: null } });
const blurM = mk(`uniform sampler2D t;uniform vec2 d;varying vec2 vUv;void main(){vec3 c=texture(t,vUv).rgb*.227;
  c+=(texture(t,vUv+d*1.385).rgb+texture(t,vUv-d*1.385).rgb)*.316;c+=(texture(t,vUv+d*3.23).rgb+texture(t,vUv-d*3.23).rgb)*.07;gl_FragColor=vec4(c,1.);}`, { t: { value: null }, d: { value: new THREE.Vector2() } });
const streakM = mk(`uniform sampler2D t;uniform float s;varying vec2 vUv;void main(){vec3 c=vec3(0.);for(int i=-7;i<=7;i++){float w=exp(-abs(float(i))*.32);c+=texture(t,vUv+vec2(float(i)*s,0.)).rgb*w;}gl_FragColor=vec4(c*.16,1.);}`, { t: { value: null }, s: { value: 0 } });
const finalM = mk(HASH + `uniform sampler2D tC,tB1,tB2,tS;uniform float uT,uExp;uniform vec2 uRes;varying vec2 vUv;
  vec3 cx(vec3 x){vec3 x2=x*x,x4=x2*x2;return 15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232;}
  vec3 agx(vec3 v){mat3 m=mat3(.842479,.0423282,.0423757,.0784336,.878469,.0784336,.0792237,.0791661,.879143);v=m*v;v=clamp(log2(max(v,1e-10)),-12.47393,4.026069);v=(v+12.47393)/16.5;v=cx(v);
    mat3 mi=mat3(1.196879,-.0528969,-.0529716,-.0980209,1.151903,-.0980435,-.0990297,-.0989612,1.151074);return pow(max(mi*v,0.),vec3(2.2));}
  void main(){vec2 uv=vUv,cc=uv-.5;float r2=dot(cc,cc);vec2 ca=cc*r2*.012;
    vec3 c=vec3(texture(tC,uv+ca).r,texture(tC,uv).g,texture(tC,uv-ca).b);
    c+=texture(tB1,uv).rgb*.3+texture(tB2,uv).rgb*.45+texture(tS,uv).rgb*vec3(.45,.6,1.)*.3;
    c*=uExp*(1.-.55*smoothstep(.06,.42,r2*1.4));
    c=pow(agx(c),vec3(1./2.2));vec2 px=uv*uRes;c+=(hs(px*.71+fract(uT*13.1))-.5)*.035+(hs(px+3.7)-.5)/255.;gl_FragColor=vec4(c,1.);}`,
  { tC: { value: compRT.texture }, tB1: { value: b1[0].texture }, tB2: { value: b2[0].texture }, tS: { value: st2[0].texture }, uT: { value: 0 }, uExp: { value: 1 }, uRes: { value: new THREE.Vector2(W, H) } });

const RM = new THREE.Matrix4(), BIAS = new THREE.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1), CLIP = [new THREE.Plane(v3(0, 1, 0), 0)];
function renderScene(target, under) {
  scene.fog = under ? fogU : fogA; U.uFogCol.value.copy(scene.fog.color); U.uFogDen.value = scene.fog.density; U.uUnder.value = under ? 1 : 0;
  scene.background = under ? new THREE.Color(0x01090b) : null; sky.visible = !under; coast.visible = !under; rain.visible = !under; rays.forEach(r => r.visible = under);
  if (!under && OU.uReflOn.value > 0.5) { // planar reflection (half-res-ish), clipped at the sea plane
    rcam.copy(cam); rcam.position.y = -cam.position.y; const d = new THREE.Vector3(); cam.getWorldDirection(d); d.y = -d.y; const up = v3(0, 1, 0).applyQuaternion(cam.quaternion); up.y = -up.y;
    rcam.up.copy(up); rcam.lookAt(rcam.position.clone().add(d)); rcam.updateMatrixWorld(); rcam.projectionMatrix.copy(cam.projectionMatrix);
    OU.uRM.value.copy(BIAS).multiply(rcam.projectionMatrix).multiply(rcam.matrixWorldInverse);
    ocean.visible = false; rain.visible = false; R.clippingPlanes = CLIP; R.setRenderTarget(reflRT); R.render(scene, rcam); R.clippingPlanes = []; ocean.visible = true; rain.visible = true;
  }
  R.setRenderTarget(target); R.render(scene, cam);
}
window.renderFrame = n => {
  const t = Math.min(n, N - 1) / FPS, st = shot(t);
  const hW = Hh(st.P.x, st.P.z, wt(t)), dz = st.P.y - hW, split = !!st.split && Math.abs(dz) < 0.07 && !st.under, under = st.under || dz < -0.07;
  const Kf = split ? 1 : Math.min(KMAX, st.K);
  OU.uReflOn.value = Q.get('norefl') ? 0 : st.refl; if (Q.get('dbg')) ocean.material.uniforms.uDbg = { value: 1 }; RU.uVel.value.set(0, 0, 0);
  for (let k = 0; k < Kf; k++) {
    const tt = Kf > 1 ? t + ((k + 0.5) / Kf - 0.5) * 0.5 / FPS : t, s2 = Kf > 1 ? shot(tt) : st;
    if (Kf > 1) { const s0 = shot(tt - 0.004); RU.uVel.value.copy(s2.P).sub(s0.P).multiplyScalar(250); }
    world(tt, s2);
    if (split) { const P0 = cam.position.clone(); cam.position.y = hW + 0.03; cam.updateMatrixWorld(); renderScene(sceneRT, false); cam.position.y = hW - 0.03; cam.updateMatrixWorld(); renderScene(underRT, true); cam.position.copy(P0); }
    else renderScene(sceneRT, under);
    if (Kf > 1) { copyM.uniforms.t.value = sceneRT.texture; copyM.uniforms.k.value = 1 / Kf; copyM.blending = k ? THREE.AdditiveBlending : THREE.NoBlending; copyM.transparent = k > 0; pass(copyM, accRT); }
  }
  const src = Kf > 1 ? accRT : sceneRT;
  Object.assign(compM.uniforms, {}); const cu = compM.uniforms;
  cu.tA.value = src.texture; cu.tB.value = underRT.texture; cu.uSplit.value = split ? 1 : 0; cu.uLine.value = clamp(0.5 - dz / 0.14, 0.02, 0.98); cu.uTilt.value = -st.roll * 0.4;
  cu.uT.value = wt(t); cu.uWet.value = under ? 0 : st.wet; cu.uSweep.value = st.sweep; cu.uFlash.value = st.flash; cu.uUnder.value = under && !split ? 1 : 0;
  pass(compM, compRT);
  brightM.uniforms.t.value = compRT.texture; pass(brightM, b1[0]);
  const bl = (rts, w, h) => { blurM.uniforms.t.value = rts[0].texture; blurM.uniforms.d.value.set(1 / w, 0); pass(blurM, rts[1]); blurM.uniforms.t.value = rts[1].texture; blurM.uniforms.d.value.set(0, 1 / h); pass(blurM, rts[0]); };
  bl(b1, SW >> 2, SH >> 2); copyM.uniforms.t.value = b1[0].texture; copyM.uniforms.k.value = 1; copyM.blending = THREE.NoBlending; copyM.transparent = false; pass(copyM, b2[0]); bl(b2, SW >> 3, SH >> 3); bl(b2, SW >> 3, SH >> 3);
  streakM.uniforms.t.value = b2[0].texture; streakM.uniforms.s.value = 2.5 / (SW >> 3); pass(streakM, st2[1]); streakM.uniforms.t.value = st2[1].texture; streakM.uniforms.s.value = 7 / (SW >> 3); pass(streakM, st2[0]);
  finalM.uniforms.uT.value = wt(t); finalM.uniforms.uExp.value = st.exp; pass(finalM, null);
  return true;
};
window.META = { N, FPS, T: C.T };
window.ready = true;
