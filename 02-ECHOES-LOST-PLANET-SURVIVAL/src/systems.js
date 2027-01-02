// Pure game-state systems for ECHOES. No DOM or Three.js imports: these run in Node tests too.
import { ITEMS, RAW_RESOURCES, RECIPES, BUILDINGS, CHARACTERS, DIFFICULTY } from './data_items.js';
import { MISSIONS, RESEARCH, REGIONS, WORLD } from './data_world.js';

export const SAVE_KEY = 'echoes_lps_save_v1';
export const SAVE_VERSION = 1;
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const round2 = (v) => Math.round(v * 100) / 100;

export function createNewState(opts = {}) {
  const character = CHARACTERS.some(c => c.id === opts.character) ? opts.character : 'maya';
  const difficulty = DIFFICULTY[opts.difficulty] ? opts.difficulty : 'survival';
  return {
    version: SAVE_VERSION,
    character, difficulty,
    createdAt: Date.now(), savedAt: Date.now(),
    player: { x: 0, z: 9, yaw: 0, pitch: -0.2 },
    vitals: { health: 100, oxygen: 100, energy: 100, food: 100, water: 100, temp: 50 },
    inventory: { scanner: 1 },
    stats: { pickup: {}, interact: {}, scan: {}, build: {}, craft: {} },
    missionIndex: 0,
    completedMissions: [],
    research: {},
    buildings: [],
    nodes: {},
    discoveredRegions: { crash: true },
    flags: { flashlightOn: false, droneLight: true, droneAssist: false, finaleSeen: false, tutorialSeen: false },
    droneBattery: 100,
    weather: 'clear',
    dayTime: 0.34,
    playTime: 0,
    craftJob: null,
  };
}

export function getCharacter(state) {
  return CHARACTERS.find(c => c.id === state.character) || CHARACTERS[0];
}
export function getPerk(state) {
  return { oxygenSave: 0, coldResist: 0, energyRegen: 0, speed: 0, ...getCharacter(state).perk };
}
export function hasUpgrade(state, id) { return (state.inventory[id] || 0) > 0; }

// ---------- inventory ----------
export function countItem(state, id) { return state.inventory[id] || 0; }
export function addItem(state, id, qty = 1) {
  if (!ITEMS[id] || qty <= 0) return 0;
  state.inventory[id] = clamp((state.inventory[id] || 0) + Math.floor(qty), 0, 999);
  return state.inventory[id];
}
export function removeItem(state, id, qty = 1) {
  const have = state.inventory[id] || 0;
  if (have < qty) return false;
  if (have === qty) delete state.inventory[id]; else state.inventory[id] = have - qty;
  return true;
}
export function canAfford(state, cost) {
  for (const [id, qty] of Object.entries(cost || {})) if ((state.inventory[id] || 0) < qty) return false;
  return true;
}
export function missingFor(state, cost) {
  const out = {};
  for (const [id, qty] of Object.entries(cost || {})) {
    const need = qty - (state.inventory[id] || 0);
    if (need > 0) out[id] = need;
  }
  return out;
}
export function payCost(state, cost) {
  if (!canAfford(state, cost)) return false;
  for (const [id, qty] of Object.entries(cost)) removeItem(state, id, qty);
  return true;
}
export function inventoryList(state) {
  return Object.entries(state.inventory).filter(([id, q]) => ITEMS[id] && q > 0).map(([id, qty]) => ({ id, qty, ...ITEMS[id] }));
}

// ---------- crafting ----------
export function recipeState(state, recipe) {
  if (state.craftJob) return { ok: false, reason: state.craftJob.recipeId === recipe.id ? 'Crafting...' : 'Station busy' };
  if (recipe.unique && hasUpgrade(state, recipe.result)) return { ok: false, reason: 'Already owned' };
  if (!canAfford(state, recipe.mats)) return { ok: false, reason: 'Missing materials' };
  return { ok: true, reason: '' };
}
export function startCraft(state, recipeId) {
  const recipe = RECIPES.find(r => r.id === recipeId);
  if (!recipe) return { ok: false, error: 'Unknown recipe' };
  const check = recipeState(state, recipe);
  if (!check.ok) return { ok: false, error: check.reason };
  payCost(state, recipe.mats);
  state.craftJob = { recipeId, remain: recipe.time, total: recipe.time };
  return { ok: true, recipe };
}
export function tickCraft(state, dt) {
  const job = state.craftJob;
  if (!job) return null;
  job.remain -= dt;
  if (job.remain > 0) return null;
  const recipe = RECIPES.find(r => r.id === job.recipeId);
  state.craftJob = null;
  if (!recipe) return null;
  addItem(state, recipe.result, recipe.qty);
  const completed = recordEvent(state, 'craft', recipe.result, recipe.qty);
  return { recipe, missions: completed };
}

