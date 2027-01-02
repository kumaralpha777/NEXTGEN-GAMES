// Low-poly resource node and structure meshes for ECHOES. All geometry is procedural.
import * as THREE from 'three';

const G = {
  box: new THREE.BoxGeometry(1, 1, 1), octa: new THREE.OctahedronGeometry(1, 0), dodeca: new THREE.DodecahedronGeometry(1, 0),
  ico: new THREE.IcosahedronGeometry(1, 0), cyl: new THREE.CylinderGeometry(1, 1, 1, 8), cone: new THREE.ConeGeometry(1, 1, 6),
  sphere: new THREE.SphereGeometry(1, 9, 7), torus: new THREE.TorusGeometry(1, 0.14, 6, 20), tetra: new THREE.TetrahedronGeometry(1, 0),
};
const matCache = new Map();
export function M(color, emissive = 0x000000, ei = 0, extra = {}) {
  const key = `${color}-${emissive}-${ei}-${extra.metal || 0}-${extra.opacity || 1}`;
  if (matCache.has(key)) return matCache.get(key);
  const m = new THREE.MeshStandardMaterial({ color, emissive, emissiveIntensity: ei, roughness: 0.78, metalness: extra.metal ?? 0.12, flatShading: true });
  if (extra.opacity !== undefined) { m.transparent = true; m.opacity = extra.opacity; }
  matCache.set(key, m);
  return m;
}
const GLOW = (color, ei = 1.6) => new THREE.MeshBasicMaterial({ color, toneMapped: false });
const glowCache = new Map();
function glowMat(color) { if (!glowCache.has(color)) glowCache.set(color, new THREE.MeshBasicMaterial({ color, toneMapped: false })); return glowCache.get(color); }

/** Add a mesh part to a group. scale may be a number or [x,y,z]. */
export function part(group, geo, mat, pos = [0, 0, 0], scale = 1, rot = [0, 0, 0]) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(pos[0], pos[1], pos[2]);
  if (Array.isArray(scale)) m.scale.set(scale[0], scale[1], scale[2]); else m.scale.setScalar(scale);
  m.rotation.set(rot[0], rot[1], rot[2]);
  group.add(m);
  return m;
}

