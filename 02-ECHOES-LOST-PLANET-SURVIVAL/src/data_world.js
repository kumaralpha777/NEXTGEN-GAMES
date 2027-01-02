// ECHOES: LOST PLANET SURVIVAL - world, mission, species and research data.
export const WORLD = { radius: 114, glideRadius: 110, lake: { x: -42, z: 36, r: 17.2, waterY: -0.85 } };

export const SITES = {
  crash: { x: 0, z: 22, r: 15, h: 0.2 },
  facility: { x: 40, z: 36, r: 20, h: 0.8 },
  ruins: { x: 0, z: -54, r: 19, h: 0.6 },
  cavern: { x: 68, z: 4, r: 15, h: 0.5 },
  forest: { x: -45, z: -18, r: 27, h: null },
};

export const REGIONS = [
  { id: 'crash', name: 'Crash Landing Zone', x: 0, z: 22, r: 24, temp: 0, color: '#d98b4a', desc: 'Wreckage of the ISV Ariadne. Emergency supplies are scattered across the sand.' },
  { id: 'forest', name: 'Bioluminescent Forest', x: -45, z: -18, r: 29, temp: -4, color: '#35d39a', desc: 'Glowing flora pulse in slow waves. Rich in plants, berries and skittish grazers.' },
  { id: 'peaks', name: 'Obsidian Peaks', x: 44, z: -30, r: 26, temp: -24, color: '#9aa2c8', desc: 'Jagged black mountains. Copper, rare minerals and the territorial Thornback Warden.' },
  { id: 'lake', name: 'Helix Lake', x: -42, z: 36, r: 24, temp: -8, color: '#3bb7e8', desc: 'A glassy alien lake. Fresh water, cold air and slippery shores.' },
  { id: 'facility', name: 'Helios Research Facility', x: 40, z: 36, r: 22, temp: 2, color: '#c4c9d6', desc: 'The abandoned human lab. Terminals, parts and the logs of the lost expedition.' },
  { id: 'ruins', name: 'Ancient Alien Ruins', x: 0, z: -54, r: 24, temp: 10, color: '#b58cff', desc: 'Monoliths older than any map. A resonance conduit and a dormant signal obelisk.' },
  { id: 'cavern', name: 'Crystal Cavern', x: 68, z: 4, r: 20, temp: -16, color: '#6f7bff', desc: 'A dark crystal hollow. Voidglass, energy crystals and night creatures.' },
];

export function regionAt(x, z) {
  let best = REGIONS[0], bestScore = 1e9;
  for (const r of REGIONS) {
    const d = Math.hypot(x - r.x, z - r.z) / r.r;
    if (d < bestScore) { bestScore = d; best = r; }
  }
  return best;
}

// fixed markers for landmarks and structures
export const LANDMARKS = {
  wreck: { x: 0, z: 27, scan: 'wreck' },
  beacon: { x: 5, z: 18, scan: 'beacon' },
  terminal_a: { x: 39, z: 35, scan: 'lab_terminal' },
  terminal_b: { x: 44.5, z: 38.5, scan: 'lab_terminal' },
  lab_core: { x: 42, z: 41, scan: 'lab_terminal' },
  ruins_device: { x: 0, z: -53, scan: 'ruins_device' },
  signal_obelisk: { x: 5, z: -58, scan: 'signal_obelisk' },
  monolith_a: { x: -7, z: -58, scan: 'ruins_monolith' },
  monolith_b: { x: 8, z: -48, scan: 'ruins_monolith' },
  monolith_c: { x: -9, z: -47, scan: 'ruins_monolith' },
  echo_lab: { x: 47.5, z: 32.5, scan: 'expedition_cache' },
  echo_cavern: { x: 69, z: 5.5, scan: 'expedition_cache' },
  echo_ruins: { x: -10.5, z: -55.5, scan: 'expedition_cache' },
};

