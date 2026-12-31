// ECHOES: LOST PLANET SURVIVAL - main controller, loop, input, UI actions and Android bridge.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { FXAAPass } from 'three/examples/jsm/postprocessing/FXAAPass.js';
import { World } from './world.js';
import { terrainHeight, isInWater } from './terrain.js';
import { Player, Drone, spawnCreatures } from './entities.js';
import { Cinematic } from './cinematic.js';
import { AudioEngine } from './audio.js';
import { GameUI, WEATHER_LABEL, renderCharCards } from './ui.js';
import {
  SAVE_KEY, createNewState, getPerk, hasUpgrade, addItem, removeItem, countItem, useItem, startCraft, tickCraft,
  tickSurvival, respawn, scanTarget, recordEvent, activeMission, objectiveProgress, placementStateError, placeBuilding,
  validateSave, serializeSave, recipeState, buildingCostError, getCharacter,
} from './systems.js';
import { ITEMS, BUILDINGS, BUILDING_ORDER, CHARACTERS, DIFFICULTY, RECIPES } from './data_items.js';
import { MISSIONS, REGIONS, SPECIES, ECHO_LOGS, FINALE_TEXT, RESEARCH, regionAt, LANDMARKS, RESEARCH as ALL_RESEARCH, WORLD as WORLD_META } from './data_world.js';

const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const angleLerp = (a, b, t) => { const d = ((b - a + Math.PI * 3) % (Math.PI * 2)) - Math.PI; return a + d * Math.min(1, t); };
const PANEL_SCREENS = new Set(['inventory', 'crafting', 'map', 'journal', 'research', 'build', 'settings', 'textModal']);
const SETTINGS_KEY = 'echoes_lps_settings_v1';
const DEFAULT_SETTINGS = { quality: 'medium', fps: 60, music: 0.7, sfx: 0.85, sensitivity: 1.0, camDistance: 6.4, firstPerson: false, cameraShake: true, controlLayout: 'right', language: 'en' };
const BUILDING_LABELS = { habitat: 'Habitat Info', storage: 'Open Storage', oxygen_generator: 'Oxygen Generator Info', energy_generator: 'Energy Generator Info', crafting_station: 'Use Crafting Station', research_station: 'Use Research Station', light: 'Lighting Info', equipment_station: 'Service Suit' };

function loadSettings() {
  const s = { ...DEFAULT_SETTINGS };
  try {
    const d = JSON.parse(localStorage.getItem(SETTINGS_KEY) || 'null');
    if (d && typeof d === 'object') {
      if (['low', 'medium', 'high'].includes(d.quality)) s.quality = d.quality;
      if ([30, 60, '30', '60'].includes(d.fps)) s.fps = Number(d.fps);
      for (const k of ['music', 'sfx', 'sensitivity', 'camDistance']) if (typeof d[k] === 'number' && Number.isFinite(d[k])) s[k] = d[k];
      s.music = clamp(s.music, 0, 1); s.sfx = clamp(s.sfx, 0, 1); s.sensitivity = clamp(s.sensitivity, 0.4, 2); s.camDistance = clamp(s.camDistance, 4.5, 9);
      if (typeof d.firstPerson === 'boolean') s.firstPerson = d.firstPerson;
      if (typeof d.cameraShake === 'boolean') s.cameraShake = d.cameraShake;
      if (['right', 'left'].includes(d.controlLayout)) s.controlLayout = d.controlLayout;
      if (typeof d.language === 'string') s.language = 'en';
    }
  } catch (e) { /* default settings */ }
  return s;
}

class Game {
  constructor() {
    this.settings = loadSettings();
    this.audio = new AudioEngine();
    this.audio.setVolumes(this.settings.music, this.settings.sfx);
    this.overlays = []; this.screen = 'splash'; this.mode = 'boot';
    this.state = null; this.uiState = { invFilter: 'All', invSelected: null };
    this.selectedChar = 'maya'; this.selectedDiff = 'survival'; window.__echoesDiff = this.selectedDiff;
    this.input = { joyX: 0, joyY: 0, joyId: null, sprintToggle: false, jumpQueued: false, keys: {}, lookId: null, lookX: 0, lookY: 0 };
    this.crouch = false; this.buildMode = null; this.camYaw = 0; this.camPitch = 0.28;
    this.playerPos = new THREE.Vector3(0, terrainHeight(0, 9), 9);
    this.playerY = terrainHeight(0, 9); this.vy = 0; this.grounded = true; this.wasInWater = false;
    this.stepDist = 0; this.scanCooldown = 0; this.interactCooldown = 0; this.shake = 0;
    this.weatherTimer = 45; this.invulnUntil = 0; this.insideRegion = true; this.currentRegionId = 'crash';
    this.lastBack = 0; this.lastSave = 0; this.saveFlashUntil = 0; this.confirmAction = null;
    this.pendingFinale = false; this.scanCardTimer = 0; this.lastRender = 0; this.snapCamera = true;
    this.menuTime = 0; this.menuState = { dayTime: 0.335, weather: 'clear' };
    this.stationCooldown = new Map(); this.nodeCooldown = new Map();
    this.lastInteractLabel = ''; this.currentContext = null; this.lastHint = '';
    this.tutorialToastAt = [];
    this.skipRender = false; // QA hook: tests pause 3D drawing so logic runs in real time on software GL
    this._tmpV = new THREE.Vector3(); this._camTarget = new THREE.Vector3(); this._camDesired = new THREE.Vector3();
    this.loopBound = (t) => this.loop(t);
    try {
      const q = this.settings.quality;
      this.renderer = new THREE.WebGLRenderer({ canvas: $('gameCanvas'), antialias: q === 'high', powerPreference: 'high-performance', alpha: false });
      this.renderer.outputColorSpace = THREE.SRGBColorSpace;
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.12;
      this.scene = new THREE.Scene();
      this.camera = new THREE.PerspectiveCamera(58, 1, 0.1, 700);
      this.world = new World(this.scene, { quality: q });
      this.player = new Player(this.scene);
      this.player.setCharacter(CHARACTERS[0]);
      this.player.root.visible = false; this.player.light.intensity = 0;
      this.drone = new Drone(this.scene);
      this.drone.group.visible = false; this.drone.light.intensity = 0;
      this.creatures = spawnCreatures(this.scene);
      for (const c of this.creatures) c.mesh.visible = false;
      this.cinematic = new Cinematic($('cineCanvas'), { onFinish: () => this.afterCinematic(), audio: this.audio });
    this.composer = null; this.bloomPass = null; this.fxaaPass = null;
    try {
      const w = Math.max(320, window.innerWidth), h = Math.max(200, window.innerHeight);
      this.composer = new EffectComposer(this.renderer);
      this.composer.addPass(new RenderPass(this.scene, this.camera));
      this.bloomPass = new UnrealBloomPass(new THREE.Vector2(w, h), 0.55, 0.4, 0.9);
      this.composer.addPass(this.bloomPass);
      this.fxaaPass = new FXAAPass();
      this.composer.addPass(this.fxaaPass);
    } catch (e) { this.composer = null; }
    } catch (err) {
      this.showFatal('ECHOES could not start 3D graphics.\n\n' + (err && err.message ? err.message : String(err)) + '\n\nPlease update Android System WebView and try again.');
      return;
    }
    this.ui = new GameUI(this);
    this.applySettings(true);
    this.resize();
    window.addEventListener('resize', () => this.resize());
    window.addEventListener('orientationchange', () => setTimeout(() => this.resize(), 250));
    this.bindEvents(); this.bindJoystick(); this.bindLook(); this.bindKeys();
    this.refreshMenuState();
    this.startSplash();
    this.lastRender = performance.now();
    requestAnimationFrame(this.loopBound);
  }

  showFatal(msg) {
    const el = $('fatalError'); if (!el) return;
    el.textContent = msg; el.classList.remove('hidden');
    for (const id of ['screen-splash', 'screen-menu', 'screen-charselect', 'hud']) $(id)?.classList.add('hidden');
  }

  // ================= screens =================
  startSplash() {
    let p = 6; $('splashFill').style.width = p + '%';
    const steps = [[250, 35, 'Initializing suit systems...'], [700, 62, 'Charting alien terrain...'], [1200, 88, 'Calibrating scanner and drone...'], [1650, 100, 'Signal locked. Welcome, explorer.']];
    for (const [t, pct, txt] of steps) setTimeout(() => { const f = $('splashFill'); if (f) f.style.width = pct + '%'; const s = $('splashStatus'); if (s) s.textContent = txt; }, t);
    setTimeout(() => { if (this.screen === 'splash') { this.refreshMenuState(); this.setScreen('menu'); } }, 2250);
  }

