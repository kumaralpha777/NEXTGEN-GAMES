import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createNewState, addItem, removeItem, countItem, useItem, startCraft, tickCraft, tickSurvival, respawn, scanTarget,
  recordEvent, activeMission, objectiveProgress, placeBuilding, placementStateError, serializeSave, validateSave,
  recipeState, hasUpgrade, getPerk,
} from '../src/systems.js';
import { RECIPES, BUILDINGS, ITEMS, RAW_RESOURCES } from '../src/data_items.js';
import { MISSIONS, RESEARCH, SPECIES, CREATURE_SPAWNS, ECHO_LOGS, REGIONS } from '../src/data_world.js';
import { NODE_YIELDS } from '../src/data_items.js';

test('new state starts at crash with basic survival and first mission', () => {
  const s = createNewState({ character: 'idris', difficulty: 'hardcore' });
  assert.equal(s.character, 'idris');
  assert.equal(s.difficulty, 'hardcore');
  assert.equal(countItem(s, 'scanner'), 1);
  assert.equal(activeMission(s).id, 'm01');
  assert.equal(s.vitals.health, 100);
  assert.equal(getPerk(s).coldResist, 12);
});

test('inventory add, remove and use consumables', () => {
  const s = createNewState();
  addItem(s, 'medkit', 2); assert.equal(countItem(s, 'medkit'), 2);
  s.vitals.health = 30;
  const r = useItem(s, 'medkit');
  assert.equal(r.ok, true); assert.equal(s.vitals.health, 80); assert.equal(countItem(s, 'medkit'), 1);
  const r2 = useItem(s, 'medkit'); assert.equal(r2.ok, true); assert.equal(s.vitals.health, 100); assert.equal(countItem(s, 'medkit'), 0);
  const r3 = useItem(s, 'medkit'); assert.equal(r3.ok, false);
  assert.equal(removeItem(s, 'medkit', 2), false);
  addItem(s, 'flashlight', 1); useItem(s, 'flashlight'); assert.equal(s.flags.flashlightOn, true);
  assert.equal(useItem(s, 'unknown_thing').ok, false);
});

test('survival drains, refills at oxygen and can kill the player', () => {
  const s = createNewState();
  const before = { ...s.vitals };
  let res = tickSurvival(s, 10, { regionTemp: 0, nightFactor: 0 });
  assert.ok(s.vitals.oxygen < before.oxygen); assert.ok(s.vitals.food < before.food); assert.ok(s.vitals.water < before.water);
  assert.equal(res.died, false);
  s.vitals.oxygen = 20; tickSurvival(s, 5, { nearOxygen: true }); assert.ok(s.vitals.oxygen > 60);
  const d = createNewState(); d.vitals.oxygen = 0; d.vitals.health = 1;
  res = tickSurvival(d, 2, {}); assert.equal(res.died, true); assert.equal(d.vitals.health, 0);
  const cold = createNewState(); cold.vitals.temp = 5; cold.vitals.health = 50; tickSurvival(cold, 5, { regionTemp: -24 });
  assert.ok(cold.vitals.health < 50);
});

test('sprinting costs energy and energy regenerates at rest', () => {
  const s = createNewState(); s.vitals.energy = 50;
  tickSurvival(s, 10, { sprinting: true }); assert.ok(s.vitals.energy < 50);
  s.vitals.energy = 50; tickSurvival(s, 10, {}); assert.ok(s.vitals.energy > 50);
  s.vitals.energy = 20; tickSurvival(s, 5, { nearEnergy: true }); assert.ok(s.vitals.energy > 45);
});

test('respawn puts the player at the habitat if one exists', () => {
  const s = createNewState();
  respawn(s); assert.equal(s.player.x, 0);
  s.buildings.push({ id: 'b1', type: 'habitat', x: 12, z: -8, yaw: 0 });
  s.vitals.health = 0; respawn(s);
  assert.equal(s.player.x, 14.5); assert.equal(s.player.z, -5.5); assert.equal(s.vitals.health, 60);
});

