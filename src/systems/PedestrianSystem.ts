import * as THREE from 'three';
import { Pedestrian } from '../entities/Pedestrian';
import type { EffectsSystem } from '../systems/EffectsSystem';
import { resolveCircleVsWorld } from '../systems/Physics';
import type { ColliderBox, VehicleInstance, Waypoint } from '../types';

function lerpAngle(current: number, target: number, t: number): number {
  let diff = target - current;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  return current + diff * t;
}

const PEDESTRIAN_ROUTES: Array<{ waypoints: Waypoint[]; groundY: number }> = [
  // Marine Drive Promenade Walkers
  {
    groundY: 0.21,
    waypoints: [
      { x: -101, z: -115 },
      { x: -101, z: 115 },
      { x: -97.5, z: 115 },
      { x: -97.5, z: -115 },
    ],
  },
  // Colaba Central Plaza Crosswalk
  {
    groundY: 0.22,
    waypoints: [
      { x: -41, z: -69 },
      { x: -41, z: -12 },
      { x: -70, z: -12 },
      { x: -70, z: -69 },
    ],
  },
  // Dadar Bazaar Walkers
  {
    groundY: 0.22,
    waypoints: [
      { x: 41, z: -69 },
      { x: 41, z: -12 },
      { x: 12, z: -12 },
      { x: 12, z: -69 },
    ],
  },
  // Nariman Point Plaza Walkers
  {
    groundY: 0.22,
    waypoints: [
      { x: -41, z: 12 },
      { x: -41, z: 69 },
      { x: -12, z: 69 },
      { x: -12, z: 12 },
    ],
  },
  // Bandra Market Walkers
  {
    groundY: 0.22,
    waypoints: [
      { x: 41, z: 12 },
      { x: 41, z: 69 },
      { x: 70, z: 69 },
      { x: 70, z: 12 },
    ],
  },
];

export class PedestrianSystem {
  public readonly pedestrians: Pedestrian[] = [];

  public spawnPedestrians(scene: THREE.Scene): void {
    let idx = 0;
    for (const routeSpec of PEDESTRIAN_ROUTES) {
      const count = routeSpec === PEDESTRIAN_ROUTES[0] ? 6 : 4;
      for (let i = 0; i < count; i++) {
        const wpIdx = i % routeSpec.waypoints.length;
        const t = (i * 0.27) % 1;
        const ped = new Pedestrian(idx++, routeSpec.waypoints, wpIdx, t, routeSpec.groundY);
        this.pedestrians.push(ped);
        scene.add(ped.mesh);
      }
    }
  }

  public damagePedestrian(
    p: Pedestrian,
    damage: number,
    dirX: number,
    dirZ: number,
    knockSpeed: number,
    effects: EffectsSystem
  ): boolean {
    if (p.dead) return false;

    effects.spawnBloodSplatter(
      p.position.x,
      1.15,
      p.position.z,
      dirX,
      dirZ,
      damage >= 40
    );

    p.hp -= damage;
    p.knockVelX = dirX * knockSpeed;
    p.knockVelZ = dirZ * knockSpeed;
    p.stunTimer = 0.9;

    if (p.hp <= 0) {
      p.hp = 0;
      p.dead = true;
      p.respawnTimer = 8.0;
      return true;
    }
    return false;
  }

  public update(
    dt: number,
    vehicles: VehicleInstance[],
    colliders: ColliderBox[],
    worldBounds: { minX: number; maxX: number; minZ: number; maxZ: number },
    effects: EffectsSystem,
    onPlayerHitPedestrian?: () => void
  ): void {
    for (const p of this.pedestrians) {
      if (p.dead) {
        p.respawnTimer -= dt;
        p.position.x += p.knockVelX * dt;
        p.position.z += p.knockVelZ * dt;
        p.knockVelX *= Math.max(0, 1 - dt * 6);
        p.knockVelZ *= Math.max(0, 1 - dt * 6);
        p.updateAnim(0, dt);
        if (p.respawnTimer <= 0) {
          p.respawn();
        }
        continue;
      }

      // Check bump from moving vehicles
      for (const v of vehicles) {
        const dx = p.position.x - v.position.x;
        const dz = p.position.z - v.position.z;
        const minDist = p.radius + v.config.radius * 0.8;
        const distSq = dx * dx + dz * dz;
        if (distSq < minDist * minDist && distSq > 0.0001) {
          const dist = Math.sqrt(distSq);
          const nx = dx / dist;
          const nz = dz / dist;
          const overlap = minDist - dist;
          p.position.x += nx * overlap;
          p.position.z += nz * overlap;

          if (Math.abs(v.speed) > 4.0) {
            const push = Math.min(12, Math.abs(v.speed) * 0.8);
            const killed = this.damagePedestrian(
              p,
              Math.round(Math.abs(v.speed) * 3.5),
              nx,
              nz,
              push,
              effects
            );
            void killed;

            if (v.occupied && onPlayerHitPedestrian) {
              onPlayerHitPedestrian();
            }
          }
        }
      }

      let moveSpeed = 0;

      if (p.stunTimer > 0) {
        p.stunTimer -= dt;
        p.position.x += p.knockVelX * dt;
        p.position.z += p.knockVelZ * dt;
        p.knockVelX *= Math.max(0, 1 - dt * 5);
        p.knockVelZ *= Math.max(0, 1 - dt * 5);
      } else {
        const target = p.route[p.waypointIndex];
        const dx = target.x - p.position.x;
        const dz = target.z - p.position.z;
        const dist = Math.hypot(dx, dz);

        if (dist < 1.2) {
          p.waypointIndex = (p.waypointIndex + 1) % p.route.length;
        }

        const nextTarget = p.route[p.waypointIndex];
        const ndx = nextTarget.x - p.position.x;
        const ndz = nextTarget.z - p.position.z;
        const nLen = Math.hypot(ndx, ndz);

        if (nLen > 0.01) {
          const dirX = ndx / nLen;
          const dirZ = ndz / nLen;
          moveSpeed = p.walkSpeed;
          p.position.x += dirX * moveSpeed * dt;
          p.position.z += dirZ * moveSpeed * dt;

          const desiredYaw = Math.atan2(dirX, dirZ);
          p.yaw = lerpAngle(p.yaw, desiredYaw, Math.min(1, dt * 8));
        }
      }

      const resolved = resolveCircleVsWorld(
        p.position.x,
        p.position.z,
        p.radius,
        colliders,
        worldBounds
      );
      p.position.x = resolved.x;
      p.position.z = resolved.z;

      p.updateAnim(moveSpeed, dt);
    }
  }
}
