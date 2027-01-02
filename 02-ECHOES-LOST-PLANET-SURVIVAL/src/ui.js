// HUD, panel rendering, world map and minimap for ECHOES.
import { ITEMS, ITEM_ORDER, RECIPES, BUILDINGS, BUILDING_ORDER, CHARACTERS, DIFFICULTY, RAW_RESOURCES } from './data_items.js';
import { MISSIONS, RESEARCH, REGIONS, SPECIES, ECHO_LOGS, WORLD, LANDMARKS, regionAt } from './data_world.js';
import { activeMission, objectiveProgress, inventoryList, recipeState, countItem, hasUpgrade, canAfford, buildingCostError } from './systems.js';

const $ = (id) => document.getElementById(id);
const hex = (n) => '#' + n.toString(16).padStart(6, '0');
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const WEATHER_LABEL = { clear: 'Clear Skies', rain: 'Acid Rain', dust: 'Dust Storm' };

export function iconHTML(item, big = false) {
  return `<div class="${big ? 'detail-icon' : 'item-icon'} cat-${item.cat}">${esc(item.icon)}</div>`;
}
function chipsFor(cost, state) {
  return Object.entries(cost).map(([id, qty]) => {
    const have = countItem(state, id);
    const ok = have >= qty;
    return `<span class="chip ${ok ? '' : 'miss'}" title="${esc(ITEMS[id]?.name || id)}">${esc(ITEMS[id]?.name || id)} ${have}/${qty}</span>`;
  }).join('');
}
export function renderCharCards(container, selectedId) {
  container.innerHTML = CHARACTERS.map(c => `
    <button class="char-card ${c.id === selectedId ? 'selected' : ''}" data-action="selectChar" data-id="${c.id}" style="--suit:${hex(c.suit)};--accent:${hex(c.accent)}">
      <div class="char-avatar"></div>
      <div class="char-name">${esc(c.name)}</div>
      <div class="char-role">${esc(c.role)}</div>
      <div class="char-perk">${esc(c.perkLabel)}</div>
      <div class="char-desc">${esc(c.desc)}</div>
    </button>`).join('');
  const diff = $('diffBtns');
  if (diff) diff.innerHTML = Object.entries(DIFFICULTY).map(([id, d]) => `<button data-action="selectDiff" data-id="${id}" class="${id === (window.__echoesDiff || 'survival') ? 'active' : ''}" title="${esc(d.desc)}">${esc(d.label.toUpperCase())}</button>`).join('');
}

export class GameUI {
  constructor(game) { this.g = game; this.hudAcc = 0; this.mapAcc = 0; }

