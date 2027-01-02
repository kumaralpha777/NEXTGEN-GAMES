// Terrain, sky, water, clouds and weather visuals for ECHOES.
import * as THREE from 'three';
import { SITES, WORLD } from './data_world.js';

export const smoothstep = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function flatten(h, x, z, s, inner, outer) {
  const d = Math.hypot(x - s.x, z - s.z);
  if (d >= outer) return h;
  const w = 1 - smoothstep(inner, outer, d);
  return h * (1 - w) + s.h * w;
}

// Deterministic analytic height field. terrainHeight(0, 9) is the crash-camp spawn.
export function terrainHeight(x, z) {
  let h = Math.sin(x * 0.045) * 1.5 + Math.cos(z * 0.05) * 1.4 + Math.sin((x + z) * 0.025) * 2.0 + Math.sin(x * 0.11 + z * 0.07) * 0.5;
  // Obsidian Peaks
  const dp = Math.hypot(x - 44, z + 30);
  h += 16 * Math.exp(-(dp * dp) / (2 * 15 * 15));
  h += 5.5 * Math.exp(-((x - 52) ** 2 + (z + 36) ** 2) / (2 * 6 * 6));
  h += 3.5 * Math.exp(-((x - 34) ** 2 + (z + 24) ** 2) / (2 * 7 * 7));
  // Forest bumps
  const df = Math.hypot(x + 45, z + 18);
  h += 1.15 * Math.sin(x * 0.16) * Math.cos(z * 0.14) * Math.exp(-(df * df) / (2 * 24 * 24));
  // Flattened story sites
  h = flatten(h, x, z, SITES.crash, 10, 16);
  h = flatten(h, x, z, SITES.facility, 16, 22);
  h = flatten(h, x, z, SITES.ruins, 13, 19);
  h = flatten(h, x, z, SITES.cavern, 10, 15);
  // Helix Lake basin (last so it cuts through anything nearby)
  const dl = Math.hypot(x - WORLD.lake.x, z - WORLD.lake.z);
  const wl = 1 - smoothstep(5, 18, dl);
  if (wl > 0) h = h * (1 - wl) + (-2.95 + 0.12 * Math.sin(x * 0.7) * Math.cos(z * 0.6)) * wl;
  return h;
}

export function isInWater(x, z) {
  const l = WORLD.lake;
  return Math.hypot(x - l.x, z - l.z) < l.r && terrainHeight(x, z) < l.waterY;
}

export function terrainNormal(x, z) {
  const e = 0.6;
  return new THREE.Vector3(terrainHeight(x - e, z) - terrainHeight(x + e, z), 2 * e, terrainHeight(x, z - e) - terrainHeight(x, z + e)).normalize();
}

export function slopeAt(x, z) {
  const e = 0.8;
  const dx = terrainHeight(x + e, z) - terrainHeight(x - e, z);
  const dz = terrainHeight(x, z + e) - terrainHeight(x, z - e);
  return Math.hypot(dx, dz) / (2 * e);
}

export function buildTerrain(scene) {
  const seg = 132, size = 260;
  const geo = new THREE.PlaneGeometry(size, size, seg, seg);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const c = new THREE.Color();
  const cMoss = new THREE.Color('#255a4b'), cMoss2 = new THREE.Color('#3a6e52'), cSand = new THREE.Color('#6e5742');
  const cForest = new THREE.Color('#164b3d'), cRock = new THREE.Color('#4d4c64'), cHigh = new THREE.Color('#8d91ad');
  const cRuin = new THREE.Color('#4b3e62'), cFacility = new THREE.Color('#3e4a57'), cCavern = new THREE.Color('#26304a'), cShore = new THREE.Color('#39434a');
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    const h = terrainHeight(x, z);
    pos.setY(i, h);
    // base mottled alien moss
    const n = 0.5 + 0.5 * Math.sin(x * 0.21 + Math.sin(z * 0.13) * 2.1) * Math.cos(z * 0.17 + h * 0.3);
    c.copy(cMoss).lerp(cMoss2, n * 0.7);
    const df = Math.hypot(x + 45, z + 18);
    c.lerp(cForest, (1 - smoothstep(10, 34, df)) * 0.85);
    const dc = Math.hypot(x, z - 22);
    c.lerp(cSand, (1 - smoothstep(9, 23, dc)) * 0.9);
    const dlake = Math.hypot(x - WORLD.lake.x, z - WORLD.lake.z);
    c.lerp(cShore, (1 - smoothstep(11, 21, dlake)) * 0.8);
    // rocky slopes / high ground
    c.lerp(cRock, smoothstep(3.5, 9, h));
    c.lerp(cHigh, smoothstep(9.5, 16, h) * 0.9);
    // sites
    const dfac = Math.hypot(x - 40, z - 36);
    c.lerp(cFacility, (1 - smoothstep(11, 22, dfac)) * 0.88);
    const dru = Math.hypot(x, z + 54);
    c.lerp(cRuin, (1 - smoothstep(9, 21, dru)) * 0.9);
    const dca = Math.hypot(x - 68, z - 4);
    c.lerp(cCavern, (1 - smoothstep(8, 19, dca)) * 0.9);
    // dark underwater bed
    if (h < WORLD.lake.waterY && dlake < 20) c.lerp(new THREE.Color('#123244'), 0.6);
    colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.96, metalness: 0.02 });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'terrain';
  mesh.matrixAutoUpdate = false;
  scene.add(mesh);
  return mesh;
}