  setScreen(name) {
    for (const n of ['splash', 'menu', 'charselect', 'cine']) { const el = $('screen-' + n); if (el) el.classList.toggle('hidden', n !== name); }
    this.screen = name;
    this.mode = name === 'cine' ? 'cine' : name === 'game' ? 'game' : name === 'charselect' ? 'charselect' : name === 'splash' ? 'splash' : 'menu';
    this.overlays = []; this.syncOverlays();
    $('hud').classList.toggle('hidden', name !== 'game');
    const inGame = name === 'game';
    if (this.player) {
      this.player.root.visible = inGame;
      this.drone.group.visible = inGame;
      if (!inGame) { this.player.light.intensity = 0; this.drone.light.intensity = 0; }
      for (const c of this.creatures) c.mesh.visible = inGame;
    }
    if (!inGame) { this.world?.hideGhost(); this.buildMode = null; $('buildBar')?.classList.add('hidden'); $('waypointTag')?.classList.add('hidden'); $('contextHint')?.classList.add('hidden'); $('scanCard')?.classList.add('hidden'); }
    this.input.joyX = 0; this.input.joyY = 0; this.input.joyId = null; this.input.lookId = null; this.input.sprintToggle = false; this.input.jumpQueued = false;
    if (name === 'charselect') this.updateCharSelect();
    if (name === 'cine') { this.audio.init(); this.audio.setScene('menu'); this.cinematic.start(); }
    else if (name === 'game') { this.audio.setScene('game'); this.input.jumpQueued = false; }
    else { this.audio.setScene('menu'); }
    this.lastRender = performance.now();
  }

  refreshMenuState() {
    let raw = null; try { raw = localStorage.getItem(SAVE_KEY); } catch (e) { raw = null; }
    const sv = validateSave(raw);
    const btn = $('btnContinue'); if (btn) { btn.disabled = !sv; btn.classList.toggle('disabled', !sv); }
    const meta = $('menuMeta');
    if (meta) {
      if (sv) {
        const ch = getCharacter(sv), mi = Math.min(sv.missionIndex, MISSIONS.length);
        const t = Math.floor(sv.playTime), hh = String(Math.floor(t / 3600)).padStart(2, '0'), mm = String(Math.floor((t % 3600) / 60)).padStart(2, '0');
        meta.textContent = `SAVED EXPEDITION • ${ch.name} • Mission ${mi}/${MISSIONS.length} • ${hh}:${mm} played • v1.0.0`;
      } else meta.textContent = 'v1.0.0 • NEXTGEN GAMES • Offline Play Ready';
    }
    return sv;
  }

  updateCharSelect() { window.__echoesDiff = this.selectedDiff; renderCharCards($('charCards'), this.selectedChar); }

  startCinematic() { this.audio.init(); this.setScreen('cine'); }
  afterCinematic() {
    if (this.screen !== 'cine') return;
    this.startNewGame(this.selectedChar, this.selectedDiff);
  }
  startNewGame(character, difficulty) {
    this.audio.init();
    this.state = createNewState({ character, difficulty });
    this.resetWorldForState(this.state);
    this.setupGame();
    this.setScreen('game');
    this.saveGame(true);
    setTimeout(() => this.toast('You survived the crash. Follow the orange marker to the emergency supplies.', 'warn', 4.6), 500);
    setTimeout(() => this.toast('Move with the left stick. Drag the right side to look around.', '', 4.6), 2800);
    setTimeout(() => this.toast('Press INTERACT near glowing objects. Open INV, CRAFT and BUILD from the top-right.', '', 5), 6200);
  }
  continueGame() {
    this.audio.init();
    const sv = this.refreshMenuState();
    if (!sv) { this.toast('No readable save was found. Start a new expedition.', 'warn'); return; }
    this.state = sv;
    this.resetWorldForState(this.state);
    this.setupGame();
    this.setScreen('game');
    this.toast('Expedition resumed. Progress loaded from local save.', 'good');
  }

  resetWorldForState(state) {
    const w = this.world;
    for (const [, rec] of w.buildings) { this.scene.remove(rec.mesh); if (rec.light) this.scene.remove(rec.light); }
    w.buildings.clear();
    w.obstacles = w.obstacles.filter(o => !o._building);
    for (const b of state.buildings) { w.addBuilding(b); const ob = w.obstacles[w.obstacles.length - 1]; if (ob) ob._building = true; }
    for (const n of w.nodes) { if (!n.reusable) w.setNodeCollected(n, !!state.nodes[n.id]); else { n.collected = false; n.mesh.visible = true; } }
    for (const it of w.interactables) { it.hidden = it.kind === 'echo_log' && !!state.nodes['int_' + it.id]; if (it.mesh) it.mesh.visible = !it.hidden; }
  }

  setupGame() {
    const s = this.state;
    s._dead = false;
    const ch = getCharacter(s);
    this.player.setCharacter(ch);
    this.crouch = false; this.input.sprintToggle = false; this.input.jumpQueued = false; this.input.joyX = 0; this.input.joyY = 0;
    this.buildMode = null; this.world.hideGhost(); $('buildBar').classList.add('hidden');
    this.playerPos.set(s.player.x, terrainHeight(s.player.x, s.player.z), s.player.z);
    this.playerY = terrainHeight(s.player.x, s.player.z); this.vy = 0; this.grounded = true; this.wasInWater = false;
    this.camYaw = s.player.yaw; this.camPitch = this.settings.firstPerson ? clamp(s.player.pitch, -0.55, 0.95) : clamp(s.player.pitch, 0.05, 0.95);
    if (!this.settings.firstPerson && this.camPitch < 0.05) this.camPitch = 0.28;
    this.snapCamera = true; this.shake = 0; this.scanCooldown = 0; this.interactCooldown = 0; this.stepDist = 0;
    this.weatherTimer = 40 + Math.random() * 25; this.lastSave = Date.now(); this.pendingFinale = false; this.scanCardTimer = 0;
    this.stationCooldown.clear(); this.nodeCooldown.clear();
    this.drone.mode = 'follow'; this.drone.target = null; this.drone.pos.set(s.player.x, this.playerY + 2.4, s.player.z - 1.2); this.drone.group.position.copy(this.drone.pos);
    $('scanCard').classList.add('hidden'); $('saveFlash').classList.add('hidden');
    this.overlays = []; this.syncOverlays();
    for (const c of this.creatures) { c.mesh.visible = true; }
    this.ui.updateHUD(0.2, true);
    this.world.updateEnvironment(0.016, s, this.playerPos);
  }

