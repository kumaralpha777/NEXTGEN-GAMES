// Astronaut, exploration drone and alien creature visuals/AI for ECHOES.
import * as THREE from 'three';
import { SPECIES, CREATURE_SPAWNS, WORLD } from './data_world.js';
import { terrainHeight } from './terrain.js';
import { M, part } from './props.js';

const G = {
  box: new THREE.BoxGeometry(1, 1, 1), sphere: new THREE.SphereGeometry(1, 10, 8), ico: new THREE.IcosahedronGeometry(1, 0),
  dodeca: new THREE.DodecahedronGeometry(1, 0), cyl: new THREE.CylinderGeometry(1, 1, 1, 7), cone: new THREE.ConeGeometry(1, 1, 6),
  octa: new THREE.OctahedronGeometry(1, 0), torus: new THREE.TorusGeometry(1, 0.12, 6, 20), capsule: new THREE.CapsuleGeometry(1, 1, 3, 7),
};
const basic = (c) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false });
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const angleLerp = (a, b, t) => { let d = ((b - a + Math.PI * 3) % (Math.PI * 2)) - Math.PI; return a + d * Math.min(1, t); };

// ============================== PLAYER ==============================
export class Player {
  constructor(scene) {
    this.scene = scene;
    this.root = new THREE.Group();
    scene.add(this.root);
    this.body = null; this.parts = null;
    this.phase = 0; this.action = null; this.actionTime = 0;
    this.light = new THREE.SpotLight(0xfff0d0, 14, 26, 0.62, 0.7, 1.4);
    this.light.position.set(0, 2, 0); scene.add(this.light); scene.add(this.light.target);
    this.moving = 0;
  }
  setCharacter(charDef) {
    if (this.body) this.root.remove(this.body);
    const g = new THREE.Group();
    const suit = M(charDef.suit, 0x0a1826, 0.25, { metal: 0.35 }), dark = M(0x202733, 0x060a0e, 0.2, { metal: 0.45 });
    const light = M(0xd7e1ec, 0x16222c, 0.2, { metal: 0.2 }), accent = M(charDef.accent, charDef.accent, 0.9);
    const visor = basic(0x7df3ff);
    const torso = new THREE.Group(); torso.position.y = 1.32; g.add(torso);
    part(torso, G.box, suit, [0, 0, 0], [0.62, 0.72, 0.38]);
    part(torso, G.box, light, [0, 0.12, 0.2], [0.42, 0.26, 0.06]);
    part(torso, G.box, dark, [0, -0.34, 0], [0.66, 0.16, 0.42]);
    part(torso, G.box, accent, [0, 0.05, -0.26], [0.5, 0.58, 0.2]);
    part(torso, G.cyl, accent, [0.2, 0.3, -0.3], [0.05, 0.36, 0.05]);
    const head = new THREE.Group(); head.position.set(0, 1.98, 0); g.add(head);
    part(head, G.sphere, light, [0, 0, 0], [0.31, 0.33, 0.31]);
    part(head, G.box, suit, [0, 0.22, -0.02], [0.42, 0.12, 0.4]);
    part(head, G.sphere, visor, [0, 0.02, 0.21], [0.23, 0.16, 0.16]);
    part(head, G.box, dark, [-0.3, 0.02, 0], [0.09, 0.2, 0.22]);
    part(head, G.box, accent, [0.31, 0.05, 0], [0.06, 0.12, 0.1]);
    const makeLeg = (side) => {
      const p = new THREE.Group(); p.position.set(side * 0.17, 0.86, 0); g.add(p);
      part(p, G.box, suit, [0, -0.28, 0], [0.23, 0.58, 0.26]);
      part(p, G.box, dark, [0, -0.66, 0.06], [0.26, 0.3, 0.34]);
      part(p, G.box, accent, [0, -0.42, 0.14], [0.16, 0.1, 0.04]);
      return p;
    };
    const makeArm = (side) => {
      const p = new THREE.Group(); p.position.set(side * 0.42, 1.58, 0); g.add(p);
      part(p, G.box, suit, [0, -0.27, 0], [0.18, 0.58, 0.2]);
      part(p, G.sphere, dark, [0, -0.6, 0.02], [0.14, 0.15, 0.14]);
      part(p, G.box, accent, [0, -0.12, 0], [0.2, 0.1, 0.22]);
      part(p, G.box, light, [side * 0.11, -0.3, 0], [0.05, 0.2, 0.16]);
      return p;
    };
    const legL = makeLeg(-1), legR = makeLeg(1);
    const armL = makeArm(-1), armR = makeArm(1);
    // wrist scanner on right arm
    part(armR, G.box, dark, [0, -0.62, 0.14], [0.16, 0.16, 0.2]);
    part(armR, G.box, basic(0x63f2ff), [0, -0.6, 0.25], [0.1, 0.08, 0.03]);
    this.body = g; this.root.add(g);
    this.parts = { torso, head, legL, legR, armL, armR };
  }
  triggerAction(type) { this.action = type; this.actionTime = 0; }
  update(dt, p) {
    if (!this.parts) return;
    this.root.position.set(p.x, p.y, p.z);
    this.root.rotation.y = p.yaw;
    this.body.visible = !p.firstPerson;
    this.actionTime = Math.max(0, this.actionTime - dt);
    if (this.actionTime <= 0) this.action = null;
    const { torso, head, legL, legR, armL, armR } = this.parts;
    const speed = p.speed || 0;
    this.moving = THREE.MathUtils.lerp(this.moving, speed > 0.25 ? 1 : 0, Math.min(1, dt * 10));
    const run = clamp((speed - 4.2) / 3.2, 0, 1);
    const freq = speed > 4.2 ? 11.5 : 7.2;
    this.phase += dt * freq * (speed > 0.25 ? (0.65 + run * 0.45) : 0.45);
    const amp = (0.42 + run * 0.32) * this.moving;
    let baseLegL = 0, baseLegR = 0, baseArmL = 0, baseArmR = 0, torsoX = 0;
    if (p.grounded) {
      legL.rotation.x = Math.sin(this.phase) * amp + baseLegL;
      legR.rotation.x = -Math.sin(this.phase) * amp + baseLegR;
      armL.rotation.x = -Math.sin(this.phase) * amp * 0.85 + baseArmL;
      armR.rotation.x = Math.sin(this.phase) * amp * 0.85 + baseArmR;
    } else {
      legL.rotation.x = -0.5; legR.rotation.x = 0.35; armL.rotation.x = -0.7; armR.rotation.x = -0.5;
    }
    if (p.crouch) { torsoX = 0.22; legL.rotation.x -= 0.45; legR.rotation.x -= 0.45; }
    this.body.position.y = (p.grounded ? Math.abs(Math.sin(this.phase)) * 0.035 * this.moving : 0) - (p.crouch ? 0.28 : 0);
    this.body.scale.y = p.crouch ? 0.86 : 1;
    if (run > 0.2) torsoX += 0.12 * run;
    torso.rotation.x = torsoX;
    head.rotation.x = -torsoX * 0.6;
    armL.rotation.z = 0.08; armR.rotation.z = -0.08;
    if (this.action === 'collect') {
      const k = Math.sin((1 - this.actionTime / 0.7) * Math.PI);
      torso.rotation.x = 0.55 * k; armR.rotation.x = -1.25 * k; armL.rotation.x = -0.9 * k;
      this.body.position.y -= 0.12 * k;
    } else if (this.action === 'scan') {
      const k = Math.sin((1 - this.actionTime / 0.9) * Math.PI);
      armR.rotation.x = -1.45 * k; armR.rotation.z = -0.22 * k; head.rotation.x = -0.12 * k;
    } else if (this.action === 'interact') {
      const k = Math.sin((1 - this.actionTime / 0.6) * Math.PI);
      armR.rotation.x = -1.15 * k; armR.rotation.z = -0.1 * k;
    } else if (this.action === 'craft') {
      const k = Math.sin((1 - this.actionTime / 0.8) * Math.PI);
      armR.rotation.x = -0.95 * k; armL.rotation.x = -0.7 * k;
    }
    // Suit lamp / flashlight
    const fx = Math.sin(p.yaw), fz = Math.cos(p.yaw);
    this.light.position.set(p.x + fx * 0.45, p.y + (p.crouch ? 1.3 : 1.75), p.z + fz * 0.45);
    this.light.target.position.set(p.x + fx * 12, p.y + (p.crouch ? 0.9 : 1.2), p.z + fz * 12);
    const nightNeed = p.nightFactor || 0;
    this.light.intensity = p.flashlightOn ? 42 : 2 + nightNeed * 16;
    this.light.distance = p.flashlightOn ? 38 : 22;
    this.light.angle = p.flashlightOn ? 0.52 : 0.6;
    this.light.color.setHex(p.flashlightOn ? 0xfff2cf : 0xbfe9ff);
  }
}

