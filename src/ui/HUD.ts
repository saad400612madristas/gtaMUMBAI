import { WEAPONS, WEAPON_ORDER } from '../entities/Weapons';
import type { MissionHudInfo } from '../systems/MissionSystem';
import type { ColliderBox, DistrictZone, RoadRect, VehicleInstance, WeaponId } from '../types';
import type { FoodStall } from '../world/Stalls';

export class HUD {
  private districtEl: HTMLElement;
  private cashEl: HTMLElement;
  private timeEl: HTMLElement;
  private hpBarEl: HTMLElement;
  private promptEl: HTMLElement;
  private missionEl: HTMLElement;
  private missionTitleEl: HTMLElement;
  private missionSubEl: HTMLElement;
  private toastEl: HTMLElement;
  private toastTimeoutId: number | null = null;
  private speedoWrapEl: HTMLElement;
  private speedoVehicleEl: HTMLElement;
  private speedoValueEl: HTMLElement;
  private speedoHpFillEl: HTMLElement;
  private starsEls: NodeListOf<Element>;
  private controlsListEl: HTMLElement;
  private toggleControlsBtn: HTMLButtonElement;
  private minimapCtx: CanvasRenderingContext2D;
  private crosshairEl: HTMLElement;
  private weaponCardEl: HTMLElement;
  private weaponKeyEl: HTMLElement;
  private weaponNameEl: HTMLElement;
  private weaponWheelEl: HTMLElement;
  private wheelSlotsEl: HTMLElement;
  private bustedPopupEl: HTMLElement;
  private bustedSubEl: HTMLElement;
  private bustedTimeoutId: number | null = null;
  private onOpenMapCb?: () => void;

  constructor(onSelectWeapon?: (id: WeaponId) => void, onOpenMap?: () => void) {
    this.districtEl = document.getElementById('hud-district')!;
    this.cashEl = document.getElementById('hud-cash')!;
    this.timeEl = document.getElementById('hud-time')!;
    this.hpBarEl = document.getElementById('hud-hp-bar')!;
    this.promptEl = document.getElementById('hud-prompt')!;
    this.missionEl = document.getElementById('hud-mission')!;
    this.missionTitleEl = document.getElementById('mission-title')!;
    this.missionSubEl = document.getElementById('mission-sub')!;
    this.toastEl = document.getElementById('hud-toast')!;
    this.speedoWrapEl = document.getElementById('hud-speedo')!;
    this.speedoVehicleEl = document.getElementById('speedo-vehicle')!;
    this.speedoValueEl = document.getElementById('speedo-value')!;
    this.speedoHpFillEl = document.getElementById('speedo-hp-fill')!;
    this.starsEls = document.querySelectorAll('#hud-stars .star');
    this.controlsListEl = document.getElementById('controls-list')!;
    this.toggleControlsBtn = document.getElementById('toggle-controls-btn') as HTMLButtonElement;
    this.crosshairEl = document.getElementById('hud-crosshair')!;
    this.weaponCardEl = document.getElementById('hud-weapon')!;
    this.weaponKeyEl = document.getElementById('hud-weapon-key')!;
    this.weaponNameEl = document.getElementById('hud-weapon-name')!;
    this.weaponWheelEl = document.getElementById('weapon-wheel')!;
    this.wheelSlotsEl = document.getElementById('wheel-slots')!;
    this.bustedPopupEl = document.getElementById('busted-popup')!;
    this.bustedSubEl = document.getElementById('busted-sub')!;
    this.onOpenMapCb = onOpenMap;

    const minimapCanvas = document.getElementById('minimap-canvas') as HTMLCanvasElement;
    this.minimapCtx = minimapCanvas.getContext('2d')!;

    const minimapWrap = document.getElementById('minimap-wrap');
    if (minimapWrap) {
      minimapWrap.addEventListener('click', (e) => {
        e.stopPropagation();
        if (this.onOpenMapCb) this.onOpenMapCb();
      });
    }

    this.toggleControlsBtn.addEventListener('click', () => this.toggleControls());
    this.buildWeaponWheelSlots(onSelectWeapon);
  }

  public setTimeString(text: string): void {
    if (this.timeEl) {
      this.timeEl.textContent = text;
    }
  }

  private buildWeaponWheelSlots(onSelect?: (id: WeaponId) => void): void {
    this.wheelSlotsEl.innerHTML = '';
    for (const wid of WEAPON_ORDER) {
      const w = WEAPONS[wid];
      const slot = document.createElement('div');
      slot.className = 'wheel-slot';
      slot.dataset.wid = wid;
      slot.innerHTML = `<span class="slot-num">[${w.keyNum}]</span><span class="slot-name">${w.shortName}</span>`;
      slot.addEventListener('click', () => {
        if (onSelect) onSelect(wid);
      });
      this.wheelSlotsEl.appendChild(slot);
    }
  }

