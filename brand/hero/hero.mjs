import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

// ---------- utilities ----------
const rng = (s) => () => { s |= 0; s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const rand = rng(7);
function canvasTex(w, h, draw, repeat = 1, srgb = false) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat); t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; }
const brushed = canvasTex(1024, 1024, (g, w, h) => { g.fillStyle = '#7a7a7a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 5200; i++) { const y = rand() * h, a = 0.04 + rand() * 0.12; g.strokeStyle = rand() > .5 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a})`; g.lineWidth = 0.6 + rand() * 1.1; g.beginPath(); g.moveTo(rand() * w * .4, y); g.lineTo(w * (.5 + rand() * .5), y + (rand() - .5) * 2); g.stroke(); } }, 1);
const fine = canvasTex(512, 512, (g, w, h) => { const d = g.createImageData(w, h); for (let i = 0; i < d.data.length; i += 4) { const v = 118 + rand() * 40; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); }, 3);

function roundedRect(w, h, r, chamferTL = 0) { // shape in XY, optional chamfered top-left corner
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
  if (chamferTL) { s.lineTo(x + chamferTL, y + h); s.lineTo(x, y + h - chamferTL); } else { s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false); }
  s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false); return s;
}
function extrude(shape, depth, bevel = 0.12) { const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3, curveSegments: 10 }); g.rotateX(-Math.PI / 2); return g; } // XY shape -> XZ plane, depth up +Y

