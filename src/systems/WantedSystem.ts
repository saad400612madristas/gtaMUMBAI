import * as THREE from 'three';
import type { SoundFX } from '../audio/SoundFX';
import { spawnVehicle } from '../entities/Vehicles';
import type { ColliderBox, VehicleInstance } from '../types';
import { resolveCircleVsWorld } from './Physics';

function normalizeAngle(a: number): number {
  let angle = a;
  while (angle > Math.PI) angle -= Math.PI * 2;
  while (angle < -Math.PI) angle += Math.PI * 2;
  return angle;
}

export type CrimeType =
  | 'hit_pedestrian'
  | 'hit_vehicle'
  | 'carjacking'
  | 'ram_police'
  | 'weapon_rampage';

export class WantedSystem {
  public wantedStars = 0;
  public isEvading = false;
  public evasionTimeLeft = 0;
  private heat = 0;
  private lastCrimeTime = 0;
  private arrestProgress = 0; // 0 to 1
  private policeVehicles: VehicleInstance[] = [];
  private spawnCooldown = 0;
  private lightFlashTimer = 0;
  private lightState = false;

  public getPoliceVehicles(): VehicleInstance[] {
    return this.policeVehicles;
  }

  public reportCrime(
    type: CrimeType,
    sfx: SoundFX,
    onToast: (msg: string, duration?: number) => void
  ): void {
    const now = performance.now();
    // Small cooldown on rapid multi-hits so one burst doesn't spike 0->5 instantaneously
    if (now - this.lastCrimeTime < 750 && type !== 'ram_police') {
      return;
    }
    this.lastCrimeTime = now;

    const prevStars = this.wantedStars;

    if (type === 'hit_pedestrian') {
      this.heat = Math.min(5.5, this.heat + 0.65);
    } else if (type === 'weapon_rampage') {
      this.heat = Math.min(5.5, this.heat + 0.85);
    } else if (type === 'ram_police') {
      this.heat = Math.min(5.5, Math.max(1.2, this.heat + 1.0));
    } else if (type === 'carjacking') {
      this.heat = Math.min(5.5, this.heat + 0.55);
      if (this.heat < 1.0) {
        onToast('Watch it! Police are noticing vehicle thefts.', 2200);
      }
    } else if (type === 'hit_vehicle') {
      this.heat = Math.min(5.5, this.heat + 0.35);
    }

    this.wantedStars = Math.min(5, Math.floor(this.heat));

    if (this.wantedStars > prevStars) {
      sfx.playCrimeAlert();
      onToast(`WANTED LEVEL ${this.wantedStars}★`, 2400);
    }

    if (this.wantedStars > 0) {
      this.isEvading = false;
      this.evasionTimeLeft = 10;
      this.arrestProgress = 0;
    }
  }

  public clearWanted(): void {
    this.wantedStars = 0;
    this.heat = 0;
    this.isEvading = false;
    this.evasionTimeLeft = 0;
    this.arrestProgress = 0;
  }

  private getDesiredPoliceCount(): number {
    if (this.wantedStars === 0) return 0;
    if (this.wantedStars === 1) return 1;
    if (this.wantedStars === 2) return 2;
    if (this.wantedStars === 3) return 3;
    if (this.wantedStars === 4) return 4;
    return 5;
  }

  private spawnPoliceUnit(
    scene: THREE.Scene,
    allVehicles: VehicleInstance[],
    playerPos: THREE.Vector3
  ): void {
    // Pick an offset ~55-75m away on the road coordinates
    const angle = Math.random() * Math.PI * 2;
    const dist = 55 + Math.random() * 25;
    const x = Math.max(-95, Math.min(130, playerPos.x + Math.cos(angle) * dist));
    const z = Math.max(-130, Math.min(130, playerPos.z + Math.sin(angle) * dist));

    const yaw = Math.atan2(playerPos.x - x, playerPos.z - z);
    const police = spawnVehicle(`police-${Date.now()}-${Math.random()}`, 'police', x, z, yaw, true);

    police.speed = 10;
    police.isAI = true;
    police.isPolice = true;

    this.policeVehicles.push(police);
    allVehicles.push(police);
    scene.add(police.mesh);
  }

  private removePoliceUnit(
    police: VehicleInstance,
    scene: THREE.Scene,
    allVehicles: VehicleInstance[]
  ): void {
    scene.remove(police.mesh);
    const vIdx = allVehicles.indexOf(police);
    if (vIdx !== -1) allVehicles.splice(vIdx, 1);

    const pIdx = this.policeVehicles.indexOf(police);
    if (pIdx !== -1) this.policeVehicles.splice(pIdx, 1);
  }