// ---------- scanning & research ----------
export function scanTarget(state, key) {
  const entry = RESEARCH[key];
  if (!entry) return { ok: false, error: 'Nothing to scan' };
  const isNew = !state.research[key];
  if (isNew) state.research[key] = { scannedAt: Date.now() };
  const missions = isNew ? recordEvent(state, 'scan', key, 1) : [];
  return { ok: true, isNew, entry, missions };
}
export function researchList(state) {
  return Object.keys(RESEARCH).map(key => ({
    key, ...RESEARCH[key], discovered: !!state.research[key],
  }));
}

// ---------- use items ----------
const PASSIVE_USE_TEXT = {
  repair_tool: 'Passive tool. Use it at damaged lab terminals.',
  scanner: 'Passive tool. Press SCAN near an object or creature.',
  habitat_panel: 'Construction component. Spend it in the Build menu.',
  storage_kit: 'Construction component. Spend it in the Build menu.',
  thermal_lining: 'Passive upgrade active. It keeps you warmer in cold regions.',
  suit_upgrade: 'Passive upgrade active. It lowers oxygen use and hazard damage.',
  scanner_upgrade: 'Passive upgrade active. Your scan range is longer.',
};
export function useItem(state, id) {
  const item = ITEMS[id];
  if (!item) return { ok: false, error: 'Unknown item' };
  if (countItem(state, id) <= 0) return { ok: false, error: 'You do not have that item' };
  if (id === 'flashlight') {
    state.flags.flashlightOn = !state.flags.flashlightOn;
    return { ok: true, message: state.flags.flashlightOn ? 'Flashlight on' : 'Flashlight off', toggleLight: true };
  }
  if (id === 'expedition_log') return { ok: true, message: item.desc, readLog: true };
  if (!item.use) return { ok: true, message: PASSIVE_USE_TEXT[id] || item.desc };
  let changed = false;
  for (const [stat, amount] of Object.entries(item.use)) {
    if (state.vitals[stat] < 100) { state.vitals[stat] = clamp(state.vitals[stat] + amount, 0, 100); changed = true; }
  }
  if (!changed) return { ok: false, error: 'Those vitals are already full' };
  removeItem(state, id, 1);
  return { ok: true, message: `Used ${item.name}` };
}

// ---------- missions ----------
export function activeMission(state) { return MISSIONS[state.missionIndex] || null; }
export function objectiveProgress(state, mission) {
  if (!mission) return { current: 0, count: 1, done: true };
  const o = mission.objective;
  return { current: Math.min(o.count, state.stats[o.type]?.[o.target] || 0), count: o.count, done: (state.stats[o.type]?.[o.target] || 0) >= o.count };
}
export function recordEvent(state, type, target, qty = 1) {
  if (!state.stats[type]) state.stats[type] = {};
  state.stats[type][target] = (state.stats[type][target] || 0) + qty;
  return resolveMissions(state);
}
export function resolveMissions(state) {
  const completed = [];
  let guard = 0;
  while (state.missionIndex < MISSIONS.length && guard++ < MISSIONS.length + 1) {
    const mission = MISSIONS[state.missionIndex];
    if (!objectiveProgress(state, mission).done) break;
    state.completedMissions.push({ id: mission.id, time: Date.now() });
    state.missionIndex += 1;
    for (const [id, qty] of Object.entries(mission.reward || {})) addItem(state, id, qty);
    completed.push(mission);
    if (mission.id === 'm10') state.flags.gameComplete = true;
  }
  return completed;
}

// ---------- base building ----------
export function buildingCostError(state, type) {
  const def = BUILDINGS[type];
  if (!def) return 'Unknown structure';
  if (!canAfford(state, def.cost)) return 'Not enough materials';
  return '';
}
export function placementStateError(state, type, x, z, minSpacing = 0.5) {
  const def = BUILDINGS[type];
  if (!def) return 'Unknown structure';
  const costErr = buildingCostError(state, type);
  if (costErr) return costErr;
  if (Math.hypot(x, z) > WORLD.radius - 4) return 'Too close to the world edge';
  for (const b of state.buildings) {
    const other = BUILDINGS[b.type];
    if (!other) continue;
    if (Math.hypot(x - b.x, z - b.z) < def.radius + other.radius + minSpacing) return 'Too close to another structure';
  }
  return '';
}
export function placeBuilding(state, type, x, z, yaw = 0) {
  const def = BUILDINGS[type];
  if (!def) return { ok: false, error: 'Unknown structure' };
  const err = placementStateError(state, type, x, z);
  if (err) return { ok: false, error: err };
  payCost(state, def.cost);
  const building = { id: 'b' + Date.now().toString(36) + Math.floor(Math.random() * 1e5).toString(36), type, x: round2(x), z: round2(z), yaw: round2(yaw), placedAt: Date.now() };
  state.buildings.push(building);
  const missions = recordEvent(state, 'build', type, 1);
  return { ok: true, building, missions };
}

