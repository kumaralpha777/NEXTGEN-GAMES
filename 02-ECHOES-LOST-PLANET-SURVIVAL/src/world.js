// World assembly, collision, environment and structure management for ECHOES.
import * as THREE from 'three';
import { terrainHeight, isInWater, slopeAt, buildTerrain, buildWater, buildSky, buildClouds, buildWeatherParticles, createLighting, smoothstep } from './terrain.js';
import { SITES, WORLD, LANDMARKS } from './data_world.js';
import { RESOURCE_NODES } from './world_data.js';
import { NODE_YIELDS, BUILDINGS } from './data_items.js';
import { makeNodeMesh, makeBuildingMesh, setGhostValid, part } from './props.js';
import { buildLandmarks } from './landmarks.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function makeRng(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }

export class World {
  constructor(scene, opts = {}) {
    this.scene = scene;
    this.quality = opts.quality || 'medium';
    this.elapsed = 0;
    this.obstacles = [];
    this.interactables = [];
    this.scanTargets = [];
    this.nodes = [];
    this.buildings = new Map();
    this.ghost = null;
    this.weather = 'clear';
    this.playerPos = new THREE.Vector3();

    this.terrain = buildTerrain(scene);
    this.water = buildWater(scene);
    this.sky = buildSky(scene);
    const cloudCount = this.quality === 'low' ? 6 : this.quality === 'medium' ? 9 : 12;
    this.cloudData = buildClouds(scene, cloudCount);
    this.weatherFx = buildWeatherParticles(scene);
    this.lights = createLighting(scene);
    scene.fog = new THREE.FogExp2(0x7d9aa8, 0.012);
    scene.background = new THREE.Color(0x0a1020);
    this.buildFlora();
    buildLandmarks(this);
    this.buildNodes();
    this.buildSkyDomeDetails();
  }

  addObstacle(x, z, r) { this.obstacles.push({ x, z, r }); }
  addScanTarget(t) { this.scanTargets.push(t); }
  addInteractable(t) { this.interactables.push({ radius: 3.0, ...t }); }

