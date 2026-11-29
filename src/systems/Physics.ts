import type { ColliderBox, VehicleInstance } from '../types';

export interface CircleResolveResult {
  x: number;
  z: number;
  hit: boolean;
}

/**
 * Resolves a 2D circle in the XZ plane against all AABB colliders and world bounds.
 * Returns pushed-out coordinates so entities slide smoothly along walls.
 */
export function resolveCircleVsWorld(
  x: number,
  z: number,
  radius: number,
  colliders: ColliderBox[],
  worldBounds: { minX: number; maxX: number; minZ: number; maxZ: number }
): CircleResolveResult {
  let nx = x;
  let nz = z;
  let hit = false;

  // World perimeter clamp
  if (nx - radius < worldBounds.minX) {
    nx = worldBounds.minX + radius;
    hit = true;
  } else if (nx + radius > worldBounds.maxX) {
    nx = worldBounds.maxX - radius;
    hit = true;
  }

  if (nz - radius < worldBounds.minZ) {
    nz = worldBounds.minZ + radius;
    hit = true;
  } else if (nz + radius > worldBounds.maxZ) {
    nz = worldBounds.maxZ - radius;
    hit = true;
  }

  // Two passes improve corner stability
  for (let pass = 0; pass < 2; pass++) {
    for (let i = 0; i < colliders.length; i++) {
      const box = colliders[i];
      const closestX = Math.max(box.minX, Math.min(nx, box.maxX));
      const closestZ = Math.max(box.minZ, Math.min(nz, box.maxZ));

      const dx = nx - closestX;
      const dz = nz - closestZ;
      const distSq = dx * dx + dz * dz;

      if (distSq < radius * radius) {
        hit = true;
        const dist = Math.sqrt(distSq);
        if (dist > 0.0001) {
          const overlap = radius - dist;
          nx += (dx / dist) * overlap;
          nz += (dz / dist) * overlap;
        } else {
          // Circle center is inside box: push out along shallowest axis
          const penLeft = Math.abs(nx - box.minX);
          const penRight = Math.abs(box.maxX - nx);
          const penTop = Math.abs(nz - box.minZ);
          const penBottom = Math.abs(box.maxZ - nz);
          const minPen = Math.min(penLeft, penRight, penTop, penBottom);

          if (minPen === penLeft) nx = box.minX - radius;
          else if (minPen === penRight) nx = box.maxX + radius;
          else if (minPen === penTop) nz = box.minZ - radius;
          else nz = box.maxZ + radius;
        }
      }
    }
  }

  return { x: nx, z: nz, hit };
}

export interface VehicleCollisionEvent {
  a: VehicleInstance;
  b: VehicleInstance;
  impact: number;
}

/**
 * Simple circle-vs-circle bumper separation between vehicles.
 * Returns collision events with relative impact speed.
 */
export function resolveVehicleCollisions(vehicles: VehicleInstance[]): VehicleCollisionEvent[] {
  const events: VehicleCollisionEvent[] = [];

  for (let i = 0; i < vehicles.length; i++) {
    for (let j = i + 1; j < vehicles.length; j++) {
      const a = vehicles[i];
      const b = vehicles[j];
      const dx = b.position.x - a.position.x;
      const dz = b.position.z - a.position.z;
      const minDist = a.config.radius + b.config.radius;
      const distSq = dx * dx + dz * dz;

      if (distSq < minDist * minDist && distSq > 0.0001) {
        const dist = Math.sqrt(distSq);
        const overlap = minDist - dist;
        const nx = dx / dist;
        const nz = dz / dist;

        const impact = Math.abs(a.speed) + Math.abs(b.speed);
        events.push({ a, b, impact });

        // Bus pushes lighter vehicles more
        const massA = a.config.kind === 'bus' ? 3 : a.config.kind === 'police' ? 1.5 : 1;
        const massB = b.config.kind === 'bus' ? 3 : b.config.kind === 'police' ? 1.5 : 1;
        const total = massA + massB;

        a.position.x -= nx * overlap * (massB / total);
        a.position.z -= nz * overlap * (massB / total);
        b.position.x += nx * overlap * (massA / total);
        b.position.z += nz * overlap * (massA / total);

        a.speed *= 0.85;
        b.speed *= 0.85;
      }
    }
  }

  return events;
}

/**
 * Resolves pedestrian circle against stationary/moving parked vehicles so player doesn't clip through them.
 */
export function resolvePlayerVsVehicles(
  px: number,
  pz: number,
  playerRadius: number,
  vehicles: VehicleInstance[]
): { x: number; z: number } {
  let nx = px;
  let nz = pz;

  for (let i = 0; i < vehicles.length; i++) {
    const v = vehicles[i];
    if (v.occupied) continue;
    const dx = nx - v.position.x;
    const dz = nz - v.position.z;
    const minDist = playerRadius + v.config.radius * 0.78;
    const distSq = dx * dx + dz * dz;
    if (distSq < minDist * minDist && distSq > 0.0001) {
      const dist = Math.sqrt(distSq);
      const overlap = minDist - dist;
      nx += (dx / dist) * overlap;
      nz += (dz / dist) * overlap;
    }
  }

  return { x: nx, z: nz };
}