test('crafting validates materials, takes time and grants the result', () => {
  const s = createNewState();
  const recipe = RECIPES.find(r => r.id === 'medkit');
  let r = startCraft(s, 'medkit'); assert.equal(r.ok, false);
  addItem(s, 'alien_plant', 2); addItem(s, 'organic_material', 1);
  r = startCraft(s, 'medkit'); assert.equal(r.ok, true); assert.equal(s.craftJob.recipeId, 'medkit');
  assert.equal(countItem(s, 'alien_plant'), 0); assert.equal(startCraft(s, 'medkit').ok, false);
  let done = null; for (let i = 0; i < 20; i++) { done = tickCraft(s, 0.1); if (done) break; }
  assert.ok(done); assert.equal(done.recipe.id, 'medkit'); assert.equal(countItem(s, 'medkit'), 1); assert.equal(s.craftJob, null);
  assert.equal(s.stats.craft.medkit, 1);
});

test('unique equipment cannot be crafted twice', () => {
  const s = createNewState();
  addItem(s, 'iron_ore', 4); addItem(s, 'organic_material', 2);
  assert.equal(startCraft(s, 'repair_tool').ok, true);
  for (let i = 0; i < 20; i++) tickCraft(s, 0.1);
  assert.equal(hasUpgrade(s, 'repair_tool'), true);
  addItem(s, 'iron_ore', 4); addItem(s, 'organic_material', 2);
  assert.equal(startCraft(s, 'repair_tool').ok, false);
});

test('building placement checks materials, overlap and deducts cost', () => {
  const s = createNewState();
  assert.equal(placeBuilding(s, 'habitat', 4, 4).ok, false);
  addItem(s, 'habitat_panel', 2); addItem(s, 'iron_ore', 4); addItem(s, 'copper_ore', 2);
  const r = placeBuilding(s, 'habitat', 4, 4, 0.5); assert.equal(r.ok, true); assert.equal(s.buildings.length, 1);
  assert.equal(countItem(s, 'habitat_panel'), 1); assert.equal(countItem(s, 'copper_ore'), 1);
  assert.ok(placementStateError(s, 'habitat', 6, 4).length > 0);
  assert.ok(placementStateError(s, 'light', 40, 40).length > 0);
  s.missionIndex = 0; s.stats.pickup = { emergency_supply: 3, oxygen_canister: 2, raw_resource: 6 };
  const m = recordEvent(s, 'build', 'habitat', 1);
  assert.ok(m.some(x => x.id === 'm04'));
});

test('scanning saves research and is idempotent', () => {
  const s = createNewState();
  const a = scanTarget(s, 'glimmer_stalker'); assert.equal(a.ok, true); assert.equal(a.isNew, true);
  const b = scanTarget(s, 'glimmer_stalker'); assert.equal(b.isNew, false);
  assert.equal(Object.keys(s.research).length, 1);
  assert.equal(scanTarget(s, 'not_a_thing').ok, false);
});

test('all ten missions can be completed in order with rewards', () => {
  const s = createNewState();
  const fire = (type, target, qty = 1) => handle(recordEvent(s, type, target, qty));
  function handle(list) { /* recordEvent already resolves and grants rewards */ return list; }
  // M1
  fire('pickup', 'emergency_supply', 3); assert.equal(s.missionIndex, 1);
  // M2
  fire('pickup', 'oxygen_canister', 2); assert.equal(s.missionIndex, 2);
  // M3
  fire('pickup', 'raw_resource', 6); assert.equal(s.missionIndex, 3);
  // M4: craft panel and place habitat
  addItem(s, 'iron_ore', 5); addItem(s, 'organic_material', 2); addItem(s, 'copper_ore', 1);
  assert.equal(startCraft(s, 'habitat_panel').ok, true);
  for (let i = 0; i < 20; i++) tickCraft(s, 0.1);
  const r = placeBuilding(s, 'habitat', 4, 8); assert.equal(r.ok, true); assert.equal(s.missionIndex, 4);
  // M5
  addItem(s, 'energy_cell', 1);
  assert.equal(removeItem(s, 'energy_cell', 1), true);
  fire('interact', 'beacon', 1); assert.equal(s.missionIndex, 5);
  // M6
  fire('interact', 'lab_terminal', 2); assert.equal(s.missionIndex, 6);
  // M7
  scanTarget(s, 'glimmer_stalker'); assert.equal(s.missionIndex, 7);
  // M8, M9
  fire('interact', 'ruins_device', 1); assert.equal(s.missionIndex, 8);
  fire('interact', 'signal_obelisk', 1); assert.equal(s.missionIndex, 9);
  // M10
  fire('interact', 'echo_log', 3); assert.equal(s.missionIndex, 10);
  assert.equal(s.flags.gameComplete, true);
  assert.equal(activeMission(s), null);
  assert.ok(s.completedMissions.length === MISSIONS.length);
  assert.ok(countItem(s, 'suit_upgrade') >= 1);
});