// ============================== DRONE ==============================
export class Drone {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    const white = M(0xe3e9f2, 0x1c2c3c, 0.3, { metal: 0.5 }), dark = M(0x303a48, 0x0c1218, 0.3, { metal: 0.5 });
    part(this.group, G.sphere, white, [0, 0, 0], [0.34, 0.27, 0.4]);
    part(this.group, G.octa, basic(0x7df9ff), [0, 0.02, 0.34], [0.14, 0.12, 0.08]);
    part(this.group, G.box, dark, [0, -0.14, -0.05], [0.42, 0.1, 0.5]);
    this.ring = new THREE.Group(); this.group.add(this.ring);
    part(this.ring, G.torus, basic(0x5fe8ff), [0, 0, 0], [0.56, 0.56, 0.56], [Math.PI / 2, 0, 0]);
    for (const a of [0, 2.094, 4.188]) part(this.ring, G.box, dark, [Math.cos(a) * 0.56, 0, Math.sin(a) * 0.56], [0.42, 0.06, 0.18], [0, -a, 0.2]);
    part(this.ring, G.octa, basic(0x9ff4ff), [0.56, 0, 0], [0.08, 0.05, 0.08]);
    scene.add(this.group);
    this.pos = new THREE.Vector3(0, 3, 0);
    this.vel = new THREE.Vector3();
    this.mode = 'follow'; this.target = null; this.hover = 0; this.scanned = false; this.returnTimer = 0; this.bob = 0;
    this.light = new THREE.SpotLight(0xbfe6ff, 0, 22, 0.58, 0.65, 1.5);
    scene.add(this.light); scene.add(this.light.target);
  }
  startAssist(target) { this.mode = 'assist'; this.target = target; this.hover = 0; this.scanned = false; this.returnTimer = 0; }
  endAssist() { this.mode = 'return'; this.returnTimer = 0.9; this.target = null; }
  update(dt, playerPos, p) {
    this.bob += dt;
    const fx = Math.sin(p.yaw), fz = Math.cos(p.yaw);
    const desired = new THREE.Vector3();
    if (this.mode === 'assist' && this.target) {
      desired.set(this.target.x - 0.6, terrainHeight(this.target.x, this.target.z) + 3.0, this.target.z - 0.6);
    } else {
      desired.set(playerPos.x - fx * 1.3 + fz * 0.95, playerPos.y + 2.35 + Math.sin(this.bob * 2.2) * 0.12, playerPos.z - fz * 1.3 - fx * 0.95);
      if (this.mode === 'return') { this.returnTimer -= dt; if (this.returnTimer <= 0) this.mode = 'follow'; }
    }
    const k = Math.min(1, dt * (this.mode === 'assist' ? 3.2 : 4.5));
    this.pos.lerp(desired, k);
    this.group.position.copy(this.pos);
    this.ring.rotation.y += dt * 1.8;
    this.ring.rotation.x = Math.sin(this.bob * 1.3) * 0.12;
    this.group.rotation.y = angleLerp(this.group.rotation.y, p.yaw, dt * 3);
    let result = null;
    if (this.mode === 'assist' && this.target) {
      if (this.pos.distanceTo(desired) < 1.4) {
        this.hover += dt;
        if (this.hover > 1.5 && !this.scanned) {
          this.scanned = true; result = { scanDone: true, key: this.target.key, id: this.target.id, label: this.target.label };
          this.returnTimer = 0.7; this.mode = 'return'; this.target = null;
        }
      }
    }
    const on = !!p.droneLight;
    this.light.intensity = on ? 8 + (p.nightFactor || 0) * 26 + (this.mode === 'assist' ? 12 : 0) : 0;
    this.light.position.copy(this.pos); this.light.position.y -= 0.15;
    this.light.target.position.set(this.pos.x + fx * 2.5, this.pos.y - 4, this.pos.z + fz * 2.5);
    return result;
  }
}

