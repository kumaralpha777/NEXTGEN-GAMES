// Hand-built low-poly landmarks: wreck, Helios Station, ruins, obelisk and cavern.
import * as THREE from 'three';
import { terrainHeight } from './terrain.js';
import { LANDMARKS } from './data_world.js';
import { M, part, makeNodeMesh } from './props.js';

const G = {
  box: new THREE.BoxGeometry(1, 1, 1), cyl: new THREE.CylinderGeometry(1, 1, 1, 10), cone: new THREE.ConeGeometry(1, 1, 8),
  dodeca: new THREE.DodecahedronGeometry(1, 0), octa: new THREE.OctahedronGeometry(1, 0), sphere: new THREE.SphereGeometry(1, 10, 8),
  torus: new THREE.TorusGeometry(1, 0.12, 6, 22), ico: new THREE.IcosahedronGeometry(1, 1), tetra: new THREE.TetrahedronGeometry(1, 0),
};
const glow = (c) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false });
function makeRng(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }

function echoLogMesh() {
  const g = new THREE.Group();
  part(g, G.box, M(0x2a3440, 0x0e2634, 0.4, { metal: 0.4 }), [0, 0.22, 0], [0.62, 0.44, 0.46], [0.8, 0.3, 0]);
  part(g, G.box, glow(0xffc857), [0.06, 0.46, 0.02], [0.36, 0.06, 0.26], [0.8, 0.3, 0]);
  part(g, G.torus, glow(0xffd27a), [-0.3, 0.55, -0.1], [0.2, 0.2, 0.2], [Math.PI / 2, 0, 0]);
  return g;
}