  // ================= settings =================
  applySettings(first = false) {
    const st = this.settings;
    if (this.renderer) {
      const caps = { low: 1.0, medium: 1.35, high: 1.9 };
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, caps[st.quality] || 1.35));
      this.renderer.toneMappingExposure = st.quality === 'low' ? 1.16 : st.quality === 'high' ? 1.08 : 1.12;
      if (this.bloomPass) {
        const bp = { low: { str: 0.25, rad: 0.3, thr: 1.0 }, medium: { str: 0.45, rad: 0.4, thr: 0.9 }, high: { str: 0.6, rad: 0.5, thr: 0.85 } }[st.quality] || { str: 0.45, rad: 0.4, thr: 0.9 };
        this.bloomPass.strength = bp.str; this.bloomPass.radius = bp.rad; this.bloomPass.threshold = bp.thr;
      }
    }
    this.audio.setVolumes(st.music, st.sfx);
    document.body.classList.toggle('lefty', st.controlLayout === 'left');
    if (st.firstPerson && this.camPitch < -0.1) { /* already valid for first person */ }
    if (!first && this.state) this.ui?.updateHUD(0, true);
  }
  saveSettings() { try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(this.settings)); } catch (e) { /* ignore */ } }
  resetSettings() { this.settings = { ...DEFAULT_SETTINGS }; this.saveSettings(); this.applySettings(); this.renderPanelTop(); this.toast('Settings reset to defaults.', 'good'); }
  onSettingChange(el) {
    const key = el && el.dataset ? el.dataset.setting : null; if (!key) return;
    const st = this.settings; const v = el.value;
    if (key === 'quality') st.quality = ['low', 'medium', 'high'].includes(v) ? v : 'medium';
    else if (key === 'fps') st.fps = Number(v) === 30 ? 30 : 60;
    else if (key === 'music') st.music = clamp(Number(v) / 100, 0, 1);
    else if (key === 'sfx') st.sfx = clamp(Number(v) / 100, 0, 1);
    else if (key === 'sensitivity') st.sensitivity = clamp(Number(v) / 100, 0.4, 2);
    else if (key === 'camDistance') st.camDistance = clamp(Number(v) / 10, 4.5, 9);
    else if (key === 'firstPerson') { st.firstPerson = v === 'true'; if (!st.firstPerson) this.camPitch = clamp(this.camPitch, 0.08, 0.95); }
    else if (key === 'cameraShake') st.cameraShake = v === 'true';
    else if (key === 'controlLayout') st.controlLayout = v === 'left' ? 'left' : 'right';
    else if (key === 'language') st.language = 'en';
    this.applySettings(); this.saveSettings();
    const lab = document.querySelector(`[data-for="${key}"]`);
    if (lab) { if (key === 'music' || key === 'sfx' || key === 'sensitivity') lab.textContent = Math.round(Number(v)) + '%'; else if (key === 'camDistance') lab.textContent = (Number(v) / 10).toFixed(1) + 'm'; }
    if (this.mode === 'game' && this.state) this.audio.sfx('ui');
  }

  resize() {
    if (!this.renderer) return;
    const w = Math.max(320, window.innerWidth), h = Math.max(200, window.innerHeight);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
    if (this.cinematic && this.cinematic.active) this.cinematic.resize();
    if (this.composer) {
      const w = Math.max(320, window.innerWidth), h = Math.max(200, window.innerHeight);
      this.composer.setSize(w, h);
      if (this.fxaaPass) this.fxaaPass.material.uniforms['resolution'].value.set(1 / w, 1 / h);
    }
  }

  renderFrame() {
    if (this.composer) { this.composer.render(); }
    else { this.renderer.render(this.scene, this.camera); }
  }

  // ================= overlays & back handling =================
  pushOverlay(id) {
    if (this.overlays[this.overlays.length - 1] === id) return;
    this.overlays.push(id); this.lastBack = 0;
    this.audio.uiOpen?.(); this.audio.sfx('uiOpen');
    if (this.mode === 'game') this.audio.setScene('paused');
    this.syncOverlays();
  }
  closeOverlay() {
    if (!this.overlays.length) return;
    const id = this.overlays.pop();
    this.audio.sfx('ui');
    this.syncOverlays();
    if (this.mode === 'game') this.audio.setScene(this.overlays.length ? 'paused' : 'game');
    if (id === 'textModal' && this.pendingFinale) { this.pendingFinale = false; this.openFinale(); }
    if (this.buildMode) this.updateBuildPreview?.();
  }
  syncOverlays() {
    const top = this.overlays[this.overlays.length - 1] || null;
    const isPanel = !!top && PANEL_SCREENS.has(top);
    const overlayEls = { pause: 'pauseMenu', exitConfirm: 'exitConfirm', death: 'deathOverlay', finale: 'finaleOverlay' };
    for (const [ov, elId] of Object.entries(overlayEls)) { const el = $(elId); if (el) el.classList.toggle('hidden', top !== ov); }
    const panelEl = $('panel'); if (panelEl) panelEl.classList.toggle('hidden', !isPanel);
    if (isPanel) this.renderPanelTop();
  }
  renderPanelTop() {
    const top = this.overlays[this.overlays.length - 1]; if (!top || !PANEL_SCREENS.has(top)) return;
    if (!this.state && top !== 'settings') return;
    const p = this.ui.renderPanel(top);
    $('panelKicker').textContent = p.kicker; $('panelTitle').textContent = p.title;
    $('panelBody').innerHTML = p.body;
    $('panel').classList.toggle('panel-text', p.textMode);
    if (top === 'map') this.ui.drawMap($('mapCanvas'));
  }
  openPanel(id) {
    if (this.mode !== 'game' || !this.state) return;
    if (id === 'build' && this.buildMode) { this.cancelBuild(); }
    if (id === 'map') { this.pushOverlay(id); }
    else this.pushOverlay(id);
  }
  openPause() {
    if (this.mode !== 'game' || !this.state) return;
    const s = this.state, m = activeMission(s);
    const ps = $('pauseSummary');
    if (ps) ps.innerHTML = `Mission <b>${m ? m.title : 'Complete'}</b><br>Region <b>${regionAt(this.playerPos.x, this.playerPos.z).name}</b> • Health <b>${Math.round(s.vitals.health)}%</b> • O₂ <b>${Math.round(s.vitals.oxygen)}%</b><br>Autosave is active. Last manual time: <b>${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</b>`;
    this.pushOverlay('pause');
    this.saveGame(true);
  }
  openConfirm(action) {
    this.confirmAction = action; this.lastBack = 0;
    if (action === 'exit') { $('exitKicker').textContent = 'EXIT GAME'; $('exitTitle').textContent = 'Exit ECHOES?'; $('exitText').textContent = 'Your local progress is saved automatically. After exiting, press Back on the main menu twice to leave the app.'; $('confirmOk').textContent = 'EXIT'; }
    else { $('exitKicker').textContent = 'LEAVE EXPEDITION'; $('exitTitle').textContent = 'Return to Main Menu?'; $('exitText').textContent = 'Your expedition is saved first. You can continue from the main menu at any time.'; $('confirmOk').textContent = 'SAVE & RETURN'; }
    this.pushOverlay('exitConfirm');
  }
  executeConfirm() {
    const act = this.confirmAction; this.confirmAction = null;
    if (act === 'exit') { this.exitApp(); return; }
    this.saveGame(true);
    this.overlays = []; this.syncOverlays();
    this.state = null; this.setScreen('menu'); this.refreshMenuState();
    this.toast('Expedition saved. See you on ECHO-7.', 'good');
  }
  exitApp() {
    this.lastBack = 0;
    if (window.EchoesNative && typeof window.EchoesNative.exitApp === 'function') { try { window.EchoesNative.exitApp(); return; } catch (e) { /* fall through */ } }
    this.toast('Close the app or browser tab to exit.', 'warn');
  }

  handleBack() {
    try {
      if (this.mode === 'cine') { this.cinematic.skip(); return true; }
      if (this.overlays.length) {
        const top = this.overlays[this.overlays.length - 1];
        if (top === 'death') return true; // must choose respawn or menu
        this.closeOverlay(); return true;
      }
      if (this.mode === 'charselect') { this.audio.sfx('ui'); this.setScreen('menu'); this.refreshMenuState(); return true; }
      if (this.mode === 'game' && this.state) { this.openPause(); return true; }
      if (this.mode === 'menu' || this.mode === 'splash') {
        const now = Date.now();
        if (now - this.lastBack < 2000) { this.lastBack = 0; this.exitApp(); return true; }
        this.lastBack = now; this.toast('Press back again to exit', 'warn', 2.2); return true;
      }
      return true;
    } catch (e) { return true; }
  }

  // ================= loop =================
  loop(now) {
    requestAnimationFrame(this.loopBound);
    if (!this.renderer) return;
    const frameMs = 1000 / (this.settings.fps === 30 ? 30 : 60);
    if (now - this.lastRender < frameMs - 2) return;
    const dt = Math.min(0.06, Math.max(0.001, (now - this.lastRender) / 1000));
    this.lastRender = now;
    if (this.mode === 'menu' || this.mode === 'charselect' || this.mode === 'splash') this.updateMenu(dt);
    else if (this.mode === 'game') this.updateFrame(dt, now);
    else if (this.mode === 'cine') { /* cinematic canvas draws itself */ }
  }

  updateMenu(dt) {
    this.menuTime += dt;
    this.menuState.dayTime = 0.335 + Math.sin(this.menuTime * 0.012) * 0.022;
    this.menuState.weather = 'clear';
    const a = 0.6 + this.menuTime * 0.035;
    const cx = 0, cz = 22, look = this._tmpV.set(cx, terrainHeight(cx, cz) + 4.2, cz + 1.0);
    this.camera.position.set(cx + Math.cos(a) * 25, 9.5 + Math.sin(this.menuTime * 0.07) * 1.2, cz + Math.sin(a) * 25);
    this.camera.lookAt(look);
    this.world.updateEnvironment(dt, this.menuState, this.camera.position);
    if (!this.skipRender) this.renderFrame();
  }

  updateFrame(dt, now) {
    const s = this.state; if (!s) return;
    const active = this.overlays.length === 0 && !s._dead;
    if (active) this.updateGame(dt, now);
    this.updateCamera(dt);
    this.world.updateEnvironment(active ? dt : dt * 0.12, s, this.playerPos);
    if (!this.skipRender) this.renderFrame();
    if (active) { this.updateWaypointTag(); this.updateContextUI(); } else { $('waypointTag').classList.add('hidden'); $('contextHint').classList.add('hidden'); }
    this.ui.updateHUD(dt);
    const top = this.overlays[this.overlays.length - 1];
    if (top === 'crafting' && s.craftJob) {
      const f = $('craftJobFill'), r = $('craftJobRemain');
      if (f) f.style.width = Math.round((1 - s.craftJob.remain / s.craftJob.total) * 100) + '%';
      if (r) r.textContent = Math.max(0, s.craftJob.remain).toFixed(1) + 's';
    }
    if (this.scanCardTimer > 0) { this.scanCardTimer -= dt; if (this.scanCardTimer <= 0) $('scanCard').classList.add('hidden'); }
    if (this.saveFlashUntil) { if (now < this.saveFlashUntil) $('saveFlash').classList.remove('hidden'); else { $('saveFlash').classList.add('hidden'); this.saveFlashUntil = 0; } }
  }

  updateGame(dt, now) {
    const s = this.state, v = s.vitals, keys = this.input.keys, w = this.world, flags = s.flags;
    this.scanCooldown = Math.max(0, this.scanCooldown - dt); this.interactCooldown = Math.max(0, this.interactCooldown - dt);
    s.dayTime = (s.dayTime + dt / 540) % 1;

    // --- crafting job ---
    const crafted = tickCraft(s, dt);
    if (crafted) {
      this.audio.sfx('craftDone');
      const nm = ITEMS[crafted.recipe.result]?.name || crafted.recipe.result;
      this.toast(`Crafted: ${nm} ×${crafted.recipe.qty}`, 'good');
      const top = this.overlays[this.overlays.length - 1];
      if (top === 'crafting' || top === 'inventory') this.renderPanelTop();
      this.handleMissions(crafted.missions || []);
      this.saveGame(true);
    }

    // --- weather cycle ---
    this.weatherTimer -= dt;
    if (this.weatherTimer <= 0) this.pickWeather();

    // --- input vector ---
    let kx = (keys['KeyD'] || keys['ArrowRight'] && false ? 1 : 0) - (keys['KeyA'] ? 1 : 0);
    let ky = (keys['KeyS'] ? 1 : 0) - (keys['KeyW'] ? 1 : 0);
    if (kx !== 0 || ky !== 0) { /* keyboard overrides stick */ }
    else { kx = this.input.joyX; ky = this.input.joyY; }
    if (this.buildMode) { kx = 0; ky = 0; }
    let mag = Math.hypot(kx, ky); if (mag > 1) { kx /= mag; ky /= mag; mag = 1; }
    if (mag < 0.1) { kx = 0; ky = 0; mag = 0; }
    const fwd = -ky, strafe = kx;
    if (!this.buildMode) {
      if (keys['ArrowLeft']) this.camYaw += 1.9 * dt;
      if (keys['ArrowRight']) this.camYaw -= 1.9 * dt;
      if (keys['ArrowUp']) this.camPitch = clamp(this.camPitch - 1.0 * dt, this.settings.firstPerson ? -0.55 : 0.05, 0.95);
      if (keys['ArrowDown']) this.camPitch = clamp(this.camPitch + 1.0 * dt, this.settings.firstPerson ? -0.55 : 0.05, 0.95);
    }
    const inWater = isInWater(this.playerPos.x, this.playerPos.z);
    const waterFloor = WORLD_META.lake.waterY - 0.28;
    const groundY = inWater ? Math.max(terrainHeight(this.playerPos.x, this.playerPos.z), waterFloor) : terrainHeight(this.playerPos.x, this.playerPos.z);
    const moving = mag > 0 && !this.buildMode;
    const wantSprint = (this.input.sprintToggle || keys['ShiftLeft'] || keys['ShiftRight'] || keys['ShiftRight']) && !this.crouch && moving && v.energy > 0.6;
    if (this.input.sprintToggle && (v.energy <= 0.6 || this.crouch)) this.input.sprintToggle = false;
    const sprint = !!wantSprint;
    const perk = getPerk(s);
    let speed = (this.crouch ? 2.3 : sprint ? 7.1 : 4.45) * (1 + perk.speed) * (inWater ? 0.55 : 1);
    if (v.temp < 18) speed *= 0.9;

    // --- direction in world space ---
    const sy = Math.sin(this.camYaw), cy = Math.cos(this.camYaw);
    let mx = sy * fwd + (-cy) * strafe, mz = cy * fwd + sy * strafe;
    const ml = Math.hypot(mx, mz); if (ml > 1) { mx /= ml; mz /= ml; }
    let speedNow = 0;
    if (moving) {
      const targetYaw = Math.atan2(mx, mz);
      if (this.settings.firstPerson) s.player.yaw = this.camYaw; else s.player.yaw = angleLerp(s.player.yaw, targetYaw, dt * 12);
      const nx = this.playerPos.x + mx * speed * dt, nz = this.playerPos.z + mz * speed * dt;
      if (this.grounded) {
        const col = w.collide(nx, nz, 0.42);
        this.playerPos.x = col.x; this.playerPos.z = col.z;
      } else { this.playerPos.x = clamp(nx, -WORLD_META.radius, WORLD_META.radius); this.playerPos.z = clamp(nz, -WORLD_META.radius, WORLD_META.radius); }
      speedNow = speed * Math.min(1, ml || 1);
      this.stepDist += speedNow * dt;
      const stepLen = sprint ? 2.4 : 1.7;
      if (this.grounded && this.stepDist >= stepLen) { this.stepDist = 0; this.audio.sfx('step', { run: sprint }); }
    }
    if (this.settings.firstPerson) s.player.yaw = this.camYaw;

    // --- jump & vertical motion ---
    const curInWater = isInWater(this.playerPos.x, this.playerPos.z);
    const groundNow = curInWater ? Math.max(terrainHeight(this.playerPos.x, this.playerPos.z), waterFloor) : terrainHeight(this.playerPos.x, this.playerPos.z);
    if (this.input.jumpQueued && this.grounded && !this.crouch && !this.buildMode && v.energy >= 2) {
      this.vy = curInWater ? 5.4 : 6.9; this.grounded = false; v.energy = clamp(v.energy - 2.5, 0, 100); this.audio.sfx('jump');
    }
    this.input.jumpQueued = false;
    if (!this.grounded) {
      this.vy -= 18 * dt; this.playerY += this.vy * dt;
      if (this.playerY <= groundNow) {
        const impact = -this.vy; this.playerY = groundNow; this.vy = 0; this.grounded = true; this.audio.sfx('land');
        if (impact > 11.5) { v.health = Math.max(0, v.health - 8); this.flashDamage(); this.shake = 0.35; this.audio.sfx('damage'); if (v.health <= 0) { this.openDeath(); return; } }
      }
    } else { this.playerY = groundNow; this.vy = 0; }
    if (curInWater && !this.wasInWater && moving) this.audio.sfx('splash');
    this.wasInWater = curInWater;
    s.player.x = this.playerPos.x; s.player.z = this.playerPos.z; s.player.pitch = this.camPitch;
    this.playerPos.y = this.playerY;

    // --- region discovery ---
    const reg = regionAt(this.playerPos.x, this.playerPos.z);
    const inside = Math.hypot(this.playerPos.x - reg.x, this.playerPos.z - reg.z) <= reg.r * 1.06;
    this.insideRegion = inside; this.currentRegionId = reg.id;
    if (inside && !s.discoveredRegions[reg.id]) {
      s.discoveredRegions[reg.id] = true; this.toast(`Region discovered: ${reg.name}`, 'good', 3.6); this.audio.sfx('scanDone'); this.saveGame(true);
    }

    // --- survival environment from nearby base structures ---
    let nearOxygen = false, nearEnergy = false, sheltered = false;
    for (const b of s.buildings) {
      const d = Math.hypot(this.playerPos.x - b.x, this.playerPos.z - b.z);
      if (b.type === 'oxygen_generator' && d < 5.6) nearOxygen = true;
      if (b.type === 'energy_generator' && d < 5.6) nearEnergy = true;
      if (b.type === 'habitat' && d < 3.6) { sheltered = true; nearOxygen = true; }
    }
    const nightFactor = w.nightFactor || 0;
    const tick = tickSurvival(s, dt, { sprinting: sprint, regionTemp: reg.temp, nightFactor, inWater: curInWater, sheltered, nearOxygen, nearEnergy, weather: s.weather });
    if (tick.died) { this.openDeath(); return; }

    // --- drone battery & update ---
    if (!flags.droneAssist) s.droneBattery = clamp(s.droneBattery + (hasUpgrade(s, 'scanner_upgrade') ? 3.2 : 2.3) * dt, 0, 100);
    else s.droneBattery = clamp(s.droneBattery - 1.3 * dt, 0, 100);
    if (s.droneBattery <= 0 && flags.droneAssist) { this.drone.endAssist(); flags.droneAssist = false; this.toast('Drone battery depleted. It will recharge automatically.', 'warn'); }
    const dres = this.drone.update(dt, this.playerPos, { yaw: s.player.yaw, nightFactor, droneLight: flags.droneLight });
    if (dres && dres.scanDone) { flags.droneAssist = false; this.completeScan(dres.key, true); this.audio.sfx('drone'); }

    // --- creatures ---
    const ctx = {
      playerPos: { x: this.playerPos.x, z: this.playerPos.z }, nightFactor, playerCrouch: this.crouch, weather: s.weather, playerSheltered: sheltered,
      playerInvulnerable: now < this.invulnUntil,
      damagePlayer: (amount, def) => this.damagePlayer(amount, def),
      sfx: (name, opts) => { this.audio.sfx(name, opts); },
    };
    for (const c of this.creatures) {
      if (c.dead) continue;
      if (Math.hypot(c.x - this.playerPos.x, c.z - this.playerPos.z) > 66) continue;
      c.update(dt, ctx);
    }

    // --- player animation/light ---
    this.player.update(dt, { x: this.playerPos.x, y: this.playerY, z: this.playerPos.z, yaw: s.player.yaw, speed: speedNow, grounded: this.grounded, crouch: this.crouch, firstPerson: this.settings.firstPerson, flashlightOn: !!flags.flashlightOn, nightFactor });

    // --- building preview ---
    if (this.buildMode) this.updateBuildPreview();

    // --- autosave ---
    if (now - this.lastSave > 12000) this.saveGame(true);
  }

  pickWeather() {
    const s = this.state; const r = Math.random();
    let next = r < 0.5 ? 'clear' : r < 0.76 ? 'rain' : 'dust';
    if (next === s.weather) next = s.weather === 'clear' ? 'dust' : 'clear';
    s.weather = next;
    this.weatherTimer = next === 'clear' ? 55 + Math.random() * 55 : next === 'rain' ? 36 + Math.random() * 28 : 28 + Math.random() * 24;
    this.toast(`Weather shifting: ${WEATHER_LABEL[next]}`, next === 'clear' ? '' : 'warn', 3.6);
    if (next === 'rain') setTimeout(() => { if (this.state && this.state.weather === 'rain' && this.mode === 'game') this.audio.sfx('thunder'); }, 1400);
    this.saveGame(true);
  }

  updateCamera(dt) {
    const s = this.state; if (!s) return;
    const st = this.settings, p = s.player;
    const targetY = this.playerY + (this.crouch ? (st.firstPerson ? 1.16 : 1.28) : (st.firstPerson ? 1.68 : 1.62));
    this._camTarget.set(this.playerPos.x, targetY, this.playerPos.z);
    const fx = Math.sin(this.camYaw), fz = Math.cos(this.camYaw);
    let desired = this._camDesired;
    if (st.firstPerson) {
      const eye = this._camTarget;
      this.camera.position.lerp(eye, this.snapCamera ? 1 : Math.min(1, dt * 28));
      const ang = 0.28 - this.camPitch;
      desired.set(eye.x + fx * Math.cos(ang) * 10, eye.y + Math.sin(ang) * 10, eye.z + fz * Math.cos(ang) * 10);
      this.camera.lookAt(desired);
    } else {
      const dist = clamp(st.camDistance, 4.5, 9), elev = clamp(this.camPitch, 0.05, 0.95);
      const tx = this._camTarget.x, ty = this._camTarget.y, tz = this._camTarget.z;
      desired.set(tx - fx * dist * Math.cos(elev), ty + 0.5 + dist * Math.sin(elev), tz - fz * dist * Math.cos(elev));
      // Camera collision avoidance: shorten the boom if terrain blocks the view line.
      let maxT = 1;
      for (let i = 1; i <= 10; i++) {
        const t = i / 10, sx = tx + (desired.x - tx) * t, sy = ty + (desired.y - ty) * t, sz = tz + (desired.z - tz) * t;
        if (sy < terrainHeight(sx, sz) + 0.55) { maxT = Math.max(0.18, (i - 1) / 10); break; }
      }
      if (maxT < 1) { desired.set(tx + (desired.x - tx) * maxT, ty + (desired.y - ty) * maxT, tz + (desired.z - tz) * maxT); }
      const dg = terrainHeight(desired.x, desired.z) + 0.5; if (desired.y < dg) desired.y = dg;
      if (this.snapCamera) this.camera.position.copy(desired);
      else this.camera.position.lerp(desired, 1 - Math.exp(-dt * (maxT < 1 ? 26 : 13)));
      desired.set(tx + fx * 0.9, ty + 0.12, tz + fz * 0.9);
      this.camera.lookAt(desired);
    }
    this.snapCamera = false;
    if (this.shake > 0.001) {
      this.shake = Math.max(0, this.shake - dt * 1.6);
      if (st.cameraShake) {
        const k = this.shake;
        this.camera.position.x += (Math.random() - 0.5) * k * 0.55; this.camera.position.y += (Math.random() - 0.5) * k * 0.55; this.camera.position.z += (Math.random() - 0.5) * k * 0.55;
      }
    }
  }

  flashDamage() {
    const el = $('damageFlash'); if (!el) return;
    el.classList.add('show'); clearTimeout(this._dmgTimer); this._dmgTimer = setTimeout(() => el.classList.remove('show'), 110);
  }
  damagePlayer(amount, def) {
    if (this.mode !== 'game' || this.overlays.length || !this.state || this.state._dead) return;
    if (performance.now() < this.invulnUntil) return;
    const s = this.state; const mult = (DIFFICULTY[s.difficulty] || DIFFICULTY.survival).damage * (hasUpgrade(s, 'suit_upgrade') ? 0.8 : 1);
    s.vitals.health = Math.max(0, s.vitals.health - amount * mult);
    s._lastDamage = { amount, mult, health: s.vitals.health, source: def && def.name ? def.name : String(def || ''), x: +this.playerPos.x.toFixed(1), z: +this.playerPos.z.toFixed(1) };
    this.shake = Math.min(0.85, this.shake + 0.45); this.flashDamage(); this.audio.sfx('damage');
    if (s.vitals.health <= 0) this.openDeath();
  }
  openDeath() {
    const s = this.state; if (!s || s._dead) return;
    s._dead = true; s.vitals.health = 0;
    s._deathInfo = { vitals: { ...s.vitals }, x: +this.playerPos.x.toFixed(1), z: +this.playerPos.z.toFixed(1), lastDamage: s._lastDamage || null, playTime: +s.playTime.toFixed(1), mission: s.missionIndex, wall: Date.now() };
    if (this.buildMode) this.cancelBuild();
    this.pushOverlay('death'); this.audio.sfx('damage');
  }
  respawnPlayer() {
    const s = this.state; if (!s) return;
    respawn(s); s._dead = false;
    this.playerPos.set(s.player.x, terrainHeight(s.player.x, s.player.z), s.player.z); this.playerY = terrainHeight(s.player.x, s.player.z); this.vy = 0; this.grounded = true;
    this.camYaw = s.player.yaw; this.snapCamera = true; this.invulnUntil = performance.now() + 3200;
    this.overlays = []; this.syncOverlays(); this.audio.setScene('game'); this.audio.sfx('heal');
    this.toast(s.buildings.some(b => b.type === 'habitat') ? 'Suit reboot complete. You wake beside your habitat.' : 'Suit reboot complete. You wake at the crash camp.', 'good', 4);
    this.saveGame(true);
  }
  deathToMenu() {
    this.overlays = []; this.syncOverlays(); this.state = null; this.setScreen('menu'); this.refreshMenuState();
    this.toast('Your last save is still available under Continue.', 'warn', 4);
  }
  openFinale() {
    const s = this.state; if (!s) return;
    s.flags.finaleSeen = true; s.flags.gameComplete = true;
    $('finaleText').textContent = FINALE_TEXT;
    const speciesKeys = [...new Set(Object.values(SPECIES).map(x => x.scan))];
    $('finaleStats').innerHTML = `<div><b>${s.missionIndex}/${MISSIONS.length}</b>Missions</div><div><b>${Object.keys(s.research).length}/${Object.keys(RESEARCH).length}</b>Research</div><div><b>${REGIONS.filter(r => s.discoveredRegions[r.id]).length}/${REGIONS.length}</b>Regions</div><div><b>${s.buildings.length}</b>Structures</div>`;
    this.pushOverlay('finale'); this.audio.sfx('mission'); this.saveGame(true);
  }

  // ================= save & toast =================
  saveGame(silent = false) {
    const s = this.state; if (!s || s._dead) return false;
    try {
      localStorage.setItem(SAVE_KEY, serializeSave(s)); this.lastSave = Date.now();
      if (!silent) { this.flashSave(); this.toast('Progress saved locally.', 'good', 2.4); }
      return true;
    } catch (e) { if (!silent) this.toast('Save failed: device storage is unavailable.', 'bad', 4); return false; }
  }
  flashSave() { this.saveFlashUntil = performance.now() + 1600; }
  toast(msg, type = '', life = 3.2) {
    const box = $('toasts'); if (!box) return;
    const el = document.createElement('div'); el.className = 'toast ' + type; el.textContent = msg; el.style.setProperty('--life', life + 's');
    box.appendChild(el);
    while (box.children.length > 4) box.removeChild(box.firstChild);
    setTimeout(() => { if (el.parentNode) el.parentNode.removeChild(el); }, life * 1000 + 500);
  }

  // ================= input & UI bindings =================
  bindEvents() {
    document.addEventListener('click', (e) => {
      const el = e.target.closest ? e.target.closest('[data-action]') : null;
      if (!el) return;
      if (el.disabled || el.classList.contains('disabled')) return;
      this.audio.init();
      this.handleAction(el.dataset.action, el);
    });
    $('panelBody').addEventListener('input', (e) => this.onSettingChange(e.target));
    $('panelBody').addEventListener('change', (e) => this.onSettingChange(e.target));
    window.addEventListener('blur', () => {
      if (this.mode === 'game' && this.state && !this.state._dead && this.overlays.length === 0) this.openPause();
    });
  }

  handleAction(action, el) {
    const id = el && el.dataset ? el.dataset.id : null;
    switch (action) {
      case 'newGame': this.audio.sfx('ui'); this.setScreen('charselect'); break;
      case 'continueGame': this.continueGame(); break;
      case 'menuSettings': this.pushOverlay('settings'); break;
      case 'menuExit': this.openConfirm('exit'); break;
      case 'selectChar': this.selectedChar = id; this.audio.sfx('ui'); this.updateCharSelect(); break;
      case 'selectDiff': if (DIFFICULTY[id]) { this.selectedDiff = id; window.__echoesDiff = id; this.audio.sfx('ui'); this.updateCharSelect(); } break;
      case 'charBack': this.audio.sfx('ui'); this.setScreen('menu'); this.refreshMenuState(); break;
      case 'beginExpedition': this.audio.sfx('ui'); this.startCinematic(); break;
      case 'cineSkip': this.cinematic.skip(); break;
      case 'cineNext': this.cinematic.next(); break;
      case 'inventory': case 'crafting': case 'map': case 'journal': case 'research': case 'build': this.openPanel(action); break;
      case 'pause': this.audio.sfx('ui'); this.openPause(); break;
      case 'resume': this.closeOverlay(); break;
      case 'saveGame': this.saveGame(false); break;
      case 'openSettings': this.pushOverlay('settings'); break;
      case 'leaveToMenu': this.audio.sfx('ui'); this.openConfirm('menu'); break;
      case 'cancelConfirm': this.closeOverlay(); break;
      case 'doConfirm': this.executeConfirm(); break;
      case 'respawn': this.respawnPlayer(); break;
      case 'deathMenu': this.deathToMenu(); break;
      case 'finaleContinue': this.closeOverlay(); this.toast('Free exploration unlocked. The planet still has secrets.', 'good', 3.8); break;
      case 'finaleMenu': this.saveGame(true); this.overlays = []; this.syncOverlays(); this.state = null; this.setScreen('menu'); this.refreshMenuState(); break;
      case 'panelClose': this.closeOverlay(); break;
      case 'invFilter': this.uiState.invFilter = id; this.audio.sfx('ui'); this.renderPanelTop(); break;
      case 'invSelect': this.uiState.invSelected = id; this.audio.sfx('ui'); this.renderPanelTop(); break;
      case 'useItem': this.useItemAction(id); break;
      case 'openCraftingFromInv': this.pushOverlay('crafting'); break;
      case 'craft': this.doCraft(id); break;
      case 'selectBuilding': this.chooseBuilding(id); break;
      case 'resetSettings': this.resetSettings(); break;
      case 'scan': this.doScan(); break;
      case 'drone': this.triggerDrone(); break;
      case 'droneLight': this.toggleDroneLight(); break;
      case 'interact': this.doInteract(); break;
      case 'jump': if (this.mode === 'game' && !this.overlays.length && !this.buildMode) this.input.jumpQueued = true; break;
      case 'sprint': this.toggleSprint(); break;
      case 'crouch': this.toggleCrouch(); break;
      case 'buildRotate': this.rotateBuild(); break;
      case 'buildPlace': this.confirmBuild(); break;
      case 'buildCancel': this.cancelBuild(); break;
      default: break;
    }
  }

  toggleSprint() {
    if (this.mode !== 'game' || this.overlays.length || this.buildMode) return;
    if (this.crouch) this.crouch = false;
    this.input.sprintToggle = !this.input.sprintToggle; this.audio.sfx('ui');
  }
  toggleCrouch() {
    if (this.mode !== 'game' || this.overlays.length || this.buildMode) return;
    this.crouch = !this.crouch; if (this.crouch) this.input.sprintToggle = false; this.audio.sfx('ui');
  }

  bindJoystick() {
    const base = $('joyBase'), knob = $('joyKnob');
    const update = (e) => {
      const r = base.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      let dx = e.clientX - cx, dy = e.clientY - cy; const max = r.width * 0.32, d = Math.hypot(dx, dy);
      if (d > max) { dx = (dx / d) * max; dy = (dy / d) * max; }
      this.input.joyX = dx / max; this.input.joyY = dy / max;
      knob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
    };
    const end = (e) => {
      if (this.input.joyId !== e.pointerId) return;
      this.input.joyId = null; this.input.joyX = 0; this.input.joyY = 0; knob.style.transform = 'translate(-50%, -50%)';
    };
    base.addEventListener('pointerdown', (e) => {
      if (this.mode !== 'game' || this.overlays.length || this.buildMode || this.input.joyId !== null) return;
      e.preventDefault(); this.input.joyId = e.pointerId;
      try { base.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      update(e);
    });
    base.addEventListener('pointermove', (e) => { if (this.input.joyId !== e.pointerId) return; e.preventDefault(); update(e); });
    base.addEventListener('pointerup', end); base.addEventListener('pointercancel', end); base.addEventListener('lostpointercapture', end);
  }

  bindLook() {
    const c = $('gameCanvas');
    c.addEventListener('pointerdown', (e) => {
      if (this.mode !== 'game' || this.overlays.length || this.input.lookId !== null) return;
      this.input.lookId = e.pointerId; this.input.lookX = e.clientX; this.input.lookY = e.clientY;
      try { c.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    });
    c.addEventListener('pointermove', (e) => {
      if (this.input.lookId !== e.pointerId) return;
      const dx = e.clientX - this.input.lookX, dy = e.clientY - this.input.lookY; this.input.lookX = e.clientX; this.input.lookY = e.clientY;
      const sens = this.settings.sensitivity;
      this.camYaw -= dx * 0.0042 * sens;
      const lo = this.settings.firstPerson ? -0.55 : 0.05;
      this.camPitch = clamp(this.camPitch - dy * 0.0032 * sens, lo, 0.95);
    });
    const end = (e) => { if (this.input.lookId === e.pointerId) this.input.lookId = null; };
    c.addEventListener('pointerup', end); c.addEventListener('pointercancel', end); c.addEventListener('lostpointercapture', end);
    c.addEventListener('wheel', (e) => {
      if (this.mode !== 'game' || this.overlays.length) return;
      e.preventDefault(); this.settings.camDistance = clamp(this.settings.camDistance + e.deltaY * 0.0035, 4.5, 9); this.saveSettings();
    }, { passive: false });
  }

  bindKeys() {
    document.addEventListener('keydown', (e) => {
      const tag = e.target && e.target.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') { if (e.code === 'Escape') this.handleBack(); return; }
      if (e.code === 'Tab' || e.code === 'Space' || e.code.startsWith('Arrow')) { if (this.mode === 'game') e.preventDefault(); }
      this.input.keys[e.code] = true;
      if (e.repeat) return;
      if (this.mode !== 'game') { if (e.code === 'Escape') this.handleBack(); return; }
      if (this.overlays.length) { if (e.code === 'Escape') this.handleBack(); return; }
      switch (e.code) {
        case 'KeyE': this.doInteract(); break;
        case 'KeyF': this.doScan(); break;
        case 'KeyG': this.triggerDrone(); break;
        case 'KeyI': this.openPanel('inventory'); break;
        case 'KeyM': this.openPanel('map'); break;
        case 'KeyJ': this.openPanel('journal'); break;
        case 'KeyB': this.openPanel('build'); break;
        case 'Tab': this.openPanel('crafting'); break;
        case 'KeyR': if (this.buildMode) this.rotateBuild(); break;
        case 'KeyC': this.toggleCrouch(); break;
        case 'Space': if (!this.buildMode) this.input.jumpQueued = true; break;
        case 'Escape': this.handleBack(); break;
        default: break;
      }
    });
    document.addEventListener('keyup', (e) => { delete this.input.keys[e.code]; });
  }

  // Teleport helper used by QA automation and respawn flows. Not bound to any UI control.
  teleport(x, z, yaw = this.camYaw) {
    const s = this.state; if (!s) return;
    s.player.x = x; s.player.z = z; s.player.yaw = yaw;
    this.playerPos.set(x, terrainHeight(x, z), z); this.playerY = terrainHeight(x, z);
    this.vy = 0; this.grounded = true; this.camYaw = yaw; this.snapCamera = true;
    if (this.buildMode) this.updateBuildPreview();
  }

  // QA helper: advance game logic by fixed steps without waiting for real-time frames.
  simulate(seconds) {
    const s = this.state; if (!s || this.mode !== 'game' || this.overlays.length || s._dead) return false;
    let t = Math.max(0, Math.min(120, Number(seconds) || 0));
    while (t > 1e-4) { const dt = Math.min(1 / 30, t); this.updateGame(dt, performance.now()); t -= dt; if (this.overlays.length || s._dead) break; }
    this.updateWaypointTag(); this.updateContextUI(); this.ui.updateHUD(1 / 30);
    return true;
  }

  // ================= navigation, waypoint & context =================
  getWaypoint() {
    const s = this.state; if (!s) return null;
    const m = activeMission(s); if (!m) return null;
    const mk = m.marker;
    if (mk.dynamic === 'glimmer_stalker') {
      const c = this.creatures.find(x => !x.dead && x.species === 'glimmer_stalker');
      return c ? { x: c.x, z: c.z, title: m.title } : { x: -2, z: -37, title: m.title };
    }
    if (mk.dynamic === 'echo_log') {
      let best = null, bd = 1e9;
      for (const id of ['echo_lab', 'echo_cavern', 'echo_ruins']) {
        if (s.nodes['int_' + id]) continue;
        const p = LANDMARKS[id]; const d = Math.hypot(p.x - this.playerPos.x, p.z - this.playerPos.z);
        if (d < bd) { bd = d; best = { x: p.x, z: p.z, title: m.title }; }
      }
      return best;
    }
    return { x: mk.x, z: mk.z, title: m.title };
  }

  updateWaypointTag() {
    const tag = $('waypointTag'); if (!tag) return;
    const wp = this.getWaypoint(); if (!wp || !this.state) { tag.classList.add('hidden'); return; }
    const dist = Math.hypot(wp.x - this.playerPos.x, wp.z - this.playerPos.z);
    if (dist < 3) { tag.classList.add('hidden'); return; }
    const v = this._tmpV.set(wp.x, terrainHeight(wp.x, wp.z) + 2.0, wp.z);
    const dir = (this._tmpV2 || (this._tmpV2 = new THREE.Vector3())); this.camera.getWorldDirection(dir);
    const behind = dir.dot(v.clone().sub(this.camera.position)) <= 0;
    v.project(this.camera);
    if (behind || v.z > 1 || v.x < -1.05 || v.x > 1.05 || v.y < -1.05 || v.y > 1.05) { tag.classList.add('hidden'); return; }
    tag.style.left = ((v.x + 1) / 2 * 100) + '%'; tag.style.top = ((-v.y + 1) / 2 * 100) + '%';
    const txt = `${wp.title} • ${Math.round(dist)} m`; const wt = $('waypointText'); if (wt.textContent !== txt) wt.textContent = txt;
    tag.classList.remove('hidden');
  }

  getContext() {
    if (!this.state || this.buildMode) return null;
    const s = this.state, w = this.world, x = this.playerPos.x, z = this.playerPos.z; let best = null;
    const node = w.nearestNode(x, z);
    if (node) best = { type: 'node', target: node, label: 'Collect ' + node.label, score: Math.hypot(x - node.x, z - node.z) - (node.radius || 2.8) };
    const it = w.nearestInteractable(x, z);
    if (it) {
      const done = !!s.nodes['int_' + it.id]; let label = 'Interact';
      if (it.kind === 'beacon') label = done ? 'Check Ship Beacon' : 'Activate Ship Beacon';
      else if (it.kind === 'lab_terminal') label = done ? 'Check Lab Terminal' : 'Restore Lab Terminal';
      else if (it.kind === 'ruins_device') label = done ? 'Check Resonance Conduit' : 'Examine Resonance Conduit';
      else if (it.kind === 'signal_obelisk') label = done ? 'Check Signal Obelisk' : 'Touch Signal Obelisk';
      else if (it.kind === 'echo_log') label = 'Recover Echo Log';
      const score = Math.hypot(x - it.x, z - it.z) - it.radius;
      if (!best || score < best.score) best = { type: 'interact', target: it, label, score };
    }
    const b = w.nearestBuilding(s, x, z);
    if (b) {
      const def = BUILDINGS[b.type]; const label = BUILDING_LABELS[b.type] || 'Use Structure';
      const score = Math.hypot(x - b.x, z - b.z) - (def.radius + 2.0);
      if (!best || score < best.score) best = { type: 'building', target: b, label, score };
    }
    return best;
  }

  updateContextUI() {
    const ctx = this.getContext(); this.currentContext = ctx;
    const label = ctx ? ctx.label : 'Interact';
    if (label !== this.lastInteractLabel) {
      this.lastInteractLabel = label; $('interactLabel').textContent = label.toUpperCase(); $('btnInteract').classList.toggle('idle', !ctx);
    }
    const hint = ctx ? `E / INTERACT — ${ctx.label}` : '';
    if (hint !== this.lastHint) {
      this.lastHint = hint; const el = $('contextHint'), tx = $('contextText');
      if (hint) { tx.textContent = hint; el.classList.remove('hidden'); } else el.classList.add('hidden');
    }
  }

  // ================= interactions =================
  doInteract() {
    if (this.mode !== 'game' || this.overlays.length || this.interactCooldown > 0) return;
    const ctx = this.getContext(); if (!ctx) { this.audio.sfx('deny'); return; }
    this.interactCooldown = 0.35;
    if (ctx.type === 'node') this.collectNode(ctx.target);
    else if (ctx.type === 'interact') this.handleInteract(ctx.target);
    else if (ctx.type === 'building') this.handleBuilding(ctx.target);
  }

  collectNode(node) {
    const s = this.state; if (!s || !node) return;
    const now = performance.now();
    if (node.reusable) {
      const cd = this.nodeCooldown.get(node.id) || 0;
      if (now < cd) return;
      this.nodeCooldown.set(node.id, now + 1000);
    } else {
      if (s.nodes[node.id]) return;
      s.nodes[node.id] = true; this.world.setNodeCollected(node, true);
    }
    const got = [];
    for (const [id, qty] of Object.entries(node.yield || {})) {
      if (!qty || !ITEMS[id]) continue;
      addItem(s, id, qty); got.push(`+${qty} ${ITEMS[id].name}`);
    }
    this.player.triggerAction('collect'); this.audio.sfx('collect');
    if (got.length) this.toast(got.join('  •  '), 'good', 2.6);
    const ms = recordEvent(s, 'pickup', node.objective, 1);
    this.handleMissions(ms);
    this.saveGame(true);
  }

  handleInteract(it) {
    const s = this.state, w = this.world; if (!it) return;
    const key = 'int_' + it.id;
    if (it.kind === 'beacon') {
      if (s.nodes[key]) { this.toast('Ship beacon status: carrier wave is broadcasting. Signal range is limited by the storms.', '', 3.8); return; }
      if (countItem(s, 'energy_cell') < 1) { this.audio.sfx('deny'); this.toast('Ship beacon needs an Energy Cell. Craft one in the Crafting menu first.', 'warn', 4); return; }
      removeItem(s, 'energy_cell', 1); s.nodes[key] = true; this.player.triggerAction('interact');
      this.audio.sfx('beacon'); const ms = recordEvent(s, 'interact', 'beacon', 1);
      this.toast('Beacon activated. A carrier wave climbs toward orbit.', 'good', 4); this.handleMissions(ms); this.saveGame(true); return;
    }
    if (it.kind === 'lab_terminal') {
      if (s.nodes[key]) { this.toast('Terminal already restored. Decrypted files describe Helios Station and its missing crew.', '', 3.8); return; }
      if (!hasUpgrade(s, 'repair_tool')) { this.audio.sfx('deny'); this.toast('Terminal power bus is damaged. Craft a Repair Tool to restore it.', 'warn', 4); return; }
      s.nodes[key] = true; this.player.triggerAction('interact'); this.audio.sfx('terminal');
      scanTarget(s, 'lab_terminal');
      const ms = recordEvent(s, 'interact', 'lab_terminal', 1);
      const n = s.stats.interact.lab_terminal || 1;
      this.toast(`Lab terminal restored (${Math.min(n, 2)}/2). Helios data fragment decrypted.`, 'good', 4);
      this.handleMissions(ms); this.saveGame(true); return;
    }
    if (it.kind === 'ruins_device') {
      if (s.nodes[key]) { this.toast('The resonance conduit hums softly. Its power flows to the signal obelisk.', '', 3.6); return; }
      s.nodes[key] = true; this.player.triggerAction('interact'); this.audio.sfx('beacon');
      scanTarget(s, 'ruins_device');
      const ms = recordEvent(s, 'interact', 'ruins_device', 1);
      this.toast('Resonance conduit examined. Energy arcs toward the obelisk.', 'good', 4);
      this.handleMissions(ms); this.saveGame(true); return;
    }
    if (it.kind === 'signal_obelisk') {
      if (s.nodes[key]) { this.toast('The obelisk keeps transmitting. Three echo logs complete the message.', '', 3.8); return; }
      if (s.missionIndex < 8) { this.audio.sfx('deny'); this.toast('The obelisk is dormant. The resonance conduit must be examined first.', 'warn', 4); return; }
      s.nodes[key] = true; this.player.triggerAction('interact'); this.audio.sfx('beacon');
      scanTarget(s, 'signal_obelisk');
      const ms = recordEvent(s, 'interact', 'signal_obelisk', 1);
      this.toast('Signal source decoded. The obelisk is calling Earth.', 'good', 4);
      this.handleMissions(ms); this.saveGame(true); return;
    }
    if (it.kind === 'echo_log') {
      if (s.nodes[key]) return;
      s.nodes[key] = true; w.hideInteractable(it.id); addItem(s, 'expedition_log', 1);
      const log = ECHO_LOGS[it.id] || { title: 'Echo Log', text: 'The data is corrupt.' };
      s._logTitle = log.title; s._logText = log.text;
      this.player.triggerAction('collect'); this.audio.sfx('collect'); this.audio.sfx('pickup');
      this.pushOverlay('textModal');
      const ms = recordEvent(s, 'interact', 'echo_log', 1);
      this.toast('Echo Log recovered. Copy stored in Inventory › Special.', 'good', 3.2);
      this.handleMissions(ms); this.saveGame(true); return;
    }
  }

  handleBuilding(b) {
    const s = this.state, def = BUILDINGS[b.type]; if (!def) return;
    if (b.type === 'storage') { this.pushOverlay('inventory'); return; }
    if (b.type === 'crafting_station') { this.pushOverlay('crafting'); return; }
    if (b.type === 'research_station') { this.pushOverlay('research'); return; }
    if (b.type === 'equipment_station') {
      const now = performance.now(), cd = this.stationCooldown.get(b.id) || 0;
      if (now < cd) { this.audio.sfx('deny'); this.toast(`Equipment Station is recharging: ${Math.ceil((cd - now) / 1000)}s remaining.`, 'warn', 3); return; }
      this.stationCooldown.set(b.id, now + 45000);
      s.vitals.health = Math.min(100, s.vitals.health + 35); s.vitals.oxygen = Math.min(100, s.vitals.oxygen + 35); s.vitals.energy = Math.min(100, s.vitals.energy + 50);
      this.player.triggerAction('interact'); this.audio.sfx('heal'); this.toast('Suit serviced: health, oxygen and energy restored. Station recharges for 45s.', 'good', 4); this.saveGame(true); return;
    }
    this.audio.sfx('ui');
    if (b.type === 'oxygen_generator') this.toast('Oxygen Generator: stand within 5 m to refill oxygen.', '', 3.2);
    else if (b.type === 'energy_generator') this.toast('Energy Generator: stand within 5 m to recharge suit energy and warm up.', '', 3.2);
    else if (b.type === 'habitat') this.toast('Habitat Module: step through the door to shelter, refill oxygen and warm up.', '', 3.2);
    else if (b.type === 'light') this.toast('Lighting System: keep close to push back the dark.', '', 3.2);
    else this.toast(def.desc, '', 3.2);
  }

  handleMissions(completed) {
    if (!completed || !completed.length) return;
    const s = this.state; let finale = false;
    for (const m of completed) {
      this.toast(`MISSION COMPLETE — ${m.title}  |  ${m.rewardText}`, 'mission', 5.4);
      if (m.id === 'm10') finale = true;
    }
    this.audio.sfx('mission'); this.flashSave();
    if (finale || s.flags.gameComplete) {
      const top = this.overlays[this.overlays.length - 1];
      if (top === 'textModal') this.pendingFinale = true;
      else if (!this.overlays.length) this.openFinale();
      else this.pendingFinale = true;
    }
    this.ui.updateHUD(0, true);
    this.saveGame(true);
  }

  // ================= scanner & drone =================
  pulseScanFx() {
    const el = $('scanFx'); if (!el) return;
    el.classList.remove('pulse'); void el.offsetWidth; el.classList.add('pulse');
  }
  showScanCard(entry, isNew) {
    $('scanNew').textContent = isNew ? 'NEW DISCOVERY' : 'SCAN COMPLETE';
    $('scanCat').textContent = (entry.cat || 'DATA').toUpperCase();
    $('scanName').textContent = entry.name;
    $('scanText').textContent = entry.text;
    const card = $('scanCard'); card.classList.remove('hidden');
    card.style.animation = 'none'; void card.offsetWidth; card.style.animation = '';
    this.scanCardTimer = 4.2;
  }
  completeScan(key, viaDrone = false) {
    const s = this.state; if (!s) return;
    if (!viaDrone && this.scanCooldown > 0) return;
    const res = scanTarget(s, key);
    if (!res.ok) { if (!viaDrone) { this.audio.sfx('deny'); this.toast('Nothing scannable in range. Move closer and aim at the object.', 'warn', 2.8); } return; }
    if (!viaDrone) { this.scanCooldown = 0.9; this.player.triggerAction('scan'); this.audio.sfx('scan'); this.pulseScanFx(); }
    this.showScanCard(res.entry, res.isNew);
    if (res.isNew) { this.audio.sfx('scanDone'); this.flashSave(); this.saveGame(true); }
    else this.audio.sfx('ui');
    const top = this.overlays[this.overlays.length - 1];
    if (top === 'research') this.renderPanelTop();
    if (res.missions && res.missions.length) this.handleMissions(res.missions);
  }
  doScan() {
    if (this.mode !== 'game' || this.overlays.length || this.scanCooldown > 0) return;
    const s = this.state, targets = this.world.getScanTargets(this.creatures);
    const fx = Math.sin(this.camYaw), fz = Math.cos(this.camYaw);
    const baseRange = hasUpgrade(s, 'scanner_upgrade') ? 15.5 : 10.5;
    let best = null, bestScore = 1e9;
    for (const t of targets) {
      const dx = t.x - this.playerPos.x, dz = t.z - this.playerPos.z, dist = Math.hypot(dx, dz) || 0.001;
      const range = baseRange + (t.radius || 2) * 0.45;
      if (dist > range) continue;
      const dot = (dx * fx + dz * fz) / dist;
      if (dot < 0.08 && dist > 3.4) continue;
      const score = dist - dot * 2.6 + (s.research[t.key] ? 1.5 : 0);
      if (score < bestScore) { bestScore = score; best = t; }
    }
    if (!best) { this.scanCooldown = 0.4; this.player.triggerAction('scan'); this.audio.sfx('deny'); this.toast('Nothing scannable ahead. Get closer or aim at a resource, creature or landmark.', 'warn', 3); return; }
    this.completeScan(best.key, false);
  }
  toggleDroneLight() {
    if (this.mode !== 'game' || this.overlays.length || !this.state) return;
    this.state.flags.droneLight = !this.state.flags.droneLight; this.audio.sfx('drone');
    this.toast(this.state.flags.droneLight ? 'Drone spotlight on.' : 'Drone spotlight off.', '', 1.8);
  }
  triggerDrone() {
    const s = this.state; if (this.mode !== 'game' || this.overlays.length || !s) return;
    if (s.flags.droneAssist) { this.toast('Drone is already on a scan run.', '', 2); return; }
    if (s.droneBattery < 15) { this.audio.sfx('deny'); this.toast('Drone battery too low to scan. Wait for it to recharge.', 'warn', 3); return; }
    const targets = this.world.getScanTargets(this.creatures);
    let best = null, bestScore = 1e9;
    for (const t of targets) {
      const dist = Math.hypot(t.x - this.playerPos.x, t.z - this.playerPos.z) || 0.01;
      if (dist > 27 + (t.radius || 2)) continue;
      const score = dist + (s.research[t.key] ? 16 : 0) - (t.source === 'creature' ? 2 : 0);
      if (score < bestScore) { bestScore = score; best = t; }
    }
    if (!best) { this.audio.sfx('deny'); this.toast('Drone: no unscanned object within 27 m.', 'warn', 3); return; }
    s.droneBattery = clamp(s.droneBattery - 15, 0, 100); s.flags.droneAssist = true;
    this.drone.startAssist(best); this.audio.sfx('drone');
    this.toast(`Drone launched: scanning ${best.label}.`, 'good', 2.8);
  }

  // ================= crafting & inventory item use =================
  useItemAction(id) {
    const s = this.state; if (!s) return;
    const res = useItem(s, id);
    if (!res.ok) { this.audio.sfx('deny'); this.toast(res.error, 'warn', 2.6); return; }
    const item = ITEMS[id];
    if (res.toggleLight) this.audio.sfx('ui');
    else if (item.cat === 'Food') this.audio.sfx('eat');
    else if (item.cat === 'Water') this.audio.sfx('drink');
    else if (item.cat === 'Medical') this.audio.sfx('heal');
    else this.audio.sfx('pickup');
    this.toast(res.message, 'good', 2.8);
    this.saveGame(true); this.renderPanelTop();
  }
  doCraft(recipeId) {
    const s = this.state; if (!s) return;
    const res = startCraft(s, recipeId);
    if (!res.ok) { this.audio.sfx('deny'); this.toast(`Cannot craft: ${res.error}`, 'warn', 2.8); return; }
    this.audio.sfx('craft'); this.renderPanelTop();
  }

  // ================= base building =================
  chooseBuilding(type) {
    const s = this.state; if (!s) return;
    const err = buildingCostError(s, type);
    if (err) { this.audio.sfx('deny'); this.toast(`Cannot build ${BUILDINGS[type]?.name || 'structure'}: ${err}.`, 'warn', 3); return; }
    this.overlays = []; this.syncOverlays(); this.audio.setScene('game');
    this.startBuilding(type);
  }
  startBuilding(type) {
    const def = BUILDINGS[type]; if (!def) return;
    this.crouch = false; this.input.sprintToggle = false; this.input.joyX = 0; this.input.joyY = 0; this.input.joyId = null;
    const knob = $('joyKnob'); if (knob) knob.style.transform = 'translate(-50%, -50%)';
    this.buildMode = { type, yaw: 0, x: 0, z: 0, valid: false, error: '' };
    this.world.showGhost(type); this.updateBuildPreview();
    $('buildBar').classList.remove('hidden'); this.audio.sfx('ui');
  }
  updateBuildPreview() {
    const bm = this.buildMode, s = this.state; if (!bm || !s) return;
    const def = BUILDINGS[bm.type]; if (!def) return;
    const fx = Math.sin(s.player.yaw), fz = Math.cos(s.player.yaw);
    bm.x = s.player.x + fx * (def.radius + 2.0); bm.z = s.player.z + fz * (def.radius + 2.0);
    const err = placementStateError(s, bm.type, bm.x, bm.z);
    const geoOk = this.world.canPlaceAt(bm.x, bm.z, def.radius);
    bm.valid = !err && geoOk;
    bm.error = err || (geoOk ? '' : 'Blocked by terrain, water or an obstacle');
    this.world.updateGhost(bm.x, bm.z, bm.yaw, bm.valid);
    const info = $('buildInfo'); if (info) { info.textContent = `${def.name} — ${bm.valid ? 'Placement OK. Tap PLACE to build.' : bm.error}`; info.classList.toggle('bad', !bm.valid); }
    const btn = $('buildPlaceBtn'); if (btn) btn.classList.toggle('disabled', !bm.valid);
  }
  rotateBuild() { const bm = this.buildMode; if (!bm) return; bm.yaw = (bm.yaw + Math.PI / 8) % (Math.PI * 2); this.audio.sfx('ui'); this.updateBuildPreview(); }
  confirmBuild() {
    const bm = this.buildMode, s = this.state; if (!bm || !s) return;
    if (!bm.valid) { this.audio.sfx('deny'); this.toast(bm.error || 'Cannot build here.', 'warn', 2.8); return; }
    const res = placeBuilding(s, bm.type, bm.x, bm.z, bm.yaw);
    if (!res.ok) { this.audio.sfx('deny'); this.toast(res.error + '.', 'warn', 2.8); this.updateBuildPreview(); return; }
    this.world.addBuilding(res.building);
    const ob = this.world.obstacles[this.world.obstacles.length - 1]; if (ob) ob._building = true;
    const nm = BUILDINGS[bm.type].name;
    this.world.hideGhost(); this.buildMode = null; $('buildBar').classList.add('hidden');
    this.audio.sfx('build'); this.toast(`${nm} constructed.`, 'good', 3.2);
    this.handleMissions(res.missions || []); this.saveGame(true);
  }
  cancelBuild() {
    if (!this.buildMode) return;
    this.world.hideGhost(); this.buildMode = null; $('buildBar').classList.add('hidden'); this.audio.sfx('ui');
  }
}

const game = new Game();
window.__echoes = game;
window.NGEchoesBack = () => game.handleBack();
window.NGEchoesLifecycle = (evt) => {
  if (evt === 'pause') {
    if (game.mode === 'game' && game.state) { if (game.overlays.length === 0 && !game.state._dead) game.openPause(); game.saveGame(true); }
    game.audio.suspend();
  } else if (evt === 'resume') { game.audio.resume(); game.lastRender = performance.now(); game.resize(); }
};