  updateHUD(dt, force = false) {
    this.hudAcc += dt; if (!force && this.hudAcc < 0.1) return; this.hudAcc = 0;
    const g = this.g, s = g.state; if (!s) return;
    const v = s.vitals;
    const set = (id, pct, val, low) => {
      const f = $(id + 'Fill'), n = $(id + 'Val'); if (!f) return;
      f.style.width = Math.max(0, Math.min(100, pct)) + '%';
      n.textContent = val;
      const row = f.closest('.vital'); if (row) row.classList.toggle('low', !!low);
    };
    set('health', v.health, Math.round(v.health), v.health < 25);
    set('oxygen', v.oxygen, Math.round(v.oxygen), v.oxygen < 25);
    set('energy', v.energy, Math.round(v.energy), v.energy < 15);
    set('food', v.food, Math.round(v.food), v.food < 20);
    set('water', v.water, Math.round(v.water), v.water < 20);
    const tempLow = v.temp < 22 || v.temp > 78;
    set('temp', v.temp, Math.round(v.temp), tempLow);

    const p = s.player, x = g.playerPos.x, z = g.playerPos.z;
    const reg = regionAt(x, z);
    $('regionName').textContent = g.insideRegion ? reg.name : 'Uncharted Wilds';
    const hours = s.dayTime * 24, hh = String(Math.floor(hours)).padStart(2, '0'), mm = String(Math.floor((hours % 1) * 60)).padStart(2, '0');
    $('envTime').textContent = `${hh}:${mm}`;
    $('envWeather').textContent = WEATHER_LABEL[s.weather] || 'Clear';
    $('envDay').textContent = 'Day ' + String(Math.floor(s.playTime / 600) + 1).padStart(2, '0');

    const m = activeMission(s);
    const wp = g.getWaypoint();
    if (m) {
      const pr = objectiveProgress(s, m);
      $('missionIndex').textContent = `${String(s.missionIndex + 1).padStart(2, '0')} / ${MISSIONS.length}`;
      $('missionTitle').textContent = m.title;
      $('missionObjective').textContent = m.objective.label;
      $('missionCount').textContent = `${pr.current}/${pr.count}`;
      $('missionFill').style.width = (pr.current / pr.count * 100) + '%';
      $('missionDist').textContent = wp ? `${m.objective.type === 'build' ? 'Build near you' : 'Waypoint'} • ${Math.round(Math.hypot(wp.x - x, wp.z - z))} m` : 'Explore the planet';
    } else {
      $('missionIndex').textContent = `${MISSIONS.length} / ${MISSIONS.length}`;
      $('missionTitle').textContent = 'Signal Home';
      $('missionObjective').textContent = 'All missions complete. Continue exploring ECHO-7.';
      $('missionCount').textContent = '✓';
      $('missionFill').style.width = '100%';
      $('missionDist').textContent = 'Free exploration';
    }
    $('droneText').textContent = Math.round(s.droneBattery) + '%';
    $('droneFill').style.width = Math.max(0, s.droneBattery) + '%';
    $('btnDroneLight').classList.toggle('active', !!s.flags.droneLight);
    $('btnDrone').classList.toggle('active', !!s.flags.droneAssist);
    $('btnSprint').classList.toggle('active', g.input.sprintToggle);
    $('btnCrouch').classList.toggle('active', g.crouch);

    const vig = $('vignette');
    vig.classList.toggle('low-health', v.health < 25);
    vig.classList.toggle('cold', v.temp < 25);
    vig.classList.toggle('hot', v.temp > 75);
    $('lowO2').classList.toggle('show', v.oxygen < 25);
  }

  // ---------- panel HTML ----------
  renderPanel(screen) {
    const g = this.g, s = g.state;
    const P = {
      inventory: ['SUIT STORAGE', 'INVENTORY'], crafting: ['FABRICATION', 'CRAFTING'], build: ['HABITAT NETWORK', 'BASE BUILDING'],
      map: ['NAVIGATION', 'WORLD MAP'], journal: ['EXPEDITION LOG', 'MISSION JOURNAL'], research: ['XENO-DATABASE', 'RESEARCH DATABASE'],
      settings: ['SYSTEM', 'SETTINGS'], textModal: ['RECOVERED ECHO LOG', 'ECHO LOG'],
    };
    const [kicker, title] = P[screen] || ['SUIT INTERFACE', 'PANEL'];
    let body = '';
    if (screen === 'inventory') body = this.inventoryHTML();
    else if (screen === 'crafting') body = this.craftingHTML();
    else if (screen === 'build') body = this.buildHTML();
    else if (screen === 'map') body = this.mapHTML();
    else if (screen === 'journal') body = this.journalHTML();
    else if (screen === 'research') body = this.researchHTML();
    else if (screen === 'settings') body = this.settingsHTML();
    else if (screen === 'textModal') body = `<div class="log-title">${esc(s._logTitle || '')}</div><p class="log-text">${esc(s._logText || '')}</p><div class="panel-actions"><button class="btn primary small" data-action="panelClose">CLOSE</button></div>`;
    return { kicker, title, body, textMode: screen === 'textModal' };
  }

