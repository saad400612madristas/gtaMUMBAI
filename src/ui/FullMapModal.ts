import * as THREE from 'three';
import type { ColliderBox, DistrictZone, RoadRect, VehicleInstance } from '../types';
import type { FoodStall } from '../world/Stalls';
import type { DogInstance } from '../entities/Dog';

export class FullMapModal {
  private modalEl: HTMLElement;
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private closeBtn: HTMLElement;
  private zoomInBtn: HTMLElement;
  private zoomOutBtn: HTMLElement;
  private resetBtn: HTMLElement;

  private isOpen = false;
  private zoom = 1.0;
  private panX = 0;
  private panZ = 0;

  private isDragging = false;
  private dragStartX = 0;
  private dragStartY = 0;

  constructor(
    modalEl: HTMLElement,
    canvas: HTMLCanvasElement,
    closeBtn: HTMLElement,
    zoomInBtn: HTMLElement,
    zoomOutBtn: HTMLElement,
    resetBtn: HTMLElement,
    private onToggleCallback?: (isOpen: boolean) => void
  ) {
    this.modalEl = modalEl;
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
    this.closeBtn = closeBtn;
    this.zoomInBtn = zoomInBtn;
    this.zoomOutBtn = zoomOutBtn;
    this.resetBtn = resetBtn;

    this.closeBtn.addEventListener('click', () => this.close());
    this.zoomInBtn.addEventListener('click', () => {
      this.zoom = Math.min(2.5, this.zoom + 0.25);
    });
    this.zoomOutBtn.addEventListener('click', () => {
      this.zoom = Math.max(0.6, this.zoom - 0.25);
    });
    this.resetBtn.addEventListener('click', () => {
      this.zoom = 1.0;
      this.panX = 0;
      this.panZ = 0;
    });

    // Drag to pan full map
    this.canvas.addEventListener('mousedown', (e) => {
      this.isDragging = true;
      this.dragStartX = e.clientX - this.panX;
      this.dragStartY = e.clientY - this.panZ;
    });

    window.addEventListener('mousemove', (e) => {
      if (!this.isDragging) return;
      this.panX = e.clientX - this.dragStartX;
      this.panZ = e.clientY - this.dragStartY;
    });

    window.addEventListener('mouseup', () => {
      this.isDragging = false;
    });

    // Wheel zoom
    this.canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.15 : -0.15;
      this.zoom = Math.max(0.6, Math.min(2.5, this.zoom + delta));
    }, { passive: false });
  }

  public get visible(): boolean {
    return this.isOpen;
  }

  public open(): void {
    this.isOpen = true;
    this.modalEl.classList.remove('hidden');
    if (this.onToggleCallback) this.onToggleCallback(true);
  }

  public close(): void {
    this.isOpen = false;
    this.modalEl.classList.add('hidden');
    if (this.onToggleCallback) this.onToggleCallback(false);
  }

  public toggle(): void {
    if (this.isOpen) {
      this.close();
    } else {
      this.open();
    }
  }

  public render(
    playerX: number,
    playerZ: number,
    playerYaw: number,
    districts: DistrictZone[],
    roads: RoadRect[],
    colliders: ColliderBox[],
    vehicles: VehicleInstance[],
    stalls: FoodStall[],
    vendorStalls: { name: string; position: THREE.Vector3; type: string }[],
    dogs: DogInstance[],
    missionTarget: { x: number; z: number; color: string } | null
  ): void {
    if (!this.isOpen) return;

    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;

    ctx.clearRect(0, 0, w, h);

    // Deep ocean background
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    // Center in canvas with pan and zoom
    ctx.translate(w / 2 + this.panX, h / 2 + this.panZ);
    ctx.scale(this.zoom, this.zoom);

    // World scale (map size ~340m mapped to canvas)
    const baseScale = 1.6;
    const toMapX = (wx: number) => wx * baseScale;
    const toMapZ = (wz: number) => wz * baseScale;

    // 1. Sandy Beach perimeter outline
    ctx.fillStyle = '#d4b483';
    ctx.fillRect(toMapX(-124), toMapZ(-158), (140 + 124) * baseScale, (140 + 158) * baseScale);

    // 2. City Land Base
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(toMapX(-104), toMapZ(-138), (138 + 104) * baseScale, (138 + 138) * baseScale);

    // 3. District Zone Tints & Labels
    const districtColors: Record<string, string> = {
      'NARIMAN POINT DOWNTOWN': 'rgba(2, 132, 199, 0.15)',
      'DONGRI SLUMS & BAZAAR': 'rgba(180, 83, 9, 0.15)',
      'COLABA CAUSEWAY': 'rgba(168, 85, 247, 0.12)',
      'BANDRA WEST': 'rgba(34, 197, 94, 0.12)',
      'CHOWPATTY BEACH': 'rgba(250, 204, 21, 0.18)',
      'MARINE DRIVE & PROMENADE': 'rgba(14, 165, 233, 0.12)',
    };

    for (const d of districts) {
      const dx = toMapX(d.minX);
      const dz = toMapZ(d.minZ);
      const dw = (d.maxX - d.minX) * baseScale;
      const dh = (d.maxZ - d.minZ) * baseScale;

      ctx.fillStyle = districtColors[d.name] || 'rgba(255, 255, 255, 0.05)';
      ctx.fillRect(dx, dz, dw, dh);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.lineWidth = 1;
      ctx.strokeRect(dx, dz, dw, dh);

      // District label banner
      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.fillRect(dx + 6, dz + 6, dw - 12, 18);
      ctx.fillStyle = '#fde047';
      ctx.font = 'bold 9px "Segoe UI", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(d.name, dx + dw / 2, dz + 15);
    }

    // 4. Roads
    ctx.fillStyle = '#334155';
    for (const r of roads) {
      ctx.fillRect(toMapX(r.x), toMapZ(r.z), r.width * baseScale, r.depth * baseScale);
    }

    // Road dashed centerlines
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([4, 4]);
    for (const r of roads) {
      if (r.width > r.depth) {
        ctx.beginPath();
        ctx.moveTo(toMapX(r.x), toMapZ(r.z + r.depth / 2));
        ctx.lineTo(toMapX(r.x + r.width), toMapZ(r.z + r.depth / 2));
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.moveTo(toMapX(r.x + r.width / 2), toMapZ(r.z));
        ctx.lineTo(toMapX(r.x + r.width / 2), toMapZ(r.z + r.depth));
        ctx.stroke();
      }
    }
    ctx.setLineDash([]);

    // 5. Buildings
    for (const c of colliders) {
      if (c.kind !== 'building') continue;
      const bx = toMapX(c.minX);
      const bz = toMapZ(c.minZ);
      const bw = (c.maxX - c.minX) * baseScale;
      const bh = (c.maxZ - c.minZ) * baseScale;

      if (c.height > 60) {
        // High-rise skyscraper (Nariman Point)
        ctx.fillStyle = '#0284c7';
        ctx.fillRect(bx, bz, bw, bh);
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(bx, bz, bw, bh);
      } else if (c.id.startsWith('dongri')) {
        // Slum huts (Dongri)
        ctx.fillStyle = '#78350f';
        ctx.fillRect(bx, bz, bw, bh);
        ctx.strokeStyle = '#1d4ed8'; // Blue tarp roof outline
        ctx.lineWidth = 1;
        ctx.strokeRect(bx, bz, bw, bh);
      } else {
        ctx.fillStyle = '#475569';
        ctx.fillRect(bx, bz, bw, bh);
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 0.8;
        ctx.strokeRect(bx, bz, bw, bh);
      }
    }

    // 6. Indian Street Vendors & Thelas
    for (const vs of vendorStalls) {
      const vx = toMapX(vs.position.x);
      const vz = toMapZ(vs.position.z);
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.arc(vx, vz, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    // 7. Food & Cutting Chai Stalls (+25 HP Heal)
    for (const s of stalls) {
      const sx = toMapX(s.x);
      const sz = toMapZ(s.z);
      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      ctx.arc(sx, sz, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 8px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('+', sx, sz);
    }

    // 8. Vehicles & Police
    for (const v of vehicles) {
      if (v.wrecked) continue;
      const vx = toMapX(v.position.x);
      const vz = toMapZ(v.position.z);
      if (v.isPolice) {
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(vx, vz, 5.0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2.0;
        ctx.stroke();
      } else {
        ctx.fillStyle = '#facc15';
        ctx.fillRect(vx - 2.5, vz - 2.5, 5, 5);
      }
    }

    // 9. Indie Street Dogs (Rare)
    for (const d of dogs) {
      const dx = toMapX(d.currentX);
      const dz = toMapZ(d.currentZ);
      ctx.fillStyle = '#d97706';
      ctx.beginPath();
      ctx.arc(dx, dz, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // 10. Taxi / Auto Mission Beacon
    if (missionTarget) {
      const mx = toMapX(missionTarget.x);
      const mz = toMapZ(missionTarget.z);
      const pulse = 7 + Math.sin(Date.now() * 0.007) * 3;

      ctx.strokeStyle = missionTarget.color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(mx, mz, pulse, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = missionTarget.color;
      ctx.beginPath();
      ctx.arc(mx, mz, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // 11. Player Position & Orientation Arrow (Pulsing bright red/gold)
    const px = toMapX(playerX);
    const pz = toMapZ(playerZ);

    ctx.save();
    ctx.translate(px, pz);
    ctx.rotate(-playerYaw);

    // Glowing halo
    ctx.fillStyle = 'rgba(239, 68, 68, 0.35)';
    ctx.beginPath();
    ctx.arc(0, 0, 14, 0, Math.PI * 2);
    ctx.fill();

    // Direction arrow
    ctx.fillStyle = '#ef4444';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 10);
    ctx.lineTo(-7, -8);
    ctx.lineTo(0, -4);
    ctx.lineTo(7, -8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.restore();

    ctx.restore();
  }
}