export const MISSIONS = [
  {
    id: 'm01', title: 'Survive the Crash', marker: { x: -6.5, z: 16 },
    desc: 'The Ariadne is gone. Collect the three emergency supply crates scattered around the wreck.',
    objective: { type: 'pickup', target: 'emergency_supply', count: 3, label: 'Emergency supply crates recovered' },
    reward: { water: 1, glow_berries: 2 }, rewardText: 'Water x1, Glow Berries x2',
  },
  {
    id: 'm02', title: 'Find Oxygen Supplies', marker: { x: 6.5, z: 26 },
    desc: 'Your suit tank is leaking. Search the forward wreck for two emergency oxygen canisters.',
    objective: { type: 'pickup', target: 'oxygen_canister', count: 2, label: 'Oxygen canisters collected' },
    reward: { medkit: 1, copper_ore: 1 }, rewardText: 'Medical Kit x1, Copper Ore x1',
  },
  {
    id: 'm03', title: 'Collect Basic Resources', marker: { x: -14, z: 6 },
    desc: 'Nothing gets built from sand. Gather six raw resources: iron, copper, crystals, plants or organic fiber.',
    objective: { type: 'pickup', target: 'raw_resource', count: 6, label: 'Raw resources gathered' },
    reward: { energy_cell: 1 }, rewardText: 'Energy Cell x1',
  },
  {
    id: 'm04', title: 'Build Your First Habitat', marker: { x: 0, z: 8 },
    desc: 'Set up a foothold. Open the Build menu, place a Habitat Module on open ground.',
    objective: { type: 'build', target: 'habitat', count: 1, label: 'Habitat Module constructed' },
    reward: { electronic_component: 1, iron_ore: 2 }, rewardText: 'Electronic Component x1, Iron Ore x2',
  },
  {
    id: 'm05', title: 'Activate the Communication Beacon', marker: { x: 5, z: 18 },
    desc: 'The ship beacon still has power. Bring an Energy Cell to the beacon console beside the wreck and activate it.',
    objective: { type: 'interact', target: 'beacon', count: 1, label: 'Ship beacon activated' },
    reward: { rare_mineral: 1, energy_crystal: 1 }, rewardText: 'Rare Mineral x1, Energy Crystal x1',
  },
  {
    id: 'm06', title: 'Investigate the Abandoned Laboratory', marker: { x: 39, z: 35 },
    desc: 'A human signal comes from Helios Station to the south-east. Craft a Repair Tool, then wake two lab terminals.',
    objective: { type: 'interact', target: 'lab_terminal', count: 2, label: 'Lab terminals restored' },
    reward: { rare_mineral: 2, electronic_component: 2 }, rewardText: 'Rare Mineral x2, Electronic Component x2',
  },
  {
    id: 'm07', title: 'Scan the Unknown Creature', marker: { dynamic: 'glimmer_stalker' },
    desc: 'Something quiet and luminous watches you from the ruins. Find the Glimmer Stalker and scan it with your scanner (F).',
    objective: { type: 'scan', target: 'glimmer_stalker', count: 1, label: 'Glimmer Stalker scanned' },
    reward: { oxygen_canister: 1, medkit: 1 }, rewardText: 'Oxygen Canister x1, Medical Kit x1',
  },
  {
    id: 'm08', title: 'Explore the Ancient Ruins', marker: { x: 0, z: -53 },
    desc: 'The ruins lie to the north. Examine the resonance conduit at the centre of the monolith circle.',
    objective: { type: 'interact', target: 'ruins_device', count: 1, label: 'Resonance conduit examined' },
    reward: { rare_mineral: 2, oxygen_canister: 1 }, rewardText: 'Rare Mineral x2, Oxygen Canister x1',
  },
  {
    id: 'm09', title: 'Discover the Mysterious Signal', marker: { x: 5, z: -58 },
    desc: 'The conduit woke the obelisk. Touch the Signal Obelisk and trace the source of the transmission.',
    objective: { type: 'interact', target: 'signal_obelisk', count: 1, label: 'Signal source decoded' },
    reward: { suit_upgrade: 1 }, rewardText: 'Suit Upgrade x1',
  },
  {
    id: 'm10', title: 'Uncover the Lost Expedition', marker: { dynamic: 'echo_log' },
    desc: 'Three echo logs hold the fate of the first team: one at Helios Station, one in the Crystal Cavern, one in the ruins. Recover all three.',
    objective: { type: 'interact', target: 'echo_log', count: 3, label: 'Echo logs recovered' },
    reward: { medkit: 2, oxygen_canister: 2 }, rewardText: 'Rescue signal decoded. Distress message prepared.',
  },
];