  inventoryHTML() {
    const g = this.g, s = g.state, ui = g.uiState;
    const list = inventoryList(s);
    const cats = ['All', ...ITEM_ORDER];
    if (!cats.includes(ui.invFilter)) ui.invFilter = 'All';
    const filtered = list.filter(i => ui.invFilter === 'All' || i.cat === ui.invFilter).sort((a, b) => ITEM_ORDER.indexOf(a.cat) - ITEM_ORDER.indexOf(b.cat) || a.name.localeCompare(b.name));
    if (!filtered.some(i => i.id === ui.invSelected)) ui.invSelected = filtered[0]?.id || null;
    const sel = filtered.find(i => i.id === ui.invSelected) || null;
    const craftable = RECIPES.filter(r => recipeState(s, r).ok).length;
    const tabs = cats.map(c => `<button class="tab ${c === ui.invFilter ? 'active' : ''}" data-action="invFilter" data-id="${c}">${c.toUpperCase()}</button>`).join('');
    const cards = filtered.map(i => `<button class="item-card ${i.id === ui.invSelected ? 'selected' : ''}" data-action="invSelect" data-id="${i.id}">${iconHTML(i)}<div class="item-meta"><div class="item-name">${esc(i.name)}</div><div class="item-qty">× ${i.qty}</div></div></button>`).join('');
    let detail = '<div class="empty-state">No items in this category.<br>Explore, collect and craft to fill your pack.</div>';
    if (sel) {
      const action = sel.id === 'flashlight' ? (s.flags.flashlightOn ? 'TURN FLASHLIGHT OFF' : 'TURN FLASHLIGHT ON')
        : sel.id === 'expedition_log' ? 'READ LOG' : sel.use ? 'USE ITEM' : 'INSPECT';
      detail = `<div class="detail-card">
        <div class="detail-top">${iconHTML(sel, true)}<div><div class="detail-name">${esc(sel.name)}</div><div class="detail-cat">${esc(sel.cat)}</div></div></div>
        <div class="detail-qty">IN PACK: ${sel.qty}${sel.use ? ' • CONSUMABLE' : ' • REUSABLE'}</div>
        <div class="detail-desc">${esc(sel.desc)}</div>
        <button class="btn primary full" data-action="useItem" data-id="${sel.id}">${action}</button>
      </div>`;
    }
    return `<div class="inv-layout">
      <div>
        <div class="tabs">${tabs}</div>
        <div class="item-grid">${cards || '<div class="empty-state">Nothing here yet.</div>'}</div>
        <div class="inv-foot"><span class="note">${list.length} item types • ${craftable} recipe${craftable === 1 ? '' : 's'} ready to craft</span>
        <span><button class="btn ghost small" data-action="openCraftingFromInv">CRAFTING ›</button></span></div>
      </div>${detail}</div>`;
  }

  craftingHTML() {
    const s = this.g.state;
    const job = s.craftJob;
    let jobBar = '';
    if (job) {
      const r = RECIPES.find(x => x.id === job.recipeId);
      jobBar = `<div class="job-bar"><span>FABRICATING: ${esc(ITEMS[r?.result]?.name || job.recipeId)}</span><div class="bar"><div class="fill" id="craftJobFill" style="width:${Math.round((1 - job.remain / job.total) * 100)}%"></div></div><span id="craftJobRemain">${Math.max(0, job.remain).toFixed(1)}s</span></div>`;
    }
    const rows = RECIPES.map(r => {
      const res = ITEMS[r.result], st = recipeState(s, r);
      const chips = chipsFor(r.mats, s);
      const label = st.ok ? 'CRAFT' : st.reason === 'Already owned' ? 'OWNED' : st.reason === 'Crafting...' ? 'CRAFTING' : st.reason === 'Station busy' ? 'BUSY' : 'MISSING';
      return `<div class="recipe">${iconHTML(res)}<div><div class="recipe-name">${esc(res.name)}${r.qty > 1 ? ' ×' + r.qty : ''}</div><div class="recipe-sub">${r.time.toFixed(1)}s • ${esc(res.desc)}</div></div><div class="chips">${chips}</div><button class="btn small ${st.ok ? 'primary' : 'ghost'} ${st.ok ? '' : 'disabled'}" data-action="craft" data-id="${r.id}">${label}</button></div>`;
    }).join('');
    return `${jobBar}<div class="note" style="margin-bottom:8px">Crafting continues while you explore. Equipment upgrades are passive once crafted.</div>${rows}`;
  }