// ============================== CREATURES ==============================
export function buildCreatureMesh(def) {
  const g = new THREE.Group();
  const bodyMat = M(def.body, def.body, 0.32, { metal: 0.1 }), dark = M(0x1b1d2a, 0x080a14, 0.2);
  const accent = basic(def.accent), bone = M(0xd8d0c0, 0x302820, 0.2);
  const parts = { legs: [], body: g };
  let bodyY = 1.25, bodyScale = [0.72, 0.62, 1.05], legH = 0.85, legW = 0.16, legZ = 0.55;
  const kind = def.kind;
  if (kind === 'passive') { bodyScale = [0.72, 0.66, 1.05]; bodyY = 1.18; legH = 0.95; legW = 0.14; legZ = 0.62; }
  else if (kind === 'defensive') { bodyScale = [0.9, 0.72, 1.2]; bodyY = 1.02; legH = 0.68; legW = 0.21; legZ = 0.7; }
  else if (kind === 'small_predator') { bodyScale = [0.52, 0.46, 0.9]; bodyY = 0.95; legH = 0.82; legW = 0.1; legZ = 0.52; }
  else if (kind === 'large_predator') { bodyScale = [1.05, 0.82, 1.55]; bodyY = 1.45; legH = 1.0; legW = 0.28; legZ = 0.92; }
  else if (kind === 'night') { bodyScale = [0.6, 0.52, 1.05]; bodyY = 1.1; legH = 0.88; legW = 0.11; legZ = 0.58; }
  else if (kind === 'mysterious') { bodyScale = [0.56, 0.62, 1.0]; bodyY = 1.4; legH = 1.12; legW = 0.1; legZ = 0.5; }
  const hull = new THREE.Group(); hull.position.y = bodyY; g.add(hull); parts.hull = hull;
  part(hull, G.ico, bodyMat, [0, 0, 0], bodyScale);
  part(hull, G.sphere, bodyMat, [0, -0.08, bodyScale[2] * 0.72], [bodyScale[0] * 0.72, bodyScale[1] * 0.68, bodyScale[0] * 0.65]); // chest
  // neck + head
  const neck = new THREE.Group(); neck.position.set(0, 0.15, bodyScale[2] * 0.82); hull.add(neck); parts.neck = neck;
  if (kind === 'passive') {
    part(neck, G.cyl, bodyMat, [0, 0.25, 0.16], [0.17, 0.72, 0.17], [0.75, 0, 0]);
    part(neck, G.sphere, bodyMat, [0, 0.6, 0.42], [0.26, 0.24, 0.34]);
    part(neck, G.sphere, basic(0x16222a), [0, 0.62, 0.72], [0.14, 0.12, 0.1]);
    part(neck, G.sphere, accent, [-0.16, 0.74, 0.4], 0.055); part(neck, G.sphere, accent, [0.16, 0.74, 0.4], 0.055);
    part(neck, G.cone, bone, [-0.15, 0.86, 0.34], [0.05, 0.28, 0.05], [-0.3, 0, -0.25]); part(neck, G.cone, bone, [0.15, 0.86, 0.34], [0.05, 0.28, 0.05], [-0.3, 0, 0.25]);
    for (let i = 0; i < 3; i++) part(hull, G.sphere, accent, [0, bodyScale[1] * 0.85 - i * 0.08, 0.35 - i * 0.38], [0.12, 0.08, 0.16]);
  } else if (kind === 'defensive') {
    part(neck, G.sphere, bodyMat, [0, 0.05, 0.32], [0.42, 0.36, 0.46]);
    part(neck, G.sphere, dark, [0, 0.0, 0.66], [0.26, 0.22, 0.2]);
    part(neck, G.cone, bone, [-0.36, 0.3, 0.32], [0.13, 0.7, 0.13], [-0.5, 0, -0.7]); part(neck, G.cone, bone, [0.36, 0.3, 0.32], [0.13, 0.7, 0.13], [-0.5, 0, 0.7]);
    part(neck, G.sphere, accent, [-0.24, 0.12, 0.6], 0.065); part(neck, G.sphere, accent, [0.24, 0.12, 0.6], 0.065);
    for (let i = 0; i < 5; i++) part(hull, G.cone, bone, [(i % 2 ? 0.32 : -0.32), bodyScale[1] * 0.9, 0.6 - i * 0.34], [0.17, 0.55, 0.17], [-0.15, 0, i % 2 ? 0.25 : -0.25]);
    part(hull, G.box, dark, [0, bodyScale[1] * 0.55, -0.2], [bodyScale[0] * 1.25, 0.18, bodyScale[2] * 1.3]);
  } else if (kind === 'small_predator') {
    part(neck, G.sphere, bodyMat, [0, 0.08, 0.24], [0.32, 0.28, 0.38]);
    part(neck, G.cone, dark, [0, 0.0, 0.56], [0.16, 0.32, 0.16], [Math.PI / 2, 0, 0]);
    part(neck, G.sphere, accent, [-0.18, 0.16, 0.42], 0.055); part(neck, G.sphere, accent, [0.18, 0.16, 0.42], 0.055);
    part(neck, G.cone, bone, [-0.16, 0.3, 0.2], [0.06, 0.42, 0.06], [-0.5, 0, -0.5]); part(neck, G.cone, bone, [0.16, 0.3, 0.2], [0.06, 0.42, 0.06], [-0.5, 0, 0.5]);
    part(hull, G.cone, accent, [0, bodyScale[1] * 0.8, 0.2], [0.08, 0.5, 0.08], [-0.5, 0, 0]);
    for (const s of [-1, 1]) part(neck, G.box, bone, [s * 0.25, -0.18, 0.46], [0.07, 0.42, 0.12], [0.9, 0, s * 0.45]); // sickle arms
  } else if (kind === 'large_predator') {
    part(neck, G.sphere, bodyMat, [0, 0.08, 0.42], [0.62, 0.52, 0.66]);
    part(neck, G.box, dark, [0, -0.06, 0.86], [0.62, 0.3, 0.52]);
    part(neck, G.box, bone, [0, 0.24, 0.86], [0.66, 0.16, 0.45]);
    for (const s of [-1, 1]) { part(neck, G.cone, bone, [s * 0.3, 0.36, 0.8], [0.1, 0.3, 0.1], [0, 0, -s * 0.3]); part(neck, G.cone, bone, [s * 0.22, -0.24, 0.98], [0.09, 0.36, 0.09], [Math.PI, 0, 0]); part(neck, G.sphere, accent, [s * 0.44, 0.22, 0.56], 0.09); }
    for (let i = 0; i < 5; i++) part(hull, G.cone, bone, [0, bodyScale[1] * 0.92, 0.9 - i * 0.52], [0.22, 0.72, 0.22], [-0.2, 0, 0]);
    part(hull, G.box, dark, [0, 0.2, -0.1], [bodyScale[0] * 1.2, 0.2, bodyScale[2] * 1.2]);
  } else if (kind === 'night') {
    part(neck, G.sphere, M(0x141a36, 0x0b1c44, 0.5), [0, 0.08, 0.26], [0.3, 0.26, 0.4]);
    part(neck, G.sphere, accent, [-0.18, 0.16, 0.44], 0.06); part(neck, G.sphere, accent, [0.18, 0.16, 0.44], 0.06);
    for (let i = 0; i < 4; i++) part(hull, G.cone, accent, [0, bodyScale[1] * 0.85, 0.55 - i * 0.4], [0.07, 0.5, 0.07], [-0.55, 0, 0]);
    part(hull, G.sphere, basic(0x1a2244), [-bodyScale[0] * 0.6, 0.1, 0], [0.18, 0.5, 0.6]); // shadow fins
    part(hull, G.sphere, basic(0x1a2244), [bodyScale[0] * 0.6, 0.1, 0], [0.18, 0.5, 0.6]);
  } else {
    part(neck, G.cyl, bodyMat, [0, 0.34, 0.12], [0.13, 0.85, 0.13], [0.65, 0, 0]);
    part(neck, G.sphere, bodyMat, [0, 0.76, 0.38], [0.25, 0.22, 0.36]);
    part(neck, G.sphere, accent, [-0.16, 0.84, 0.5], 0.06); part(neck, G.sphere, accent, [0.16, 0.84, 0.5], 0.06);
    part(neck, G.torus, accent, [0, 0.48, 0.2], [0.2, 0.2, 0.2], [Math.PI / 2, 0, 0]);
    for (let i = 0; i < 4; i++) part(hull, G.octa, accent, [0, bodyScale[1] * 0.95 + 0.05, 0.55 - i * 0.38], [0.08, 0.22, 0.08]);
  }
  // tail
  const tail = new THREE.Group(); tail.position.set(0, 0.05, -bodyScale[2] * 0.88); hull.add(tail); parts.tail = tail;
  if (kind === 'passive') part(tail, G.sphere, bodyMat, [0, 0, -0.16], [0.13, 0.13, 0.26]);
  else if (kind === 'large_predator') { part(tail, G.cone, bodyMat, [0, 0.05, -0.75], [0.3, 1.7, 0.3], [-Math.PI / 2, 0, 0]); part(tail, G.cone, bone, [0, 0.05, -1.8], [0.14, 0.7, 0.14], [-Math.PI / 2, 0, 0]); }
  else if (kind === 'mysterious') { part(tail, G.cyl, bodyMat, [0, 0.25, -0.5], [0.07, 1.15, 0.07], [1.0, 0, 0]); part(tail, G.octa, accent, [0, 0.8, -1.0], [0.16, 0.32, 0.16]); part(tail, G.torus, accent, [0, 0.48, -0.62], [0.2, 0.2, 0.2], [0.6, 0, 0]); }
  else if (kind === 'night') { part(tail, G.cyl, bodyMat, [0, 0.1, -0.5], [0.08, 1.1, 0.08], [1.2, 0, 0]); part(tail, G.octa, accent, [0, 0.55, -1.0], [0.09, 0.24, 0.09]); }
  else if (kind === 'small_predator') { part(tail, G.cone, dark, [0, 0.08, -0.55], [0.11, 1.1, 0.11], [-Math.PI / 2 - 0.25, 0, 0]); part(tail, G.octa, accent, [0, 0.22, -1.1], [0.09, 0.2, 0.09]); }
  else part(tail, G.cone, dark, [0, 0.02, -0.3], [0.16, 0.62, 0.16], [-Math.PI / 2, 0, 0]);
  // legs
  const xs = kind === 'large_predator' || kind === 'defensive' ? 0.52 : 0.34;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const p = new THREE.Group(); p.position.set(sx * xs * bodyScale[0] / 0.72, legH, sz * legZ); g.add(p);
    part(p, G.cyl, bodyMat, [0, -legH * 0.46, 0], [legW * 1.15, legH * 0.92, legW * 1.15]);
    part(p, G.box, dark, [0, -legH * 0.95, 0.06], [legW * 2.0, legH * 0.16, legW * 2.5]);
    if (kind === 'passive' || kind === 'mysterious') part(p, G.sphere, accent, [0, -legH * 0.25, 0.02], [legW * 1.4, legH * 0.12, legW * 1.4]);
    const pivot = p;
    pivot.userData.phase = (sx * sz > 0 ? 0 : Math.PI);
    parts.legs.push(pivot);
  }
  return { group: g, parts, bodyY, legH };
}

