// ECHOES: LOST PLANET SURVIVAL - item, recipe, building and character data.
export const ITEM_ORDER = ['Resources', 'Food', 'Water', 'Medical', 'Tools', 'Equipment', 'Special'];

export const ITEMS = {
  iron_ore: { name: 'Iron Ore', cat: 'Resources', icon: 'Fe', desc: 'Dense ferrous rock. The backbone of every habitat frame.' },
  copper_ore: { name: 'Copper Ore', cat: 'Resources', icon: 'Cu', desc: 'Conductive ore used in wiring, cells and suit upgrades.' },
  rare_mineral: { name: 'Rare Mineral', cat: 'Resources', icon: 'Rm', desc: 'A violet voidglass shard. It hums when a scanner is near.' },
  energy_crystal: { name: 'Energy Crystal', cat: 'Resources', icon: 'Ec', desc: 'Luminescent crystal that stores a steady charge.' },
  alien_plant: { name: 'Alien Plant', cat: 'Resources', icon: 'Pl', desc: 'Soft bioluminescent frond with medicinal sap.' },
  organic_material: { name: 'Organic Material', cat: 'Resources', icon: 'Or', desc: 'Tough mycelial fiber. Useful for seals and insulation.' },
  electronic_component: { name: 'Electronic Component', cat: 'Resources', icon: 'Ec', desc: 'Salvaged circuits, sensors and wiring from wreckage or old labs. Essential for advanced crafting.' },
  glow_berries: { name: 'Glow Berries', cat: 'Food', icon: 'Gb', desc: 'Sweet violet berries. Restores a little food and water.', use: { food: 18, water: 4 } },
  ration_pack: { name: 'Ration Pack', cat: 'Food', icon: 'Rp', desc: 'Compact survivor ration. Restores a large amount of food.', use: { food: 42 } },
  water: { name: 'Water', cat: 'Water', icon: 'H2O', desc: 'Filtered alien lake water. Safe to drink.', use: { water: 38 } },
  medkit: { name: 'Medical Kit', cat: 'Medical', icon: '+', desc: 'Auto-injector pack. Restores 50 health.', use: { health: 50 } },
  oxygen_canister: { name: 'Oxygen Canister', cat: 'Medical', icon: 'O2', desc: 'Emergency oxygen supply. Restores 55 oxygen.', use: { oxygen: 55 } },
  repair_tool: { name: 'Repair Tool', cat: 'Tools', icon: 'Rt', desc: 'Laser driver for damaged panels. Needed to wake old terminals.' },
  flashlight: { name: 'Flashlight', cat: 'Tools', icon: 'Fl', desc: 'High-power suit lamp. Use it to switch the beam on or off.' },
  scanner: { name: 'Scanner', cat: 'Tools', icon: 'Sc', desc: 'Standard issue research scanner. Reads local objects and life forms.' },
  habitat_panel: { name: 'Habitat Panel', cat: 'Equipment', icon: 'Hp', desc: 'Sealed wall panel. Required for habitats, labs and storage.' },
  storage_kit: { name: 'Storage Kit', cat: 'Equipment', icon: 'Sk', desc: 'Flat-pack container frame for a base storage unit.' },
  thermal_lining: { name: 'Thermal Lining', cat: 'Equipment', icon: 'Tl', desc: 'Passive upgrade. Adds 12 points of cold resistance.' },
  suit_upgrade: { name: 'Suit Upgrade', cat: 'Equipment', icon: 'Ae', desc: 'Passive upgrade. Cuts oxygen use and hazard damage.' },
  scanner_upgrade: { name: 'Scanner Upgrade', cat: 'Equipment', icon: 'Su', desc: 'Passive upgrade. Increases scan range and drone recharge.' },
  energy_cell: { name: 'Energy Cell', cat: 'Special', icon: 'En', desc: 'Charged power cell. Runs tools, generators and the ship beacon.' },
  expedition_log: { name: 'Expedition Log', cat: 'Special', icon: 'Log', desc: 'Recovered echo log. Open it to read the final entry of the Helios expedition.' },
};

export const RAW_RESOURCES = ['iron_ore', 'copper_ore', 'rare_mineral', 'energy_crystal', 'alien_plant', 'organic_material'];

export const NODE_YIELDS = {
  iron_ore: { iron_ore: 1 },
  copper_ore: { copper_ore: 1 },
  rare_mineral: { rare_mineral: 1 },
  energy_crystal: { energy_crystal: 1 },
  alien_plant: { alien_plant: 1 },
  organic_material: { organic_material: 1 },
  glow_berries: { glow_berries: 2 },
  scavenge_parts: { electronic_component: 1, iron_ore: 1 },
  emergency_supply: { water: 1, ration_pack: 1 },
  oxygen_canister: { oxygen_canister: 1 },
  water_source: { water: 1 },
  echo_log: { expedition_log: 1 },
};