  buildHTML() {
    const s = this.g.state;
    const cards = BUILDING_ORDER.map(type => {
      const b = BUILDINGS[type], count = s.buildings.filter(x => x.type === type).length;
      const err = buildingCostError(s, type);
      return `<div class="build-card"><div class="build-head"><div class="build-icon">${b.icon}</div><div><div class="build-name">${esc(b.name)}</div><div class="note">Built: ${count}${err ? '' : ' • Ready'}</div></div></div><div class="build-desc">${esc(b.desc)}</div><div class="chips">${chipsFor(b.cost, s)}</div><button class="btn small ${err ? 'ghost disabled' : 'primary'}" data-action="selectBuilding" data-id="${type}">${err ? 'MISSING MATERIALS' : 'SELECT & PLACE'}</button></div>`;
    }).join('');
    return `<div class="note" style="margin-bottom:9px">Choose a structure, then rotate and place it in the world. Obstacles, water and uneven ground block placement. Structures persist in your save. Current structures: <b>${s.buildings.length}</b>.</div><div class="build-grid">${cards}</div>`;
  }

  mapHTML() {
    const s = this.g.state;
    const discovered = REGIONS.filter(r => s.discoveredRegions[r.id]).length;
    return `<div class="map-wrap"><canvas id="mapCanvas" width="900" height="600"></canvas><div class="map-legend">
      <h4>LEGEND</h4>
      <div class="legend-row"><span class="lg player"></span>Your position</div>
      <div class="legend-row"><span class="lg mission"></span>Active mission waypoint</div>
      <div class="legend-row"><span class="lg base"></span>Your base structures</div>
      <div class="legend-row"><span class="lg research"></span>Surveyed research sites</div>
      <div class="legend-row"><span class="lg region"></span>Discovered region</div>
      <p class="note" style="margin:6px 0 0">Unexplored zones stay dark until you enter them. Track the orange diamond to reach your mission objective.</p>
      <div class="map-progress">REGIONS ${discovered}/${REGIONS.length}<br>STRUCTURES ${s.buildings.length}<br>RESEARCH ${Object.keys(s.research).length}/${Object.keys(RESEARCH).length}</div>
    </div></div>`;
  }

  journalHTML() {
    const g = this.g, s = g.state;
    let html = '';
    MISSIONS.forEach((m, i) => {
      const done = i < s.missionIndex, current = i === s.missionIndex;
      const pr = objectiveProgress(s, m);
      if (current) html += `<div class="mission-item current"><div class="mission-head"><span class="m-status">ACTIVE</span><span class="m-title">${esc(m.title)}</span></div><div class="m-desc">${esc(m.desc)}</div><div class="m-prog"><div class="bar"><div class="fill" style="width:${Math.round(pr.current / pr.count * 100)}%"></div></div><span>${pr.current}/${pr.count}</span></div><div class="m-reward">Reward: ${esc(m.rewardText)}</div></div>`;
      else if (done) html += `<div class="mission-item done"><div class="mission-head"><span class="m-status">✓ DONE</span><span class="m-title">${esc(m.title)}</span></div><div class="m-reward" style="margin-left:54px">Reward claimed: ${esc(m.rewardText)}</div></div>`;
      else html += `<div class="mission-item locked"><div class="mission-head"><span class="m-status">LOCKED</span><span class="m-title">Mission ${String(i + 1).padStart(2, '0')}</span></div><div class="m-desc">Complete the previous objective to unlock this mission.</div></div>`;
    });
    const speciesKeys = [...new Set(Object.values(SPECIES).map(x => x.scan))];
    const speciesDone = speciesKeys.filter(k => s.research[k]).length;
    const regionsDone = REGIONS.filter(r => s.discoveredRegions[r.id]).length;
    const researchDone = Object.keys(s.research).length, researchTotal = Object.keys(RESEARCH).length;
    const built = s.buildings.length;
    html += `<div class="optional-box"><h4>OPTIONAL EXPLORATION GOALS</h4>
      <div class="opt-row"><span>Scan every alien species</span><b>${speciesDone}/${speciesKeys.length}</b></div>
      <div class="opt-row"><span>Discover all seven world regions</span><b>${regionsDone}/${REGIONS.length}</b></div>
      <div class="opt-row"><span>Complete the research database</span><b>${researchDone}/${researchTotal}</b></div>
      <div class="opt-row"><span>Raise a base of five structures</span><b>${Math.min(built, 5)}/5</b></div>
    </div>`;
    return html;
  }

