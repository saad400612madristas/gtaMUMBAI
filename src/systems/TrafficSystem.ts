import * as THREE from 'three';
import { spawnVehicle } from '../entities/Vehicles';
import type { VehicleInstance, VehicleKind, Waypoint } from '../types';
import type { TrafficLights } from '../world/TrafficLights';

interface AIDriverState {
  vehicle: VehicleInstance;
  route: Waypoint[];
  waypointIndex: number;
  cruiseSpeed: number;
  blockedTimer: number;
}

function normalizeAngle(a: number): number {
  let angle = a;
  while (angle > Math.PI) angle -= Math.PI * 2;
  while (angle < -Math.PI) angle += Math.PI * 2;
  return angle;
}

const TRAFFIC_LOOPS: Waypoint[][] = [
  // Loop 1: Colaba & Marine Drive (Clockwise, outer left lanes)
  [
    { x: -86.2, z: -86.2 },
    { x: 4.2, z: -86.2 },
    { x: 4.2, z: 4.2 },
    { x: -86.2, z: 4.2 },
  ],
  // Loop 2: Grand City Outer Ring (Counter-clockwise, inner left lanes)
  [
    { x: -77.8, z: -77.8 },
    { x: -77.8, z: 77.8 },
    { x: 77.8, z: 77.8 },
    { x: 77.8, z: -77.8 },
  ],
  // Loop 3: Dadar & Bandra East (Clockwise, outer left lanes)
  [
    { x: -4.2, z: -86.2 },
    { x: 86.2, z: -86.2 },
    { x: 86.2, z: 86.2 },
    { x: -4.2, z: 86.2 },
  ],
  // Loop 4: Cross-Town Central & South Mumbai
  [
    { x: -4.2, z: 77.8 },
    { x: -4.2, z: -86.2 },
    { x: 86.2, z: -86.2 },
    { x: 86.2, z: 4.2 },
    { x: -77.8, z: 4.2 },
    { x: -77.8, z: 77.8 },
  ],
];

export class TrafficSystem {
  private drivers = new Map<string, AIDriverState>();

  public spawnTraffic(scene: THREE.Scene, allVehicles: VehicleInstance[]): void {
    const specs: Array<{
      kind: VehicleKind;
      loopIdx: number;
      wpIdx: number;
      t: number;
      cruise: number;
    }> = [
      { kind: 'auto', loopIdx: 0, wpIdx: 0, t: 0.25, cruise: 11.5 },
      { kind: 'taxi', loopIdx: 0, wpIdx: 1, t: 0.5, cruise: 13.5 },
      { kind: 'bus', loopIdx: 0, wpIdx: 2, t: 0.3, cruise: 9.5 },
      { kind: 'auto', loopIdx: 1, wpIdx: 0, t: 0.2, cruise: 12.0 },
      { kind: 'hatchback', loopIdx: 1, wpIdx: 1, t: 0.45, cruise: 14.5 },
      { kind: 'taxi', loopIdx: 1, wpIdx: 2, t: 0.35, cruise: 13.5 },
      { kind: 'bus', loopIdx: 1, wpIdx: 3, t: 0.6, cruise: 9.5 },
      { kind: 'auto', loopIdx: 2, wpIdx: 0, t: 0.4, cruise: 11.5 },
      { kind: 'taxi', loopIdx: 2, wpIdx: 1, t: 0.55, cruise: 13.0 },
      { kind: 'hatchback', loopIdx: 2, wpIdx: 3, t: 0.25, cruise: 14.0 },
      { kind: 'auto', loopIdx: 3, wpIdx: 1, t: 0.35, cruise: 12.0 },
      { kind: 'taxi', loopIdx: 3, wpIdx: 3, t: 0.45, cruise: 13.5 },
      // === New Indian vehicles in traffic ===
      { kind: 'scooter', loopIdx: 0, wpIdx: 0, t: 0.6, cruise: 13.0 },
      { kind: 'scooter', loopIdx: 1, wpIdx: 2, t: 0.7, cruise: 14.0 },
      { kind: 'scooter', loopIdx: 2, wpIdx: 1, t: 0.3, cruise: 12.5 },
      { kind: 'scooter', loopIdx: 3, wpIdx: 0, t: 0.5, cruise: 13.5 },
      { kind: 'sumo', loopIdx: 1, wpIdx: 0, t: 0.65, cruise: 12.0 },
      { kind: 'ambassador', loopIdx: 2, wpIdx: 2, t: 0.4, cruise: 11.0 },
      { kind: 'tempo', loopIdx: 3, wpIdx: 2, t: 0.55, cruise: 10.0 },
    ];

    specs.forEach((s, idx) => {
      const route = TRAFFIC_LOOPS[s.loopIdx];
      const a = route[s.wpIdx];
      const nextIdx = (s.wpIdx + 1) % route.length;
      const b = route[nextIdx];

      const x = a.x + (b.x - a.x) * s.t;
      const z = a.z + (b.z - a.z) * s.t;
      const yaw = Math.atan2(b.x - a.x, b.z - a.z);

      const vehicle = spawnVehicle(`ai-veh-${idx}`, s.kind, x, z, yaw, true);
      vehicle.speed = s.cruise * 0.6;
      allVehicles.push(vehicle);
      scene.add(vehicle.mesh);

      this.drivers.set(vehicle.id, {
        vehicle,
        route,
        waypointIndex: nextIdx,
        cruiseSpeed: s.cruise,
        blockedTimer: 0,
      });
    });
  }