export class Creature {
  constructor(scene, species, x, z, homeR, uid, rng = Math.random) {
    this.scene = scene; this.species = species; this.def = SPECIES[species];
    this.uid = uid; this.home = { x, z }; this.homeR = homeR;
    const built = buildCreatureMesh(this.def);
    this.mesh = built.group; this.parts = built.parts;
    this.mesh.scale.setScalar(this.def.size);
    scene.add(this.mesh);
    this.x = x; this.z = z; this.y = terrainHeight(x, z);
    this.yaw = rng() * Math.PI * 2; this.targetYaw = this.yaw;
    this.state = 'idle'; this.stateTimer = 1 + rng() * 3; this.thinkTimer = 0.1 + rng() * 0.4;
    this.target = null; this.health = this.def.health; this.maxHealth = this.def.health;
    this.phase = rng() * 6; this.speedNow = 0; this.attackCd = 0; this.dead = false; this.detected = false; this.alerted = false; this.growlCd = 2 + rng() * 4;
    this.rng = makeRng(uid * 977 + 13);
    this.wander();
    this.startIdle(rng() * 2);
  }
  startIdle(t) { this.state = 'idle'; this.stateTimer = t ?? (1.6 + this.rng() * 3.4); this.speedNow = 0; }
  wander() {
    const a = this.rng() * Math.PI * 2, r = 2 + this.rng() * this.homeR;
    let tx = this.home.x + Math.cos(a) * r, tz = this.home.z + Math.sin(a) * r;
    const d = Math.hypot(tx, tz); if (d > WORLD.radius - 5) { tx *= (WORLD.radius - 6) / d; tz *= (WORLD.radius - 6) / d; }
    this.target = { x: tx, z: tz };
    return this.target;
  }
  enter(state, timer) {
    this.state = state; this.stateTimer = timer ?? 1;
    if (state === 'detect') { this.alerted = true; this.detected = true; }
    if (state === 'idle') { this.detected = false; this.alerted = false; }
    if (state === 'patrol' || state === 'explore') this.wander();
    if (state === 'return') this.target = { x: this.home.x, z: this.home.z };
    if (state === 'flee') this.target = null;
  }
  pickFleeTarget(px, pz) {
    let dx = this.x - px, dz = this.z - pz; const d = Math.hypot(dx, dz) || 1; dx /= d; dz /= d;
    // bias toward home area but away from player
    let tx = this.x + dx * 16 + (this.home.x - this.x) * 0.35, tz = this.z + dz * 16 + (this.home.z - this.z) * 0.35;
    const r = Math.hypot(tx, tz); if (r > WORLD.radius - 6) { tx *= (WORLD.radius - 7) / r; tz *= (WORLD.radius - 7) / r; }
    return { x: tx, z: tz };
  }
  face(tx, tz, dt, rate = 5) { this.targetYaw = Math.atan2(tx - this.x, tz - this.z); this.yaw = angleLerp(this.yaw, this.targetYaw, dt * rate); }
  moveToward(tx, tz, speed, dt) {
    const dx = tx - this.x, dz = tz - this.z, d = Math.hypot(dx, dz);
    if (d < 0.25) { this.speedNow = 0; return true; }
    this.face(tx, tz, dt, 6);
    const nx = this.x + (dx / d) * speed * dt, nz = this.z + (dz / d) * speed * dt;
    if (Math.hypot(nx, nz) < WORLD.radius - 3) { this.x = nx; this.z = nz; }
    this.speedNow = speed;
    return false;
  }
  update(dt, ctx) {
    if (this.dead) return;
    const { playerPos: pp, nightFactor = 0, playerCrouch = false, damagePlayer, sfx } = ctx;
    const def = this.def;
    const dxp = pp.x - this.x, dzp = pp.z - this.z, distP = Math.hypot(dxp, dzp) || 0.001;
    const night = nightFactor > 0.55;
    let detect = def.detect;
    if (night) detect *= (def.kind === 'night' ? 1.55 : 0.82);
    if (playerCrouch) detect *= 0.62;
    if (ctx.weather === 'dust') detect *= 0.78;
    if (def.kind === 'night' && !night) detect *= 0.45;
    const canNotice = !ctx.playerSheltered || distP < 4;
    this.stateTimer -= dt; this.attackCd = Math.max(0, this.attackCd - dt); this.growlCd -= dt;
    this.thinkTimer -= dt;

    // ---- state transitions ----
    if (this.state === 'idle' || this.state === 'patrol' || this.state === 'explore' && def.kind !== 'mysterious' || this.state === 'return') {
      const aggressiveNow = def.kind === 'small_predator' || def.kind === 'large_predator' || (def.kind === 'night' && night);
      const trigger = def.kind === 'defensive' ? detect * 0.62 : def.kind === 'mysterious' ? detect : detect;
      if (canNotice && distP < trigger) {
        if (def.kind === 'passive') { this.enter('detect', 0.45); }
        else if (def.kind === 'mysterious') { this.enter('detect', 0.7); }
        else if (aggressiveNow) { if (this.state !== 'return' || distP < detect * 0.8) this.enter('detect', 0.55); }
        else if (def.kind === 'defensive' && (distP < def.attackRange + 1.2)) this.enter('detect', 0.65);
      }
      if (this.stateTimer <= 0) {
        if (this.state === 'return') { this.enter('idle', 1.5 + this.rng() * 2.5); }
        else {
          const r = this.rng();
          if (r < 0.45) { this.enter('patrol'); this.state = 'patrol'; }
          else if (r < 0.78) { this.enter('explore'); this.state = 'explore'; }
          else { this.state = 'idle'; this.stateTimer = 1.5 + this.rng() * 3; }
        }
      }
    }

    // ---- active states ----
    if (this.state === 'idle') {
      this.speedNow = 0;
    } else if (this.state === 'patrol' || this.state === 'explore') {
      this.stateTimer -= dt;
      if (!this.target) this.wander();
      const reached = this.moveToward(this.target.x, this.target.z, def.speed * (def.kind === 'night' && !night ? 0.6 : 0.78), dt);
      if (reached) {
        this.target = null;
        this.stateTimer = Math.min(this.stateTimer, this.state === 'patrol' ? 0.5 + this.rng() * 1.3 : 1.0);
      }
      if (this.stateTimer <= 0) { this.enter('idle', 1.2 + this.rng() * 2.2); }
    } else if (this.state === 'detect') {
      this.speedNow = 0; this.face(pp.x, pp.z, dt, 8);
      if (this.growlCd <= 0) { sfx && sfx(def.kind === 'passive' ? 'creature_chirp' : 'creature_alert', { species: this.species, dist: distP }); this.growlCd = 2.5; }
      if (this.stateTimer <= 0) {
        if (def.kind === 'passive') { this.enter('flee', 4.2); this.target = this.pickFleeTarget(pp.x, pp.z); sfx && sfx('creature_flee', { dist: distP }); }
        else if (def.kind === 'mysterious') {
          // curious: shadow the player at a safe distance
          const a = Math.atan2(this.z - pp.z, this.x - pp.x) + (this.rng() - 0.5) * 0.7, r = 6.5 + this.rng() * 2.5;
          let tx = pp.x + Math.cos(a) * r, tz = pp.z + Math.sin(a) * r;
          const rr = Math.hypot(tx, tz); if (rr > WORLD.radius - 8) { tx *= (WORLD.radius - 9) / rr; tz *= (WORLD.radius - 9) / rr; }
          this.target = { x: tx, z: tz }; this.state = 'explore'; this.stateTimer = 5.5; this.alerted = false;
        } else if (def.kind === 'defensive') {
          if (distP < def.attackRange + 1.6) this.enter('chase', 6);
          else this.enter('return', 20);
        } else if (def.kind === 'night' && !night) { this.enter('idle', 2.5); }
        else { this.enter('chase', 12); }
      }
    } else if (this.state === 'chase') {
      const leash = def.kind === 'defensive' ? this.homeR + 6 : this.homeR + 24;
      if (Math.hypot(this.x - this.home.x, this.z - this.home.z) > leash || distP > detect * 2.1) { this.enter('return', 25); }
      else if (distP <= def.attackRange) { this.enter('attack', 1.1); }
      else {
        this.moveToward(pp.x, pp.z, def.runSpeed * (night && def.kind === 'night' ? 1.08 : 1) * (def.kind === 'defensive' ? 0.9 : 1), dt);
        if (def.kind === 'small_predator' && this.health < this.maxHealth * 0.35) { this.enter('flee', 4.5); this.target = this.pickFleeTarget(pp.x, pp.z); }
        if (this.growlCd <= 0) { sfx && sfx('creature_hunt', { species: this.species, dist: distP }); this.growlCd = 3; }
      }
    } else if (this.state === 'attack') {
      this.speedNow = 0; this.face(pp.x, pp.z, dt, 10);
      if (distP > def.attackRange * 1.45) { this.enter('chase', 8); }
      else {
        if (this.attackCd <= 0) {
          this.attackCd = 1.45; this.stateTimer = 0.75;
          const lunge = 0;
          if (ctx.playerInvulnerable) { /* ignored during respawn grace */ }
          else damagePlayer && damagePlayer(def.damage, def, this.x, this.z);
          sfx && sfx('creature_attack', { species: this.species, dist: distP });
        }
        if (this.stateTimer <= 0) {
          if (def.kind === 'defensive' && (distP > def.attackRange * 1.1 || this.rng() < 0.35)) this.enter('chase', 4);
          else this.enter('chase', 8);
        }
      }
    } else if (this.state === 'flee') {
      if (!this.target) this.target = this.pickFleeTarget(pp.x, pp.z);
      if (distP < 3.0) this.target = this.pickFleeTarget(pp.x, pp.z);
      this.moveToward(this.target.x, this.target.z, def.runSpeed * (def.kind === 'night' && !night ? 0.7 : 1.0), dt);
      if (this.stateTimer <= 0) { this.enter('return', 22); this.health = Math.min(this.maxHealth, this.health + 15); }
    } else if (this.state === 'return') {
      const dHome = Math.hypot(this.x - this.home.x, this.z - this.home.z);
      if (dHome < 1.2 || this.stateTimer <= 0) { this.x = this.x; this.enter('idle', 1.2 + this.rng() * 2); }
      else this.moveToward(this.home.x, this.home.z, def.speed * 1.05, dt);
    }
    // safety: if state 'patrol'/'explore' target reached, wait for timer
    if ((this.state === 'patrol' || this.state === 'explore') && this.speedNow === 0 && this.stateTimer > 0) this.speedNow = 0;

    // ---- terrain + animation ----
    this.y = terrainHeight(this.x, this.z);
    const bobAmp = (def.kind === 'large_predator' || def.kind === 'defensive') ? 0.06 : 0.035;
    this.mesh.position.set(this.x, this.y + Math.abs(Math.sin(this.phase)) * bobAmp * (this.speedNow > 0.2 ? 1 : 0.2), this.z);
    this.mesh.rotation.y = this.yaw;
    const speedFactor = this.speedNow > 0.2 ? (this.speedNow > def.speed ? 2.35 : 1.85) : 0.9;
    this.phase += dt * speedFactor * (this.speedNow > 0.2 ? 2.1 : 0.8);
    const moving = this.speedNow > 0.2 ? 1 : 0;
    for (const leg of this.parts.legs) {
      const target = moving ? Math.sin(this.phase + leg.userData.phase) * (this.speedNow > def.speed ? 0.72 : 0.48) : 0;
      leg.rotation.x += (target - leg.rotation.x) * Math.min(1, dt * 10);
    }
    if (this.parts.tail) { this.parts.tail.rotation.y = Math.sin(this.phase * 0.7 + this.uid) * (moving ? 0.25 : 0.12); this.parts.tail.rotation.x = -0.1 + Math.sin(this.phase * 0.9) * 0.08; }
    if (this.parts.neck) {
      const alert = this.state === 'detect' || this.state === 'chase' || this.state === 'attack';
      this.parts.neck.rotation.x = (alert ? -0.15 : 0.05) + Math.sin(this.phase * 0.5 + this.uid) * 0.06;
    }
    if (this.parts.hull) this.parts.hull.rotation.z = moving ? Math.sin(this.phase) * 0.035 : 0;
  }
}

function makeRng(seed) { let s = (Math.abs(Math.floor(seed)) % 2147483646) + 1; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }

export function spawnCreatures(scene) {
  const list = []; let uid = 1;
  for (const sp of CREATURE_SPAWNS) {
    const rng = makeRng(sp.x * 31 + sp.z * 17 + 5);
    for (let i = 0; i < sp.count; i++) {
      let x = sp.x, z = sp.z;
      for (let tries = 0; tries < 20; tries++) {
        const a = rng() * Math.PI * 2, r = Math.sqrt(rng()) * sp.r;
        x = sp.x + Math.cos(a) * r; z = sp.z + Math.sin(a) * r;
        if (Math.hypot(x, z) < WORLD.radius - 6 && Math.hypot(x - WORLD.lake.x, z - WORLD.lake.z) > 20) break;
      }
      const c = new Creature(scene, sp.species, x, z, sp.r, uid++, rng);
      list.push(c);
    }
  }
  return list;
}

export function nearestCreature(creatures, x, z, maxDist = 999) {
  let best = null, bd = maxDist;
  for (const c of creatures) { if (c.dead) continue; const d = Math.hypot(c.x - x, c.z - z); if (d < bd) { bd = d; best = c; } }
  return best;
}