export const RECIPES = [
  { id: 'repair_tool', result: 'repair_tool', qty: 1, time: 1.2, unique: true, mats: { iron_ore: 2, organic_material: 1 } },
  { id: 'flashlight', result: 'flashlight', qty: 1, time: 1.2, unique: true, mats: { iron_ore: 1, copper_ore: 1, energy_cell: 1 } },
  { id: 'medkit', result: 'medkit', qty: 1, time: 1.4, mats: { alien_plant: 2, organic_material: 1 } },
  { id: 'oxygen_canister', result: 'oxygen_canister', qty: 1, time: 1.4, mats: { water: 1, copper_ore: 1 } },
  { id: 'energy_cell', result: 'energy_cell', qty: 1, time: 1.5, mats: { energy_crystal: 1, copper_ore: 1, iron_ore: 1 } },
  { id: 'scanner_upgrade', result: 'scanner_upgrade', qty: 1, time: 2.0, unique: true, mats: { rare_mineral: 1, electronic_component: 1, energy_cell: 1 } },
  { id: 'habitat_panel', result: 'habitat_panel', qty: 1, time: 1.5, mats: { iron_ore: 2, organic_material: 2 } },
  { id: 'storage_kit', result: 'storage_kit', qty: 1, time: 1.2, mats: { iron_ore: 2, organic_material: 1, electronic_component: 1 } },
  { id: 'thermal_lining', result: 'thermal_lining', qty: 1, time: 1.8, unique: true, mats: { organic_material: 2, rare_mineral: 1 } },
  { id: 'suit_upgrade', result: 'suit_upgrade', qty: 1, time: 2.2, unique: true, mats: { rare_mineral: 1, energy_crystal: 1, electronic_component: 1 } },
  { id: 'ration_pack', result: 'ration_pack', qty: 1, time: 1.0, mats: { glow_berries: 2, organic_material: 1 } },
];
// Remove the placeholder electronic entry from the flashlight recipe.
RECIPES[1].mats = { iron_ore: 1, copper_ore: 1, energy_cell: 1 };

export const BUILDINGS = {
  habitat: { name: 'Habitat Module', icon: 'HAB', radius: 2.5, cost: { habitat_panel: 1, iron_ore: 2, copper_ore: 1 }, desc: 'Pressurised shelter. Slowly restores oxygen when you stand inside.' },
  storage: { name: 'Storage Container', icon: 'BOX', radius: 1.6, cost: { storage_kit: 1, iron_ore: 1 }, desc: 'Base locker linked to your suit inventory.' },
  oxygen_generator: { name: 'Oxygen Generator', icon: 'O2G', radius: 1.8, cost: { iron_ore: 2, electronic_component: 1, energy_cell: 1 }, desc: 'Refills oxygen when you are within 5 m.' },
  energy_generator: { name: 'Energy Generator', icon: 'PWR', radius: 1.8, cost: { copper_ore: 2, energy_crystal: 1, iron_ore: 1 }, desc: 'Recharges suit energy within 5 m and warms the air.' },
  crafting_station: { name: 'Crafting Station', icon: 'CRF', radius: 1.7, cost: { iron_ore: 2, organic_material: 1, electronic_component: 1 }, desc: 'Open it to craft items.' },
  research_station: { name: 'Research Station', icon: 'LAB', radius: 2.0, cost: { habitat_panel: 1, copper_ore: 1, energy_crystal: 1, electronic_component: 1 }, desc: 'Open it to review your research database.' },
  light: { name: 'Lighting System', icon: 'LUX', radius: 0.8, cost: { energy_crystal: 1, iron_ore: 1 }, desc: 'A warm lamp for the dark hours.' },
  equipment_station: { name: 'Equipment Station', icon: 'EQP', radius: 1.8, cost: { iron_ore: 2, copper_ore: 1, energy_cell: 1 }, desc: 'Suit service dock. Restores vitals, then recharges for 45 seconds.' },
};
export const BUILDING_ORDER = ['habitat', 'storage', 'oxygen_generator', 'energy_generator', 'crafting_station', 'research_station', 'light', 'equipment_station'];

export const CHARACTERS = [
  { id: 'maya', name: 'Cmdr. Maya Chen', role: 'Expedition Commander', suit: 0x2f7bd8, accent: 0xffb347, perk: { oxygenSave: 0.12 }, perkLabel: '-12% oxygen use', desc: 'Calm under pressure. Her suit recycles air with high efficiency.' },
  { id: 'idris', name: 'Dr. Idris Vale', role: 'Xenobiologist', suit: 0x239c78, accent: 0xb7ff5a, perk: { coldResist: 12 }, perkLabel: '+12 cold resistance', desc: 'Used to field work in hostile climates. Insulated suit lining.' },
  { id: 'rhea', name: 'Eng. Rhea Solis', role: 'Field Engineer', suit: 0xd8682f, accent: 0x7fe7ff, perk: { energyRegen: 0.2 }, perkLabel: '+20% energy recovery', desc: 'Keeps moving. Her kinetic harness returns energy faster.' },
  { id: 'kito', name: 'Scout Kito Aran', role: 'Pathfinder', suit: 0x7a4fd6, accent: 0xffe066, perk: { speed: 0.08 }, perkLabel: '+8% movement speed', desc: 'Fast on rough ground. Built for long-range recon.' },
];

export const DIFFICULTY = {
  explore: { label: 'Explorer', drain: 0.75, damage: 0.7, desc: 'Gentle survival pressure. Focus on the story.' },
  survival: { label: 'Survivor', drain: 1.0, damage: 1.0, desc: 'The intended balance of danger and discovery.' },
  hardcore: { label: 'Hardcore', drain: 1.3, damage: 1.35, desc: 'Harsh drains and stronger creatures.' },
};