  researchHTML() {
    const s = this.g.state, total = Object.keys(RESEARCH).length, found = Object.keys(s.research).length;
    const cards = Object.entries(RESEARCH).map(([key, r]) => {
      const known = !!s.research[key];
      if (!known) return `<div class="research-card locked"><div class="r-cat">UNIDENTIFIED</div><div class="r-name">???</div><div class="r-text">Scan this object or creature in the world to add its entry to the database.</div></div>`;
      return `<div class="research-card"><div class="r-cat">${esc(r.cat)}</div><div class="r-name">${esc(r.name)}</div><div class="r-text">${esc(r.text)}</div></div>`;
    }).join('');
    return `<div class="research-meta"><span class="note">Use SCAN near resources, creatures and landmarks. The drone can scan distant objects for you.</span><div class="bar"><div class="fill" style="width:${Math.round(found / total * 100)}%"></div></div><span class="note" style="font-family:var(--mono);color:var(--cyan)">${found}/${total}</span></div><div class="research-grid">${cards}</div>`;
  }

  settingsHTML() {
    const st = this.g.settings;
    const sel = (id, val, opts) => `<select data-setting="${id}">${opts.map(([v, l]) => `<option value="${v}" ${String(val) === String(v) ? 'selected' : ''}>${l}</option>`).join('')}</select>`;
    const range = (id, label, val, min, max, step, fmt) => `<div class="set-row"><label>${label}</label><input type="range" data-setting="${id}" min="${min}" max="${max}" step="${step}" value="${val}"><span class="set-val" data-for="${id}">${fmt(val)}</span></div>`;
    return `<div class="settings-grid">
      <div class="set-row"><label>Graphics Quality</label>${sel('quality', st.quality, [['low', 'LOW - best performance'], ['medium', 'MEDIUM - balanced'], ['high', 'HIGH - sharpest']])}</div>
      <div class="set-row"><label>Frame Rate</label>${sel('fps', st.fps, [['30', '30 FPS - battery saver'], ['60', '60 FPS - smooth']])}</div>
      <div class="set-row"><label>Camera View</label>${sel('firstPerson', st.firstPerson, [['false', 'Third Person'], ['true', 'First Person']])}</div>
      <div class="set-row"><label>Control Layout</label>${sel('controlLayout', st.controlLayout, [['right', 'Right-handed'], ['left', 'Left-handed']])}</div>
      ${range('music', 'Music Volume', Math.round(st.music * 100), 0, 100, 1, v => v + '%')}
      ${range('sfx', 'SFX Volume', Math.round(st.sfx * 100), 0, 100, 1, v => v + '%')}
      ${range('sensitivity', 'Look Sensitivity', Math.round(st.sensitivity * 100), 40, 200, 5, v => v + '%')}
      ${range('camDistance', 'Camera Distance', Math.round(st.camDistance * 10), 45, 90, 1, v => (v / 10).toFixed(1) + 'm')}
      <div class="set-row"><label>Camera Shake</label>${sel('cameraShake', st.cameraShake, [['true', 'On'], ['false', 'Off']])}</div>
      <div class="set-row"><label>Language</label>${sel('language', st.language, [['en', 'English']])}</div>
    </div>
    <div class="settings-foot"><span class="note">Changes apply immediately and save automatically. Sliders also work with touch. Language: English is the supported language in v1.0.</span><button class="btn ghost small" data-action="resetSettings">RESET SETTINGS</button></div>`;
  }