export function buildLandmarks(world) {
  const { scene } = world;
  const rnd = makeRng(2027);

  // ================= CRASH LANDING ZONE =================
  {
    const wx = LANDMARKS.wreck.x, wz = LANDMARKS.wreck.z, y = terrainHeight(wx, wz);
    const g = new THREE.Group();
    g.position.set(wx, y, wz); g.rotation.y = 0.55;
    const hull = M(0x525a67, 0x101820, 0.12, { metal: 0.62 }), hullDark = M(0x2d343e, 0x080c12, 0.15, { metal: 0.55 });
    const char = M(0x1b1d22, 0x241008, 0.35, { metal: 0.3 }), orange = M(0xd47a32, 0x5a2608, 0.5, { metal: 0.3 });
    part(g, G.cyl, hull, [0, 1.7, 0], [2.25, 5.4, 2.25], [0, 0, Math.PI / 2]);
    part(g, G.cone, hull, [6.8, 1.55, 0], [2.25, 3.0, 2.25], [0, 0, -Math.PI / 2]);
    part(g, G.cyl, char, [-5.8, 1.35, 0.4], [2.05, 1.6, 2.05], [0, 0, Math.PI / 2 + 0.08]);
    part(g, G.cyl, M(0xd9e2ec, 0x1a2630, 0.2, { metal: 0.3 }), [1.6, 1.7, 0], [2.29, 0.55, 2.29], [0, 0, Math.PI / 2]);
    part(g, G.cyl, orange, [-2.5, 1.7, 0], [2.28, 0.38, 2.28], [0, 0, Math.PI / 2]);
    part(g, G.box, hullDark, [0.5, 1.0, -4.3], [4.4, 0.26, 5.4], [0.12, 0.05, 0.38]);
    part(g, G.box, hull, [-2.0, 1.25, 3.2], [3.2, 0.22, 3.4], [-0.2, 0.2, -0.5]);
    part(g, G.cyl, hullDark, [-2.4, 1.25, -3.1], [0.95, 2.0, 0.95], [0, 0, Math.PI / 2]);
    part(g, G.cyl, char, [-3.9, 1.25, -3.1], [0.62, 0.5, 0.62], [0, 0, Math.PI / 2]);
    part(g, G.box, glow(0xff7a45), [2.2, 2.8, 1.45], [0.9, 0.18, 0.06], [0, 0, 0]);
    part(g, G.box, glow(0x62e8ff), [-0.4, 2.35, 2.02], [0.7, 0.32, 0.06], [0.15, 0, 0]);
    part(g, G.cyl, hullDark, [3.0, 0.65, 1.6], [0.18, 1.4, 0.18], [0.4, 0, 0.5]);
    part(g, G.cyl, hullDark, [-1.5, 0.65, 1.8], [0.18, 1.4, 0.18], [-0.4, 0, 0.2]);
    scene.add(g);
    for (const d of [-4.4, 0, 4.4]) world.addObstacle(wx + Math.cos(0.55) * d, wz - Math.sin(0.55) * d, 2.35);
    // scattered torn hull plates
    const debris = [[-10, 29, 3.2], [11, 31, 2.4], [-13, 22, 2.0], [13, 19, 2.6], [0, 37, 3.8], [-17, 32, 1.8], [17, 27, 2.2], [8, 8, 1.6], [-11, 8, 1.9]];
    for (let i = 0; i < debris.length; i++) {
      const [dx, dz, s] = debris[i], gy = terrainHeight(dx, dz);
      const m = new THREE.Mesh(i % 2 ? G.box : G.tetra, i % 3 === 0 ? char : hullDark);
      m.position.set(dx, gy + 0.25 + s * 0.05, dz);
      m.scale.set(s, 0.22 + rnd() * 0.3, s * (0.5 + rnd() * 0.5));
      m.rotation.set(rnd() * 0.8, rnd() * 3, rnd() * 0.7);
      scene.add(m);
    }
    // ship beacon console
    const b = new THREE.Group(); const bx = LANDMARKS.beacon.x, bz = LANDMARKS.beacon.z, by = terrainHeight(bx, bz);
    b.position.set(bx, by, bz); b.rotation.y = -0.25;
    part(b, G.box, hullDark, [0, 0.5, 0], [1.7, 1.0, 1.2]);
    part(b, G.box, hull, [0, 1.15, 0], [1.85, 0.22, 1.3]);
    part(b, G.box, M(0x24323f), [0, 1.62, -0.2], [1.5, 0.95, 0.28], [-0.35, 0, 0]);
    const screen = part(b, G.box, glow(0x5fe8ff), [0, 1.66, -0.02], [1.08, 0.5, 0.04], [-0.35, 0, 0]);
    part(b, G.cyl, hull, [-0.7, 2.65, -0.4], [0.07, 3.2, 0.07]);
    const tip = part(b, G.sphere, glow(0xffb454), [-0.7, 4.3, -0.4], 0.16);
    part(b, G.torus, M(0xb45f3c, 0x3a1a08, 0.3, { metal: 0.6 }), [-0.7, 3.0, -0.4], [0.34, 0.34, 0.34], [Math.PI / 2, 0, 0]);
    scene.add(b);
    world.addObstacle(bx, bz, 1.15);
    world.addInteractable({ id: 'beacon', kind: 'beacon', label: 'Activate Ship Beacon', x: bx, z: bz, radius: 3.2, scanKey: 'beacon', beaconScreen: screen, beaconTip: tip });
    world.addScanTarget({ key: 'wreck', x: wx, z: wz, y: y + 2.5, radius: 8.5, label: 'ISV Ariadne Wreckage' });
  }

  // ================= HELIOS RESEARCH FACILITY =================
  {
    const fx = 42, fz = 42.5, y = terrainHeight(fx, fz);
    const metal = M(0x77828f, 0x14202a, 0.14, { metal: 0.55 }), dark = M(0x28313d, 0x090e14, 0.2, { metal: 0.45 });
    const white = M(0xc6d0dc, 0x18242e, 0.2, { metal: 0.3 }), cyan = M(0x5fe8ff, 0x1788b0, 1.6), amber = M(0xffb454, 0xb4560c, 1.5);
    const g = new THREE.Group(); g.position.set(fx, y, fz);
    part(g, G.box, dark, [0, 0.2, 0], [12.2, 0.4, 8.2]);
    part(g, G.box, metal, [0, 2.6, 0], [11.2, 4.6, 7.0]);
    part(g, G.box, white, [0, 5.05, 0], [12.0, 0.4, 7.8]);
    part(g, G.box, M(0x1b6fd1, 0x0c3a70, 0.25, { metal: 0.35 }), [0, 1.2, 3.54], [2.0, 2.4, 0.16]);
    part(g, G.box, cyan, [0, 2.85, 3.58], [2.2, 0.18, 0.08]);
    for (const x of [-4.0, -2.5, 2.5, 4.0]) part(g, G.box, M(0x173a52, 0x0b6c98, 1.1), [x, 3.35, 3.54], [1.15, 0.9, 0.08]);
    part(g, G.box, amber, [0, 4.65, 3.56], [3.0, 0.22, 0.1]);
    part(g, G.cyl, dark, [-4.9, 2.5, 3.72], [0.32, 5.0, 0.32]);
    part(g, G.cyl, dark, [4.9, 2.5, 3.72], [0.32, 5.0, 0.32]);
    // roof antenna + dish
    part(g, G.cyl, dark, [3.8, 7.2, -1.8], [0.12, 4.0, 0.12]);
    part(g, G.sphere, white, [3.8, 9.0, -1.8], [1.15, 0.3, 1.15], [0.55, 0.2, 0.2]);
    part(g, G.sphere, glow(0x7df9ff), [3.8, 9.25, -1.65], 0.16);
    part(g, G.box, dark, [-3.6, 5.9, 1.6], [2.0, 1.1, 1.6]);
    part(g, G.cyl, dark, [-3.6, 6.9, 1.6], [0.4, 1.0, 0.4]);
    scene.add(g);
    for (const x of [-3.8, 0, 3.8]) world.addObstacle(fx + x, fz, 3.4);
    world.addScanTarget({ key: 'lab_terminal', x: fx, z: fz, y: y + 3.2, radius: 9.5, label: 'Helios Station Main Lab' });
    // solar arrays and crates
    for (const [sx, sz] of [[31, 44], [32, 39], [52, 44]]) {
      const sy = terrainHeight(sx, sz); const s = new THREE.Group(); s.position.set(sx, sy, sz);
      part(s, G.cyl, dark, [0, 0.7, 0], [0.14, 1.4, 0.14]);
      part(s, G.box, M(0x183c64, 0x0d5a9c, 0.85, { metal: 0.4 }), [0, 1.55, 0], [3.6, 0.14, 2.2], [0.45, 0.2, 0]);
      scene.add(s); world.addObstacle(sx, sz, 1.1);
    }
    for (const [cx, cz] of [[32.5, 48.5], [50.5, 30.5], [28.5, 44], [51.5, 48.5]]) {
      const cy = terrainHeight(cx, cz); const c = new THREE.Group(); c.position.set(cx, cy, cz); c.rotation.y = rnd() * 1.5;
      part(c, G.box, M(0x4c5a68, 0x101c26, 0.2, { metal: 0.4 }), [0, 0.55, 0], [1.5, 1.1, 1.2]);
      part(c, G.box, amber, [0, 0.75, 0.61], [0.8, 0.16, 0.04]);
      scene.add(c); world.addObstacle(cx, cz, 1.0);
    }
    // lab terminals
    const addTerminal = (id, tx, tz, yaw) => {
      const ty = terrainHeight(tx, tz); const t = new THREE.Group(); t.position.set(tx, ty, tz); t.rotation.y = yaw;
      part(t, G.box, dark, [0, 0.45, 0], [1.35, 0.9, 0.85]);
      part(t, G.box, metal, [0, 1.0, 0.05], [1.5, 0.18, 1.0]);
      part(t, G.box, M(0x223240), [0, 1.55, -0.22], [1.35, 1.0, 0.22], [-0.25, 0, 0]);
      const scr = part(t, G.box, glow(0x62e8ff), [0, 1.6, -0.08], [1.0, 0.62, 0.04], [-0.25, 0, 0]);
      part(t, G.box, amber, [0.38, 1.12, 0.28], [0.32, 0.08, 0.3]);
      scene.add(t); world.addObstacle(tx, tz, 1.0);
      world.addInteractable({ id, kind: 'lab_terminal', label: 'Restore Lab Terminal', x: tx, z: tz, radius: 3.3, scanKey: 'lab_terminal', terminalScreen: scr });
    };
    addTerminal('terminal_a', LANDMARKS.terminal_a.x, LANDMARKS.terminal_a.z, 0.3);
    addTerminal('terminal_b', LANDMARKS.terminal_b.x, LANDMARKS.terminal_b.z, -0.5);
    const e = echoLogMesh(); e.position.set(LANDMARKS.echo_lab.x, terrainHeight(LANDMARKS.echo_lab.x, LANDMARKS.echo_lab.z), LANDMARKS.echo_lab.z); e.rotation.y = 0.8; scene.add(e);
    world.addInteractable({ id: 'echo_lab', kind: 'echo_log', label: 'Recover Echo Log 01', x: LANDMARKS.echo_lab.x, z: LANDMARKS.echo_lab.z, radius: 3.0, scanKey: 'expedition_cache', mesh: e });
  }

  // ================= ANCIENT ALIEN RUINS =================
  {
    const stone = M(0x27253d, 0x180a3a, 0.5, { metal: 0.15 }), stoneLite = M(0x4b3f70, 0x24104e, 0.5), rune = glow(0x8f7dff), runeCyan = glow(0x62e8ff);
    const cx = 0, cz = -54, cy = terrainHeight(cx, cz);
    const platform = new THREE.Mesh(new THREE.CylinderGeometry(7.0, 7.5, 0.35, 10), stoneLite);
    platform.position.set(cx, cy + 0.12, cz); scene.add(platform);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(7.2, 0.09, 5, 40), rune); ring.rotation.x = Math.PI / 2; ring.position.set(cx, cy + 0.34, cz); scene.add(ring);
    const addMonolith = (id, mx, mz, tilt) => {
      const my = terrainHeight(mx, mz); const m = new THREE.Group(); m.position.set(mx, my, mz); m.rotation.set(0.04, tilt, 0.07);
      part(m, G.box, stone, [0, 0.35, 0], [2.4, 0.7, 1.6]);
      part(m, G.box, stone, [0, 4.1, 0], [1.75, 7.2, 0.95]);
      part(m, G.cone, stone, [0, 8.05, 0], [1.25, 0.7, 0.7], [0, Math.PI / 4, 0]);
      for (let i = 0; i < 4; i++) part(m, G.box, i % 2 ? rune : runeCyan, [0.15 * Math.sin(i * 2), 1.9 + i * 1.25, 0.5], [0.55 - i * 0.06, 0.16, 0.05], [0, 0, 0.35 - i * 0.22]);
      part(m, G.octa, rune, [0, 8.8, 0], [0.28, 0.42, 0.28]);
      scene.add(m); world.addObstacle(mx, mz, 1.5);
      world.addScanTarget({ key: 'ruins_monolith', x: mx, z: mz, y: my + 4.5, radius: 4.2, label: 'Echo Monolith' });
    };
    addMonolith('mono_a', LANDMARKS.monolith_a.x, LANDMARKS.monolith_a.z, 0.5);
    addMonolith('mono_b', LANDMARKS.monolith_b.x, LANDMARKS.monolith_b.z, -0.7);
    addMonolith('mono_c', LANDMARKS.monolith_c.x, LANDMARKS.monolith_c.z, 1.2);
    // outer standing stones
    for (let i = 0; i < 7; i++) {
      const a = i * 0.9 + 0.4, r = 11.5 + (i % 2) * 1.4, sx = cx + Math.cos(a) * r, sz = cz + Math.sin(a) * r, sy = terrainHeight(sx, sz);
      const s = new THREE.Mesh(G.box, stone); s.position.set(sx, sy + 1.3, sz); s.scale.set(0.95, 2.6 + (i % 3) * 0.6, 0.7); s.rotation.set(0.06, a, 0.1 * Math.sin(i)); scene.add(s);
      if (i % 2 === 0) world.addObstacle(sx, sz, 0.85);
    }
    // resonance conduit
    const dx = LANDMARKS.ruins_device.x, dz = LANDMARKS.ruins_device.z, dy = terrainHeight(dx, dz);
    const d = new THREE.Group(); d.position.set(dx, dy, dz);
    part(d, G.cyl, stone, [0, 0.25, 0], [1.35, 0.5, 1.35]);
    part(d, G.cyl, stoneLite, [0, 0.75, 0], [0.8, 0.55, 0.8]);
    part(d, G.torus, glow(0x9a8cff), [0, 1.1, 0], [0.95, 0.95, 0.95], [Math.PI / 2, 0, 0]);
    const conduitCrystal = part(d, G.octa, M(0xc6a8ff, 0x7a4cff, 1.9), [0, 2.1, 0], [0.55, 0.95, 0.55]);
    part(d, G.torus, glow(0x62e8ff), [0, 2.1, 0], [1.0, 1.0, 1.0], [0.3, 0, 0.4]);
    const dl = new THREE.PointLight(0x9a7cff, 16, 16, 1.8); dl.position.set(dx, dy + 2.2, dz); scene.add(dl);
    scene.add(d); world.addObstacle(dx, dz, 1.15);
    world.addInteractable({ id: 'ruins_device', kind: 'ruins_device', label: 'Examine Resonance Conduit', x: dx, z: dz, radius: 3.6, scanKey: 'ruins_device', conduitCrystal, conduitLight: dl, conduitRing: d.children[3] });
    // signal obelisk
    const ox = LANDMARKS.signal_obelisk.x, oz = LANDMARKS.signal_obelisk.z, oy = terrainHeight(ox, oz);
    const o = new THREE.Group(); o.position.set(ox, oy, oz);
    part(o, G.box, stone, [0, 0.4, 0], [3.4, 0.8, 3.4]);
    part(o, G.box, stoneLite, [0, 1.05, 0], [2.7, 0.5, 2.7]);
    part(o, G.box, stone, [0, 5.6, 0], [2.05, 8.6, 2.05]);
    part(o, G.cone, stone, [0, 10.5, 0], [1.58, 1.6, 1.58], [0, Math.PI / 4, 0]);
    for (let i = 0; i < 5; i++) {
      part(o, G.box, i % 2 ? glow(0x62e8ff) : glow(0x9a8cff), [0, 2.6 + i * 1.45, 1.04], [0.9 - (i % 2) * 0.3, 0.2, 0.05]);
      part(o, G.box, i % 2 ? glow(0x62e8ff) : glow(0x9a8cff), [1.04, 2.6 + i * 1.45, 0], [0.05, 0.2, 0.9 - (i % 2) * 0.3]);
    }
    const orb = part(o, G.octa, glow(0x9ff4ff), [0, 12.5, 0], [0.65, 1.0, 0.65]);
    const ol = new THREE.PointLight(0x62d8ff, 22, 24, 1.7); ol.position.set(ox, oy + 7, oz); scene.add(ol);
    scene.add(o); world.addObstacle(ox, oz, 1.9);
    world.addInteractable({ id: 'signal_obelisk', kind: 'signal_obelisk', label: 'Touch Signal Obelisk', x: ox, z: oz, radius: 4.0, scanKey: 'signal_obelisk', obeliskOrb: orb, obeliskLight: ol });
    const e = echoLogMesh(); e.position.set(LANDMARKS.echo_ruins.x, terrainHeight(LANDMARKS.echo_ruins.x, LANDMARKS.echo_ruins.z), LANDMARKS.echo_ruins.z); e.rotation.y = -0.6; scene.add(e);
    world.addInteractable({ id: 'echo_ruins', kind: 'echo_log', label: 'Recover Echo Log 03', x: LANDMARKS.echo_ruins.x, z: LANDMARKS.echo_ruins.z, radius: 3.0, scanKey: 'expedition_cache', mesh: e });
  }

  // ================= CRYSTAL CAVERN =================
  {
    const cx = 68, cz = 4;
    const rock = M(0x1c2338, 0x0b1024, 0.35), rock2 = M(0x2a3350, 0x101a3c, 0.35);
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      // leave a wide entrance facing the crash zone (angle ~ PI)
      const gap = Math.abs(((a - Math.PI + Math.PI * 3) % (Math.PI * 2)) - Math.PI);
      if (gap < 0.55) continue;
      const r = 13.2 + (i % 3) * 1.1, bx = cx + Math.cos(a) * r, bz = cz + Math.sin(a) * r, by = terrainHeight(bx, bz);
      const s = 2.4 + (i % 4) * 0.55;
      const b = new THREE.Mesh(G.dodeca, i % 2 ? rock : rock2);
      b.position.set(bx, by + s * 0.72, bz); b.scale.set(s, s * (1.2 + (i % 3) * 0.3), s * 0.9); b.rotation.set(rnd(), rnd() * 3, rnd());
      scene.add(b); world.addObstacle(bx, bz, s * 0.78);
      // cave crystals behind the rim
      if (i % 2 === 0) {
        const cr = new THREE.Mesh(G.octa, new THREE.MeshBasicMaterial({ color: i % 4 === 0 ? 0xb389ff : 0x66e8ff, toneMapped: false }));
        const rr = 11 + rnd() * 3, ca = a + 0.12;
        cr.position.set(cx + Math.cos(ca) * rr, terrainHeight(cx + Math.cos(ca) * rr, cz + Math.sin(ca) * rr) + 0.9, cz + Math.sin(ca) * rr);
        cr.scale.set(0.42, 1.5 + rnd(), 0.42); cr.rotation.set(0.25 * rnd(), rnd() * 3, 0.3 * rnd()); scene.add(cr);
      }
    }
    for (const [px, pz, h] of [[56.8, 8.8, 7.5], [56.5, -1.0, 6.5]]) {
      const py = terrainHeight(px, pz); const p = new THREE.Mesh(G.cone, rock); p.position.set(px, py + h / 2, pz); p.scale.set(1.7, h, 1.7); scene.add(p); world.addObstacle(px, pz, 1.3);
    }
    const light = new THREE.PointLight(0x8a6cff, 34, 34, 1.6); light.position.set(cx, terrainHeight(cx, cz) + 6, cz); scene.add(light);
    const e = echoLogMesh(); e.position.set(LANDMARKS.echo_cavern.x, terrainHeight(LANDMARKS.echo_cavern.x, LANDMARKS.echo_cavern.z), LANDMARKS.echo_cavern.z); e.rotation.y = 1.1; scene.add(e);
    world.addInteractable({ id: 'echo_cavern', kind: 'echo_log', label: 'Recover Echo Log 02', x: LANDMARKS.echo_cavern.x, z: LANDMARKS.echo_cavern.z, radius: 3.0, scanKey: 'expedition_cache', mesh: e });
  }
}