export const SPECIES = {
  grazer: {
    name: 'Dewback Grazer', kind: 'passive', scan: 'grazer', health: 45, damage: 0, speed: 3.2, runSpeed: 6.2,
    detect: 6.5, attackRange: 0, size: 1.0, body: 0x63c7a0, accent: 0xc8ff7a,
    desc: 'A gentle herd herbivore. It grazes on glow moss and bolts when startled.',
  },
  warden: {
    name: 'Thornback Warden', kind: 'defensive', scan: 'warden', health: 80, damage: 12, speed: 2.4, runSpeed: 5.4,
    detect: 5.5, attackRange: 3.2, size: 1.25, body: 0x8a6f5a, accent: 0xffb24a,
    desc: 'Armoured and territorial. It warns with a low rumble, then charges if you stay close.',
  },
  sprinter: {
    name: 'Sickle Sprinter', kind: 'small_predator', scan: 'sprinter', health: 32, damage: 8, speed: 3.6, runSpeed: 8.6,
    detect: 14, attackRange: 2.2, size: 0.75, body: 0xa855d9, accent: 0xff5d9e,
    desc: 'A pack hunter of the forest edge. Fast, fragile and relentless once it has your scent.',
  },
  cragmaw: {
    name: 'Cragmaw', kind: 'large_predator', scan: 'cragmaw', health: 150, damage: 22, speed: 2.8, runSpeed: 6.4,
    detect: 16, attackRange: 3.6, size: 1.7, body: 0x4b5468, accent: 0xff6b3d,
    desc: 'Apex hunter of the Obsidian Peaks. Heavy steps, heavy jaws, short temper.',
  },
  nightshade: {
    name: 'Night Shade', kind: 'night', scan: 'nightshade', health: 60, damage: 14, speed: 3.4, runSpeed: 7.9,
    detect: 10, attackRange: 2.5, size: 1.05, body: 0x1c2347, accent: 0x7df9ff,
    desc: 'A shadow that grows bold after dusk. Light and noise draw it closer.',
  },
  glimmer_stalker: {
    name: 'Glimmer Stalker', kind: 'mysterious', scan: 'glimmer_stalker', health: 90, damage: 0, speed: 3.0, runSpeed: 6.6,
    detect: 11, attackRange: 0, size: 1.15, body: 0xd8d2ff, accent: 0x7df9ff,
    desc: 'A rare, curious species that follows travellers at a distance. Harmless unless cornered.',
  },
};

// Creature spawn list: species, position, patrol radius, count.
export const CREATURE_SPAWNS = [
  { species: 'grazer', x: -42, z: -12, r: 11, count: 3 },
  { species: 'grazer', x: -30, z: -28, r: 10, count: 2 },
  { species: 'warden', x: 34, z: -20, r: 9, count: 2 },
  { species: 'warden', x: 56, z: -30, r: 8, count: 1 },
  { species: 'sprinter', x: -38, z: -10, r: 8, count: 3 },
  { species: 'sprinter', x: 14, z: -36, r: 10, count: 2 },
  { species: 'cragmaw', x: 48, z: -40, r: 8, count: 1 },
  { species: 'cragmaw', x: 72, z: 8, r: 8, count: 1 },
  { species: 'nightshade', x: -6, z: -38, r: 12, count: 2 },
  { species: 'nightshade', x: 60, z: 16, r: 9, count: 2 },
  { species: 'glimmer_stalker', x: -2, z: -37, r: 9, count: 1 },
];

