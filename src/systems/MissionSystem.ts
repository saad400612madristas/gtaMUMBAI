import * as THREE from 'three';
import type { SoundFX } from '../audio/SoundFX';
import type { VehicleInstance } from '../types';

export interface LandmarkStop {
  name: string;
  x: number;
  z: number;
}

const LANDMARKS: LandmarkStop[] = [
  { name: 'Leopold Cafe, Colaba', x: -57, z: -7.5 },
  { name: 'Marine Drive Sunset Point', x: -88.5, z: 0 },
  { name: 'Nariman Point Towers', x: -57, z: 22 },
  { name: 'Dongri Slum Market', x: 55, z: -25 },
  { name: 'Dongri Fish Wharf', x: 72, z: -55 },
  { name: 'Bandra Bakery', x: 25, z: 7.5 },
  { name: 'Bandra West Promenade', x: 74.5, z: 42 },
  { name: 'Girgaon Chowpatty Beach', x: -102, z: 45 },
];

export type MissionPhase = 'idle' | 'pickup' | 'dropoff' | 'cooldown';

export interface MissionHudInfo {
  title: string;
  subtitle: string;
  accent: 'cyan' | 'green' | 'amber';
}

export class MissionSystem {
  public readonly group = new THREE.Group();

  private phase: MissionPhase = 'idle';
  private pickupStop: LandmarkStop | null = null;
  private dropoffStop: LandmarkStop | null = null;
  private timeLeft = 0;
  private baseFare = 0;
  private cooldownTimer = 0;
  private exitGraceTimer = 0;

  private beaconRing: THREE.Mesh;
  private beaconBeam: THREE.Mesh;
  private passengerMesh: THREE.Group;
  private wavingArm: THREE.Mesh;

