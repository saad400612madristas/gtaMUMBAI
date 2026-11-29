import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { SoundFX } from './audio/SoundFX';
import { DogSystem } from './entities/Dog';
import { Player } from './entities/Player';
import { applyWreckedLook, spawnVehicle, updateVehicleNightLights } from './entities/Vehicles';
import { CameraController } from './systems/CameraController';
import { EffectsSystem } from './systems/EffectsSystem';
import { MissionSystem } from './systems/MissionSystem';
import { PedestrianSystem } from './systems/PedestrianSystem';
import {
  resolveCircleVsWorld,
  resolvePlayerVsVehicles,
  resolveVehicleCollisions,
} from './systems/Physics';
import { TrafficSystem } from './systems/TrafficSystem';
import { WantedSystem } from './systems/WantedSystem';
import { WEAPONS } from './entities/Weapons';
import type { InputState, VehicleInstance, WeaponId } from './types';
import { FullMapModal } from './ui/FullMapModal';
import { HUD } from './ui/HUD';
import { createMumbaiCity, type CityMapData } from './world/CityMap';
import { SkySystem } from './world/SkySystem';
import { createFoodStalls, type FoodStall } from './world/Stalls';
import { TrafficLights } from './world/TrafficLights';
import { ShipSystem } from './world/ShipSystem';

function lerpAngle(current: number, target: number, t: number): number {
  let diff = target - current;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  return current + diff * t;
}

export class Game {
  private renderer: THREE.WebGLRenderer;
  private composer: EffectComposer;
  private bloomPass: UnrealBloomPass;
  private envRenderTarget: THREE.WebGLRenderTarget;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private sunLight: THREE.DirectionalLight;
  private hemiLight: THREE.HemisphereLight;

  private city: CityMapData;
  private trafficLights: TrafficLights;
  private trafficSystem = new TrafficSystem();
  private pedestrianSystem = new PedestrianSystem();
  private missionSystem = new MissionSystem();
  private wantedSystem = new WantedSystem();
  private effectsSystem = new EffectsSystem();
  private skySystem: SkySystem;
  private dogSystem = new DogSystem();
  private shipSystem = new ShipSystem();
  private fullMapModal: FullMapModal;
  private stalls: FoodStall[] = [];
  private player: Player;
  private vehicles: VehicleInstance[] = [];
  private activeVehicle: VehicleInstance | null = null;

  private cash = 1500;
  private hp = 100;
  private smokeTimer = 0;
  private isPointerLocked = false;
  private isMouseDown = false;
  private lastFireTime = 0;

  private cameraCtrl = new CameraController();
  private hud: HUD;
  private sfx = new SoundFX();

  private input: InputState = {
    forward: false,
    backward: false,
    left: false,
    right: false,
    sprint: false,
    action: false,
    horn: false,
  };