  public releaseVehicle(vehicleId: string): void {
    const state = this.drivers.get(vehicleId);
    if (state) {
      state.vehicle.isAI = false;
      this.drivers.delete(vehicleId);
    }
  }

  public update(
    dt: number,
    allVehicles: VehicleInstance[],
    lights: TrafficLights,
    playerPos: THREE.Vector3,
    isPlayerOnFoot: boolean
  ): void {
    for (const driver of this.drivers.values()) {
      const v = driver.vehicle;
      if (v.occupied || v.wrecked) continue;

      const target = driver.route[driver.waypointIndex];
      const dx = target.x - v.position.x;
      const dz = target.z - v.position.z;
      const dist = Math.hypot(dx, dz);

      if (dist < 4.2) {
        driver.waypointIndex = (driver.waypointIndex + 1) % driver.route.length;
      }

      const nextTarget = driver.route[driver.waypointIndex];
      const desiredYaw = Math.atan2(nextTarget.x - v.position.x, nextTarget.z - v.position.z);
      const yawDiff = normalizeAngle(desiredYaw - v.yaw);

      // Steer smoothly toward waypoint
      const steerFactor = Math.max(-1, Math.min(1, yawDiff * 2.1));
      const targetSteer = steerFactor * 0.4;
      v.steerAngle += (targetSteer - v.steerAngle) * Math.min(1, dt * 8);

      if (Math.abs(v.speed) > 0.25) {
        const turnRate = v.config.turnSpeed * 0.95;
        const maxTurn = turnRate * dt;
        v.yaw += Math.max(-maxTurn, Math.min(maxTurn, yawDiff));
      }

      // Forward direction unit vector
      const fx = Math.sin(v.yaw);
      const fz = Math.cos(v.yaw);

      // Check traffic light ahead
      let targetSpeed = driver.cruiseSpeed;
      if (Math.abs(yawDiff) > 0.45) {
        // Slow gently for corners
        targetSpeed = Math.min(targetSpeed, 8.5);
      }

      if (lights.shouldStop(v.position.x, v.position.z, fx, fz)) {
        targetSpeed = 0;
      }

      // Check vehicles / player ahead in forward radar corridor
      const minClearance = v.config.halfLength + 4.8;
      const slowDist = v.config.halfLength + 9.5;

      for (const other of allVehicles) {
        if (other.id === v.id) continue;
        const ox = other.position.x - v.position.x;
        const oz = other.position.z - v.position.z;
        const forwardDist = ox * fx + oz * fz;
        if (forwardDist <= 0 || forwardDist > slowDist + other.config.halfLength) continue;

        const sideDist = Math.abs(ox * fz - oz * fx);
        const laneHalfWidth = v.config.halfWidth + other.config.halfWidth + 0.65;
        if (sideDist < laneHalfWidth) {
          if (forwardDist < minClearance + other.config.halfLength) {
            targetSpeed = 0;
            break;
          } else {
            targetSpeed = Math.min(targetSpeed, Math.max(2, other.speed));
          }
        }
      }

      if (isPlayerOnFoot && targetSpeed > 0) {
        const px = playerPos.x - v.position.x;
        const pz = playerPos.z - v.position.z;
        const forwardDist = px * fx + pz * fz;
        if (forwardDist > 0 && forwardDist < minClearance + 1.5) {
          const sideDist = Math.abs(px * fz - pz * fx);
          if (sideDist < v.config.halfWidth + 1.1) {
            targetSpeed = 0;
          }
        }
      }

      // Smooth acceleration / braking
      if (v.speed < targetSpeed) {
        v.speed = Math.min(targetSpeed, v.speed + v.config.accel * 0.75 * dt);
      } else if (v.speed > targetSpeed) {
        v.speed = Math.max(targetSpeed, v.speed - v.config.brakeDecel * 0.9 * dt);
      }

      if (v.speed < 0.2) {
        driver.blockedTimer += dt;
      } else {
        driver.blockedTimer = 0;
      }
    }
  }
}