  // ---------- maps ----------
  drawMinimap(canvas) {
    const g = this.g, s = g.state; if (!s || !canvas) return;
    const ctx = canvas.getContext('2d'), S = canvas.width, C = S / 2, R = C - 3;
    const px = g.playerPos.x, pz = g.playerPos.z, range = 46, sc = (C - 8) / range;
    ctx.clearRect(0, 0, S, S);
    ctx.save(); ctx.beginPath(); ctx.arc(C, C, R, 0, 6.283); ctx.clip();
    ctx.fillStyle = '#04111d'; ctx.fillRect(0, 0, S, S);
    // faint grid
    ctx.strokeStyle = 'rgba(98,232,255,0.07)'; ctx.lineWidth = 1;
    for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(C + i * 34, 0); ctx.lineTo(C + i * 34, S); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, C + i * 34); ctx.lineTo(S, C + i * 34); ctx.stroke(); }
    const tx = (x) => C + (x - px) * sc, ty = (z) => C + (z - pz) * sc;
    // lake
    const l = WORLD.lake;
    ctx.fillStyle = 'rgba(50,170,215,0.4)'; ctx.beginPath(); ctx.arc(tx(l.x), ty(l.z), l.r * sc, 0, 6.283); ctx.fill();
    // regions discovered
    for (const r of REGIONS) {
      if (!s.discoveredRegions[r.id]) continue;
      ctx.fillStyle = r.color + '22'; ctx.strokeStyle = r.color + '66'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(tx(r.x), ty(r.z), r.r * sc, 0, 6.283); ctx.fill(); ctx.stroke();
    }
    // base
    for (const b of s.buildings) { ctx.fillStyle = '#62e8ff'; const bx = tx(b.x), by = ty(b.z); ctx.fillRect(bx - 4, by - 4, 8, 8); ctx.strokeStyle = '#03121c'; ctx.lineWidth = 1; ctx.strokeRect(bx - 4, by - 4, 8, 8); }
    // research sites
    const researchPts = this.researchPoints(s);
    for (const p of researchPts) { ctx.fillStyle = '#b58cff'; ctx.beginPath(); ctx.arc(tx(p.x), ty(p.z), 3.5, 0, 6.283); ctx.fill(); }
    // mission marker clamped to minimap
    const wp = g.getWaypoint();
    if (wp) {
      let dx = (wp.x - px) * sc, dy = (wp.z - pz) * sc; const d = Math.hypot(dx, dy), lim = C - 12;
      if (d > lim) { dx = dx / d * lim; dy = dy / d * lim; }
      ctx.save(); ctx.translate(C + dx, C + dy); ctx.rotate(Math.PI / 4); ctx.fillStyle = '#ffb454'; ctx.fillRect(-5, -5, 10, 10); ctx.strokeStyle = '#2a1602'; ctx.lineWidth = 1.5; ctx.strokeRect(-5, -5, 10, 10); ctx.restore();
    }
    // player arrow
    ctx.save(); ctx.translate(C, C); ctx.rotate(Math.PI - s.player.yaw); ctx.fillStyle = '#4ff0c0'; ctx.beginPath(); ctx.moveTo(0, -11); ctx.lineTo(7.5, 8); ctx.lineTo(0, 4); ctx.lineTo(-7.5, 8); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#04141c'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
    ctx.restore();
    ctx.strokeStyle = 'rgba(98,232,255,0.35)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(C, C, R, 0, 6.283); ctx.stroke();
  }

  researchPoints(s) {
    const pts = [];
    if (s.research.wreck) pts.push({ x: LANDMARKS.wreck.x, z: LANDMARKS.wreck.z });
    if (s.research.beacon) pts.push({ x: LANDMARKS.beacon.x, z: LANDMARKS.beacon.z });
    if (s.research.lab_terminal) pts.push({ x: 42, z: 42.5 });
    if (s.research.ruins_monolith) pts.push({ x: -2, z: -56 });
    if (s.research.ruins_device) pts.push({ x: LANDMARKS.ruins_device.x, z: LANDMARKS.ruins_device.z });
    if (s.research.signal_obelisk) pts.push({ x: LANDMARKS.signal_obelisk.x, z: LANDMARKS.signal_obelisk.z });
    if (s.research.expedition_cache) for (const k of ['echo_lab', 'echo_cavern', 'echo_ruins']) if (!s.nodes['int_' + k]) pts.push({ x: LANDMARKS[k].x, z: LANDMARKS[k].z });
    return pts;
  }

  drawMap(canvas) {
    const g = this.g, s = g.state; if (!s || !canvas) return;
    const ctx = canvas.getContext('2d'), W = canvas.width, H = canvas.height;
    const sc = 2.38, cx = W / 2, cy = H / 2, ox = 2, oz = -6;
    const X = (x) => cx + (x - ox) * sc, Y = (z) => cy + (z - oz) * sc;
    ctx.clearRect(0, 0, W, H);
    const bg = ctx.createRadialGradient(cx, cy, 40, cx, cy, 480); bg.addColorStop(0, '#0b2438'); bg.addColorStop(1, '#030b16'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    // grid
    ctx.strokeStyle = 'rgba(98,232,255,0.07)'; ctx.lineWidth = 1;
    for (let w = -120; w <= 120; w += 20) { ctx.beginPath(); ctx.moveTo(X(w), Y(-116)); ctx.lineTo(X(w), Y(110)); ctx.stroke(); ctx.beginPath(); ctx.moveTo(X(-116), Y(w)); ctx.lineTo(X(118), Y(w)); ctx.stroke(); }
    // world boundary
    ctx.strokeStyle = 'rgba(120,210,240,0.35)'; ctx.lineWidth = 2; ctx.setLineDash([10, 7]); ctx.beginPath(); ctx.arc(X(0), Y(0), WORLD.radius * sc, 0, 6.283); ctx.stroke(); ctx.setLineDash([]);
    // lake
    const l = WORLD.lake; ctx.fillStyle = 'rgba(45,165,215,0.42)'; ctx.strokeStyle = 'rgba(120,225,255,0.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(X(l.x), Y(l.z), l.r * sc, 0, 6.283); ctx.fill(); ctx.stroke();
    // regions discovered only
    for (const r of REGIONS) {
      if (!s.discoveredRegions[r.id]) continue;
      ctx.fillStyle = r.color + '20'; ctx.strokeStyle = r.color + '88'; ctx.lineWidth = 1.6; ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.arc(X(r.x), Y(r.z), r.r * sc, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = '#dff4ff'; ctx.font = '700 15px system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.shadowColor = '#000'; ctx.shadowBlur = 6;
      ctx.fillText(r.name, X(r.x), Y(r.z) + 5);
      ctx.shadowBlur = 0;
    }
    // unexplained zones? A subtle fog texture for undiscovered areas.
    // research points
    for (const p of this.researchPoints(s)) { ctx.fillStyle = '#b58cff'; ctx.beginPath(); ctx.arc(X(p.x), Y(p.z), 6, 0, 6.283); ctx.fill(); ctx.strokeStyle = '#1a0b34'; ctx.lineWidth = 2; ctx.stroke(); }
    // buildings
    for (const b of s.buildings) { ctx.fillStyle = '#62e8ff'; ctx.fillRect(X(b.x) - 5, Y(b.z) - 5, 10, 10); ctx.strokeStyle = '#03121c'; ctx.lineWidth = 1.5; ctx.strokeRect(X(b.x) - 5, Y(b.z) - 5, 10, 10); }
    // mission waypoint
    const wp = g.getWaypoint();
    if (wp) {
      const wx = X(wp.x), wy = Y(wp.z);
      ctx.strokeStyle = 'rgba(255,180,84,0.45)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(wx, wy, 18 + 4 * Math.sin(performance.now() * 0.004), 0, 6.283); ctx.stroke();
      ctx.save(); ctx.translate(wx, wy); ctx.rotate(Math.PI / 4); ctx.fillStyle = '#ffb454'; ctx.fillRect(-8, -8, 16, 16); ctx.strokeStyle = '#2a1602'; ctx.lineWidth = 2; ctx.strokeRect(-8, -8, 16, 16); ctx.restore();
      ctx.fillStyle = '#ffe3b8'; ctx.font = '700 13px system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.shadowColor = '#000'; ctx.shadowBlur = 6; ctx.fillText(wp.title, wx, wy - 22); ctx.shadowBlur = 0;
    }
    // player
    const px = X(g.playerPos.x), pz = Y(g.playerPos.z);
    ctx.save(); ctx.translate(px, pz); ctx.rotate(Math.PI - s.player.yaw);
    ctx.fillStyle = '#4ff0c0'; ctx.beginPath(); ctx.moveTo(0, -16); ctx.lineTo(10, 11); ctx.lineTo(0, 6); ctx.lineTo(-10, 11); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#03141a'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
    ctx.fillStyle = '#4ff0c0'; ctx.font = '800 13px system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.shadowColor = '#000'; ctx.shadowBlur = 6; ctx.fillText('YOU', px, pz + 30); ctx.shadowBlur = 0;
    // compass
    ctx.fillStyle = 'rgba(255,180,84,0.9)'; ctx.font = '800 16px system-ui, sans-serif'; ctx.textAlign = 'left'; ctx.fillText('N ↑', 18, 30);
    ctx.fillStyle = 'rgba(160,200,225,0.65)'; ctx.font = '11px "Courier New", monospace'; ctx.fillText('ECHO-7 // SURVEY GRID', 18, H - 16);
  }
}