  // ---------- instanced flora ----------
  buildFlora() {
    const rnd = makeRng(7731);
    const treePos = [];
    const siteBlocks = [[SITES.crash.x, SITES.crash.z, 16], [SITES.facility.x, SITES.facility.z, 22], [SITES.ruins.x, SITES.ruins.z, 19], [SITES.cavern.x, SITES.cavern.z, 15]];
    const blocked = (x, z, margin = 0) => {
      if (Math.hypot(x, z) > WORLD.radius - 5) return true;
      if (Math.hypot(x - WORLD.lake.x, z - WORLD.lake.z) < 19 + margin) return true;
      for (const [sx, sz, sr] of siteBlocks) if (Math.hypot(x - sx, z - sz) < sr + margin) return true;
      for (const n of RESOURCE_NODES) if (Math.hypot(x - n.x, z - n.z) < 2.6 + margin) return true;
      for (const l of Object.values(LANDMARKS)) if (Math.hypot(x - l.x, z - l.z) < 4.2 + margin) return true;
      return false;
    };
    const targetForest = this.quality === 'low' ? 85 : 135;
    let guard = 0;
    while (treePos.length < targetForest && guard++ < 3000) {
      const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * 34;
      const x = SITES.forest.x + Math.cos(a) * r, z = SITES.forest.z + Math.sin(a) * r;
      if (blocked(x, z, 0.3) || slopeAt(x, z) > 0.85) continue;
      treePos.push({ x, z, forest: true, s: 0.85 + rnd() * 0.65, yaw: rnd() * 6.28 });
    }
    const targetSparse = this.quality === 'low' ? 32 : 62;
    guard = 0;
    while (treePos.length < targetForest + targetSparse && guard++ < 3000) {
      const a = rnd() * Math.PI * 2, r = 24 + rnd() * 82;
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (blocked(x, z, 0.5) || Math.hypot(x - SITES.forest.x, z - SITES.forest.z) < 36) continue;
      if (terrainHeight(x, z) > 8.5 || slopeAt(x, z) > 1.15) continue;
      treePos.push({ x, z, forest: false, s: 0.8 + rnd() * 0.7, yaw: rnd() * 6.28 });
    }
    const trunkGeo = new THREE.CylinderGeometry(0.22, 0.44, 6, 5);
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x40344d, roughness: 0.95, flatShading: true });
    const canopyGeo = new THREE.IcosahedronGeometry(2.4, 0);
    const canopyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x123c3a, emissiveIntensity: 0.55, roughness: 0.85, flatShading: true });
    const trunk = new THREE.InstancedMesh(trunkGeo, trunkMat, treePos.length);
    const canopy = new THREE.InstancedMesh(canopyGeo, canopyMat, treePos.length);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), col = new THREE.Color();
    const palette = [0x1f8f7a, 0x27b09a, 0x3f6fd6, 0x6540c4, 0x2d8fae, 0x8a52d8, 0x2ea07a];
    for (let i = 0; i < treePos.length; i++) {
      const t = treePos[i], y = terrainHeight(t.x, t.z);
      q.setFromEuler(e.set(0, t.yaw, 0));
      m.compose(new THREE.Vector3(t.x, y + 3 * t.s, t.z), q, new THREE.Vector3(t.s, t.s, t.s));
      trunk.setMatrixAt(i, m);
      q.setFromEuler(e.set((rnd() - 0.5) * 0.2, t.yaw, (rnd() - 0.5) * 0.2));
      m.compose(new THREE.Vector3(t.x, y + 6.3 * t.s, t.z), q, new THREE.Vector3(t.s * 1.15, t.s * 1.25, t.s * 1.15));
      canopy.setMatrixAt(i, m);
      if (t.forest) col.setHex(palette[Math.floor(rnd() * palette.length)]).multiplyScalar(0.85 + rnd() * 0.4);
      else col.setHex(rnd() > 0.5 ? 0x2f7f74 : 0x3b6f8f).multiplyScalar(0.8 + rnd() * 0.3);
      canopy.setColorAt(i, col);
      if (Math.hypot(t.x, t.z) < WORLD.radius - 1 && !t.forest) this.addObstacle(t.x, t.z, 0.6 * t.s);
      else if (t.forest) this.addObstacle(t.x, t.z, 0.55 * t.s);
    }
    trunk.instanceMatrix.needsUpdate = true; canopy.instanceMatrix.needsUpdate = true;
    if (canopy.instanceColor) canopy.instanceColor.needsUpdate = true;
    trunk.frustumCulled = false; canopy.frustumCulled = false;
    this.scene.add(trunk, canopy);

    // Giant glowing mushrooms / bulbs scattered over the forest and near ruins.
    const bulbCount = this.quality === 'low' ? 110 : 190;
    const bulbGeo = new THREE.SphereGeometry(0.2, 6, 4);
    const cyanMat = new THREE.MeshBasicMaterial({ color: 0x7df9e6, toneMapped: false });
    const violetMat = new THREE.MeshBasicMaterial({ color: 0xd08bff, toneMapped: false });
    const bulbsA = new THREE.InstancedMesh(bulbGeo, cyanMat, bulbCount / 2);
    const bulbsB = new THREE.InstancedMesh(bulbGeo, violetMat, bulbCount / 2);
    let ia = 0, ib = 0, tries = 0;
    while (ia < bulbCount / 2 || ib < bulbCount / 2) {
      if (tries++ > 4000) break;
      let x, z;
      if (tries % 3 === 0) { const a = rnd() * 6.28, r = 3 + rnd() * 34; x = SITES.forest.x + Math.cos(a) * r; z = SITES.forest.z + Math.sin(a) * r; }
      else { const a = rnd() * 6.28, r = 8 + rnd() * 96; x = Math.cos(a) * r; z = Math.sin(a) * r; }
      if (Math.hypot(x - WORLD.lake.x, z - WORLD.lake.z) < 18) continue;
      if (Math.hypot(x - SITES.crash.x, z - SITES.crash.z) < 13 || Math.hypot(x - SITES.facility.x, z - SITES.facility.z) < 18) continue;
      const y = terrainHeight(x, z) + 0.25 + rnd() * 0.25, sc = 0.7 + rnd() * 1.5;
      m.compose(new THREE.Vector3(x, y, z), q.identity(), new THREE.Vector3(sc, sc * 0.8, sc));
      if (tries % 2 === 0 && ia < bulbCount / 2) bulbsA.setMatrixAt(ia++, m);
      else if (ib < bulbCount / 2) bulbsB.setMatrixAt(ib++, m);
      else if (ia < bulbCount / 2) bulbsA.setMatrixAt(ia++, m);
    }
    for (let i = ia; i < bulbCount / 2; i++) bulbsA.setMatrixAt(i, new THREE.Matrix4().makeScale(0, 0, 0));
    for (let i = ib; i < bulbCount / 2; i++) bulbsB.setMatrixAt(i, new THREE.Matrix4().makeScale(0, 0, 0));
    bulbsA.instanceMatrix.needsUpdate = true; bulbsB.instanceMatrix.needsUpdate = true;
    bulbsA.frustumCulled = false; bulbsB.frustumCulled = false;
    this.scene.add(bulbsA, bulbsB);
  }

  buildSkyDomeDetails() {
    // A faint alien ring/gas-giant arc in the night sky.
    const geo = new THREE.TorusGeometry(130, 2.2, 6, 64, Math.PI * 0.72);
    const mat = new THREE.MeshBasicMaterial({ color: 0x8fb6ff, transparent: true, opacity: 0.16, fog: false, depthWrite: false });
    const arc = new THREE.Mesh(geo, mat);
    arc.position.set(-80, 210, -300); arc.rotation.set(0.9, 0.3, 0.5);
    this.scene.add(arc);
    this.skyArc = arc;
  }

  // ---------- resource nodes ----------
  buildNodes() {
    const rnd = makeRng(312);
    for (const def of RESOURCE_NODES) {
      let y = terrainHeight(def.x, def.z);
      if (def.kind === 'water_source') y = WORLD.lake.waterY + 0.04;
      const mesh = makeNodeMesh(def.kind);
      mesh.position.set(def.x, y, def.z);
      mesh.rotation.y = rnd() * 6.28;
      this.scene.add(mesh);
      this.nodes.push({ ...def, mesh, baseY: y, index: this.nodes.length, collected: false });
    }
    this.nodeById = new Map(this.nodes.map(n => [n.id, n]));
  }
  setNodeCollected(node, collected) {
    node.collected = collected;
    if (node.reusable) return;
    node.mesh.visible = !collected;
    if (node.collision) { const i = this.obstacles.indexOf(node.collision); if (i >= 0) this.obstacles.splice(i, 1); node.collision = null; }
  }
  hideInteractable(id) {
    const it = this.interactables.find(t => t.id === id);
    if (!it) return;
    it.hidden = true;
    if (it.mesh) it.mesh.visible = false;
  }

  // ---------- buildings ----------
  showGhost(type) {
    this.hideGhost();
    this.ghost = makeBuildingMesh(type, true);
    this.scene.add(this.ghost);
  }
  updateGhost(x, z, yaw, valid) {
    if (!this.ghost) return;
    this.ghost.position.set(x, terrainHeight(x, z), z);
    this.ghost.rotation.y = yaw;
    setGhostValid(this.ghost, valid);
  }
  hideGhost() { if (this.ghost) { this.scene.remove(this.ghost); this.ghost = null; } }

  addBuilding(b) {
    if (this.buildings.has(b.id)) return;
    const def = BUILDINGS[b.type];
    if (!def) return;
    const y = terrainHeight(b.x, b.z);
    const mesh = makeBuildingMesh(b.type, false);
    mesh.position.set(b.x, y, b.z);
    mesh.rotation.y = b.yaw || 0;
    this.scene.add(mesh);
    this.buildings.set(b.id, { mesh, def });
    this.addObstacle(b.x, b.z, def.radius);
    if (['light', 'energy_generator', 'oxygen_generator', 'habitat'].includes(b.type)) {
      const colors = { light: 0xffd58a, energy_generator: 0xff8a4a, oxygen_generator: 0x62e8ff, habitat: 0x9fd8ff };
      const intensity = { light: 22, energy_generator: 9, oxygen_generator: 7, habitat: 6 };
      const height = { light: 3.0, energy_generator: 2.0, oxygen_generator: 2.0, habitat: 2.2 };
      const pl = new THREE.PointLight(colors[b.type], intensity[b.type], b.type === 'light' ? 18 : 10, 1.8);
      pl.position.set(b.x, y + height[b.type], b.z);
      this.scene.add(pl);
      this.buildings.get(b.id).light = pl;
    }
  }

  // ---------- collision & placement ----------
  collide(x, z, radius = 0.45) {
    let px = x, pz = z;
    for (let pass = 0; pass < 2; pass++) {
      for (const o of this.obstacles) {
        const dx = px - o.x, dz = pz - o.z;
        if (Math.abs(dx) > radius + o.r || Math.abs(dz) > radius + o.r) continue;
        const rr = radius + o.r, d2 = dx * dx + dz * dz;
        if (d2 < rr * rr) {
          const d = Math.sqrt(d2) || 0.001;
          px = o.x + (dx / d) * rr; pz = o.z + (dz / d) * rr;
        }
      }
    }
    const maxR = WORLD.radius - 0.5, dr = Math.hypot(px, pz);
    if (dr > maxR) { px = (px / dr) * maxR; pz = (pz / dr) * maxR; }
    return { x: px, z: pz };
  }

  canPlaceAt(x, z, radius) {
    if (Math.hypot(x, z) > WORLD.radius - 5) return false;
    const l = WORLD.lake;
    if (Math.hypot(x - l.x, z - l.z) < l.r + radius * 0.5) return false;
    if (isInWater(x, z) || slopeAt(x, z) > 0.55) return false;
    const y = terrainHeight(x, z);
    for (const [ox, oz] of [[1.5, 0], [-1.5, 0], [0, 1.5], [0, -1.5]]) if (Math.abs(terrainHeight(x + ox, z + oz) - y) > 1.05) return false;
    for (const o of this.obstacles) if (Math.hypot(x - o.x, z - o.z) < radius + o.r + 0.35) return false;
    return true;
  }

  nearestInteractable(x, z) {
    let best = null, bestD = 1e9;
    for (const it of this.interactables) {
      if (it.hidden) continue;
      const d = Math.hypot(x - it.x, z - it.z);
      if (d <= it.radius && d < bestD) { best = it; bestD = d; }
    }
    return best;
  }
  nearestBuilding(state, x, z) {
    let best = null, bestD = 1e9;
    for (const b of state.buildings) {
      const def = BUILDINGS[b.type];
      const d = Math.hypot(x - b.x, z - b.z);
      if (d <= def.radius + 2.0 && d < bestD) { best = b; bestD = d; }
    }
    return best;
  }
  // Returns the nearest uncollected resource node within range (used by HUD prompts and drone).
  nearestNode(x, z, range = 2.8) {
    let best = null, bestD = 1e9;
    for (const n of this.nodes) {
      if (n.collected && !n.reusable) continue;
      const d = Math.hypot(x - n.x, z - n.z);
      if (d <= (n.radius || range) && d < bestD) { best = n; bestD = d; }
    }
    return best;
  }
  getScanTargets(creatures) {
    const out = [];
    for (const t of this.scanTargets) out.push({ ...t, source: 'static' });
    for (const it of this.interactables) if (!it.hidden && it.scanKey) out.push({ key: it.scanKey, x: it.x, z: it.z, y: terrainHeight(it.x, it.z) + 1.8, radius: it.radius + 1.5, label: it.label, source: 'interactable', id: it.id });
    for (const n of this.nodes) if (!(n.collected && !n.reusable)) out.push({ key: n.scanKey, x: n.x, z: n.z, y: terrainHeight(n.x, n.z) + 0.9, radius: 3.4, label: n.label, source: 'node', id: n.id });
    for (const c of creatures || []) if (!c.dead) out.push({ key: c.def.scan, x: c.x, z: c.z, y: c.y + 1.2, radius: 3.2, label: c.def.name, source: 'creature', id: c.uid });
    return out;
  }

  setWeather(mode) {
    if (!['clear', 'rain', 'dust'].includes(mode)) mode = 'clear';
    if (this.weather === mode) return;
    this.weather = mode;
    const mat = this.weatherFx.material;
    if (mode === 'rain') { mat.color.setHex(0x9fe3ff); mat.size = 0.13; }
    else if (mode === 'dust') { mat.color.setHex(0xd9a066); mat.size = 0.26; }
    this.weatherFx.points.visible = mode !== 'clear';
  }

  // ---------- per-frame environment ----------
  updateEnvironment(dt, state, playerPos) {
    this.elapsed += dt;
    const t = state.dayTime;
    const ang = (t - 0.25) * Math.PI * 2;
    const sunEl = Math.sin(ang), sunX = Math.cos(ang);
    this.sunElevation = sunEl;
    const dayFactor = smoothstep(-0.08, 0.22, sunEl);
    const nightFactor = 1 - dayFactor;
    const dusk = Math.max(0, 1 - Math.abs(sunEl) / 0.3) * 0.9;
    this.dayFactor = dayFactor; this.nightFactor = nightFactor;
    this.setWeather(state.weather || 'clear');

    const sky = this.sky.uniforms;
    const c = new THREE.Color();
    const dayTop = new THREE.Color('#12558a'), dayBot = new THREE.Color('#e3a56c');
    const nightTop = new THREE.Color('#030513'), nightBot = new THREE.Color('#141c38');
    const duskTop = new THREE.Color('#3e2568'), duskBot = new THREE.Color('#ff8557');
    c.copy(nightTop).lerp(dayTop, dayFactor).lerp(duskTop, dusk * 0.75); sky.topColor.value.copy(c);
    c.copy(nightBot).lerp(dayBot, dayFactor).lerp(duskBot, dusk * 0.8); sky.bottomColor.value.copy(c);
    const fogBase = new THREE.Color().copy(sky.bottomColor.value).lerp(new THREE.Color('#6e8e9c'), 0.45);
    if (this.weather === 'rain') fogBase.lerp(new THREE.Color('#3f5b6e'), 0.8);
    if (this.weather === 'dust') fogBase.lerp(new THREE.Color('#a9764a'), 0.82);
    fogBase.lerp(new THREE.Color('#0a1024'), nightFactor * 0.72);
    this.scene.fog.color.copy(fogBase);
    this.scene.background.copy(fogBase);
    let density = 0.010 + nightFactor * 0.006;
    if (this.weather === 'rain') density = 0.024;
    if (this.weather === 'dust') density = 0.038;
    this.scene.fog.density = density;

    const sunDir = new THREE.Vector3(sunX * 0.85, Math.max(sunEl, -0.2), 0.35).normalize();
    const lightDir = sunEl > 0.04 ? sunDir : new THREE.Vector3(-0.35, 0.72, -0.5).normalize();
    this.lights.sun.position.copy(lightDir).multiplyScalar(95);
    if (sunEl > 0.04) {
      this.lights.sun.color.copy(new THREE.Color('#ff9b63')).lerp(new THREE.Color('#fff3dc'), smoothstep(0.04, 0.45, sunEl));
      this.lights.sun.intensity = 0.5 + 2.6 * dayFactor;
    } else {
      this.lights.sun.color.setHex(0x8ea8ff); this.lights.sun.intensity = 0.58;
    }
    this.lights.hemi.color.copy(new THREE.Color('#31407a')).lerp(new THREE.Color('#a9d9ff'), dayFactor);
    this.lights.hemi.groundColor.copy(new THREE.Color('#121a2b')).lerp(new THREE.Color('#384a42'), dayFactor);
    this.lights.hemi.intensity = 0.55 + 0.8 * dayFactor;
    this.lights.ambient.intensity = 0.34 + 0.22 * dayFactor;

    this.sky.sun.position.copy(sunDir).multiplyScalar(430);
    this.sky.sun.visible = sunEl > -0.12;
    this.sky.sun.material.color.copy(new THREE.Color('#ff8a57')).lerp(new THREE.Color('#fff4cf'), smoothstep(0, 0.35, sunEl));
    this.sky.moon.position.copy(sunDir).multiplyScalar(-430);
    this.sky.moon.visible = sunEl < 0.2;
    this.sky.stars.material.opacity = clamp((0.35 - dayFactor) * 1.5, 0, 0.95);
    if (this.skyArc) this.skyArc.material.opacity = 0.05 + nightFactor * 0.2;
    this.cloudData.mat.color.copy(new THREE.Color('#2a3352')).lerp(new THREE.Color('#ffffff'), dayFactor);
    this.cloudData.mat.opacity = 0.38 + dayFactor * 0.27;

    // animate clouds
    for (const cl of this.cloudData.clouds) {
      cl.position.x += cl.userData.speed * dt;
      if (cl.position.x > 175) cl.position.x = -175;
    }
    // water shimmer
    this.water.position.y = WORLD.lake.waterY + Math.sin(this.elapsed * 0.7) * 0.025;
    this.water.rotation.z = Math.sin(this.elapsed * 0.23) * 0.006;

    // weather particles follow the player
    const fx = this.weatherFx;
    fx.points.position.copy(playerPos);
    if (fx.mode !== this.weather) { fx.mode = this.weather; }
    const targetOpacity = this.weather === 'rain' ? 0.6 : this.weather === 'dust' ? 0.5 : 0;
    fx.material.opacity += (targetOpacity - fx.material.opacity) * Math.min(1, dt * 2.2);
    if (fx.material.opacity > 0.01) {
      const arr = fx.arr;
      for (let i = 0; i < fx.COUNT; i++) {
        const k = i * 3;
        if (this.weather === 'rain') {
          arr[k + 1] -= 21 * dt; arr[k] += 2.4 * dt;
          if (arr[k + 1] < -3) { arr[k + 1] += 25; arr[k] = (Math.random() - 0.5) * 44; arr[k + 2] = (Math.random() - 0.5) * 44; }
        } else {
          arr[k] += (8 + 3 * Math.sin(this.elapsed * 0.8 + i)) * dt; arr[k + 2] += 2.5 * dt; arr[k + 1] -= 0.45 * dt;
          if (arr[k] > 23) { arr[k] -= 46; arr[k + 2] = (Math.random() - 0.5) * 44; arr[k + 1] = (Math.random() - 0.2) * 20; }
          if (arr[k + 1] < -3) arr[k + 1] += 22;
        }
      }
      fx.points.geometry.attributes.position.needsUpdate = true;
    }

    // animate resource nodes, beacon, obelisk
    for (let i = 0; i < this.nodes.length; i++) {
      const n = this.nodes[i];
      if (!n.mesh.visible) continue;
      const spin = n.mesh.userData.spin;
      if (spin) spin.rotation.y += dt * (n.kind.includes('crystal') || n.kind === 'rare_mineral' ? 0.9 : n.kind === 'water_source' ? 0.5 : 0.25);
      n.mesh.position.y = n.baseY + Math.sin(this.elapsed * 2 + i * 1.7) * (n.kind === 'water_source' ? 0.02 : 0.055);
    }
    for (const it of this.interactables) {
      if (it.hidden) continue;
      if (it.beaconTip) { const s = 1 + 0.25 * Math.sin(this.elapsed * 4); it.beaconTip.scale.setScalar(0.16 * s); }
      if (it.obeliskOrb) { it.obeliskOrb.rotation.y += dt * 0.6; it.obeliskOrb.position.y = 12.5 + Math.sin(this.elapsed * 1.4) * 0.25; }
      if (it.conduitCrystal) { it.conduitCrystal.rotation.y += dt * 0.7; it.conduitCrystal.position.y = 2.1 + Math.sin(this.elapsed * 1.8) * 0.16; }
      if (it.conduitLight) it.conduitLight.intensity = 14 + 4 * Math.sin(this.elapsed * 2.2);
    }
  }
}
