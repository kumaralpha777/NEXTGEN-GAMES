// Resource node placement for the ECHOES world map.
import { RAW_RESOURCES } from './data_items.js';
import { WORLD } from './data_world.js';

export const NODE_LABELS = {
  iron_ore: 'Iron Ore Deposit', copper_ore: 'Copper Vein', rare_mineral: 'Rare Mineral Cluster', energy_crystal: 'Energy Crystal',
  alien_plant: 'Alien Plant', organic_material: 'Organic Fiber', glow_berries: 'Glow Berry Bush', scavenge_parts: 'Wreck Components',
  emergency_supply: 'Emergency Supply Crate', oxygen_canister: 'Oxygen Canister', water_source: 'Fresh Water', echo_log: 'Echo Log Cache',
};
const YIELDS = {
  iron_ore: { iron_ore: 1 }, copper_ore: { copper_ore: 1 }, rare_mineral: { rare_mineral: 1 }, energy_crystal: { energy_crystal: 1 },
  alien_plant: { alien_plant: 1 }, organic_material: { organic_material: 1 }, glow_berries: { glow_berries: 2 },
  scavenge_parts: { electronic_component: 1, iron_ore: 1 }, emergency_supply: { water: 1, ration_pack: 1 },
  oxygen_canister: { oxygen_canister: 1 }, water_source: { water: 1 },
};

const N = (id, kind, x, z, extra = {}) => ({
  id, kind, x, z,
  label: extra.label || NODE_LABELS[kind] || kind,
  scanKey: extra.scanKey || kind,
  yield: extra.yield || YIELDS[kind] || {},
  objective: extra.objective || (RAW_RESOURCES.includes(kind) ? 'raw_resource' : kind),
  raw: RAW_RESOURCES.includes(kind) || !!extra.raw,
  reusable: !!extra.reusable,
  radius: extra.radius || 2.7,
});