  public update(
    dt: number,
    scene: THREE.Scene,
    allVehicles: VehicleInstance[],
    colliders: ColliderBox[],
    worldBounds: { minX: number; maxX: number; minZ: number; maxZ: number },
    playerPos: THREE.Vector3,
    activeVehicle: VehicleInstance | null,
    sfx: SoundFX,
    onBusted: () => void,
    onEvaded: () => void
  ): void {
    const desiredPolice = this.getDesiredPoliceCount();

    // Spawning needed police
    this.spawnCooldown -= dt;
    if (this.policeVehicles.length < desiredPolice && this.spawnCooldown <= 0) {
      this.spawnPoliceUnit(scene, allVehicles, playerPos);
      this.spawnCooldown = 3.5;
    }

    // Despawn excess police if wanted level lowered or 0
    if (this.policeVehicles.length > desiredPolice) {
      for (let i = this.policeVehicles.length - 1; i >= desiredPolice; i--) {
        const p = this.policeVehicles[i];
        const dist = Math.hypot(p.position.x - playerPos.x, p.position.z - playerPos.z);
        if (dist > 40 || desiredPolice === 0) {
          this.removePoliceUnit(p, scene, allVehicles);
        }
      }
    }

    // Flash police lights
    this.lightFlashTimer += dt;
    if (this.lightFlashTimer > 0.12) {
      this.lightFlashTimer = 0;
      this.lightState = !this.lightState;
    }

    let closestPoliceDist = Infinity;

    for (let i = this.policeVehicles.length - 1; i >= 0; i--) {
      const police = this.policeVehicles[i];
      if (police.wrecked && police.wreckTimer > 8) {
        this.removePoliceUnit(police, scene, allVehicles);
        continue;
      }
      if (police.occupied || police.wrecked) continue; // Hijacked or wrecked

      // Flash emergency lights
      if (police.policeLights) {
        const redMat = police.policeLights.red.material as THREE.MeshStandardMaterial;
        const blueMat = police.policeLights.blue.material as THREE.MeshStandardMaterial;
        if (this.lightState) {
          redMat.emissiveIntensity = 2.2;
          blueMat.emissiveIntensity = 0.1;
        } else {
          redMat.emissiveIntensity = 0.1;
          blueMat.emissiveIntensity = 2.2;
        }
      }

      const dx = playerPos.x - police.position.x;
      const dz = playerPos.z - police.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist < closestPoliceDist) {
        closestPoliceDist = dist;
      }

      // Police chase AI logic
      const desiredYaw = Math.atan2(dx, dz);
      const yawDiff = normalizeAngle(desiredYaw - police.yaw);

      // Steer aggressively toward player
      const steerFactor = Math.max(-1, Math.min(1, yawDiff * 2.8));
      police.steerAngle += (steerFactor * 0.45 - police.steerAngle) * Math.min(1, dt * 9);

      if (Math.abs(police.speed) > 0.3) {
        const turnRate = police.config.turnSpeed * (this.wantedStars >= 3 ? 1.25 : 1.0);
        const maxTurn = turnRate * dt;
        police.yaw += Math.max(-maxTurn, Math.min(maxTurn, yawDiff));
      }

      // Speed modulation: faster with higher wanted level
      const baseTopSpeed = police.config.maxSpeed + (this.wantedStars - 1) * 2.5;
      const targetSpeed = Math.min(baseTopSpeed, Math.max(12, dist * 0.9));

      if (police.speed < targetSpeed) {
        police.speed = Math.min(targetSpeed, police.speed + police.config.accel * dt);
      } else {
        police.speed = Math.max(targetSpeed, police.speed - police.config.brakeDecel * dt);
      }

      // Integrate police position
      const fx = Math.sin(police.yaw);
      const fz = Math.cos(police.yaw);
      police.position.x += fx * police.speed * dt;
      police.position.z += fz * police.speed * dt;

      const res = resolveCircleVsWorld(
        police.position.x,
        police.position.z,
        police.config.radius * 0.85,
        colliders,
        worldBounds
      );
      police.position.x = res.x;
      police.position.z = res.z;
      if (res.hit) {
        police.speed *= 0.6;
      }

      // Update wheels rotation
      for (const pivot of police.frontSteerPivots) {
        pivot.rotation.y = police.steerAngle;
      }
      for (const w of police.wheels) {
        w.rotation.x += police.speed * dt * 2.5;
      }
      police.mesh.position.copy(police.position);
      police.mesh.rotation.y = police.yaw;
    }

    // Cool down hidden heat slowly when not wanted
    if (this.wantedStars === 0 && this.heat > 0) {
      this.heat = Math.max(0, this.heat - dt * 0.08);
    }

    // Low-volume proximity siren only while approaching within 55m
    if (this.wantedStars > 0 && closestPoliceDist < 55) {
      sfx.startPoliceSiren();
      sfx.updatePoliceSirenProximity(closestPoliceDist);
    } else {
      sfx.stopPoliceSiren();
    }

    // Arrest / Busted mechanics (lenient 3.0s window)
    const playerSpeed = activeVehicle ? Math.abs(activeVehicle.speed) : 0;
    if (this.wantedStars > 0 && closestPoliceDist < 5.2 && playerSpeed < 2.0) {
      this.arrestProgress += dt * 0.34;
      if (this.arrestProgress >= 1.0) {
        this.clearWanted();
        sfx.stopPoliceSiren();
        sfx.playBustedSound();
        onBusted();
        return;
      }
    } else {
      this.arrestProgress = Math.max(0, this.arrestProgress - dt * 0.9);
    }

    // Evasion mechanics (lenient 42m / 10s)
    if (this.wantedStars > 0) {
      if (closestPoliceDist > 42) {
        this.isEvading = true;
        this.evasionTimeLeft -= dt;
        if (this.evasionTimeLeft <= 0) {
          this.clearWanted();
          sfx.stopPoliceSiren();
          onEvaded();
        }
      } else {
        this.isEvading = false;
        this.evasionTimeLeft = 10;
      }
    }
  }

  public dispose(scene: THREE.Scene, allVehicles: VehicleInstance[], sfx: SoundFX): void {
    sfx.stopPoliceSiren();
    for (const p of this.policeVehicles) {
      scene.remove(p.mesh);
      const idx = allVehicles.indexOf(p);
      if (idx !== -1) allVehicles.splice(idx, 1);
    }
    this.policeVehicles = [];
  }
}