export const RESEARCH = {
  iron_ore: { name: 'Ferro-Clast Deposit', cat: 'Geology', text: 'Oxidised iron cluster. Common near the crash site and rich in the Obsidian Peaks.' },
  copper_ore: { name: 'Cuprite Vein', cat: 'Geology', text: 'High-purity copper with traces of an unknown superconductor.' },
  rare_mineral: { name: 'Voidglass Shard', cat: 'Geology', text: 'Violet crystal that resonates at 42 Hz. Found in caverns and peaks.' },
  energy_crystal: { name: 'Resonance Crystal', cat: 'Geology', text: 'Stores charge without decay. The ruins appear to grow these crystals.' },
  alien_plant: { name: 'Lumen Frond', cat: 'Biology', text: 'Bioluminescent frond. Its sap speeds tissue repair in human subjects.' },
  organic_material: { name: 'Mycelial Fiber', cat: 'Biology', text: 'Tough glowing mycelium. Strong enough to seal a suit or a habitat.' },
  glow_berries: { name: 'Duskberry Cluster', cat: 'Biology', text: 'Edible violet berries. High sugar and water content. Safe for humans.' },
  water_source: { name: 'Helix Lake Water', cat: 'Hydrology', text: 'Alkaline but drinkable after suit filtration. Cold enough to chill a suit quickly.' },
  oxygen_canister: { name: 'Ariadne O2 Canister', cat: 'Human Tech', text: 'Emergency oxygen bottle from the ISV Ariadne. Standard suit fitting.' },
  emergency_supply: { name: 'Emergency Supply Crate', cat: 'Human Tech', text: 'Dropped from the Ariadne during entry. Contains water and a ration pack.' },
  scavenge_parts: { name: 'Scavenged Components', cat: 'Human Tech', text: 'Avionics and frame parts recovered from the wreck. Useful for crafting.' },
  wreck: { name: 'ISV Ariadne Wreckage', cat: 'Human Tech', text: 'Exploration vessel. Hull breach on atmospheric entry. The bridge is gone; the beacon survived.' },
  beacon: { name: 'Subspace Beacon', cat: 'Human Tech', text: 'Short-range distress transmitter. One energy cell can wake its carrier wave.' },
  lab_terminal: { name: 'Helios Lab Terminal', cat: 'Human Tech', text: 'Research terminal of the first expedition. Its memory is intact but the power bus is damaged.' },
  ruins_monolith: { name: 'Echo Monolith', cat: 'Xeno-Archaeology', text: 'Black stone carved with symbols that repeat every 11 seconds. Predates human arrival by millennia.' },
  ruins_device: { name: 'Resonance Conduit', cat: 'Xeno-Archaeology', text: 'A crystalline console that reacts to touch. It routes power toward the signal obelisk.' },
  signal_obelisk: { name: 'Signal Obelisk', cat: 'Xeno-Archaeology', text: 'The source of the signal that brought humanity here. It has been broadcasting the same message for a very long time.' },
  expedition_cache: { name: 'Echo Log Cache', cat: 'Human Tech', text: 'A sealed data cache from the lost Helios team. Its final entry is still readable.' },
  grazer: { name: 'Dewback Grazer', cat: 'Biology', text: 'Passive herbivore. Lives in small herds and communicates with soft throat pulses.' },
  warden: { name: 'Thornback Warden', cat: 'Biology', text: 'Armoured defender. Holds its ground and charges anything within five metres of its nest.' },
  sprinter: { name: 'Sickle Sprinter', cat: 'Biology', text: 'Pack predator. Hunts by speed and attrition; retreats when badly wounded.' },
  cragmaw: { name: 'Cragmaw', cat: 'Biology', text: 'Apex predator. Sights are rare; survivors report earthquakes before a strike.' },
  nightshade: { name: 'Night Shade', cat: 'Biology', text: 'Nocturnal stalker. Its aggression rises sharply after dark. Bright light disorients it.' },
  glimmer_stalker: { name: 'Glimmer Stalker', cat: 'Biology', text: 'Curious, non-hostile species. It mirrors the movement of travellers and seems to study them.' },
};

export const ECHO_LOGS = {
  echo_lab: { title: 'Echo Log 01 - Helios Station', text: 'Day 31. The signal is not a distress call. It is a map. Dr. Okafor says the obelisk is teaching us a route home. The storms are getting worse and the Cragmaws have started coming down from the peaks. If anyone finds this, take the conduit path north.' },
  echo_cavern: { title: 'Echo Log 02 - Crystal Cavern', text: 'Day 36. We followed the resonance underground. The voidglass crystals remember our voices and play them back hours later. Okafor stayed behind to stabilise the conduit. I am going back for her.' },
  echo_ruins: { title: 'Echo Log 03 - Ancient Ruins', text: 'Day 39. We reached the obelisk. It opened a channel to Earth for eleven seconds. Long enough to send coordinates. Long enough to know that someone else will come. If you are reading this, you are the rescue. Finish the message.' },
};

export const FINALE_TEXT = 'The obelisk answers. A carrier wave climbs into the alien sky, carrying three expedition logs and one new voice. On Earth, a receiver turns toward a small, bright star. You are no longer lost. You are found.';