  public setWeapon(id: WeaponId): void {
    const w = WEAPONS[id];
    this.weaponKeyEl.textContent = `[${w.keyNum}]`;
    this.weaponNameEl.textContent = w.name;
    const slots = this.wheelSlotsEl.querySelectorAll('.wheel-slot');
    slots.forEach((s) => {
      s.classList.toggle('active', (s as HTMLElement).dataset.wid === id);
    });
  }

  public setCrosshairVisible(visible: boolean): void {
    this.crosshairEl.classList.toggle('hidden', !visible);
  }

  public setWeaponCardVisible(visible: boolean): void {
    this.weaponCardEl.classList.toggle('hidden', !visible);
  }

  public showWeaponWheel(show: boolean): void {
    this.weaponWheelEl.classList.toggle('hidden', !show);
  }

  public isWeaponWheelOpen(): boolean {
    return !this.weaponWheelEl.classList.contains('hidden');
  }

  public showBustedScreen(fine: number, durationMs = 3800): void {
    this.bustedSubEl.textContent = `ARRESTED BY MUMBAI POLICE • FINED ₹ ${fine}`;
    this.bustedPopupEl.classList.remove('hidden');

    if (this.bustedTimeoutId !== null) {
      window.clearTimeout(this.bustedTimeoutId);
    }
    this.bustedTimeoutId = window.setTimeout(() => {
      this.bustedPopupEl.classList.add('hidden');
      this.bustedTimeoutId = null;
    }, durationMs);
  }

  public toggleControls(): void {
    const collapsed = this.controlsListEl.classList.toggle('collapsed');
    this.toggleControlsBtn.textContent = collapsed ? 'Show [C]' : 'Hide [C]';
  }

  public setCash(amount: number): void {
    this.cashEl.textContent = `₹ ${amount.toLocaleString('en-IN')}`;
  }

  public setHealth(hp: number): void {
    const clamped = Math.max(0, Math.min(100, hp));
    this.hpBarEl.style.width = `${clamped}%`;
  }

  public setWantedStars(count: number, isEvading = false): void {
    const flashOff = isEvading && Math.floor(Date.now() / 250) % 2 === 0;
    this.starsEls.forEach((el, idx) => {
      const active = idx < count;
      el.classList.toggle('active', active && !flashOff);
    });
  }

  public setPrompt(text: string | null): void {
    if (!text) {
      this.promptEl.classList.add('hidden');
      this.promptEl.textContent = '';
    } else {
      this.promptEl.classList.remove('hidden');
      this.promptEl.textContent = text;
    }
  }

  public setMission(info: MissionHudInfo | null): void {
    if (!info) {
      this.missionEl.classList.add('hidden');
      return;
    }
    this.missionEl.classList.remove('hidden', 'accent-cyan', 'accent-green', 'accent-amber');
    this.missionEl.classList.add(`accent-${info.accent}`);
    this.missionTitleEl.textContent = info.title;
    this.missionSubEl.textContent = info.subtitle;
  }

  public showToast(text: string, durationMs = 2600): void {
    this.toastEl.textContent = text;
    this.toastEl.classList.remove('hidden');
    if (this.toastTimeoutId !== null) {
      window.clearTimeout(this.toastTimeoutId);
    }
    this.toastTimeoutId = window.setTimeout(() => {
      this.toastEl.classList.add('hidden');
      this.toastTimeoutId = null;
    }, durationMs);
  }

  public setSpeedometer(activeVehicle: VehicleInstance | null): void {
    if (!activeVehicle) {
      this.speedoWrapEl.classList.add('hidden');
      return;
    }
    this.speedoWrapEl.classList.remove('hidden');
    this.speedoVehicleEl.textContent = activeVehicle.config.label;
    const kmh = Math.round(Math.abs(activeVehicle.speed) * 3.6);
    this.speedoValueEl.textContent = `${kmh}`;

    const pct = Math.max(0, Math.min(100, (activeVehicle.hp / activeVehicle.maxHp) * 100));
    this.speedoHpFillEl.style.width = `${pct}%`;
    this.speedoHpFillEl.style.background =
      pct > 50 ? '#4ade80' : pct > 22 ? '#facc15' : '#ef4444';
  }

  public updateDistrict(x: number, z: number, districts: DistrictZone[]): void {
    for (const d of districts) {
      if (x >= d.minX && x <= d.maxX && z >= d.minZ && z <= d.maxZ) {
        if (this.districtEl.textContent !== d.name) {
          this.districtEl.textContent = d.name;
        }
        return;
      }
    }
    this.districtEl.textContent = 'MUMBAI';
  }

