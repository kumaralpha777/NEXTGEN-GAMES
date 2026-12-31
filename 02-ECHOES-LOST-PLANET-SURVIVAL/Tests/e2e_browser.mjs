// Browser QA script for ECHOES. Run with Playwright installed (see Documentation/TESTING_REPORT.md).
import { chromium } from 'playwright';
const exe = process.env.CHROME_PATH || undefined;
const browser = await chromium.launch({ executablePath: exe, headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--disable-gpu-sandbox', '--ignore-gpu-blocklist'] });
const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
const logs = [];
page.on('console', m => { if (['error', 'warning'].includes(m.type())) logs.push(`[${m.type()}] ${m.text()}`); });
page.on('pageerror', e => logs.push('[pageerror] ' + e.message));
const outDir = process.env.SHOT_DIR || '/tmp/echoes-test';
const shot = async (n) => page.screenshot({ path: `${outDir}/${n}.png` });
const ev = (fn, arg) => page.evaluate(fn, arg);
const brief = () => ev(() => { const g = window.__echoes, s = g.state; return s ? { mode: g.mode, screen: g.screen, overlays: g.overlays.slice(), mission: s.missionIndex, vitals: s.vitals, pos: [+g.playerPos.x.toFixed(1), +g.playerPos.y.toFixed(1), +g.playerPos.z.toFixed(1)], inv: s.inventory, buildings: s.buildings.length, research: Object.keys(s.research).length, dead: !!s._dead, paused: g.overlays.length > 0 } : { mode: g.mode, screen: g.screen, overlays: g.overlays.slice() }; });
const ok = (cond, msg) => { console.log((cond ? 'PASS ' : 'FAIL ') + msg); if (!cond) process.exitCode = 1; };
const waitFor = async (fn, arg, timeout = 20000) => { const t0 = Date.now(); while (Date.now() - t0 < timeout) { if (await ev(fn, arg)) return true; await page.waitForTimeout(100); } return false; };
const renderOnce = async (ms = 1500) => { await ev(() => { window.__echoes.skipRender = false; }); await page.waitForTimeout(ms); await ev(() => { window.__echoes.skipRender = true; }); };

await page.goto(process.env.GAME_URL || 'http://127.0.0.1:8123/index.html', { waitUntil: 'load', timeout: 30000 });
await page.waitForTimeout(3300);
ok((await ev(() => window.__echoes.mode)) === 'menu', 'splash -> main menu');
ok(await ev(() => document.getElementById('btnContinue').disabled), 'Continue disabled without save');
await shot('01_menu');
await ev(() => { window.__echoes.skipRender = true; }); // software GL is slow; pause 3D drawing so logic runs at real speed

// settings from main menu and back button closes only settings
await page.click('[data-action="menuSettings"]');
await page.waitForTimeout(350);
ok((await brief()).overlays.join() === 'settings', 'settings opens from menu');
await shot('02_settings');
await ev(() => { const el = document.querySelector('[data-setting="sensitivity"]'); el.value = '130'; el.dispatchEvent(new Event('input', { bubbles: true })); });
ok((await ev(() => window.__echoes.settings.sensitivity)) === 1.3, 'sensitivity slider updates setting');
await ev(() => { const el = document.querySelector('[data-setting="sensitivity"]'); el.value = '100'; el.dispatchEvent(new Event('input', { bubbles: true })); });
ok((await ev(() => window.NGEchoesBack())) === true && (await brief()).overlays.length === 0, 'Back closes settings and returns to menu');
ok((await ev(() => window.__echoes.mode)) === 'menu', 'still on menu after closing settings');

// new game -> character select -> cinematic -> skip
await page.click('[data-action="newGame"]');
await page.waitForTimeout(400);
ok((await brief()).screen === 'charselect', 'character select opens');
await page.click('[data-action="selectChar"][data-id="idris"]');
await page.click('[data-action="selectDiff"][data-id="explore"]');
await shot('03_charselect');
await page.click('[data-action="beginExpedition"]');
await page.waitForTimeout(1800);
ok((await ev(() => window.__echoes.screen)) === 'cine', 'cinematic intro starts');
await shot('04_cinematic');
await page.click('[data-action="cineNext"]');
await page.waitForTimeout(600);
await page.click('[data-action="cineSkip"]');
await page.waitForTimeout(1500);
let b = await brief();
console.log('GAME START', JSON.stringify(b));
ok(b.mode === 'game' && !!b.vitals && b.mission === 0 && Math.abs(b.vitals.health - 100) < 0.01, 'cinematic skip starts game with mission 1');
ok((await ev(() => window.__echoes.state?.character)) === 'idris', 'selected character applied');
ok((await ev(() => window.__echoes.state?.difficulty)) === 'explore', 'selected difficulty applied');
await renderOnce(1600);
await shot('05_game_start');

// movement with keyboard W
const p0 = b.pos;
await page.waitForTimeout(600);
await page.keyboard.down('KeyW');
await page.waitForTimeout(2800);
await page.keyboard.up('KeyW');
await page.waitForTimeout(300);
b = await brief();
ok(Math.hypot(b.pos[0] - p0[0], b.pos[2] - p0[2]) > 0.35, `W moves player (${p0} -> ${b.pos})`);
// jump: fixed-step simulation of 0.3 s after the real Space key event
const y0 = await ev(() => window.__echoes.playerPos.y);
await page.keyboard.press('Space');
await ev(() => window.__echoes.simulate(0.3));
const maxAir = (await ev(() => window.__echoes.playerPos.y)) - y0;
ok(maxAir > 0.5, 'jump lifts the player (height +' + maxAir.toFixed(2) + ' m)');
await ev(() => window.__echoes.simulate(2));
ok(await ev(() => window.__echoes.grounded), 'player lands after jump');

// pause via back, resume via back
ok((await ev(() => window.NGEchoesBack())) === true, 'Back handled in gameplay');
await page.waitForTimeout(350);
b = await brief();
ok(b.overlays.join() === 'pause' && b.paused && !(await ev(() => document.getElementById('pauseMenu').classList.contains('hidden'))), 'Back during gameplay opens Pause Menu (visible)');
await shot('06_pause');
ok((await ev(() => window.NGEchoesBack())) === true, 'Back handled in pause');
await page.waitForTimeout(300);
b = await brief();
ok(b.overlays.length === 0, 'Back in Pause Menu resumes gameplay');

// HUD inventory button opens inventory, craft nested, back returns to inventory only
await page.click('#menuRow [data-action="inventory"]');
await page.waitForTimeout(300);
ok((await brief()).overlays.join() === 'inventory', 'HUD Inventory button opens inventory');
await shot('07_inventory');
await page.click('[data-action="openCraftingFromInv"]');
await page.waitForTimeout(300);
ok((await brief()).overlays.join() === 'inventory,crafting', 'Crafting opens above inventory');
await ev(() => window.NGEchoesBack());
await page.waitForTimeout(250);
ok((await brief()).overlays.join() === 'inventory', 'Back in Crafting returns to inventory only');
await ev(() => window.NGEchoesBack());
await page.waitForTimeout(250);
ok((await brief()).overlays.length === 0, 'Back closes inventory and resumes gameplay');

// collect first supply through real HUD button
await ev(() => { const g = window.__echoes; g.teleport(-6.5, 16, Math.PI); });
await waitFor(() => /COLLECT EMERGENCY SUPPLY CRATE/i.test(document.getElementById('interactLabel').textContent), null, 5000);
const label1 = await ev(() => document.getElementById('interactLabel').textContent);
ok(/COLLECT EMERGENCY SUPPLY CRATE/i.test(label1), 'context button shows supply collect label: ' + label1);
await page.click('#btnInteract');
await waitFor(() => (window.__echoes.state.stats.pickup.emergency_supply || 0) === 1, null, 5000);
b = await brief();
ok((b.inv.water || 0) >= 1 && (await ev(() => window.__echoes.state.stats.pickup.emergency_supply)) === 1, 'interact collects supply crate');
await renderOnce(1200);
await shot('08_gameplay_collect');

// collect remaining supplies and oxygen with helper
await ev(() => { const g = window.__echoes; for (const id of ['supply_2', 'supply_3']) g.collectNode(g.world.nodeById.get(id)); });
await page.waitForTimeout(250);
b = await brief(); ok(b.mission === 1, 'Mission 1 completes after 3 supplies -> mission 2 active');
await ev(() => { const g = window.__echoes; for (const id of ['o2_1', 'o2_2']) g.collectNode(g.world.nodeById.get(id)); });
await page.waitForTimeout(250);
b = await brief(); ok(b.mission === 2, 'Mission 2 completes after 2 oxygen canisters -> mission 3 active');
await ev(() => { const g = window.__echoes; for (const id of ['crash_iron_1', 'crash_iron_2', 'crash_iron_3', 'crash_iron_5', 'crash_org_1', 'crash_org_2', 'crash_iron_6', 'crash_org_3', 'crash_iron_7']) g.collectNode(g.world.nodeById.get(id)); });
await page.waitForTimeout(250);
b = await brief(); ok(b.mission === 3, 'Mission 3 completes after 6 raw resources -> mission 4 active');
console.log('AFTER GATHER', JSON.stringify(b.inv));

// scan a resource via real scan button
await ev(() => { const g = window.__echoes; g.teleport(19, 13.3, 0); });
await page.waitForTimeout(300);
console.log('PRE SCAN', JSON.stringify(await ev(() => ({ ov: __echoes.overlays, cd: +__echoes.scanCooldown.toFixed(2), pos: [__echoes.playerPos.x, +__echoes.playerPos.z.toFixed(1)], label: document.getElementById('interactLabel').textContent }))));
await page.click('#btnScan');
await ev(() => window.__echoes.simulate(0.1));
const scanOk = await waitFor(() => !!window.__echoes.state.research.energy_crystal, null, 3000);
if (!scanOk) console.log('SCAN FAIL', JSON.stringify(await ev(() => ({ ov: __echoes.overlays, cd: __echoes.scanCooldown, res: Object.keys(__echoes.state.research), toast: document.querySelector('#toasts .toast:last-child')?.textContent, pos: [__echoes.playerPos.x, __echoes.playerPos.z], camYaw: __echoes.camYaw, death: __echoes.state._deathInfo, lastDmg: __echoes.state._lastDamage }))));
ok(scanOk, 'scan button discovers energy crystal research');
await renderOnce(1200);
await shot('09_scan_card');

// drone scan
await ev(() => { const g = window.__echoes; g.teleport(12, 5.8, Math.PI); });
await page.waitForTimeout(350);
const rBefore = await ev(() => Object.keys(window.__echoes.state.research).length);
await page.evaluate(() => document.getElementById('btnDrone').click());
await ev(() => window.__echoes.simulate(0.2));
console.log('DRONE START', JSON.stringify(await ev(() => ({ assist: __echoes.state.flags.droneAssist, bat: +__echoes.state.droneBattery.toFixed(1), target: __echoes.drone.target?.key, mode: __echoes.drone.mode, toast: document.querySelector('#toasts .toast:last-child')?.textContent }))));
await ev(() => window.__echoes.simulate(10));
const rAfter = await ev(() => Object.keys(window.__echoes.state.research).length);
ok(rAfter > rBefore && !(await ev(() => window.__echoes.state.flags.droneAssist)), `drone assisted scan adds research (${rBefore} -> ${rAfter})`);
await page.waitForTimeout(300);

// crafting via real panel: habitat panel (needs iron 2 + organic 2)
await page.click('#menuRow [data-action="crafting"]');
await page.waitForTimeout(300);
ok((await brief()).overlays.join() === 'crafting', 'Crafting panel opens');
await shot('10_crafting');
const craftStarted = await ev(() => !document.querySelector('[data-action="craft"][data-id="habitat_panel"]')?.classList.contains('disabled'));
ok(craftStarted, 'habitat panel recipe enabled with materials');
await page.click('[data-action="craft"][data-id="habitat_panel"]');
await page.waitForTimeout(300);
ok(await ev(() => !!window.__echoes.state.craftJob), 'crafting job starts and deducts materials');
await ev(() => window.NGEchoesBack());
await ev(() => window.__echoes.simulate(4));
const panelOk = (await ev(() => (window.__echoes.state.inventory.habitat_panel || 0))) === 1;
if (!panelOk) console.log('PANEL CRAFT', JSON.stringify(await ev(() => ({ job: __echoes.state.craftJob, inv: __echoes.state.inventory }))));
ok(panelOk, 'habitat panel finishes after crafting time');

// Build via real build panel
await page.click('#menuRow [data-action="build"]');
await page.waitForTimeout(300);
ok((await brief()).overlays.join() === 'build', 'Build panel opens');
await shot('11_build_panel');
await page.click('[data-action="selectBuilding"][data-id="habitat"]');
await page.waitForTimeout(500);
ok((await brief()).overlays.length === 0 && (await ev(() => !!window.__echoes.buildMode)), 'building selection enters placement mode');
await renderOnce(1200);
await shot('12_build_preview');
let valid = await ev(() => window.__echoes.buildMode?.valid);
if (!valid) {
  console.log('preview invalid, trying other spots');
  await ev(() => { const g = window.__echoes; const cands = [[0, 8, 0], [0, 12, 0], [-3, 8, 0], [4, 8, 0], [0, 15, 0], [-10, 12, 0], [10, 12, 0], [-6, 10, 2.2], [8, 9, 0.6]]; for (const [x, z, yaw] of cands) { g.teleport(x, z, yaw); g.buildMode.yaw = 0; g.updateBuildPreview(); if (g.buildMode.valid) break; } });
  await page.waitForTimeout(350); valid = await ev(() => window.__echoes.buildMode?.valid);
}
console.log('BUILD VALID', await ev(() => ({ valid: window.__echoes.buildMode?.valid, err: window.__echoes.buildMode?.error })));
await page.click('#buildPlaceBtn');
await page.waitForTimeout(200); await ev(() => window.__echoes.simulate(0.3));
b = await brief(); ok(b.buildings === 1 && b.mission === 4, 'habitat placed and Mission 4 completes -> mission 5 active');
await renderOnce(1500);
await shot('13_habitat_built');

// craft energy cell and repair tool, then beacon
await ev(() => { const g = window.__echoes; const S = g.state; for (const [id, q] of Object.entries({ iron_ore: 4, copper_ore: 2, organic_material: 1, electronic_component: 2, energy_crystal: 2 })) S.inventory[id] = (S.inventory[id] || 0) + q; });
for (const rid of ['energy_cell', 'repair_tool']) {
  await page.click('#menuRow [data-action="crafting"]'); await page.waitForTimeout(250);
  console.log('CRAFT PANEL', rid, JSON.stringify(await brief()));
  await page.click(`[data-action="craft"][data-id="${rid}"]`); await page.waitForTimeout(200);
  await ev(() => window.NGEchoesBack());
  await ev(() => window.__echoes.simulate(5));
  const done = await ev((r) => ((window.__echoes.state.inventory[r.result] || 0) >= 1) && !window.__echoes.state.craftJob, { result: rid });
  if (!done) console.log('craft timeout', rid, JSON.stringify(await ev(() => ({ job: __echoes.state.craftJob, inv: __echoes.state.inventory, ov: __echoes.overlays }))));
}
b = await brief(); ok((b.inv.energy_cell || 0) >= 1 && (b.inv.repair_tool || 0) >= 1, 'energy cell and repair tool crafted');
await ev(() => { const g = window.__echoes; g.teleport(5, 20.2, Math.PI); });
await waitFor(() => /BEACON/i.test(document.getElementById('interactLabel').textContent), null, 5000);
console.log('BEACON LABEL', await ev(() => document.getElementById('interactLabel').textContent));
await ev(() => window.__echoes.simulate(0.8));
const ecBefore = await ev(() => window.__echoes.state.inventory.energy_cell || 0);
await page.click('#btnInteract'); await page.waitForTimeout(250); await ev(() => window.__echoes.simulate(0.2));
b = await brief(); ok(b.mission === 5 && (b.inv.energy_cell || 0) === ecBefore - 1, 'beacon activated with energy cell -> Mission 5 complete');

// lab terminals
for (const [x, z, yaw] of [[39, 37.2, Math.PI], [44.5, 36.2, 0]]) {
  await ev(([x, z, yaw]) => { const g = window.__echoes; g.teleport(x, z, yaw); }, [x, z, yaw]);
  await waitFor(() => /TERMINAL/i.test(document.getElementById('interactLabel').textContent), null, 4000);
  console.log('LAB LABEL', await ev(() => document.getElementById('interactLabel').textContent));
  await ev(() => window.__echoes.simulate(0.8));
  await page.click('#btnInteract'); await page.waitForTimeout(250); await ev(() => window.__echoes.simulate(0.2));
  console.log('LAB AFTER', JSON.stringify(await brief()));
}
b = await brief(); ok(b.mission === 6, 'two lab terminals restored -> Mission 6 complete (mission=' + b.mission + ')');
await renderOnce(1200);
await shot('14_facility');

// scan glimmer stalker
const glm = await ev(() => { const g = window.__echoes; const c = g.creatures.find(c => c.species === 'glimmer_stalker'); return { x: c.x, z: c.z }; });
await ev(([x, z]) => { const g = window.__echoes; g.teleport(x - 4, z, Math.PI / 2); }, [glm.x, glm.z]);
await ev(() => window.__echoes.simulate(1.0));
const glm2 = await ev(() => { const g = window.__echoes; const c = g.creatures.find(c => c.species === 'glimmer_stalker'); const dx = c.x - g.playerPos.x, dz = c.z - g.playerPos.z; g.camYaw = Math.atan2(dx, dz); g.state.player.yaw = g.camYaw; return Math.hypot(dx, dz); });
console.log('glimmer dist', glm2.toFixed(1), 'cd', await ev(() => +__echoes.scanCooldown.toFixed(2)));
await page.click('#btnScan'); await page.waitForTimeout(250);
b = await brief(); ok(b.mission === 7, 'Glimmer Stalker scanned -> Mission 7 complete (mission=' + b.mission + ')');

// ruins conduit, obelisk
await ev(() => { const g = window.__echoes; g.teleport(0, -50, Math.PI); });
await waitFor(() => /CONDUIT|RESONANCE/i.test(document.getElementById('interactLabel').textContent), null, 4000);
console.log('RUINS LABEL', await ev(() => document.getElementById('interactLabel').textContent));
await ev(() => window.__echoes.simulate(0.8));
await page.click('#btnInteract'); await page.waitForTimeout(250); await ev(() => window.__echoes.simulate(0.2));
b = await brief(); ok(b.mission === 8, 'resonance conduit examined -> Mission 8 complete (mission=' + b.mission + ')');
await ev(() => { const g = window.__echoes; g.teleport(5, -55, Math.PI); });
await waitFor(() => /OBELISK/i.test(document.getElementById('interactLabel').textContent), null, 4000);
console.log('OBELISK LABEL', await ev(() => document.getElementById('interactLabel').textContent));
await ev(() => window.__echoes.simulate(0.8));
await page.click('#btnInteract'); await page.waitForTimeout(250); await ev(() => window.__echoes.simulate(0.2));
b = await brief(); ok(b.mission === 9, 'signal obelisk decoded -> Mission 9 complete (mission=' + b.mission + ')');
await renderOnce(1400);
await shot('15_ruins');

// echo logs x3 -> finale
for (const [x, z, yaw, name] of [[47.5, 34.6, Math.PI, 'lab'], [69, 8, Math.PI, 'cavern'], [-10.5, -53, 0, 'ruins']]) {
  await ev(([x, z, yaw]) => { const g = window.__echoes; g.teleport(x, z, yaw); }, [x, z, yaw]);
  await waitFor(() => /ECHO|LOG/i.test(document.getElementById('interactLabel').textContent), null, 4000);
  const lbl = await ev(() => document.getElementById('interactLabel').textContent);
  console.log('echo', name, 'label', lbl);
  await ev(() => window.__echoes.simulate(0.8));
  await page.click('#btnInteract'); await page.waitForTimeout(300); await ev(() => window.__echoes.simulate(0.2));
  b = await brief(); console.log('after echo', name, 'overlays', b.overlays.join(), 'mission', b.mission);
  if (name === 'lab') { await renderOnce(1000); await shot('16_echo_log'); }
  if (b.overlays.includes('textModal')) { await page.click('#panelClose'); await page.waitForTimeout(350); await ev(() => window.__echoes.simulate(0.4)); }
}
b = await brief(); ok(b.mission === 10 && b.overlays.includes('finale') && !(await ev(() => document.getElementById('finaleOverlay').classList.contains('hidden'))), 'all 3 echo logs recovered -> Mission 10 complete and finale shown (visible)');
await shot('17_finale');
await page.click('[data-action="finaleContinue"]'); await page.waitForTimeout(350);
b = await brief(); ok(b.overlays.length === 0 && (await ev(() => window.__echoes.state.flags.gameComplete)) === true, 'finale closes into free exploration');

// Map, journal, research screens
await page.click('#menuRow [data-action="map"]'); await page.waitForTimeout(350);
ok((await brief()).overlays.join() === 'map', 'Map opens');
await shot('18_map');
await ev(() => window.NGEchoesBack()); await page.waitForTimeout(250);
ok((await brief()).overlays.length === 0, 'Back closes map only');
await page.click('#menuRow [data-action="journal"]'); await page.waitForTimeout(300); await shot('19_journal'); await ev(() => window.NGEchoesBack()); await page.waitForTimeout(250);
await page.click('#menuRow [data-action="research"]'); await page.waitForTimeout(300); await shot('20_research'); await ev(() => window.NGEchoesBack()); await page.waitForTimeout(250);

// save + reload + continue
await ev(() => window.__echoes.saveGame(true));
const saved = await ev(() => ({ mission: window.__echoes.state.missionIndex, inv: window.__echoes.state.inventory, buildings: window.__echoes.state.buildings.length, research: Object.keys(window.__echoes.state.research).length, player: [window.__echoes.state.player.x, window.__echoes.state.player.z], playTime: window.__echoes.state.playTime }));
await page.reload({ waitUntil: 'load' });
await page.waitForTimeout(3300);
ok(!(await ev(() => document.getElementById('btnContinue').disabled)), 'Continue enabled after reload (save persisted)');
await page.click('[data-action="continueGame"]');
await page.waitForTimeout(1300);
b = await brief();
const loaded = await ev(() => ({ mission: window.__echoes.state.missionIndex, inv: window.__echoes.state.inventory, buildings: window.__echoes.state.buildings.length, research: Object.keys(window.__echoes.state.research).length, player: [window.__echoes.state.player.x, window.__echoes.state.player.z] }));
ok(JSON.stringify(saved.inv) === JSON.stringify(loaded.inv) && saved.mission === loaded.mission && saved.buildings === loaded.buildings && saved.research === loaded.research && Math.abs(saved.player[0] - loaded.player[0]) < 0.05, 'save/load preserves inventory, mission, buildings, research, position: ' + JSON.stringify(loaded));
ok(b.mode === 'game' && b.screen === 'game', 'Continue returns to gameplay');
await renderOnce(1500);
await shot('21_loaded_game');

// main menu back behavior + double back exit bridge
await ev(() => window.NGEchoesBack()); await page.waitForTimeout(250);
await page.click('[data-action="leaveToMenu"]'); await page.waitForTimeout(250);
ok((await brief()).overlays.includes('exitConfirm') && !(await ev(() => document.getElementById('exitConfirm').classList.contains('hidden'))), 'Save & Main Menu shows confirmation (visible)');
await page.click('[data-action="doConfirm"]'); await page.waitForTimeout(500);
ok((await ev(() => window.__echoes.mode)) === 'menu', 'confirmation returns to main menu');
await ev(() => { window.__exitCalls = 0; window.EchoesNative = { exitApp: () => { window.__exitCalls++; } }; });
await ev(() => window.NGEchoesBack()); await page.waitForTimeout(150);
const toastText = await ev(() => document.querySelector('#toasts .toast:last-child')?.textContent || '');
ok(toastText === 'Press back again to exit', 'first Back on main menu shows "' + toastText + '"');
await ev(() => window.NGEchoesBack()); await page.waitForTimeout(150);
ok((await ev(() => window.__exitCalls)) === 1, 'second Back within 2 seconds exits the app');

console.log('LOGS', JSON.stringify(logs, null, 1));
await browser.close();