export const RESOURCE_NODES = [
  // --- Crash Landing Zone: story pickups ---
  N('supply_1', 'emergency_supply', -6.5, 16),
  N('supply_2', 'emergency_supply', 6.2, 14.8),
  N('supply_3', 'emergency_supply', -4.2, 22.5),
  N('o2_1', 'oxygen_canister', 6.5, 26),
  N('o2_2', 'oxygen_canister', -7.0, 26.5),
  N('parts_1', 'scavenge_parts', 9.2, 21.5, { raw: true }),
  N('parts_2', 'scavenge_parts', -10.2, 19.5, { raw: true }),
  N('parts_3', 'scavenge_parts', 2.5, 32.5, { raw: true }),
  N('crash_iron_1', 'iron_ore', -14, 6),
  N('crash_iron_2', 'iron_ore', 12, 4),
  N('crash_iron_3', 'iron_ore', -19, -3),
  N('crash_iron_4', 'iron_ore', 16, 11),
  N('crash_iron_5', 'iron_ore', -7.5, 0.5),
  N('crash_iron_6', 'iron_ore', 23.5, 8.5),
  N('crash_copper_1', 'copper_ore', 22, -7),
  N('crash_iron_7', 'iron_ore', -22, 12),
  N('crash_org_1', 'organic_material', -17, 1),
  N('crash_org_2', 'organic_material', -24, -9),
  N('crash_org_3', 'organic_material', -8, -13),
  N('crash_crystal_1', 'energy_crystal', 19, 16),
  N('crash_plant_1', 'alien_plant', -15, -6),
  // --- Bioluminescent Forest ---
  N('for_plant_1', 'alien_plant', -36, -9), N('for_plant_2', 'alien_plant', -44, -17), N('for_plant_3', 'alien_plant', -52, -10),
  N('for_plant_4', 'alien_plant', -55, -25), N('for_plant_5', 'alien_plant', -38, -28), N('for_plant_6', 'alien_plant', -47, -33),
  N('for_berry_1', 'glow_berries', -33, -14), N('for_berry_2', 'glow_berries', -41, -26), N('for_berry_3', 'glow_berries', -50, -19),
  N('for_berry_4', 'glow_berries', -57, -17), N('for_berry_5', 'glow_berries', -43, -5),
  N('for_org_1', 'organic_material', -40, -11), N('for_org_2', 'organic_material', -48, -24), N('for_org_3', 'organic_material', -53, -31),
  N('for_org_4', 'organic_material', -31, -22),
  N('for_crystal_1', 'energy_crystal', -55, -25), N('for_crystal_2', 'energy_crystal', -38, -31), N('for_crystal_3', 'energy_crystal', -60, -8),
  N('for_iron_1', 'iron_ore', -30, -10), N('for_copper_1', 'copper_ore', -34, -32),
  // --- Helix Lake shore ---
  N('lake_water_1', 'water_source', -25.8, 36, { reusable: true }),
  N('lake_water_2', 'water_source', -42, 52.3, { reusable: true }),
  N('lake_water_3', 'water_source', -58.2, 36, { reusable: true }),
  N('lake_water_4', 'water_source', -42, 19.8, { reusable: true }),
  N('lake_water_5', 'water_source', -52.5, 24.5, { reusable: true }),
  N('lake_plant_1', 'alien_plant', -29, 48), N('lake_plant_2', 'alien_plant', -53, 47),
  N('lake_org_1', 'organic_material', -30, 22), N('lake_org_2', 'organic_material', -56, 29),
  N('lake_iron_1', 'iron_ore', -27, 44),
  // --- Obsidian Peaks ---
  N('peak_copper_1', 'copper_ore', 36, -21), N('peak_copper_2', 'copper_ore', 50, -19), N('peak_copper_3', 'copper_ore', 56, -34),
  N('peak_copper_4', 'copper_ore', 34, -35), N('peak_copper_5', 'copper_ore', 45, -46), N('peak_copper_6', 'copper_ore', 61, -27),
  N('peak_rare_1', 'rare_mineral', 46, -27), N('peak_rare_2', 'rare_mineral', 38, -40), N('peak_rare_3', 'rare_mineral', 53, -16),
  N('peak_rare_4', 'rare_mineral', 63, -38),
  N('peak_iron_1', 'iron_ore', 31, -27), N('peak_iron_2', 'iron_ore', 54, -44),
  N('peak_crystal_1', 'energy_crystal', 43, -37), N('peak_crystal_2', 'energy_crystal', 59, -21),
  // --- Helios Research Facility ---
  N('fac_parts_1', 'scavenge_parts', 33, 30.5, { raw: true }), N('fac_parts_2', 'scavenge_parts', 44, 28.5, { raw: true }),
  N('fac_parts_3', 'scavenge_parts', 54, 40, { raw: true }), N('fac_parts_4', 'scavenge_parts', 29, 42, { raw: true }),
  N('fac_o2_1', 'oxygen_canister', 49, 46),
  N('fac_crystal_1', 'energy_crystal', 57, 35), N('fac_crystal_2', 'energy_crystal', 35, 47),
  N('fac_copper_1', 'copper_ore', 28, 34), N('fac_iron_1', 'iron_ore', 56, 47),
  // --- Ancient Alien Ruins ---
  N('ruin_crystal_1', 'energy_crystal', -5, -46), N('ruin_crystal_2', 'energy_crystal', 6, -49),
  N('ruin_crystal_3', 'energy_crystal', -8, -64), N('ruin_crystal_4', 'energy_crystal', 12, -59),
  N('ruin_rare_1', 'rare_mineral', 10, -65), N('ruin_rare_2', 'rare_mineral', -13, -48),
  // --- Crystal Cavern ---
  N('cav_rare_1', 'rare_mineral', 63, -2), N('cav_rare_2', 'rare_mineral', 74, 7), N('cav_rare_3', 'rare_mineral', 70, -4),
  N('cav_rare_4', 'rare_mineral', 62, 8), N('cav_rare_5', 'rare_mineral', 76, 0),
  N('cav_copper_1', 'copper_ore', 68, 13), N('cav_copper_2', 'copper_ore', 58, 6), N('cav_copper_3', 'copper_ore', 75, 12),
  N('cav_crystal_1', 'energy_crystal', 65, 9), N('cav_crystal_2', 'energy_crystal', 73, -1), N('cav_crystal_3', 'energy_crystal', 66, -6),
  N('cav_iron_1', 'iron_ore', 59, -2), N('cav_iron_2', 'iron_ore', 77, 5),
];

export const LAKE_CENTER = { x: WORLD.lake.x, z: WORLD.lake.z };