  public drawMinimap(
    playerX: number,
    playerZ: number,
    playerYaw: number,
    roads: RoadRect[],
    colliders: ColliderBox[],
    vehicles: VehicleInstance[],
    stalls: FoodStall[],
    missionTarget: { x: number; z: number; color: string } | null
  ): void {
    const ctx = this.minimapCtx;
    const size = 180;
    const scale = 0.85; // 1m = 0.85px => ~210m view

    ctx.clearRect(0, 0, size, size);

    // Base land & Arabian sea
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, size, size);

    ctx.save();
    ctx.translate(size / 2, size / 2);

    const toMapX = (wx: number) => (wx - playerX) * scale;
    const toMapY = (wz: number) => (wz - playerZ) * scale;

    // Sandy Beach Borders on All 4 Perimeter Sides
    ctx.fillStyle = '#d4b483';
    ctx.fillRect(toMapX(-122), -size, 20 * scale, size * 2);
    ctx.fillRect(toMapX(136), -size, 20 * scale, size * 2);
    ctx.fillRect(-size, toMapY(-156), size * 2, 20 * scale);
    ctx.fillRect(-size, toMapY(136), size * 2, 20 * scale);

    // Arabian Sea Water on All 4 Perimeter Sides
    ctx.fillStyle = '#0284c7';
    // West ocean
    const westWaterEdge = toMapX(-122);
    if (westWaterEdge > -size) {
      ctx.fillRect(-size, -size, westWaterEdge + size, size * 2);
    }
    // East ocean
    const eastWaterEdge = toMapX(154);
    if (eastWaterEdge < size) {
      ctx.fillRect(eastWaterEdge, -size, size - eastWaterEdge, size * 2);
    }
    // North ocean
    const northWaterEdge = toMapY(-156);
    if (northWaterEdge > -size) {
      ctx.fillRect(-size, -size, size * 2, northWaterEdge + size);
    }
    // South ocean
    const southWaterEdge = toMapY(154);
    if (southWaterEdge < size) {
      ctx.fillRect(-size, southWaterEdge, size * 2, size - southWaterEdge);
    }

    // Roads
    ctx.fillStyle = '#334155';
    for (const r of roads) {
      ctx.fillRect(toMapX(r.x), toMapY(r.z), r.width * scale, r.depth * scale);
    }

    // Buildings
    for (const c of colliders) {
      if (c.kind !== 'building') continue;
      ctx.fillStyle = '#475569';
      const w = (c.maxX - c.minX) * scale;
      const h = (c.maxZ - c.minZ) * scale;
      ctx.fillRect(toMapX(c.minX), toMapY(c.minZ), w, h);
    }

    // Vehicles
    for (const v of vehicles) {
      if (v.occupied || v.wrecked) continue;
      const vx = toMapX(v.position.x);
      const vy = toMapY(v.position.z);
      if (v.isPolice) {
        const flashBlue = Math.floor(Date.now() / 160) % 2 === 0;
        ctx.fillStyle = flashBlue ? '#3b82f6' : '#ef4444';
        ctx.beginPath();
        ctx.arc(vx, vy, 4.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      } else {
        ctx.fillStyle =
          v.config.kind === 'auto'
            ? '#facc15'
            : v.config.kind === 'bus'
            ? '#ef4444'
            : v.config.kind === 'taxi'
            ? '#fde047'
            : '#e2e8f0';
        ctx.beginPath();
        ctx.arc(vx, vy, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Vada Pav / Chai Stalls (orange markers)
    for (const s of stalls) {
      const sx = toMapX(s.x);
      const sy = toMapY(s.z);
      ctx.fillStyle = '#f97316';
      ctx.fillRect(sx - 3, sy - 3, 6, 6);
      ctx.strokeStyle = '#fff7ed';
      ctx.lineWidth = 1;
      ctx.strokeRect(sx - 3, sy - 3, 6, 6);
    }

    // Mission GPS Target + Dashed Route Line
    if (missionTarget) {
      const tx = toMapX(missionTarget.x);
      const ty = toMapY(missionTarget.z);

      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = missionTarget.color;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(tx, ty);
      ctx.stroke();
      ctx.restore();

      // Clamp marker inside minimap edges if target is far away
      const edge = size / 2 - 8;
      const clampedX = Math.max(-edge, Math.min(edge, tx));
      const clampedY = Math.max(-edge, Math.min(edge, ty));

      ctx.fillStyle = missionTarget.color;
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(clampedX, clampedY, 5.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Player arrow at center
    ctx.save();
    // Convert world yaw (0 = +Z down, +PI/2 = +X right) to canvas rotation
    // Wait: on canvas, (0, +1) is down. Rotating by -playerYaw rotates (0, +1) -> (sin(yaw), cos(yaw))!
    ctx.rotate(-playerYaw);
    ctx.fillStyle = '#4ade80';
    ctx.strokeStyle = '#052e16';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, 7);   // nose (+Z)
    ctx.lineTo(-5, -5);
    ctx.lineTo(0, -2.5);
    ctx.lineTo(5, -5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    ctx.restore();
  }
}