// ---------- survival ----------
export function tickSurvival(state, dt, env = {}) {
  if (dt <= 0) return { damage: 0, died: false };
  const v = state.vitals;
  const diff = DIFFICULTY[state.difficulty] || DIFFICULTY.survival;
  const perk = getPerk(state);
  const suit = hasUpgrade(state, 'suit_upgrade');
  const sprint = !!env.sprinting;
  state.playTime += dt;

  // Oxygen
  if (env.sheltered || env.nearOxygen) v.oxygen += 10 * dt;
  else {
    let use = 0.24 * (sprint ? 1.55 : 1) * (1 - perk.oxygenSave) * (suit ? 0.8 : 1) * diff.drain;
    if (state.weather === 'dust') use *= 1.18;
    v.oxygen -= use * dt;
  }

  // Energy
  if (env.nearEnergy) v.energy += 7 * dt;
  else if (sprint) v.energy -= 1.15 * dt;
  else v.energy += 1.5 * (1 + perk.energyRegen) * (v.food > 15 ? 1 : 0.3) * dt;

  // Food and water
  v.food -= 0.075 * diff.drain * dt * (sprint ? 1.25 : 1);
  v.water -= 0.115 * diff.drain * dt * (sprint ? 1.2 : 1) * (env.inWater ? 1.1 : 1);

  // Temperature: 50 is comfortable. Region, night, weather, water and shelter move it.
  let target = 50;
  target += (env.regionTemp || 0) * 0.9;
  target -= (env.nightFactor || 0) * 9;
  if (state.weather === 'rain') target -= 6;
  if (state.weather === 'dust') target -= 9;
  if (env.inWater) target -= 7;
  target += (hasUpgrade(state, 'thermal_lining') ? 14 : 0) + perk.coldResist;
  if (env.nearEnergy) target += 18;
  if (env.sheltered) target += 20;
  target = clamp(target, 0, 100);
  v.temp += clamp(target - v.temp, -0.4 * dt, 0.4 * dt);

  // Hazard damage
  let dps = 0;
  if (v.oxygen <= 0) dps += 6;
  if (v.food <= 0) dps += 1.2;
  if (v.water <= 0) dps += 2.0;
  if (v.temp < 16 || v.temp > 84) dps += 2.2;
  if (dps > 0) v.health -= dps * diff.damage * (suit ? 0.8 : 1) * dt;

  // Clamp all vitals
  v.health = clamp(v.health, 0, 100);
  v.oxygen = clamp(v.oxygen, 0, 100);
  v.energy = clamp(v.energy, 0, 100);
  v.food = clamp(v.food, 0, 100);
  v.water = clamp(v.water, 0, 100);
  v.temp = clamp(v.temp, 0, 100);
  return { damage: dps * dt, died: v.health <= 0 };
}

export function respawn(state) {
  const base = state.buildings.find(b => b.type === 'habitat');
  state.player.x = base ? base.x + 2.5 : 0;
  state.player.z = base ? base.z + 2.5 : 9;
  state.vitals.health = 60;
  state.vitals.oxygen = 70;
  state.vitals.energy = 60;
  state.vitals.food = Math.max(state.vitals.food, 45);
  state.vitals.water = Math.max(state.vitals.water, 45);
  state.vitals.temp = 50;
}

export function regionForPlayer(state) {
  let best = REGIONS[0], bestScore = 1e9;
  for (const r of REGIONS) {
    const d = Math.hypot(state.player.x - r.x, state.player.z - r.z) / r.r;
    if (d < bestScore) { bestScore = d; best = r; }
  }
  return { region: best, inside: bestScore <= 1 };
}