  private lastTime = performance.now();
  private animFrameId = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x87ceeb);
    this.scene.fog = new THREE.FogExp2(0xcbe8f6, 0.0020);

    // PBR Environment reflections for glossy vehicles, skyscrapers & ocean waves
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const roomEnv = new RoomEnvironment();
    this.envRenderTarget = pmrem.fromScene(roomEnv, 0.04);
    this.scene.environment = this.envRenderTarget.texture;
    this.scene.environmentIntensity = 0.85;
    roomEnv.dispose();
    pmrem.dispose();

    this.camera = new THREE.PerspectiveCamera(
      62,
      window.innerWidth / window.innerHeight,
      0.2,
      540
    );

    // Lighting: Mumbai sunny day / night cycle managed by SkySystem
    this.hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0x64748b, 0.78);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xfff6e5, 2.0);
    this.sunLight.position.set(55, 85, 45);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(2048, 2048);
    this.sunLight.shadow.camera.near = 10;
    this.sunLight.shadow.camera.far = 250;
    const d = 85;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0004;
    this.sunLight.shadow.normalBias = 0.03;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    // Post-processing pipeline (GTA-style subtle bloom + ACES Filmic OutputPass)
    this.composer = new EffectComposer(this.renderer);
    this.composer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.composer.setSize(window.innerWidth, window.innerHeight);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      0.26,
      0.52,
      0.88
    );
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(new OutputPass());

    // Build Mumbai City, Food Stalls & Traffic Signals
    this.city = createMumbaiCity();
    this.scene.add(this.city.group);

    const stallsData = createFoodStalls();
    this.stalls = stallsData.stalls;
    this.city.colliders.push(...stallsData.colliders);
    this.scene.add(stallsData.group);

    this.trafficLights = new TrafficLights();
    this.scene.add(this.trafficLights.group);

    this.scene.add(this.effectsSystem.group);
    this.scene.add(this.missionSystem.group);

    // 5-min Day / 5-min Night cycle, 3D drifting clouds & overhead flights
    this.skySystem = new SkySystem(this.scene);

    // Rare Indie street dogs
    this.dogSystem.addToScene(this.scene);

    // Ships sailing in Arabian Sea (Nariman Point)
    this.scene.add(this.shipSystem.group);

    // Spawn Player on central Colaba sidewalk corner
    this.player = new Player(-6.8, -15);
    this.scene.add(this.player.mesh);

    // Spawn Parked & Live AI Mumbai Vehicles + Pedestrians
    this.spawnInitialVehicles();
    this.trafficSystem.spawnTraffic(this.scene, this.vehicles);
    this.pedestrianSystem.spawnPedestrians(this.scene);

    // Full interactive map modal with legends
    this.fullMapModal = new FullMapModal(
      document.getElementById('full-map-modal')!,
      document.getElementById('full-map-canvas') as HTMLCanvasElement,
      document.getElementById('close-map-btn')!,
      document.getElementById('map-zoom-in-btn')!,
      document.getElementById('map-zoom-out-btn')!,
      document.getElementById('map-reset-btn')!,
      (isOpen) => {
        if (isOpen && document.pointerLockElement) {
          document.exitPointerLock();
        }
      }
    );

    // Initial HUD state
    this.hud = new HUD(
      (wid: WeaponId) => {
        this.switchWeapon(wid);
      },
      () => {
        this.fullMapModal.toggle();
      }
    );
    this.hud.setCash(this.cash);
    this.hud.setHealth(this.hp);
    this.hud.setWantedStars(0);
    this.hud.setWeapon(this.player.equippedWeapon);
    this.hud.setCrosshairVisible(!this.activeVehicle);
    this.hud.setWeaponCardVisible(!this.activeVehicle);

    this.bindEvents(canvas);
  }

  private spawnInitialVehicles(): void {
    const spawns: Array<{ kind: 'auto' | 'taxi' | 'bus' | 'hatchback' | 'scooter' | 'sumo' | 'ambassador' | 'tempo'; x: number; z: number; yaw: number }> = [
      { kind: 'auto', x: -6.8, z: -8, yaw: 0 },
      { kind: 'taxi', x: 6.8, z: -18, yaw: 0 },
      { kind: 'bus', x: 6.8, z: 22, yaw: 0 },
      { kind: 'hatchback', x: -20, z: 6.8, yaw: -Math.PI / 2 },
      { kind: 'auto', x: -88.5, z: -18, yaw: 0 },
      { kind: 'taxi', x: -88.5, z: 24, yaw: Math.PI },
      // New Indian vehicles
      { kind: 'scooter', x: 5.0, z: -6.0, yaw: Math.PI * 0.1 },
      { kind: 'scooter', x: -15.0, z: 10.0, yaw: -Math.PI * 0.3 },
      { kind: 'sumo', x: 20.0, z: -20.0, yaw: Math.PI * 0.5 },
      { kind: 'ambassador', x: -30.0, z: 15.0, yaw: 0 },
      { kind: 'tempo', x: 14.0, z: 8.0, yaw: Math.PI },
    ];

    spawns.forEach((s, idx) => {
      const v = spawnVehicle(`veh-${idx}`, s.kind, s.x, s.z, s.yaw, false);
      this.vehicles.push(v);
      this.scene.add(v.mesh);
    });
  }

  private bindEvents(canvas: HTMLCanvasElement): void {
    window.addEventListener('resize', this.onResize);
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);

    // Point 1: Click canvas to engage Pointer Lock (no cursor, look around freely with mouse)
    canvas.addEventListener('click', () => {
      if (this.fullMapModal.visible) return;
      if (!this.isPointerLocked) {
        canvas.requestPointerLock();
      }
    });

    document.addEventListener('pointerlockchange', () => {
      this.isPointerLocked = document.pointerLockElement === canvas;
    });

    // Handle mouse movement for looking around (both when pointer locked, and mouse drag fallback if lock is unavailable)
    window.addEventListener('mousemove', (e) => {
      if (this.hud.isWeaponWheelOpen() || this.fullMapModal.visible) return;

      if (this.isPointerLocked) {
        this.cameraCtrl.onMouseMove(e.movementX, e.movementY);
      } else if (this.isMouseDown) {
        // Fallback smooth look if browser hasn't engaged pointer lock yet
        this.cameraCtrl.onMouseMove(e.movementX || 0, e.movementY || 0);
      }
    });

    window.addEventListener('mousedown', (e) => {
      if (this.fullMapModal.visible) return;
      if (e.button === 0) {
        this.isMouseDown = true;
        if (!this.hud.isWeaponWheelOpen()) {
          this.triggerAttack();
        }
      }
    });

    window.addEventListener('mouseup', (e) => {
      if (e.button === 0) {
        this.isMouseDown = false;
      }
    });
  }

  private onResize = (): void => {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.composer.setSize(window.innerWidth, window.innerHeight);
    this.bloomPass.resolution.set(window.innerWidth, window.innerHeight);
  };

  private onKeyDown = (e: KeyboardEvent): void => {
    switch (e.code) {
      case 'KeyM':
        if (!e.repeat) this.fullMapModal.toggle();
        break;
      case 'Escape':
        if (this.fullMapModal.visible) {
          this.fullMapModal.close();
        }
        break;
      case 'KeyW':
      case 'ArrowUp':
        this.input.forward = true;
        break;
      case 'KeyS':
      case 'ArrowDown':
        this.input.backward = true;
        break;
      case 'KeyA':
      case 'ArrowLeft':
        this.input.left = true;
        break;
      case 'KeyD':
      case 'ArrowRight':
        this.input.right = true;
        break;
      case 'ShiftLeft':
      case 'ShiftRight':
        this.input.sprint = true;
        break;
      case 'Space':
        e.preventDefault();
        this.input.action = true;
        break;
      case 'KeyH':
        this.input.horn = true;
        break;
      case 'KeyE':
      case 'KeyF':
        if (!e.repeat) this.toggleVehicleEntry();
        break;
      case 'KeyB':
        if (!e.repeat) this.tryBuyFood();
        break;
      case 'KeyC':
        if (!e.repeat) this.hud.toggleControls();
        break;
      // Weapon Selection & Wheel
      case 'Tab':
      case 'KeyQ':
        e.preventDefault();
        this.hud.showWeaponWheel(true);
        if (this.isPointerLocked) {
          document.exitPointerLock();
        }
        break;
      case 'Digit1':
        this.switchWeapon('fists');
        break;
      case 'Digit2':
        this.switchWeapon('pistol');
        break;
      case 'Digit3':
        this.switchWeapon('ak47');
        break;
      case 'Digit4':
        this.switchWeapon('rpg');
        break;
      case 'Digit5':
        this.switchWeapon('grenade');
        break;
    }
  };

  private onKeyUp = (e: KeyboardEvent): void => {
    switch (e.code) {
      case 'Tab':
      case 'KeyQ':
        this.hud.showWeaponWheel(false);
        break;
      case 'KeyW':
      case 'ArrowUp':
        this.input.forward = false;
        break;
      case 'KeyS':
      case 'ArrowDown':
        this.input.backward = false;
        break;
      case 'KeyA':
      case 'ArrowLeft':
        this.input.left = false;
        break;
      case 'KeyD':
      case 'ArrowRight':
        this.input.right = false;
        break;
      case 'ShiftLeft':
      case 'ShiftRight':
        this.input.sprint = false;
        break;
      case 'Space':
        this.input.action = false;
        break;
      case 'KeyH':
        this.input.horn = false;
        this.sfx.stopHorn();
        break;
    }
  };

  private findNearestStall(maxDist: number): FoodStall | null {
    let best: FoodStall | null = null;
    let bestDistSq = maxDist * maxDist;
    for (const s of this.stalls) {
      const dx = s.x - this.player.position.x;
      const dz = s.z - this.player.position.z;
      const distSq = dx * dx + dz * dz;
      if (distSq < bestDistSq) {
        bestDistSq = distSq;
        best = s;
      }
    }
    return best;
  }

  private tryBuyFood(): void {
    if (this.activeVehicle) return;
    const stall = this.findNearestStall(3.0);
    if (!stall) return;

    if (this.hp >= 100) {
      this.hud.showToast('HP is already full!');
      return;
    }
    if (this.cash < stall.cost) {
      this.hud.showToast(`Need ₹ ${stall.cost} for Vada Pav & Chai!`);
      return;
    }

    this.cash -= stall.cost;
    this.hp = Math.min(100, this.hp + stall.healAmount);
    this.hud.setCash(this.cash);
    this.hud.setHealth(this.hp);
    this.sfx.playHealSound();
    this.hud.showToast(`+${stall.healAmount} HP • Garam Vada Pav & Chai! (-₹ ${stall.cost})`);
  }

  private applyDamage(amount: number): void {
    this.hp = Math.max(0, this.hp - amount);
    this.hud.setHealth(this.hp);
    if (this.hp <= 0) {
      if (this.activeVehicle) {
        this.activeVehicle.occupied = false;
        this.activeVehicle = null;
      }
      // Cancel any in-progress snatch
      this._snatchActive = false;
      this._snatchVehicle = null;
      this.missionSystem.cancelMission();
      this.sfx.stopHorn();
      this.cash = Math.max(0, this.cash - 100);
      this.hp = 100;
      this.hud.setCash(this.cash);
      this.hud.setHealth(this.hp);
      this.player.position.set(-6.8, 0, -15);
      this.player.setVisible(true);
      this.hud.showToast('HOSPITALIZED at Mumbai Medical! (-₹ 100)', 3400);
    }
  }

  private onBusted(): void {
    if (this.activeVehicle) {
      this.activeVehicle.occupied = false;
      this.activeVehicle = null;
    }
    // Cancel any in-progress snatch
    this._snatchActive = false;
    this._snatchVehicle = null;
    this.missionSystem.cancelMission();
    this.sfx.stopHorn();
    this.wantedSystem.clearWanted();
    const fine = Math.min(this.cash, 250);
    this.cash -= fine;
    this.hp = 100;
    this.hud.setCash(this.cash);
    this.hud.setHealth(this.hp);
    this.hud.setWantedStars(0);
    // Respawn outside Colaba Police Outpost
    this.player.position.set(-22, 0, -22);
    this.player.setVisible(true);
    this.hud.setCrosshairVisible(!this.activeVehicle);
    this.hud.setWeaponCardVisible(!this.activeVehicle);
    this.hud.showBustedScreen(fine, 3800);
  }

  private switchWeapon(id: WeaponId): void {
    if (this.player.equippedWeapon === id) return;
    this.player.setWeapon(id);
    this.hud.setWeapon(id);
    this.sfx.playWeaponSwitch();
    this.hud.showToast(`Equipped ${WEAPONS[id].name}`, 1500);
  }

  private triggerAttack(): void {
    if (this.activeVehicle) return;

    const wid = this.player.equippedWeapon;
    const def = WEAPONS[wid];
    const now = performance.now() / 1000;

    if (now - this.lastFireTime < def.fireRate) return;
    this.lastFireTime = now;

    // Trigger weapon-specific character animation
    this.player.triggerFireAnim(wid);

    // Aim direction based on camera crosshair
    const aimDir = this.cameraCtrl.getAimDirection(this.camera);
    // Align player body horizontally with camera aim when attacking
    this.player.yaw = Math.atan2(aimDir.x, aimDir.z);

    const muzzle = this.player.getMuzzleWorldPosition();

    if (wid === 'fists') {
      this.performPunch();
      return;
    }

    if (wid === 'pistol') {
      this.sfx.playPistolShot();
      this.effectsSystem.spawnMuzzleFlash(muzzle.x, muzzle.y, muzzle.z);
      this.fireBulletRay(muzzle, aimDir, def.damage, def.range);
    } else if (wid === 'ak47') {
      this.sfx.playAKShot();
      this.effectsSystem.spawnMuzzleFlash(muzzle.x, muzzle.y, muzzle.z);
      // Slight spread on automatic rifle
      const spreadX = (Math.random() - 0.5) * 0.055;
      const spreadY = (Math.random() - 0.5) * 0.055;
      const shotDir = new THREE.Vector3(aimDir.x + spreadX, aimDir.y + spreadY, aimDir.z).normalize();
      this.fireBulletRay(muzzle, shotDir, def.damage, def.range);
    } else if (wid === 'rpg') {
      this.sfx.playRpgLaunch();
      this.effectsSystem.spawnMuzzleFlash(muzzle.x, muzzle.y, muzzle.z);
      this.fireRpgRocket(muzzle, aimDir, def.damage);
    } else if (wid === 'grenade') {
      this.sfx.playGrenadeThrow();
      this.throwGrenade(muzzle, aimDir, def.damage);
    }

    // Gunfire in public attracts police attention
    this.wantedSystem.reportCrime('weapon_rampage', this.sfx, (msg) => this.hud.showToast(msg));
  }

  private fireBulletRay(
    muzzle: THREE.Vector3,
    dir: THREE.Vector3,
    damage: number,
    range: number
  ): void {
    let closestDist = range;
    let hitPedestrian: any = null;
    let hitVehicle: VehicleInstance | null = null;
    const tracerEnd = muzzle.clone().addScaledVector(dir, range);

    // Camera origin for ray matching the center crosshair precisely
    const camOrigin = this.camera.position;

    // Check hit pedestrians with ray from camera
    for (const p of this.pedestrianSystem.pedestrians) {
      if (p.dead) continue;
      const pedCenter = new THREE.Vector3(p.position.x, p.position.y + 1.05, p.position.z);
      const toP = pedCenter.clone().sub(camOrigin);
      const proj = toP.dot(dir);
      if (proj <= 1.0 || proj >= closestDist) continue;
      const perpDist = toP.clone().addScaledVector(dir, -proj).length();
      if (perpDist < p.radius + 0.45) { // generous hit envelope matching crosshair
        closestDist = proj;
        hitPedestrian = p;
        hitVehicle = null;
      }
    }

    // Check hit vehicles
    for (const v of this.vehicles) {
      if (v.wrecked) continue;
      const vehCenter = new THREE.Vector3(v.position.x, v.position.y + 0.8, v.position.z);
      const toV = vehCenter.clone().sub(camOrigin);
      const proj = toV.dot(dir);
      if (proj <= 1.5 || proj >= closestDist) continue;
      const perpDist = toV.clone().addScaledVector(dir, -proj).length();
      if (perpDist < v.config.radius + 0.6) {
        if (hitPedestrian === null || proj < closestDist) {
          closestDist = proj;
          hitVehicle = v;
          hitPedestrian = null;
        }
      }
    }

    if (closestDist < range) {
      tracerEnd.copy(camOrigin).addScaledVector(dir, closestDist);
    }
    this.effectsSystem.spawnBulletTracer(muzzle, tracerEnd);

    if (hitPedestrian) {
      const killed = this.pedestrianSystem.damagePedestrian(
        hitPedestrian,
        damage,
        dir.x,
        dir.z,
        damage >= 45 ? 9.5 : 5.5,
        this.effectsSystem
      );
      this.sfx.playPunchHit();
      if (killed) {
        const cashDrop = 35 + Math.floor(Math.random() * 45);
        this.cash += cashDrop;
        this.hud.setCash(this.cash);
        this.hud.showToast(`TARGET DOWN +₹ ${cashDrop}`, 2000);
      }
      this.wantedSystem.reportCrime('weapon_rampage', this.sfx, (msg) => this.hud.showToast(msg));
    } else if (hitVehicle) {
      this.damageVehicle(hitVehicle, damage);
      this.sfx.playCrashThud(0.8);
      if (hitVehicle.isPolice) {
        this.wantedSystem.reportCrime('ram_police', this.sfx, (msg) => this.hud.showToast(msg));
      }
    }
  }

  private fireRpgRocket(muzzle: THREE.Vector3, dir: THREE.Vector3, damage: number): void {
    let closestDist = 70;
    for (const v of this.vehicles) {
      if (v.wrecked) continue;
      const toV = new THREE.Vector3(
        v.position.x - muzzle.x,
        (v.position.y + 0.8) - muzzle.y,
        v.position.z - muzzle.z
      );
      const proj = toV.dot(dir);
      if (proj > 2 && proj < closestDist) {
        const perp = toV.clone().addScaledVector(dir, -proj).length();
        if (perp < v.config.radius + 0.8) {
          closestDist = proj;
        }
      }
    }

    const hitPoint = muzzle.clone().addScaledVector(dir, closestDist);
    this.effectsSystem.spawnBulletTracer(muzzle, hitPoint);
    this.effectsSystem.spawnExplosion(hitPoint.x, hitPoint.z);
    this.sfx.playExplosion();

    // Splash damage in blast radius
    for (const v of this.vehicles) {
      if (v.wrecked) continue;
      const d = Math.hypot(v.position.x - hitPoint.x, v.position.z - hitPoint.z);
      if (d < 10) {
        this.damageVehicle(v, Math.round(damage * (1 - d / 10)));
      }
    }

    for (const p of this.pedestrianSystem.pedestrians) {
      if (p.dead) continue;
      const d = Math.hypot(p.position.x - hitPoint.x, p.position.z - hitPoint.z);
      if (d < 10) {
        const nx = (p.position.x - hitPoint.x) / (d || 1);
        const nz = (p.position.z - hitPoint.z) / (d || 1);
        this.pedestrianSystem.damagePedestrian(p, 100, nx, nz, 14, this.effectsSystem);
      }
    }
  }

  private throwGrenade(muzzle: THREE.Vector3, dir: THREE.Vector3, damage: number): void {
    const targetX = muzzle.x + dir.x * 16;
    const targetZ = muzzle.z + dir.z * 16;

    setTimeout(() => {
      this.effectsSystem.spawnExplosion(targetX, targetZ);
      this.sfx.playExplosion();

      for (const v of this.vehicles) {
        if (v.wrecked) continue;
        const d = Math.hypot(v.position.x - targetX, v.position.z - targetZ);
        if (d < 8.5) {
          this.damageVehicle(v, Math.round(damage * (1 - d / 8.5)));
        }
      }

      for (const p of this.pedestrianSystem.pedestrians) {
        if (p.dead) continue;
        const d = Math.hypot(p.position.x - targetX, p.position.z - targetZ);
        if (d < 8.5) {
          const nx = (p.position.x - targetX) / (d || 1);
          const nz = (p.position.z - targetZ) / (d || 1);
          this.pedestrianSystem.damagePedestrian(p, 95, nx, nz, 12, this.effectsSystem);
        }
      }
    }, 900);
  }

  private performPunch(): void {
    const fx = Math.sin(this.player.yaw);
    const fz = Math.cos(this.player.yaw);
    let hitSomething = false;

    // Punch pedestrians in front cone
    for (const p of this.pedestrianSystem.pedestrians) {
      if (p.dead) continue;
      const dx = p.position.x - this.player.position.x;
      const dz = p.position.z - this.player.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 2.3 || dist < 0.01) continue;
      const dot = (dx * fx + dz * fz) / dist;
      if (dot > 0.1) {
        hitSomething = true;
        this.pedestrianSystem.damagePedestrian(
          p,
          WEAPONS.fists.damage,
          dx / dist,
          dz / dist,
          8.5,
          this.effectsSystem
        );
        const drop = 25 + Math.floor(Math.random() * 25);
        this.cash += drop;
        this.hud.setCash(this.cash);
        this.hud.showToast(`+₹ ${drop}`, 1500);
        this.wantedSystem.reportCrime('hit_pedestrian', this.sfx, (msg) =>
          this.hud.showToast(msg)
        );
        break;
      }
    }

    // Punch nearby vehicles
    if (!hitSomething) {
      for (const v of this.vehicles) {
        if (v.wrecked) continue;
        const dx = v.position.x - this.player.position.x;
        const dz = v.position.z - this.player.position.z;
        const dist = Math.hypot(dx, dz);
        if (dist > v.config.radius + 1.4 || dist < 0.01) continue;
        const dot = (dx * fx + dz * fz) / dist;
        if (dot > 0.1) {
          hitSomething = true;
          this.damageVehicle(v, WEAPONS.fists.damage);
          if (v.isPolice) {
            this.wantedSystem.reportCrime('ram_police', this.sfx, (msg) =>
              this.hud.showToast(msg)
            );
          }
          break;
        }
      }
    }

    if (hitSomething) {
      this.sfx.playPunchHit();
    }
  }

  private damageVehicle(v: VehicleInstance, amount: number): void {
    if (v.wrecked || amount <= 0) return;
    v.hp = Math.max(0, v.hp - amount);
    if (v.hp <= 0) {
      this.explodeVehicle(v);
    }
  }

  private explodeVehicle(v: VehicleInstance): void {
    if (v.wrecked) return;
    if (v.isAI) {
      this.trafficSystem.releaseVehicle(v.id);
    }
    v.wrecked = true;
    v.speed = 0;
    v.isAI = false;
    v.wreckTimer = 0;
    applyWreckedLook(v);
    this.effectsSystem.spawnExplosion(v.position.x, v.position.z);
    this.sfx.playExplosion();

    // If player is driving this exploding vehicle, eject and deal blast damage
    if (v.occupied) {
      v.occupied = false;
      this.activeVehicle = null;
      this.sfx.stopHorn();
      this.missionSystem.cancelMission();

      const sideX = Math.cos(v.yaw);
      const sideZ = -Math.sin(v.yaw);
      const resolved = resolveCircleVsWorld(
        v.position.x + sideX * 2.4,
        v.position.z + sideZ * 2.4,
        this.player.radius,
        this.city.colliders,
        this.city.worldBounds
      );
      this.player.position.set(resolved.x, 0, resolved.z);
      this.player.setVisible(true);
      this.hud.showToast('VEHICLE EXPLODED! (-45 HP)', 3000);
      this.applyDamage(45);
    }

    // Blast radius knocks back pedestrians & damages nearby vehicles
    for (const p of this.pedestrianSystem.pedestrians) {
      const dx = p.position.x - v.position.x;
      const dz = p.position.z - v.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 9 && dist > 0.01) {
        const push = (1 - dist / 9) * 14;
        p.knockVelX = (dx / dist) * push;
        p.knockVelZ = (dz / dist) * push;
        p.stunTimer = 1.6;
      }
    }

    for (const other of this.vehicles) {
      if (other.id === v.id || other.wrecked) continue;
      const dist = Math.hypot(other.position.x - v.position.x, other.position.z - v.position.z);
      if (dist < 8.5) {
        this.damageVehicle(other, 45);
      }
    }

    // Explosion attracts police attention if near player
    const distToPlayer = Math.hypot(
      this.player.position.x - v.position.x,
      this.player.position.z - v.position.z
    );
    if (distToPlayer < 22) {
      this.wantedSystem.reportCrime('hit_pedestrian', this.sfx, (msg) =>
        this.hud.showToast(msg)
      );
    }
  }

  private findNearestVehicle(maxDist: number): VehicleInstance | null {
    let best: VehicleInstance | null = null;
    let bestDistSq = maxDist * maxDist;

    for (const v of this.vehicles) {
      if (v.wrecked) continue;
      const dx = v.position.x - this.player.position.x;
      const dz = v.position.z - this.player.position.z;
      const distSq = dx * dx + dz * dz;
      if (distSq < bestDistSq) {
        bestDistSq = distSq;
        best = v;
      }
    }
    return best;
  }

  private toggleVehicleEntry(): void {
    // Block re-entry while snatch animation is running
    if (this._snatchActive) return;

    if (this.activeVehicle) {
      // Exit vehicle to left side (fallback to right side if blocked)
      const v = this.activeVehicle;
      v.occupied = false;
      this.sfx.stopHorn();
      this.sfx.playDoorClick();

      const sideX = Math.cos(v.yaw);
      const sideZ = -Math.sin(v.yaw);
      const exitX = v.position.x + sideX * Math.abs(v.config.exitOffsetX);
      const exitZ = v.position.z + sideZ * Math.abs(v.config.exitOffsetX);

      const resolved = resolveCircleVsWorld(
        exitX,
        exitZ,
        this.player.radius,
        this.city.colliders,
        this.city.worldBounds
      );

      this.player.position.set(resolved.x, 0, resolved.z);
      this.player.yaw = v.yaw;
      this.player.verticalVel = 0;
      this.player.isGrounded = true;
      this.player.setVisible(true);
      // Reset riding pose back to default
      (this.player as any).torso.rotation.x = 0;
      (this.player as any).leftArm.rotation.x = 0;
      (this.player as any).rightArm.rotation.x = 0;
      (this.player as any).leftLeg.rotation.x = 0;
      (this.player as any).rightLeg.rotation.x = 0;
      this.activeVehicle = null;
      this.hud.setCrosshairVisible(true);
      this.hud.setWeaponCardVisible(true);
      return;
    }

    const nearest = this.findNearestVehicle(4.2);
    if (!nearest) return;

    if (nearest.isAI) {
      this.trafficSystem.releaseVehicle(nearest.id);
      this.wantedSystem.reportCrime('carjacking', this.sfx, (msg) => this.hud.showToast(msg));
    }

    // === CINEMATIC SCOOTER SNATCH ANIMATION ===
    // Only trigger if NPC rider is visible (scooter is ridden by an AI, not parked empty)
    if (nearest.isScooter && nearest.npcRiderMesh && nearest.npcRiderMesh.visible) {
      this._startScooterSnatchAnim(nearest);
      return;
    }

    this.activeVehicle = nearest;
    nearest.occupied = true;
    // For scooters: keep player visible (they sit on it); hide for other vehicles
    if (!nearest.isScooter) {
      this.player.setVisible(false);
    }
    this.hud.setCrosshairVisible(false);
    this.hud.setWeaponCardVisible(false);
    this.sfx.playDoorClick();
  }

  /**
   * Cinematic 4-phase scooter snatch animation:
   *  Phase 0 (0.00–0.30s): Player walks/lunges toward scooter
   *  Phase 1 (0.30–0.65s): Player grabs NPC — NPC reacts (lurch forward)
   *  Phase 2 (0.65–1.20s): NPC gets flung sideways with tumble + bounce
   *  Phase 3 (1.20–1.60s): Player swings leg over & settles onto seat
   */
  private _snatchAnimTimer = 0;
  private _snatchVehicle: any = null;
  private _snatchActive = false;

  private _startScooterSnatchAnim(v: any): void {
    this._snatchVehicle = v;
    this._snatchAnimTimer = 0;
    this._snatchActive = true;

    const npc = v.npcRiderMesh as THREE.Group;
    npc.visible = true;

    // Keep player visible for the approach/grab phases
    this.player.setVisible(true);

    this.hud.showToast('🛵  SCOOTER SNATCHED!', 2200);
    this.sfx.playDoorClick();
  }

  private _updateSnatchAnim(dt: number): void {
    if (!this._snatchActive || !this._snatchVehicle) return;

    this._snatchAnimTimer += dt;
    const t = this._snatchAnimTimer;
    const v = this._snatchVehicle;
    const npc = v.npcRiderMesh as THREE.Group;

    // Scooter world position
    const sx = v.position.x;
    const sz = v.position.z;
    const sy = v.yaw;

    // Side vector (left of scooter)
    const sideX = Math.cos(sy);
    const sideZ = -Math.sin(sy);
    // Forward vector of scooter
    const fwdX = Math.sin(sy);
    const fwdZ = Math.cos(sy);

    // ── Phase 0 (0–0.30s): Player lunges toward scooter ──────────────
    if (t < 0.30) {
      const p = t / 0.30; // 0→1
      // Player walks from current pos toward the scooter side
      const targetX = sx + sideX * 0.6;
      const targetZ = sz + sideZ * 0.6;
      this.player.position.x += (targetX - this.player.position.x) * Math.min(1, dt * 14);
      this.player.position.z += (targetZ - this.player.position.z) * Math.min(1, dt * 14);
      // Player faces scooter
      const angleToScooter = Math.atan2(sx - this.player.position.x, sz - this.player.position.z);
      this.player.yaw += (angleToScooter - this.player.yaw) * Math.min(1, dt * 16);
      // Arm reach animation — right arm reaches forward
      (this.player as any).rightArm.rotation.x = -1.2 * p;
      (this.player as any).leftArm.rotation.x = -0.6 * p;
      // NPC stays on scooter, starts to notice — head lurch
      npc.rotation.y = Math.sin(p * Math.PI * 3) * 0.08;
    }

    // ── Phase 1 (0.30–0.65s): Player grabs — NPC struggles ──────────
    else if (t < 0.65) {
      const p = (t - 0.30) / 0.35; // 0→1
      // Player is at the scooter, arms fully extended grabbing
      (this.player as any).rightArm.rotation.x = -1.4 - Math.sin(p * Math.PI) * 0.3;
      (this.player as any).leftArm.rotation.x = -0.8;
      (this.player as any).torso.rotation.y = p * 0.35; // twist toward NPC
      // NPC struggles — rocks back and forth
      npc.rotation.z = Math.sin(p * Math.PI * 4) * 0.18;
      npc.rotation.x = Math.sin(p * Math.PI * 2) * 0.12;
      // NPC leans toward being pushed off
      npc.position.set(sideX * p * 0.4, 0, 0);
    }

    // ── Phase 2 (0.65–1.20s): NPC flung — tumbles through air ───────
    else if (t < 1.20) {
      const p = (t - 0.65) / 0.55; // 0→1
      const eased = p * p; // ease-in (accelerates away)

      // NPC flies sideways + slight forward, with gravity arc
      const flyX = sideX * (1.2 + eased * 3.5) + fwdX * eased * 0.8;
      const flyZ = sideZ * (1.2 + eased * 3.5) + fwdZ * eased * 0.8;
      const flyY = Math.max(0, Math.sin(p * Math.PI) * 2.0 - eased * 0.5); // parabolic arc

      npc.position.set(flyX, flyY, flyZ);
      // Full tumble — spins on all axes
      npc.rotation.z = sideX * p * Math.PI * 2.5;
      npc.rotation.x = p * Math.PI * 1.8;
      npc.rotation.y = p * Math.PI * 1.2;

      // Player swings leg over at start of phase 2
      if (p < 0.4) {
        const legP = p / 0.4;
        (this.player as any).leftLeg.rotation.z = legP * 1.1; // leg swings over
        (this.player as any).torso.rotation.y *= 1 - dt * 8;
        this.player.position.x += (sx - this.player.position.x) * Math.min(1, dt * 10);
        this.player.position.z += (sz - this.player.position.z) * Math.min(1, dt * 10);
      } else {
        // Player is now ON the scooter visually
        this.player.setVisible(false);
      }

      // NPC hits ground with bounce at ~p=0.85
      if (p > 0.82 && p < 0.95) {
        npc.position.y = Math.abs(Math.sin((p - 0.82) / 0.13 * Math.PI)) * 0.5;
      } else if (p >= 0.95) {
        npc.position.y = 0; // resting on ground
        npc.rotation.x = Math.PI / 2; // lying flat
      }
    }

    // ── Phase 3 (1.20–1.60s): NPC slides to stop, player on scooter ─
    else if (t < 1.60) {
      const p = (t - 1.20) / 0.40; // 0→1
      // NPC slides to stop (friction)
      const slideX = sideX * (4.7 + p * 1.2) + fwdX * 0.8;
      const slideZ = sideZ * (4.7 + p * 1.2) + fwdZ * 0.8;
      npc.position.set(slideX, 0, slideZ);
      npc.rotation.z = sideX * Math.PI * 2.5;
      npc.rotation.x = Math.PI / 2;
      this.player.setVisible(false);
    }

    // ── DONE (t >= 1.60s) ────────────────────────────────────────────
    else {
      // Hide NPC, fully mount player on scooter
      npc.visible = false;
      npc.position.set(0, 0, 0);
      npc.rotation.set(0, 0, 0);

      // Reset player limbs to riding pose (tick loop will position them on seat)
      (this.player as any).rightArm.rotation.x = -0.9;
      (this.player as any).leftArm.rotation.x = -0.9;
      (this.player as any).leftLeg.rotation.x = 0.55;
      (this.player as any).rightLeg.rotation.x = 0.55;
      (this.player as any).leftLeg.rotation.z = 0;
      (this.player as any).torso.rotation.y = 0;
      (this.player as any).torso.rotation.x = -0.15;

      // Keep player visible — they sit on the scooter
      this.player.setVisible(true);
      v.occupied = true;
      this.activeVehicle = v;
      this.hud.setCrosshairVisible(false);
      this.hud.setWeaponCardVisible(false);

      // Unfreeze input (snatch done)
      this._snatchActive = false;
      this._snatchVehicle = null;
    }
  }

  private updatePlayer(dt: number): void {
    // Run snatch animation while active; block normal movement
    if (this._snatchActive) {
      this._updateSnatchAnim(dt);
      return;
    }

    const basis = this.cameraCtrl.getPlanarBasis();
    let moveX = 0;
    let moveZ = 0;

    if (this.input.forward) {
      moveX += basis.forwardX;
      moveZ += basis.forwardZ;
    }
    if (this.input.backward) {
      moveX -= basis.forwardX;
      moveZ -= basis.forwardZ;
    }
    if (this.input.right) {
      moveX += basis.rightX;
      moveZ += basis.rightZ;
    }
    if (this.input.left) {
      moveX -= basis.rightX;
      moveZ -= basis.rightZ;
    }

    const len = Math.hypot(moveX, moveZ);
    let currentSpeed = 0;
    if (len > 0.001) {
      moveX /= len;
      moveZ /= len;
      const walkSpeed = this.input.sprint ? 9.5 : 5.4;
      currentSpeed = walkSpeed;

      this.player.position.x += moveX * walkSpeed * dt;
      this.player.position.z += moveZ * walkSpeed * dt;

      const targetYaw = Math.atan2(moveX, moveZ);
      this.player.yaw = lerpAngle(this.player.yaw, targetYaw, Math.min(1, dt * 14));
    }

    // Jump & gravity
    if (this.input.action && this.player.isGrounded) {
      this.player.verticalVel = 7.6;
      this.player.isGrounded = false;
    }
    if (!this.player.isGrounded) {
      this.player.verticalVel -= 22 * dt;
      this.player.position.y += this.player.verticalVel * dt;
      if (this.player.position.y <= 0) {
        this.player.position.y = 0;
        this.player.verticalVel = 0;
        this.player.isGrounded = true;
      }
    }

    // Collide against buildings, seawall, and parked vehicles
    const worldRes = resolveCircleVsWorld(
      this.player.position.x,
      this.player.position.z,
      this.player.radius,
      this.city.colliders,
      this.city.worldBounds
    );
    const vehRes = resolvePlayerVsVehicles(
      worldRes.x,
      worldRes.z,
      this.player.radius,
      this.vehicles
    );
    this.player.position.x = vehRes.x;
    this.player.position.z = vehRes.z;

    this.player.updateAnimation(currentSpeed, dt);
  }

  private updateVehicles(dt: number): void {
    this.smokeTimer += dt;
    const emitSmoke = this.smokeTimer >= 0.12;
    if (emitSmoke) this.smokeTimer = 0;

    for (let idx = this.vehicles.length - 1; idx >= 0; idx--) {
      const v = this.vehicles[idx];
      const cfg = v.config;

      if (v.wrecked) {
        v.speed = 0;
        v.wreckTimer += dt;
        if (emitSmoke && v.wreckTimer < 8) {
          this.effectsSystem.spawnSmoke(v.position.x, 1.1, v.position.z, false);
        }
        // Clean up wrecked non-police AI vehicles after 14s
        if (v.wreckTimer > 14 && !v.isPolice && v.id.startsWith('ai-')) {
          this.scene.remove(v.mesh);
          this.vehicles.splice(idx, 1);
        }
        continue;
      }

      if (v.occupied) {
        const throttle = (this.input.forward ? 1 : 0) - (this.input.backward ? 1 : 0);
        const steerInput = (this.input.left ? 1 : 0) - (this.input.right ? 1 : 0);

        if (this.input.action) {
          // Handbrake
          const brake = cfg.brakeDecel * 1.35 * dt;
          if (Math.abs(v.speed) <= brake) v.speed = 0;
          else v.speed -= Math.sign(v.speed) * brake;
        } else if (throttle > 0) {
          if (v.speed < 0) v.speed += cfg.brakeDecel * dt;
          else v.speed = Math.min(cfg.maxSpeed, v.speed + cfg.accel * dt);
        } else if (throttle < 0) {
          if (v.speed > 0.5) v.speed -= cfg.brakeDecel * dt;
          else v.speed = Math.max(-cfg.reverseSpeed, v.speed - cfg.accel * 0.65 * dt);
        } else {
          // Coasting drag
          const drag = cfg.drag * dt;
          if (Math.abs(v.speed) <= drag) v.speed = 0;
          else v.speed -= Math.sign(v.speed) * drag;
        }

        // Smooth front-wheel steering angle
        const targetSteer = steerInput * 0.45;
        v.steerAngle += (targetSteer - v.steerAngle) * Math.min(1, dt * 10);

        // Turn vehicle proportional to speed
        if (Math.abs(v.speed) > 0.25 && Math.abs(steerInput) > 0) {
          const speedFactor = Math.min(1, Math.abs(v.speed) / 6);
          const dirSign = v.speed >= 0 ? 1 : -1;
          const handbrakeBoost = this.input.action ? 1.3 : 1.0;
          v.yaw += steerInput * cfg.turnSpeed * speedFactor * dirSign * handbrakeBoost * dt;
        }

        // Horn
        if (this.input.horn) {
          this.sfx.startHorn(cfg.hornFreqs);
        } else {
          this.sfx.stopHorn();
        }
      } else if (!v.isAI) {
        // Parked unoccupied vehicles coast to rest
        const drag = cfg.drag * 1.6 * dt;
        if (Math.abs(v.speed) <= drag) v.speed = 0;
        else v.speed -= Math.sign(v.speed) * drag;
        v.steerAngle *= 1 - Math.min(1, dt * 8);
      }

      // Integrate velocity along vehicle heading (+Z local)
      if (Math.abs(v.speed) > 0.001) {
        const fx = Math.sin(v.yaw);
        const fz = Math.cos(v.yaw);
        v.position.x += fx * v.speed * dt;
        v.position.z += fz * v.speed * dt;

        const res = resolveCircleVsWorld(
          v.position.x,
          v.position.z,
          cfg.radius * 0.82,
          this.city.colliders,
          this.city.worldBounds
        );
        v.position.x = res.x;
        v.position.z = res.z;
        if (res.hit) {
          const speedAbs = Math.abs(v.speed);
          if (speedAbs > 9) {
            this.damageVehicle(v, Math.round((speedAbs - 8) * 3.0));
            if (v.occupied) {
              this.sfx.playCrashThud(speedAbs / 14);
              if (speedAbs > 12) {
                this.applyDamage(Math.round((speedAbs - 10) * 1.1));
              }
            }
          }
          v.speed *= 0.45;
        }
      }

      if (emitSmoke) {
        const hpRatio = v.hp / v.maxHp;
        if (hpRatio < 0.45) {
          const hx = v.position.x + Math.sin(v.yaw) * (cfg.halfLength * 0.55);
          const hz = v.position.z + Math.cos(v.yaw) * (cfg.halfLength * 0.55);
          this.effectsSystem.spawnSmoke(hx, 1.05, hz, hpRatio < 0.22);
        }
      }

      // Wheel visuals
      for (const pivot of v.frontSteerPivots) {
        pivot.rotation.y = v.steerAngle;
      }
      const wheelSpin = v.speed * dt * 2.4;
      for (const w of v.wheels) {
        w.rotation.x += wheelSpin;
      }

      // Scooter throw animation tick
      if ((v as any)._throwAnim && !(v as any)._throwDone) {
        const done = (v as any)._throwAnim(dt);
        if (done) {
          delete (v as any)._throwAnim;
        }
      }

      v.mesh.position.copy(v.position);
      v.mesh.rotation.y = v.yaw;

      // Scooter lean when turning — tilt on Z axis (local roll)
      if (v.isScooter) {
        // Lean proportional to steer angle and speed
        const leanAmount = -v.steerAngle * Math.min(1, Math.abs(v.speed) / 8) * 0.55;
        // Smooth the lean
        v.mesh.rotation.z = v.mesh.rotation.z + (leanAmount - v.mesh.rotation.z) * 0.18;
      }
    }

    const colEvents = resolveVehicleCollisions(this.vehicles);
    for (const evt of colEvents) {
      if (evt.impact > 9.5) {
        const dmg = Math.round((evt.impact - 8.5) * 2.2);
        this.damageVehicle(evt.a, dmg);
        this.damageVehicle(evt.b, dmg);
      }

      const isPlayerA = evt.a.occupied;
      const isPlayerB = evt.b.occupied;
      if (isPlayerA || isPlayerB) {
        if (evt.impact > 8) {
          this.sfx.playCrashThud(evt.impact / 15);
        }
        const other = isPlayerA ? evt.b : evt.a;
        if (other.isPolice && evt.impact > 7) {
          this.wantedSystem.reportCrime('ram_police', this.sfx, (msg) => this.hud.showToast(msg));
        } else if (!other.isPolice && evt.impact > 14) {
          this.wantedSystem.reportCrime('hit_vehicle', this.sfx, (msg) => this.hud.showToast(msg));
        }
      }
    }

    // Re-sync meshes after bumper resolution
    for (const v of this.vehicles) {
      v.mesh.position.copy(v.position);
    }
  }

  private updateHUD(focusX: number, focusZ: number, focusYaw: number): void {
    this.hud.updateDistrict(focusX, focusZ, this.city.districts);
    this.hud.setSpeedometer(this.activeVehicle);
    this.hud.setMission(this.missionSystem.getHudInfo(this.activeVehicle));
    this.hud.setWantedStars(this.wantedSystem.wantedStars, this.wantedSystem.isEvading);

    if (this.activeVehicle) {
      if (this.activeVehicle.hp / this.activeVehicle.maxHp < 0.22) {
        this.hud.setPrompt('ENGINE ON FIRE! Press [E] to bail out!');
      } else {
        this.hud.setPrompt(
          `Driving ${this.activeVehicle.config.label} • Press [E] to exit • [H] Horn`
        );
      }
    } else {
      const nearbyStall = this.findNearestStall(3.0);
      const nearbyVeh = this.findNearestVehicle(4.2);
      if (nearbyStall) {
        this.hud.setPrompt(
          `Press [B] for ${nearbyStall.name} (₹ ${nearbyStall.cost} • +${nearbyStall.healAmount} HP)`
        );
      } else if (nearbyVeh) {
        this.hud.setPrompt(`Press [E] or [F] to enter ${nearbyVeh.config.label}`);
      } else {
        this.hud.setPrompt(null);
      }
    }

    this.hud.drawMinimap(
      focusX,
      focusZ,
      focusYaw,
      this.city.roads,
      this.city.colliders,
      this.vehicles,
      this.stalls,
      this.missionSystem.getTargetForMinimap()
    );
  }

  private tick = (now: number): void => {
    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
    this.lastTime = now;

    this.trafficLights.update(dt);

    if (!this.activeVehicle) {
      this.updatePlayer(dt);
      // Auto-fire while mouse button is held down (e.g. for automatic weapons like AK-47)
      if (this.isMouseDown && !this.hud.isWeaponWheelOpen()) {
        const wid = this.player.equippedWeapon;
        if (WEAPONS[wid].automatic) {
          this.triggerAttack();
        }
      }
    }
    this.trafficSystem.update(
      dt,
      this.vehicles,
      this.trafficLights,
      this.player.position,
      !this.activeVehicle
    );
    this.updateVehicles(dt);
    this.effectsSystem.update(dt);
    this.shipSystem.update(dt);
    this.pedestrianSystem.update(
      dt,
      this.vehicles,
      this.city.colliders,
      this.city.worldBounds,
      this.effectsSystem,
      () => {
        this.wantedSystem.reportCrime('hit_pedestrian', this.sfx, (msg) => this.hud.showToast(msg));
      }
    );
    this.missionSystem.update(
      dt,
      now,
      this.activeVehicle,
      this.sfx,
      (amount, label) => {
        this.cash += amount;
        this.hud.setCash(this.cash);
        this.hud.showToast(label, 3000);
      },
      (msg) => this.hud.showToast(msg, 2600)
    );
    // Keep player synced to active vehicle so minimap & exit stay accurate
    if (this.activeVehicle) {
      this.player.position.copy(this.activeVehicle.position);
      this.player.yaw = this.activeVehicle.yaw;

      // For scooters: show player sitting on the seat
      if (this.activeVehicle.isScooter) {
        // Position player mesh on top of scooter seat (slight forward offset, raised)
        const seatOffsetFwd = 0.0;
        const seatOffsetY = 0.95;
        const fwdX = Math.sin(this.activeVehicle.yaw) * seatOffsetFwd;
        const fwdZ = Math.cos(this.activeVehicle.yaw) * seatOffsetFwd;
        this.player.mesh.position.set(
          this.activeVehicle.position.x + fwdX,
          this.activeVehicle.position.y + seatOffsetY,
          this.activeVehicle.position.z + fwdZ
        );
        this.player.mesh.rotation.y = this.activeVehicle.yaw;
        // Riding pose: crouch legs, hands forward
        (this.player as any).torso.rotation.x = -0.15;
        (this.player as any).leftArm.rotation.x = -0.9;
        (this.player as any).rightArm.rotation.x = -0.9;
        (this.player as any).leftLeg.rotation.x = 0.55;
        (this.player as any).rightLeg.rotation.x = 0.55;
        this.player.setVisible(true);
      }
    }

    const focusPos = this.activeVehicle ? this.activeVehicle.position : this.player.position;
    const focusYaw = this.activeVehicle ? this.activeVehicle.yaw : this.player.yaw;
    const vehSpeed = this.activeVehicle ? this.activeVehicle.speed : 0;

    this.wantedSystem.update(
      dt,
      this.scene,
      this.vehicles,
      this.city.colliders,
      this.city.worldBounds,
      focusPos,
      this.activeVehicle,
      this.sfx,
      () => this.onBusted(),
      () => {
        this.hud.setWantedStars(0);
        this.hud.showToast('EVADED! Police lost your trail.', 3200);
      }
    );

    // Pulse food stall heal rings
    const stallPulse = 1 + Math.sin(now * 0.005) * 0.08;
    for (const stall of this.stalls) {
      stall.ringMesh.scale.set(stallPulse, stallPulse, 1);
    }

    // 5-min Day / 5-min Night, Clouds, Starfield & Aircraft Flyovers
    const { timeString, isNight, bloomStrength } = this.skySystem.update(
      dt,
      this.scene,
      this.sunLight,
      this.hemiLight,
      this.city.streetlightBulbs,
      this.city.streetGroundLightPools,
      this.city.buildingMaterials,
      focusPos,
      this.sfx
    );
    this.bloomPass.strength = bloomStrength;
    this.hud.setTimeString(timeString);
    this.sunLight.target.position.set(focusPos.x, 0, focusPos.z);

    // Update vehicle headlights & taillights based on night/day cycle
    updateVehicleNightLights(this.vehicles, this.activeVehicle, isNight);

    // Rare Indie street dogs
    const movingVehicles = this.vehicles.map((v) => ({
      x: v.position.x,
      z: v.position.z,
      speed: v.speed,
    }));
    this.dogSystem.update(dt, now, focusPos, movingVehicles, this.sfx);

    this.cameraCtrl.update(
      this.camera,
      focusPos,
      focusYaw,
      Boolean(this.activeVehicle),
      vehSpeed,
      dt
    );

    // Dynamic Arabian Sea wave shimmer & normal-map ripple motion
    this.city.waterMesh.position.y = -0.48 + Math.sin(now * 0.0015) * 0.06;
    this.city.waterNormalMap.offset.x = (this.city.waterNormalMap.offset.x + dt * 0.025) % 1;
    this.city.waterNormalMap.offset.y = (this.city.waterNormalMap.offset.y + dt * 0.018) % 1;

    this.updateHUD(focusPos.x, focusPos.z, focusYaw);

    // Render full interactive map overlay when opened
    if (this.fullMapModal.visible) {
      this.fullMapModal.render(
        focusPos.x,
        focusPos.z,
        focusYaw,
        this.city.districts,
        this.city.roads,
        this.city.colliders,
        this.vehicles,
        this.stalls,
        this.city.vendorStalls,
        this.dogSystem.dogs,
        this.missionSystem.getTargetForMinimap()
      );
    }

    this.composer.render(dt);

    this.animFrameId = requestAnimationFrame(this.tick);
  };

  public start(): void {
    this.lastTime = performance.now();
    this.animFrameId = requestAnimationFrame(this.tick);
  }

  public dispose(): void {
    cancelAnimationFrame(this.animFrameId);
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    this.sfx.stopHorn();
    this.wantedSystem.dispose(this.scene, this.vehicles, this.sfx);
    this.composer.dispose();
    this.envRenderTarget.dispose();
    this.renderer.dispose();
  }
}