// ---------- the scene ----------
export async function render(opt) {
  const o = Object.assign({ w: 960, h: 600, theme: 'dark', az: -38, el: 23, dist: 205, fov: 20, lookX: 4, lookY: 4, lookZ: 0, hover: 10, aperture: 0.00022, maxblur: 0.011, key: 1.3, rim: 3.2, env: 1.0, ihsRough: 0.4, sweep: 2.5, sweep2: 1.5, roll: 0.16, stripH: 20, over: 0.5, envBase: 0x2e2e2e, exposure: 1.0, grain: 0.012, vig: 0.3, ao: true, dof: true, seed: 1, shift: 0 }, opt);
  const dark = o.theme === 'dark';
  const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setSize(o.w, o.h); renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = o.exposure;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.VSMShadowMap;
  document.body.appendChild(renderer.domElement);
  const scene = new THREE.Scene(); scene.background = new THREE.Color(dark ? 0x000000 : 0xffffff);
  if (dark) scene.fog = new THREE.Fog(0x000000, 260, 560);

  // camera
  const az = THREE.MathUtils.degToRad(o.az), el = THREE.MathUtils.degToRad(o.el);
  const cam = new THREE.PerspectiveCamera(o.fov, o.w / o.h, 30, 700);
  const target = new THREE.Vector3(o.lookX, o.lookY, o.lookZ);
  cam.position.set(Math.sin(az) * Math.cos(el) * o.dist, Math.sin(el) * o.dist + o.lookY, Math.cos(az) * Math.cos(el) * o.dist).add(new THREE.Vector3(o.lookX, 0, o.lookZ));
  cam.lookAt(target); cam.updateMatrixWorld();
  if (o.shift) { cam.setViewOffset(o.w, o.h, o.shift * o.w, 0, o.w, o.h); } // shift subject sideways inside the frame

  // environment: soft boxes (HDR emissive panels), positioned relative to the camera's viewing direction F
  const F = new THREE.Vector3(-Math.sin(az), 0, -Math.cos(az)).normalize(), Rt = new THREE.Vector3().crossVectors(F, new THREE.Vector3(0, 1, 0)).normalize();
  const envScene = new THREE.Scene(); envScene.background = new THREE.Color(dark ? o.envBase : 0x9a9a9a);
  const panel = (w, h, pos, intensity, grad) => { const tex = grad ? canvasTex(4, 256, (g, W, H) => { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#303030'); gr.addColorStop(1, '#ffffff'); g.fillStyle = gr; g.fillRect(0, 0, W, H); }) : null;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 1, 1).multiplyScalar(intensity), map: tex, side: THREE.DoubleSide, toneMapped: false })); m.position.copy(pos); m.lookAt(0, 0, 0); envScene.add(m); return m; };
  const P = (f, r, y) => new THREE.Vector3().addScaledVector(F, f).addScaledVector(Rt, r).add(new THREE.Vector3(0, y, 0));
  const strip = (w, h, pos, intensity, roll = 0) => { const tex = canvasTex(4, 256, (g, W, H) => { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#000'); gr.addColorStop(.5, '#fff'); gr.addColorStop(1, '#000'); g.fillStyle = gr; g.fillRect(0, 0, W, H); });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 1, 1).multiplyScalar(intensity), map: tex, side: THREE.DoubleSide, toneMapped: false })); m.position.copy(pos); m.lookAt(0, 0, 0); m.rotateZ(roll); envScene.add(m); return m; };
  if (dark) { strip(230, o.stripH, P(150, 10, 56), o.sweep, o.roll); strip(260, 16, P(120, -14, 92), o.sweep2, -0.1); panel(9, 120, P(10, -112, 30), 12); panel(7, 110, P(40, 118, 20), 5); panel(160, 90, P(-20, 0, 130), o.over); }
  else { strip(260, 70, P(150, 0, 85), 2.6, 0.12); panel(40, 150, P(0, -130, 40), 1.6); panel(40, 150, P(0, 130, 40), 1.2); panel(240, 120, P(-30, 0, 120), 1.0); }
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(envScene, 0.02).texture; scene.environmentIntensity = o.env;

  // lights
  const key = new THREE.DirectionalLight(0xffffff, o.key); key.position.copy(P(60, -80, 95)); key.target.position.set(0, 4, 0); key.castShadow = true;
  Object.assign(key.shadow.camera, { left: -48, right: 48, top: 48, bottom: -48, near: 10, far: 320 }); key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.04; key.shadow.radius = 7; key.shadow.blurSamples = 20;
  scene.add(key, key.target);
  const rim = new THREE.DirectionalLight(0xffffff, o.rim); rim.position.copy(P(5, 140, 50)); scene.add(rim);

  // ---------- materials ----------
  const mFrame = new THREE.MeshPhysicalMaterial({ color: dark ? 0x0b0c0d : 0x101112, roughness: 0.36, metalness: 0.25, clearcoat: 0.5, clearcoatRoughness: 0.32, roughnessMap: fine });
    const mIhs = new THREE.MeshPhysicalMaterial({ color: 0xdadde0, metalness: 1, roughness: o.ihsRough, roughnessMap: brushed, anisotropy: 0.7, anisotropyRotation: 0.0, clearcoat: 0 });
  const mIhsEdge = new THREE.MeshStandardMaterial({ color: 0xf1f2f3, metalness: 1, roughness: 0.18 });
  const mSub = new THREE.MeshPhysicalMaterial({ color: dark ? 0x17191b : 0x1b1d1f, roughness: 0.62, metalness: 0.0, roughnessMap: fine, bumpMap: fine, bumpScale: 0.35, clearcoat: 0.12 });
  const mPin = new THREE.MeshStandardMaterial({ color: 0xeceef0, metalness: 1, roughness: 0.2 });
  const mCap = new THREE.MeshStandardMaterial({ color: dark ? 0x3a3b3d : 0x4a4b4d, roughness: 0.55, metalness: 0.2 });
  const mCapEnd = new THREE.MeshStandardMaterial({ color: 0xd8dadd, metalness: 1, roughness: 0.28 });
  const mMark = new THREE.MeshStandardMaterial({ color: 0xf2f3f4, metalness: 0.1, roughness: 0.4, emissive: 0xffffff, emissiveIntensity: 0.32 });
  const add = (geo, mat, y = 0, shadow = true) => { const m = new THREE.Mesh(geo, mat); m.position.y = y; m.castShadow = shadow; m.receiveShadow = true; scene.add(m); return m; };

  // PCB plane: near-black, no specular, only receives shadow
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), new THREE.MeshPhysicalMaterial({ color: dark ? 0x020202 : 0xeeeff0, roughness: 1, specularIntensity: 0 })); floor.rotation.x = -Math.PI / 2; floor.position.y = -3.05; floor.receiveShadow = true; scene.add(floor);
  const outline = (pts) => { const s = new THREE.Shape(); pts.forEach(([x, z], i) => (i ? s.lineTo(x, -z) : s.moveTo(x, -z))); s.closePath(); return s; };
  const K1 = 8, K2 = -7, KW = 2.4, KD = 2.3, ND = 1.3; // key positions shared by socket keys and CPU notches (z of the side key, x of the front key)
  // socket frame 62x62 with a chamfered pin-1 corner at (-x,+z); pocket 44x44 with two keys
  const S = 62, q = 22, hs = S / 2, ch = 8;
  const frame2 = outline([[-hs + ch, hs], [hs, hs], [hs, -hs], [-hs, -hs], [-hs, hs - ch]]);
  frame2.holes.push(outline([[-q, -q], [q, -q], [q, q], [K2 + KW / 2, q], [K2 + KW / 2, q - KD], [K2 - KW / 2, q - KD], [K2 - KW / 2, q], [-q, q], [-q, K1 + KW / 2], [-q + KD, K1 + KW / 2], [-q + KD, K1 - KW / 2], [-q, K1 - KW / 2]]));
  const FH = 3.0; add(extrude(frame2, FH, 0.34), mFrame, -FH);
  const pf = new THREE.Mesh(new THREE.PlaneGeometry(44, 44), new THREE.MeshStandardMaterial({ color: 0x040404, roughness: 0.8 })); pf.rotation.x = -Math.PI / 2; pf.position.y = -2.4; pf.receiveShadow = true; scene.add(pf);
  const pins = []; const pitch = 0.96, n = 40;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const x = (i - (n - 1) / 2) * pitch, z = (j - (n - 1) / 2) * pitch; const cx = Math.abs(x), cz = Math.abs(z);
    if (cx < 5.4 && cz < 4.4) continue; if (cx < 1.2 && cz > 8) continue; if (cz < 1.2 && cx > 9) continue; if (cx > 14.4 && cz > 14.4) continue;
    if (Math.abs(x - K2) < KW / 2 + 2.2 && z > q - KD - 3.4) continue; if (x < -q + KD + 3 && Math.abs(z - K1) < KW / 2 + 2.2) continue; pins.push([x, z]); }
  const pinGeo = new THREE.CylinderGeometry(0.07, 0.19, 1.15, 10); const im = new THREE.InstancedMesh(pinGeo, mPin, pins.length); const M = new THREE.Matrix4();
  pins.forEach(([x, z], i) => { M.makeTranslation(x, -2.4 + 0.575, z); im.setMatrixAt(i, M); }); im.castShadow = true; im.receiveShadow = true; scene.add(im);
  // pin-1 triangle: apex points at the chamfered corner (-x,+z); built flat in XZ at (cx,cz)
  const triAt = (cx, cz, s) => { const d = new THREE.Vector2(-1, 1).normalize(), p = new THREE.Vector2(-d.y, d.x); const A = [cx + d.x * 1.2 * s, cz + d.y * 1.2 * s], B = [cx - d.x * 0.7 * s + p.x * 1.05 * s, cz - d.y * 0.7 * s + p.y * 1.05 * s], C = [cx - d.x * 0.7 * s - p.x * 1.05 * s, cz - d.y * 0.7 * s - p.y * 1.05 * s];
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([...A, ...B, ...C].reduce((a, v, i) => (i % 2 === 0 ? a.push(v, 0, 0) : (a[a.length - 1] = v, 0), a), []).length ? [A[0], 0, A[1], B[0], 0, B[1], C[0], 0, C[1]] : [], 3)); g.computeVertexNormals(); return g; };
  const trig1 = triAt(-hs + ch / 2 + 3.4, hs - ch / 2 - 3.4, 1.9); const t1 = new THREE.Mesh(trig1, mMark); t1.material = mMark.clone(); t1.material.side = THREE.DoubleSide; t1.position.y = 0.21; t1.receiveShadow = true; scene.add(t1);

  // CPU package hovering above the socket: substrate 42x42 with chamfer + two notches that match the socket keys
  const cpu = new THREE.Group(); cpu.position.y = o.hover; scene.add(cpu);
  const sq = 21, ST = 1.15, c = 4.2;
  const sub = outline([[-sq + c, sq], [K2 - KW / 2 - 0.1, sq], [K2 - KW / 2 - 0.1, sq - ND], [K2 + KW / 2 + 0.1, sq - ND], [K2 + KW / 2 + 0.1, sq], [sq, sq], [sq, -sq], [-sq, -sq], [-sq, K1 - KW / 2 - 0.1], [-sq + ND, K1 - KW / 2 - 0.1], [-sq + ND, K1 + KW / 2 + 0.1], [-sq, K1 + KW / 2 + 0.1], [-sq, sq - c]]);
  const subM = new THREE.Mesh(extrude(sub, ST, 0.1), mSub); subM.castShadow = subM.receiveShadow = true; cpu.add(subM);
  const flange = new THREE.Mesh(extrude(roundedRect(32, 30, 1.4), 0.55, 0.1), mIhs); flange.position.y = ST; flange.castShadow = flange.receiveShadow = true; cpu.add(flange);
  const top = new THREE.Mesh(extrude(roundedRect(27.5, 25.5, 1.8), 1.9, 0.35), mIhs); top.position.y = ST + 0.55; top.castShadow = top.receiveShadow = true; cpu.add(top);
  const capsA = [], size = [1.0, 0.5, 0.52];
  [['T', 2.7], ['B', 2.7], ['L', 2.7], ['R', 2.7], ['T', 4.5], ['B', 4.5], ['L', 4.4], ['R', 4.4]].forEach(([side, off]) => { const horiz = side === 'T' || side === 'B'; const span = horiz ? 33 : 31; for (let t = -span / 2; t <= span / 2; t += 1.55) { if (rand() < 0.1) continue; const sg = (side === 'T' || side === 'R') ? 1 : -1; const x = horiz ? t : sg * (16 + off), z = horiz ? sg * (15 + off) : t; if (Math.abs(x) > sq - 1.1 || Math.abs(z) > sq - 1.1) continue; if (x < -sq + 6.5 && z > sq - 6.5) continue; if (Math.abs(x - K2) < 2 && z > sq - 3.5) continue; if (x < -sq + 3.5 && Math.abs(z - K1) < 2) continue; capsA.push([x, z, horiz ? 0 : Math.PI / 2]); } });
  const bodyG = new THREE.BoxGeometry(size[0] * 0.62, size[1], size[2]), endG = new THREE.BoxGeometry(size[0] * 0.19, size[1] * 1.04, size[2] * 1.02);
  const bodies = new THREE.InstancedMesh(bodyG, mCap, capsA.length), ends = new THREE.InstancedMesh(endG, mCapEnd, capsA.length * 2); const E = new THREE.Object3D(); let ei = 0;
  capsA.forEach(([x, z, r], i) => { E.position.set(x, ST + size[1] / 2, z); E.rotation.set(0, r, 0); E.updateMatrix(); bodies.setMatrixAt(i, E.matrix);
    for (const sgn of [-1, 1]) { const off = sgn * size[0] * 0.405; E.position.set(x + Math.cos(r) * off, ST + size[1] / 2, z - Math.sin(r) * off); E.updateMatrix(); ends.setMatrixAt(ei++, E.matrix); } });
  bodies.castShadow = ends.castShadow = true; bodies.receiveShadow = ends.receiveShadow = true; cpu.add(bodies, ends);
  const t2 = new THREE.Mesh(triAt(-sq + c / 2 + 2.3, sq - c / 2 - 2.3, 1.45), mMark.clone()); t2.material.side = THREE.DoubleSide; t2.position.y = ST + 0.04; cpu.add(t2);

  // ---------- post ----------
  const rt = new THREE.WebGLRenderTarget(o.w, o.h, { type: THREE.HalfFloatType, samples: 4 });
  const comp = new EffectComposer(renderer, rt); comp.setSize(o.w, o.h);
  comp.addPass(new RenderPass(scene, cam));
  if (o.ao) { const g = new GTAOPass(scene, cam, o.w, o.h); g.output = GTAOPass.OUTPUT.Default; g.updateGtaoMaterial({ radius: 3.2, distanceExponent: 1.6, thickness: 1.2, scale: 1.1, samples: 16, distanceFallOff: 1, screenSpaceRadius: false }); g.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 16 }); g.blendIntensity = dark ? 0.85 : 0.7; comp.addPass(g); }
  if (o.dof) { const focus = cam.position.distanceTo(new THREE.Vector3(-21 + 2, o.hover + 2.2, 21 - 2)); const b = new BokehPass(scene, cam, { focus, aperture: o.aperture, maxblur: o.maxblur }); comp.addPass(b); }
  comp.addPass(new OutputPass());
  const finish = new ShaderPass({ uniforms: { tDiffuse: { value: null }, uBg: { value: new THREE.Vector3(...(dark ? [8, 9, 10] : [244, 245, 246]).map((v) => v / 255)) }, uInk: { value: new THREE.Vector3(...(dark ? [243, 244, 245] : [10, 11, 12]).map((v) => v / 255)) }, uGrain: { value: o.grain }, uVig: { value: o.vig }, uSeed: { value: o.seed }, uRes: { value: new THREE.Vector2(o.w, o.h) }, uDark: { value: dark ? 1 : 0 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `uniform sampler2D tDiffuse; uniform vec3 uBg, uInk; uniform float uGrain, uVig, uSeed, uDark; uniform vec2 uRes; varying vec2 vUv;
    float h(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
    void main(){ vec3 c = texture2D(tDiffuse, vUv).rgb; float g = dot(c, vec3(.2126,.7152,.0722));
      vec2 d = (vUv-.5)*vec2(uRes.x/uRes.y,1.); float v = smoothstep(1.05,.2,length(d)); g = mix(g, g*v, uVig*uDark) ;
      g = clamp(g,0.,1.); g = mix(g, g*g*(3.-2.*g), .45);
      float n = (h(gl_FragCoord.xy+uSeed)+h(gl_FragCoord.xy*1.7+uSeed*3.1)-1.); g += n*uGrain;
      vec3 col = uDark>.5 ? mix(uBg, uInk, clamp(g,0.,1.)) : mix(uInk, uBg, clamp(g,0.,1.)); gl_FragColor = vec4(col,1.); }` });
  comp.addPass(finish);
  comp.render();
  // projected anchor points (for annotation overlays), in 0..1 of the frame
  const proj = (v) => { const p = v.clone().project(cam); return [(p.x + 1) / 2, (1 - p.y) / 2]; };
  const anchors = { cpuNotch: proj(new THREE.Vector3(-7, o.hover + ST * 0.5, 21)), socketKey: proj(new THREE.Vector3(-7, -0.3, 20)), ihsTop: proj(new THREE.Vector3(8, o.hover + ST + 2.5, 0)), pin1: proj(new THREE.Vector3(-sq + 1.5, o.hover + ST + 0.1, sq - 1.5)), socketMark: proj(new THREE.Vector3(-S / 2 + 12, 0.2, S / 2 - 4)), cpuCentre: proj(new THREE.Vector3(0, o.hover + ST + 2.5, 0)) };
  const url = renderer.domElement.toDataURL('image/png'); renderer.dispose(); return { url, anchors, pins: pins.length, caps: capsA.length };
}
window.__render = render; window.__ready = true;