// ---------- save / load ----------
export function serializeSave(state) {
  state.savedAt = Date.now();
  return JSON.stringify(state);
}
function num(v, min, max, fallback) { return typeof v === 'number' && Number.isFinite(v) ? clamp(v, min, max) : fallback; }
export function validateSave(raw) {
  let d;
  try { d = typeof raw === 'string' ? JSON.parse(raw) : raw; } catch { return null; }
  if (!d || typeof d !== 'object' || d.version !== SAVE_VERSION) return null;
  if (!d.vitals || !d.player || typeof d.inventory !== 'object') return null;
  const base = createNewState({ character: d.character, difficulty: d.difficulty });
  base.createdAt = num(d.createdAt, 0, 1e15, Date.now());
  base.savedAt = num(d.savedAt, 0, 1e15, Date.now());
  base.player = {
    x: num(d.player.x, -115, 115, 0), z: num(d.player.z, -115, 115, 9),
    yaw: num(d.player.yaw, -1e4, 1e4, 0), pitch: num(d.player.pitch, -1.3, 1.3, -0.2),
  };
  base.vitals = {
    health: num(d.vitals.health, 1, 100, 100), oxygen: num(d.vitals.oxygen, 0, 100, 100),
    energy: num(d.vitals.energy, 0, 100, 100), food: num(d.vitals.food, 0, 100, 100),
    water: num(d.vitals.water, 0, 100, 100), temp: num(d.vitals.temp, 0, 100, 50),
  };
  base.inventory = {};
  for (const [id, qty] of Object.entries(d.inventory || {})) {
    if (ITEMS[id] && typeof qty === 'number' && Number.isFinite(qty) && qty > 0) base.inventory[id] = clamp(Math.floor(qty), 1, 999);
  }
  if (!base.inventory.scanner) base.inventory.scanner = 1;
  for (const type of ['pickup', 'interact', 'scan', 'build', 'craft']) {
    base.stats[type] = {};
    if (d.stats && d.stats[type] && typeof d.stats[type] === 'object') {
      for (const [k, v] of Object.entries(d.stats[type])) {
        if (typeof v === 'number' && Number.isFinite(v) && v >= 0) base.stats[type][k] = Math.min(Math.floor(v), 9999);
      }
    }
  }
  base.missionIndex = clamp(Math.floor(num(d.missionIndex, 0, MISSIONS.length, 0)), 0, MISSIONS.length);
  base.completedMissions = Array.isArray(d.completedMissions)
    ? d.completedMissions.filter(m => m && MISSIONS.some(x => x.id === m.id)).map(m => ({ id: m.id, time: num(m.time, 0, 1e15, Date.now()) })) : [];
  base.research = {};
  if (d.research && typeof d.research === 'object') {
    for (const k of Object.keys(d.research)) if (RESEARCH[k]) base.research[k] = { scannedAt: num(d.research[k]?.scannedAt, 0, 1e15, Date.now()) };
  }
  base.buildings = [];
  if (Array.isArray(d.buildings)) {
    for (const b of d.buildings) {
      if (!b || !BUILDINGS[b.type] || !Number.isFinite(b.x) || !Number.isFinite(b.z)) continue;
      if (Math.hypot(b.x, b.z) > 115) continue;
      base.buildings.push({ id: String(b.id || 'b' + base.buildings.length), type: b.type, x: clamp(b.x, -115, 115), z: clamp(b.z, -115, 115), yaw: num(b.yaw, -1e4, 1e4, 0), placedAt: num(b.placedAt, 0, 1e15, Date.now()) });
    }
  }
  base.nodes = {};
  if (d.nodes && typeof d.nodes === 'object') for (const [k, v] of Object.entries(d.nodes)) if (v === true) base.nodes[k] = true;
  base.discoveredRegions = { crash: true };
  if (d.discoveredRegions && typeof d.discoveredRegions === 'object') for (const r of REGIONS) if (d.discoveredRegions[r.id] === true) base.discoveredRegions[r.id] = true;
  base.flags = { ...base.flags };
  if (d.flags && typeof d.flags === 'object') for (const k of Object.keys(base.flags)) if (typeof d.flags[k] === 'boolean') base.flags[k] = d.flags[k];
  base.droneBattery = num(d.droneBattery, 0, 100, 100);
  base.weather = ['clear', 'rain', 'dust'].includes(d.weather) ? d.weather : 'clear';
  base.dayTime = num(d.dayTime, 0, 1, 0.34);
  base.playTime = num(d.playTime, 0, 1e9, 0);
  base.craftJob = null;
  if (d.craftJob && RECIPES.some(r => r.id === d.craftJob.recipeId)) {
    base.craftJob = { recipeId: d.craftJob.recipeId, remain: clamp(num(d.craftJob.remain, 0, 30, 0.1), 0, 30), total: clamp(num(d.craftJob.total, 0.1, 30, 1), 0.1, 30) };
  }
  return base;
}