test('save round trip preserves progress and rejects corrupt data', () => {
  const s = createNewState({ character: 'rhea', difficulty: 'explore' });
  addItem(s, 'iron_ore', 5); s.missionIndex = 3; s.stats.pickup = { raw_resource: 6 };
  s.nodes.n_iron = true; scanTarget(s, 'beacon'); s.research.iron_ore = { scannedAt: 123 };
  addItem(s, 'habitat_panel', 1); addItem(s, 'copper_ore', 1); addItem(s, 'iron_ore', 2);
  const placed = placeBuilding(s, 'habitat', 3, 5, 1); assert.equal(placed.ok, true); s.player.x = 7.5; s.player.z = -2.5;
  s.missionIndex = 3; // isolate save persistence from mission auto-completion
  const raw = serializeSave(s);
  const l = validateSave(raw); assert.ok(l);
  assert.equal(l.character, 'rhea'); assert.equal(l.difficulty, 'explore'); assert.equal(l.missionIndex, 3);
  assert.equal(l.inventory.iron_ore, s.inventory.iron_ore); assert.equal(l.nodes.n_iron, true);
  assert.ok(l.research.beacon); assert.equal(l.buildings.length, 1); assert.equal(l.buildings[0].type, 'habitat');
  assert.equal(l.player.x, 7.5);
  assert.equal(validateSave('{bad json'), null);
  assert.equal(validateSave(JSON.stringify({ version: 1 })), null);
  assert.equal(validateSave(JSON.stringify({ ...JSON.parse(raw), version: 99 })), null);
  const dirty = JSON.parse(raw); dirty.inventory = { fake_item: 500, iron_ore: -3, medkit: 1.9 }; dirty.missionIndex = 999; dirty.vitals.health = 9999;
  dirty.buildings.push({ type: 'evil', x: 1, z: 1 }, { type: 'light', x: 'nope', z: 0 }); dirty.research.hack = { scannedAt: 1 };
  const c = validateSave(JSON.stringify(dirty));
  assert.ok(c); assert.equal(c.inventory.fake_item, undefined); assert.equal(c.inventory.iron_ore, undefined); assert.equal(c.inventory.medkit, 1);
  assert.equal(c.missionIndex, MISSIONS.length); assert.equal(c.vitals.health, 100); assert.equal(c.buildings.length, 1); assert.equal(c.buildings[0].type, 'habitat'); assert.equal(c.research.hack, undefined);
});

test('data integrity: every yield, recipe, building, mission, research and creature is valid', () => {
  for (const [kind, y] of Object.entries(NODE_YIELDS)) for (const id of Object.keys(y)) assert.ok(ITEMS[id], `yield ${kind} -> ${id}`);
  assert.ok(RECIPES.length >= 9);
  for (const r of RECIPES) { assert.ok(ITEMS[r.result]); for (const id of Object.keys(r.mats)) assert.ok(ITEMS[id]); }
  for (const [id, b] of Object.entries(BUILDINGS)) { assert.ok(b.radius > 0); for (const k of Object.keys(b.cost)) assert.ok(ITEMS[k], `${id} cost ${k}`); }
  for (const m of MISSIONS) { assert.ok(m.rewardText); for (const k of Object.keys(m.reward)) assert.ok(ITEMS[k], `${m.id} reward ${k}`); }
  for (const [k, r] of Object.entries(RESEARCH)) assert.ok(r.name && r.text, k);
  for (const [k, sp] of Object.entries(SPECIES)) assert.ok(RESEARCH[sp.scan], `species ${k} research`);
  for (const sp of CREATURE_SPAWNS) assert.ok(SPECIES[sp.species], sp.species);
  assert.ok(ECHO_LOGS.echo_lab && ECHO_LOGS.echo_cavern && ECHO_LOGS.echo_ruins);
  assert.equal(REGIONS.length, 7);
  for (const r of RAW_RESOURCES) assert.ok(ITEMS[r].cat === 'Resources', r);
  // Node objective keys must be reachable mission targets or valid pickup keys.
  const targets = new Set(MISSIONS.map(m => m.objective.target));
  for (const kind of Object.keys(NODE_YIELDS)) if (kind !== 'echo_log') assert.ok(targets.has(kind) || RAW_RESOURCES.includes(kind) || ['glow_berries', 'water_source', 'scavenge_parts'].includes(kind), kind);
});