// ---------- Resource node meshes ----------
export function makeNodeMesh(kind) {
  const g = new THREE.Group();
  const spin = new THREE.Group(); g.add(spin); g.userData.spin = spin;
  switch (kind) {
    case 'emergency_supply':
      part(g, G.box, M(0xd98a3d, 0x5a2c08, 0.5, { metal: 0.3 }), [0, 0.42, 0], [1.25, 0.8, 0.9]);
      part(g, G.box, M(0x2a3038), [0, 0.86, 0], [1.32, 0.12, 0.96]);
      part(g, G.box, glowMat(0xffd166), [0, 0.5, 0.46], [0.62, 0.16, 0.04]);
      part(g, G.cyl, M(0x1b6fd1, 0x0e3a75, 0.7), [-0.38, 0.3, 0], [0.17, 0.6, 0.17], [0, 0, 0.3]);
      part(g, G.cyl, M(0x1b6fd1, 0x0e3a75, 0.7), [0.38, 0.3, 0], [0.17, 0.6, 0.17], [0, 0, -0.3]);
      break;
    case 'oxygen_canister':
      part(g, G.cyl, M(0x6fd8ff, 0x1d7fa8, 0.9, { metal: 0.4 }), [0, 0.85, 0], [0.34, 1.45, 0.34]);
      part(g, G.cyl, M(0xe8f7ff), [0, 0.85, 0], [0.355, 0.22, 0.355]);
      part(g, G.cyl, M(0x2a3440), [0, 1.67, 0], [0.16, 0.24, 0.16]);
      part(g, G.box, glowMat(0x9ff4ff), [0, 1.85, 0], [0.5, 0.08, 0.14]);
      break;
    case 'iron_ore':
      part(g, G.dodeca, M(0x8a6a58, 0x3a1e12, 0.25, { metal: 0.35 }), [0, 0.42, 0], [0.62, 0.5, 0.56], [0.3, 0.5, 0.1]);
      part(g, G.dodeca, M(0x6f5447, 0x2e160e, 0.2, { metal: 0.35 }), [0.48, 0.26, 0.22], [0.4, 0.34, 0.4], [0.8, 0.2, 0.5]);
      part(g, G.dodeca, M(0xa67c5f, 0x4a2818, 0.25, { metal: 0.4 }), [-0.42, 0.22, -0.18], [0.34, 0.3, 0.36], [0.1, 0.9, 0.2]);
      part(g, G.dodeca, glowMat(0xffb86b), [0.1, 0.74, 0.1], [0.12, 0.1, 0.12]);
      break;
    case 'copper_ore':
      part(g, G.dodeca, M(0xb45f3c, 0x4a1a08, 0.35, { metal: 0.45 }), [0, 0.4, 0], [0.56, 0.46, 0.52], [0.2, 0.2, 0.4]);
      part(g, G.dodeca, M(0x3d8a6a, 0x0e3b2a, 0.3), [0.4, 0.25, 0.25], [0.36, 0.3, 0.36], [0.5, 0.6, 0.2]);
      part(g, G.octa, glowMat(0xff9f5a), [0, 0.76, 0], [0.2, 0.3, 0.2]);
      break;
    case 'rare_mineral':
      part(g, G.octa, M(0x8f6bff, 0x5a2bd6, 1.5), [0, 0.85, 0], [0.36, 0.95, 0.36], [0, 0.4, 0.18]);
      part(g, G.octa, M(0xc6a8ff, 0x8a5cff, 1.8), [0.36, 0.45, 0.18], [0.24, 0.6, 0.24], [0.2, 0.2, -0.35]);
      part(g, G.octa, M(0x7a58e8, 0x4a22b8, 1.4), [-0.34, 0.35, -0.1], [0.2, 0.5, 0.2], [-0.2, 0.7, 0.3]);
      part(g, G.dodeca, M(0x3a3550), [0, 0.12, 0], [0.56, 0.2, 0.5]);
      break;
    case 'energy_crystal':
      part(g, G.octa, M(0x55e6ff, 0x1ca6d6, 1.7), [0, 0.95, 0], [0.34, 1.05, 0.34], [0.06, 0.2, 0.14]);
      part(g, G.octa, M(0x8ff0ff, 0x3bc6ea, 1.8), [-0.34, 0.5, 0.12], [0.22, 0.62, 0.22], [0.25, 0.4, 0.4]);
      part(g, G.octa, M(0x45cde8, 0x1590bc, 1.5), [0.34, 0.42, -0.14], [0.2, 0.52, 0.2], [-0.3, 0.3, -0.4]);
      part(g, G.dodeca, M(0x2c3f52, 0x0a2838, 0.3), [0, 0.14, 0], [0.55, 0.22, 0.5]);
      break;
    case 'alien_plant':
      part(g, G.cyl, M(0x2f9c7c, 0x0d4c3c, 0.5), [0, 0.42, 0], [0.055, 0.84, 0.055]);
      part(g, G.cone, M(0x4fe0b0, 0x1fae86, 0.9), [0, 0.98, 0], [0.46, 0.32, 0.46], [Math.PI, 0, 0]);
      part(g, G.sphere, glowMat(0xbaffea), [0, 1.2, 0], [0.16, 0.2, 0.16]);
      part(g, G.cone, M(0x7b6cff, 0x4a3ad6, 0.9), [0.3, 0.55, 0.1], [0.28, 0.2, 0.3], [Math.PI, 0, 0.5]);
      break;
    case 'organic_material':
      part(g, G.cyl, M(0x7fd6a8, 0x1f7b5a, 0.7), [0, 0.22, 0], [0.36, 0.44, 0.36]);
      part(g, G.sphere, M(0x9cf5c6, 0x36b583, 0.9), [0, 0.5, 0], [0.46, 0.22, 0.46]);
      part(g, G.sphere, M(0x72e5b5, 0x22966b, 0.8), [0.44, 0.22, 0.12], [0.26, 0.16, 0.26]);
      part(g, G.sphere, M(0x61cfa0, 0x1d7e59, 0.8), [-0.36, 0.18, -0.26], [0.22, 0.14, 0.22]);
      break;
    case 'glow_berries':
      part(g, G.sphere, M(0x1d5c4c, 0x0a332a, 0.5), [0, 0.45, 0], [0.55, 0.42, 0.55]);
      for (const [x, y, z] of [[0.32, 0.62, 0.28], [-0.28, 0.7, 0.16], [0.05, 0.78, -0.26], [-0.2, 0.42, -0.38], [0.38, 0.36, -0.2]]) {
        part(g, G.sphere, glowMat(0xd98bff), [x, y, z], 0.12);
      }
      break;
    case 'scavenge_parts':
      part(g, G.box, M(0x8e97a6, 0x1a2630, 0.15, { metal: 0.6 }), [0, 0.28, 0], [0.9, 0.22, 0.64], [0.1, 0.3, 0.3]);
      part(g, G.cyl, M(0xc28a4e, 0x4a2a10, 0.4, { metal: 0.6 }), [0.22, 0.5, 0.08], [0.22, 0.36, 0.22], [0.4, 0, 0.4]);
      part(g, G.box, M(0x323b48), [-0.26, 0.5, -0.1], [0.42, 0.1, 0.42], [0.4, 0.6, 0.2]);
      part(g, G.sphere, glowMat(0xffb454), [-0.24, 0.58, -0.08], 0.07);
      break;
    case 'water_source':
      part(spin, G.torus, glowMat(0x6fe9ff), [0, 0.08, 0], [0.62, 0.62, 0.62], [Math.PI / 2, 0, 0]);
      part(g, G.torus, glowMat(0xb8f6ff), [0, 0.05, 0], [0.36, 0.36, 0.36], [Math.PI / 2, 0, 0]);
      part(g, G.sphere, glowMat(0x8ff3ff), [0.2, 0.28, 0.1], [0.08, 0.14, 0.08]);
      part(g, G.sphere, glowMat(0x8ff3ff), [-0.16, 0.4, -0.12], [0.06, 0.1, 0.06]);
      break;
    default:
      part(g, G.octa, glowMat(0xffffff), [0, 0.5, 0], 0.45);
  }
  return g;
}