export function buildWater(scene) {
  const l = WORLD.lake;
  const geo = new THREE.CircleGeometry(l.r + 0.5, 48);
  geo.rotateX(-Math.PI / 2);
  const mat = new THREE.MeshPhysicalMaterial({ color: 0x2aa6c4, emissive: 0x073a4c, roughness: 0.08, metalness: 0.05, transmission: 0.35, thickness: 0.6, transparent: true, opacity: 0.78, depthWrite: false, envMapIntensity: 1.2 });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(l.x, l.waterY, l.z);
  mesh.renderOrder = 2;
  scene.add(mesh);
  // glowing reed rings around the shore
  const reedGeo = new THREE.ConeGeometry(0.12, 2.2, 5);
  const reedMat = new THREE.MeshBasicMaterial({ color: 0x6ff5e0, transparent: true, opacity: 0.65 });
  const reeds = new THREE.InstancedMesh(reedGeo, reedMat, 46);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3();
  let k = 0;
  for (let i = 0; i < 46; i++) {
    const a = (i / 46) * Math.PI * 2;
    const r = l.r + 0.9 + 0.7 * Math.sin(i * 4.3);
    const x = l.x + Math.cos(a) * r, z = l.z + Math.sin(a) * r;
    const y = terrainHeight(x, z) + 0.9;
    m.compose(new THREE.Vector3(x, y, z), q.setFromEuler(new THREE.Euler(0.12 * Math.sin(i), a, 0.1 * Math.cos(i * 2))), s.set(1, 0.8 + (i % 3) * 0.25, 1));
    reeds.setMatrixAt(k++, m);
  }
  reeds.instanceMatrix.needsUpdate = true;
  scene.add(reeds);
  return mesh;
}

export function buildSky(scene) {
  const uniforms = { topColor: { value: new THREE.Color('#155a8c') }, bottomColor: { value: new THREE.Color('#e6aa72') } };
  const mat = new THREE.ShaderMaterial({
    uniforms, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform vec3 topColor; uniform vec3 bottomColor; varying vec3 vDir; void main(){ float h = normalize(vDir).y; float t = smoothstep(-0.12, 0.6, h); vec3 col = mix(bottomColor, topColor, t); gl_FragColor = vec4(col, 1.0); }',
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(520, 32, 16), mat);
  mesh.renderOrder = -10;
  mesh.frustumCulled = false;
  scene.add(mesh);

  // Stars
  const starGeo = new THREE.BufferGeometry();
  const arr = new Float32Array(720 * 3);
  let seed = 1337;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let i = 0; i < 720; i++) {
    const a = rnd() * Math.PI * 2, y = 0.05 + rnd() * 0.95, r = Math.sqrt(Math.max(0, 1 - y * y));
    arr[i * 3] = Math.cos(a) * r * 480; arr[i * 3 + 1] = y * 480; arr[i * 3 + 2] = Math.sin(a) * r * 480;
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
  const starMat = new THREE.PointsMaterial({ color: 0xcfe6ff, size: 2.1, sizeAttenuation: false, transparent: true, opacity: 0.0, depthWrite: false, fog: false });
  const stars = new THREE.Points(starGeo, starMat);
  stars.frustumCulled = false;
  scene.add(stars);

  const sunMat = new THREE.MeshBasicMaterial({ color: 0xfff0c0, fog: false });
  const sun = new THREE.Mesh(new THREE.SphereGeometry(11, 16, 12), sunMat);
  scene.add(sun);
  const moonMat = new THREE.MeshBasicMaterial({ color: 0xcfe0ff, fog: false, transparent: true, opacity: 0.9 });
  const moon = new THREE.Mesh(new THREE.SphereGeometry(7, 16, 12), moonMat);
  scene.add(moon);
  return { sky: mesh, stars, sun, moon, uniforms };
}

export function buildClouds(scene, count = 11) {
  const group = new THREE.Group();
  const mat = new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: 0.55, depthWrite: false, fog: false });
  const blob = new THREE.SphereGeometry(1, 7, 5);
  const clouds = [];
  let seed = 99;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let i = 0; i < count; i++) {
    const g = new THREE.Group();
    for (let j = 0; j < 4; j++) {
      const m = new THREE.Mesh(blob, mat);
      m.position.set((j - 1.5) * 7 + rnd() * 3, rnd() * 1.8, rnd() * 4 - 2);
      m.scale.set(8 + rnd() * 6, 1.4 + rnd() * 1.2, 5 + rnd() * 4);
      g.add(m);
    }
    g.position.set((rnd() - 0.5) * 320, 54 + rnd() * 26, (rnd() - 0.5) * 320);
    g.userData.speed = 0.7 + rnd() * 1.2;
    group.add(g); clouds.push(g);
  }
  scene.add(group);
  return { group, clouds, mat };
}

export function buildWeatherParticles(scene) {
  const COUNT = 620;
  const arr = new Float32Array(COUNT * 3);
  let seed = 4242;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let i = 0; i < COUNT; i++) { arr[i * 3] = (rnd() - 0.5) * 44; arr[i * 3 + 1] = rnd() * 24; arr[i * 3 + 2] = (rnd() - 0.5) * 44; }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
  const mat = new THREE.PointsMaterial({ color: 0x9fe3ff, size: 0.16, transparent: true, opacity: 0.0, depthWrite: false, fog: false });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  scene.add(points);
  return { points, material: mat, COUNT, mode: 'clear', arr };
}

export function createLighting(scene) {
  const hemi = new THREE.HemisphereLight(0xa8d8ff, 0x31413d, 1.2);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff1d6, 2.6);
  sun.position.set(50, 80, 30);
  scene.add(sun);
  scene.add(sun.target);
  const ambient = new THREE.AmbientLight(0x3a4e70, 0.42);
  scene.add(ambient);
  return { hemi, sun, ambient };
}