  constructor() {
    // Glowing ground ring
    this.beaconRing = new THREE.Mesh(
      new THREE.RingGeometry(2.4, 3.1, 32),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.85,
      })
    );
    this.beaconRing.rotation.x = -Math.PI / 2;
    this.beaconRing.position.y = 0.08;
    this.group.add(this.beaconRing);

    // Tall translucent sky beam so player spots it down the street
    this.beaconBeam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 1.1, 14, 16, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.22,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    this.beaconBeam.position.y = 7;
    this.group.add(this.beaconBeam);

    // Waving passenger figure
    this.passengerMesh = new THREE.Group();
    const shirt = new THREE.Mesh(
      new THREE.BoxGeometry(0.48, 0.68, 0.26),
      new THREE.MeshStandardMaterial({ color: 0xe11d48, roughness: 0.7 })
    );
    shirt.position.y = 1.1;
    this.passengerMesh.add(shirt);

    const pants = new THREE.Mesh(
      new THREE.BoxGeometry(0.44, 0.72, 0.24),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8 })
    );
    pants.position.y = 0.38;
    this.passengerMesh.add(pants);

    const head = new THREE.Mesh(
      new THREE.BoxGeometry(0.3, 0.32, 0.3),
      new THREE.MeshStandardMaterial({ color: 0xc6865c, roughness: 0.7 })
    );
    head.position.y = 1.62;
    this.passengerMesh.add(head);

    const armGeo = new THREE.BoxGeometry(0.14, 0.56, 0.14);
    armGeo.translate(0, 0.24, 0);
    this.wavingArm = new THREE.Mesh(
      armGeo,
      new THREE.MeshStandardMaterial({ color: 0xe11d48, roughness: 0.7 })
    );
    this.wavingArm.position.set(0.32, 1.38, 0);
    this.passengerMesh.add(this.wavingArm);
    this.group.add(this.passengerMesh);

    this.group.visible = false;
  }

  private isTaxiOrAuto(v: VehicleInstance | null): boolean {
    return Boolean(v && (v.config.kind === 'auto' || v.config.kind === 'taxi'));
  }

  private pickRandomStop(exclude?: LandmarkStop | null, minDist = 35): LandmarkStop {
    const candidates = LANDMARKS.filter((s) => {
      if (!exclude) return true;
      return Math.hypot(s.x - exclude.x, s.z - exclude.z) >= minDist;
    });
    const pool = candidates.length > 0 ? candidates : LANDMARKS;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  private setBeaconColor(hex: number): void {
    (this.beaconRing.material as THREE.MeshBasicMaterial).color.setHex(hex);
    (this.beaconBeam.material as THREE.MeshBasicMaterial).color.setHex(hex);
  }

  private startPickup(vehiclePos: THREE.Vector3): void {
    // Pick a pickup stop reasonably close (not on top of player)
    const nearbyCandidates = LANDMARKS.filter(
      (s) => Math.hypot(s.x - vehiclePos.x, s.z - vehiclePos.z) >= 22
    );
    const pool = nearbyCandidates.length > 0 ? nearbyCandidates : LANDMARKS;
    this.pickupStop = pool[Math.floor(Math.random() * pool.length)];
    this.dropoffStop = null;
    this.phase = 'pickup';
    this.exitGraceTimer = 0;

    this.group.position.set(this.pickupStop.x, 0, this.pickupStop.z);
    this.setBeaconColor(0x38bdf8);
    this.passengerMesh.visible = true;
    this.group.visible = true;
  }

  public cancelMission(): void {
    this.phase = 'idle';
    this.pickupStop = null;
    this.dropoffStop = null;
    this.group.visible = false;
  }

  public update(
    dt: number,
    nowMs: number,
    activeVehicle: VehicleInstance | null,
    sfx: SoundFX,
    onEarnCash: (amount: number, label: string) => void,
    onToast: (text: string) => void
  ): void {
    const validCab = this.isTaxiOrAuto(activeVehicle);

    if (this.phase === 'cooldown') {
      this.cooldownTimer -= dt;
      if (this.cooldownTimer <= 0) {
        this.phase = 'idle';
      }
    }

    if (this.phase === 'idle') {
      if (validCab && activeVehicle) {
        this.startPickup(activeVehicle.position);
      }
      return;
    }

    // Handle exiting vehicle during a mission
    if (!validCab) {
      if (this.phase === 'pickup') {
        // Cancel quietly if player switches out of cab before pickup
        this.cancelMission();
        return;
      }
      if (this.phase === 'dropoff') {
        this.exitGraceTimer += dt;
        if (this.exitGraceTimer >= 12) {
          this.cancelMission();
          onToast('Passenger left — fare cancelled!');
        }
        return;
      }
    } else {
      this.exitGraceTimer = 0;
    }

    // Animate beacon & waving arm
    const pulse = 1 + Math.sin(nowMs * 0.006) * 0.1;
    this.beaconRing.scale.set(pulse, pulse, 1);
    this.wavingArm.rotation.z = -0.35 + Math.sin(nowMs * 0.01) * 0.45;

    if (!activeVehicle) return;

    if (this.phase === 'pickup' && this.pickupStop) {
      const dist = Math.hypot(
        activeVehicle.position.x - this.pickupStop.x,
        activeVehicle.position.z - this.pickupStop.z
      );
      if (dist < 5.0 && Math.abs(activeVehicle.speed) < 6.5) {
        // Passenger boards!
        const dest = this.pickRandomStop(this.pickupStop, 55);
        const tripDist = Math.hypot(dest.x - this.pickupStop.x, dest.z - this.pickupStop.z);

        this.dropoffStop = dest;
        this.baseFare = Math.round(90 + tripDist * 1.45);
        this.timeLeft = Math.round(24 + tripDist * 0.28);
        this.phase = 'dropoff';

        this.group.position.set(dest.x, 0, dest.z);
        this.setBeaconColor(0x4ade80);
        this.passengerMesh.visible = false;
        sfx.playPickupChime();
        onToast(`Passenger boarded! Drop at ${dest.name}`);
      }
    } else if (this.phase === 'dropoff' && this.dropoffStop) {
      this.timeLeft -= dt;
      if (this.timeLeft <= 0) {
        this.cancelMission();
        this.phase = 'cooldown';
        this.cooldownTimer = 2.0;
        onToast('Time up! Passenger got out.');
        return;
      }

      const dist = Math.hypot(
        activeVehicle.position.x - this.dropoffStop.x,
        activeVehicle.position.z - this.dropoffStop.z
      );
      if (dist < 5.5 && Math.abs(activeVehicle.speed) < 7.5) {
        const speedBonus = Math.max(0, Math.round(this.timeLeft * 2.5));
        const totalEarn = this.baseFare + speedBonus;
        sfx.playCashRegister();
        onEarnCash(totalEarn, `FARE COMPLETE! +₹ ${totalEarn}`);

        this.group.visible = false;
        this.pickupStop = null;
        this.dropoffStop = null;
        this.phase = 'cooldown';
        this.cooldownTimer = 2.2;
      }
    }
  }

  public getTargetForMinimap(): { x: number; z: number; color: string } | null {
    if (this.phase === 'pickup' && this.pickupStop) {
      return { x: this.pickupStop.x, z: this.pickupStop.z, color: '#38bdf8' };
    }
    if (this.phase === 'dropoff' && this.dropoffStop) {
      return { x: this.dropoffStop.x, z: this.dropoffStop.z, color: '#4ade80' };
    }
    return null;
  }

  public getHudInfo(activeVehicle: VehicleInstance | null): MissionHudInfo | null {
    if (this.phase === 'pickup' && this.pickupStop) {
      return {
        title: 'PASSENGER WAITING',
        subtitle: `Stop near ${this.pickupStop.name}`,
        accent: 'cyan',
      };
    }
    if (this.phase === 'dropoff' && this.dropoffStop) {
      if (!this.isTaxiOrAuto(activeVehicle)) {
        const left = Math.max(0, Math.ceil(12 - this.exitGraceTimer));
        return {
          title: 'RETURN TO AUTO / TAXI',
          subtitle: `Passenger waiting (${left}s)`,
          accent: 'amber',
        };
      }
      return {
        title: `DROP AT ${this.dropoffStop.name.toUpperCase()}`,
        subtitle: `${Math.ceil(this.timeLeft)}s left • Base Fare ₹ ${this.baseFare}`,
        accent: 'green',
      };
    }
    if (!activeVehicle) {
      return {
        title: 'MUMBAI STREETS',
        subtitle: 'Hop into an Auto/Taxi [E] for fares • Eat at Vada Pav stalls [B]',
        accent: 'amber',
      };
    }
    return null;
  }
}