// ---------- Structure meshes ----------
const ghostMat = new THREE.MeshBasicMaterial({ color: 0x53f2a5, transparent: true, opacity: 0.55, depthWrite: false });
const ghostMatBad = new THREE.MeshBasicMaterial({ color: 0xff4f6d, transparent: true, opacity: 0.55, depthWrite: false });
export function makeBuildingMesh(type, ghost = false) {
  const g = new THREE.Group();
  const metal = M(0x8a95a6, 0x14202a, 0.15, { metal: 0.55 });
  const dark = M(0x343e4c, 0x0c131b, 0.2, { metal: 0.45 });
  const white = M(0xd9e3ef, 0x1a2a38, 0.25, { metal: 0.2 });
  const cyan = M(0x59e6ff, 0x1a9ac8, 1.6, { metal: 0.2 });
  const amber = M(0xffb454, 0xb85a10, 1.6);
  const green = M(0x71f2a8, 0x1da35e, 1.3);
  switch (type) {
    case 'habitat':
      part(g, G.cyl, dark, [0, 0.22, 0], [2.45, 0.44, 2.45]);
      part(g, G.sphere, white, [0, 0.42, 0], [2.2, 1.9, 2.2]);
      part(g, G.torus, metal, [0, 0.55, 0], [2.14, 2.14, 2.14], [Math.PI / 2, 0, 0]);
      part(g, G.box, dark, [0, 0.95, 2.02], [0.95, 1.5, 0.35], [-0.12, 0, 0]);
      part(g, G.box, cyan, [0, 1.18, 2.21], [0.62, 0.55, 0.06]);
      part(g, G.cyl, metal, [1.35, 1.65, -0.7], [0.16, 1.5, 0.16]);
      part(g, G.sphere, amber, [1.35, 2.5, -0.7], 0.16);
      for (const a of [-2.1, -0.9, 0.9, 2.1]) part(g, G.box, cyan, [Math.sin(a) * 1.75, 1.25, Math.cos(a) * 1.75], [0.5, 0.24, 0.08], [0, a, 0]);
      break;
    case 'storage':
      part(g, G.box, dark, [0, 0.16, 0], [2.0, 0.32, 1.6]);
      part(g, G.box, M(0x4b6d86, 0x0d2a3c, 0.25, { metal: 0.4 }), [0, 0.92, 0], [1.85, 1.25, 1.42]);
      part(g, G.box, white, [0, 1.58, 0], [1.95, 0.12, 1.52]);
      part(g, G.box, cyan, [0, 1.05, 0.72], [0.95, 0.14, 0.04]);
      part(g, G.box, M(0xffb454, 0x8a3e08, 0.7), [0, 0.72, 0.72], [0.4, 0.26, 0.05]);
      break;
    case 'oxygen_generator':
      part(g, G.cyl, dark, [0, 0.16, 0], [1.55, 0.32, 1.55]);
      part(g, G.cyl, M(0x63cde8, 0x11506b, 0.6, { metal: 0.35 }), [-0.48, 1.25, 0], [0.48, 1.85, 0.48]);
      part(g, G.cyl, M(0x63cde8, 0x11506b, 0.6, { metal: 0.35 }), [0.48, 1.25, 0], [0.48, 1.85, 0.48]);
      part(g, G.sphere, white, [-0.48, 2.2, 0], [0.48, 0.3, 0.48]);
      part(g, G.sphere, white, [0.48, 2.2, 0], [0.48, 0.3, 0.48]);
      part(g, G.torus, cyan, [0, 1.35, 0], [0.82, 0.82, 0.82], [Math.PI / 2, 0, 0]);
      part(g, G.box, glowMat(0xb9f7ff), [0, 2.65, 0], [0.7, 0.1, 0.22]);
      break;
    case 'energy_generator':
      part(g, G.box, dark, [0, 0.2, 0], [2.0, 0.4, 1.8]);
      part(g, G.box, M(0xc28a4e, 0x4a2a10, 0.35, { metal: 0.55 }), [-0.55, 1.05, 0], [0.8, 1.3, 1.3]);
      part(g, G.cyl, metal, [0.55, 1.3, 0], [0.5, 1.8, 0.5]);
      part(g, G.torus, amber, [0.55, 1.6, 0], [0.62, 0.62, 0.62], [Math.PI / 2, 0, 0]);
      part(g, G.torus, amber, [0.55, 2.15, 0], [0.42, 0.42, 0.42], [Math.PI / 2, 0, 0]);
      part(g, G.sphere, glowMat(0xffd27a), [0.55, 2.55, 0], 0.17);
      break;
    case 'crafting_station':
      part(g, G.box, dark, [0, 0.2, 0], [2.0, 0.4, 1.3]);
      part(g, G.box, metal, [0, 0.95, 0], [1.9, 0.16, 1.15]);
      part(g, G.box, M(0x3c4c5c), [0, 1.45, -0.38], [1.8, 0.9, 0.18]);
      part(g, G.box, cyan, [0, 1.55, -0.28], [1.05, 0.34, 0.04]);
      part(g, G.cyl, amber, [-0.55, 1.35, 0.2], [0.1, 0.7, 0.1], [0.4, 0, 0.2]);
      part(g, G.box, white, [0.35, 1.1, 0.25], [0.55, 0.14, 0.36], [0.1, 0.4, 0.05]);
      part(g, G.box, glowMat(0xffc66b), [0.35, 1.42, 0.22], [0.2, 0.08, 0.2]);
      break;
    case 'research_station':
      part(g, G.cyl, dark, [0, 0.18, 0], [1.85, 0.36, 1.85]);
      part(g, G.box, M(0xdfe7f2, 0x1a2a38, 0.2, { metal: 0.3 }), [0, 0.85, 0], [1.7, 1.0, 1.15]);
      part(g, G.box, M(0x1c4f78, 0x0c76b8, 1.2), [0, 1.08, 0.6], [1.15, 0.5, 0.06], [-0.3, 0, 0]);
      part(g, G.cyl, metal, [-0.55, 2.2, -0.2], [0.1, 2.2, 0.1]);
      part(g, G.sphere, white, [-0.55, 3.25, -0.2], [0.9, 0.24, 0.9], [0.5, 0, 0.3]);
      part(g, G.sphere, glowMat(0x9ff4ff), [-0.55, 3.38, -0.16], 0.16);
      break;
    case 'light':
      part(g, G.cyl, dark, [0, 0.15, 0], [0.65, 0.3, 0.65]);
      part(g, G.cyl, metal, [0, 1.65, 0], [0.12, 3.0, 0.12]);
      part(g, G.box, dark, [0, 3.2, 0], [0.9, 0.2, 0.55]);
      part(g, G.box, glowMat(0xffe8a6), [0, 3.08, 0], [0.7, 0.08, 0.4]);
      break;
    case 'equipment_station':
      part(g, G.cyl, dark, [0, 0.18, 0], [1.8, 0.36, 1.8]);
      part(g, G.box, metal, [0, 1.45, -0.55], [1.7, 2.3, 0.3]);
      part(g, G.box, M(0x26333f), [0, 1.1, 0.05], [1.05, 0.14, 0.95], [0.08, 0, 0]);
      part(g, G.box, green, [0, 1.65, -0.36], [1.0, 0.4, 0.05]);
      part(g, G.cyl, amber, [-0.55, 1.85, -0.38], [0.12, 0.6, 0.12], [0, 0, 0.25]);
      part(g, G.cyl, cyan, [0.55, 1.85, -0.38], [0.12, 0.6, 0.12], [0, 0, -0.25]);
      part(g, G.sphere, glowMat(0xb8ffcf), [0, 2.15, 0.05], 0.22);
      break;
    default:
      part(g, G.box, metal, [0, 0.5, 0], [1, 1, 1]);
  }
  if (ghost) {
    g.traverse(o => { if (o.isMesh) { o.material = ghostMat; o.renderOrder = 5; } });
    g.userData.isGhost = true;
  }
  return g;
}
export function setGhostValid(group, valid) {
  group.traverse(o => { if (o.isMesh) o.material = valid ? ghostMat : ghostMatBad; });
}
