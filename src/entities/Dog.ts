import * as THREE from 'three';
import { SoundFX } from '../audio/SoundFX';

export interface DogInstance {
  mesh: THREE.Group;
  homeX: number;
  homeZ: number;
  currentX: number;
  currentZ: number;
  yaw: number;
  targetYaw: number;
  state: 'idle' | 'walking' | 'sniffing' | 'resting' | 'fleeing';
  stateTimer: number;
  walkSpeed: number;
  legPhase: number;
  tailPhase: number;
  legs: THREE.Mesh[];
  tail: THREE.Group;
  head: THREE.Group;
  lastBarkTime: number;
}

const DOG_COATS = [
  { name: 'Indie Fawn / Tan', main: 0xb45309, snout: 0x1c1917, belly: 0xfef08a },
  { name: 'Mustard Desi', main: 0xd97706, snout: 0x292524, belly: 0xfef9c3 },
  { name: 'Piebald Black & White', main: 0x18181b, snout: 0x18181b, belly: 0xf8fafc },
  { name: 'Dusty Mumbai Cream', main: 0xd6d3d1, snout: 0x44403c, belly: 0xfafaf9 },
];

export function createStreetDog(coatIndex: number, startX: number, startZ: number): DogInstance {
  const coat = DOG_COATS[coatIndex % DOG_COATS.length];
  const group = new THREE.Group();
  group.position.set(startX, 0, startZ);

  const bodyMat = new THREE.MeshStandardMaterial({ color: coat.main, roughness: 0.85 });
  const bellyMat = new THREE.MeshStandardMaterial({ color: coat.belly, roughness: 0.9 });
  const darkMat = new THREE.MeshStandardMaterial({ color: coat.snout, roughness: 0.7 });

  // 1. Torso (slim Indian Pariah build)
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.42, 0.82), bodyMat);
  torso.position.y = 0.48;
  torso.castShadow = true;
  group.add(torso);

  // Chest / belly patch
  const belly = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.12, 0.72), bellyMat);
  belly.position.set(0, 0.35, 0);
  group.add(belly);

  // 2. Head & Snout
  const head = new THREE.Group();
  head.position.set(0, 0.72, 0.48);

  const skull = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.24, 0.28), bodyMat);
  skull.castShadow = true;
  head.add(skull);

  const snout = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.14, 0.24), darkMat);
  snout.position.set(0, -0.05, 0.22);
  head.add(snout);

  // Nose tip
  const nose = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.06), darkMat);
  nose.position.set(0, -0.01, 0.35);
  head.add(nose);

  // Alert pointed ears (signature Indie dog trait)
  const earMat = new THREE.MeshStandardMaterial({ color: coat.main, roughness: 0.9 });
  const earL = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.18, 4), earMat);
  earL.position.set(-0.11, 0.18, -0.02);
  earL.rotation.z = -0.15;
  head.add(earL);

  const earR = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.18, 4), earMat);
  earR.position.set(0.11, 0.18, -0.02);
  earR.rotation.z = 0.15;
  head.add(earR);

  group.add(head);

  // 3. Legs (4 animated limb cylinders)
  const legMat = new THREE.MeshStandardMaterial({ color: coat.main, roughness: 0.9 });
  const legPositions = [
    [-0.14, 0.25, 0.28],  // Front Left
    [0.14, 0.25, 0.28],   // Front Right
    [-0.14, 0.25, -0.28], // Rear Left
    [0.14, 0.25, -0.28],  // Rear Right
  ];

  const legs: THREE.Mesh[] = [];
  for (const [lx, ly, lz] of legPositions) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.5, 0.11), legMat);
    leg.position.set(lx, ly, lz);
    leg.castShadow = true;
    group.add(leg);
    legs.push(leg);
  }

  // 4. Curled Wagging Tail
  const tail = new THREE.Group();
  tail.position.set(0, 0.62, -0.42);

  const tailSeg1 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.22, 0.08), bodyMat);
  tailSeg1.position.set(0, 0.1, -0.05);
  tailSeg1.rotation.x = -0.45;
  tail.add(tailSeg1);

  const tailSeg2 = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.18, 0.07), bellyMat);
  tailSeg2.position.set(0, 0.22, -0.12);
  tailSeg2.rotation.x = -0.85;
  tail.add(tailSeg2);

  group.add(tail);

  return {
    mesh: group,
    homeX: startX,
    homeZ: startZ,
    currentX: startX,
    currentZ: startZ,
    yaw: Math.random() * Math.PI * 2,
    targetYaw: Math.random() * Math.PI * 2,
    state: 'idle',
    stateTimer: 3 + Math.random() * 4,
    walkSpeed: 1.8 + Math.random() * 0.6,
    legPhase: 0,
    tailPhase: Math.random() * Math.PI,
    legs,
    tail,
    head,
    lastBarkTime: 0,
  };
}

export class DogSystem {
  public dogs: DogInstance[] = [];

  constructor() {
    // Expanded dog population with varied locations across Mumbai
    const dogSpawns = [
      { coat: 0, x: 38, z: -36, name: 'Dongri Alley Stray' },
      { coat: 1, x: -94, z: 26, name: 'Chowpatty Beach Stray' },
      { coat: 2, x: -46, z: -58, name: 'Colaba Heritage Stray' },
      { coat: 3, x: 34, z: 42, name: 'Bandra Market Stray' },
      // Additional dogs for higher density
      { coat: 0, x: 10, z: 10, name: 'Marine Drive Stray' },
      { coat: 1, x: -20, z: -30, name: 'Dadar Sidewalk Stray' },
      { coat: 2, x: 50, z: -10, name: 'Andheri Park Stray' },
      { coat: 3, x: -60, z: 40, name: 'Vashi Riverside Stray' },
    ];

    dogSpawns.forEach((spawn, idx) => {
      this.dogs.push(createStreetDog(idx % DOG_COATS.length, spawn.x, spawn.z));
    });
  }

  public addToScene(scene: THREE.Scene): void {
    for (const d of this.dogs) {
      scene.add(d.mesh);
    }
  }

  public update(
    dt: number,
    now: number,
    playerPos: THREE.Vector3,
    movingVehicles: { x: number; z: number; speed: number }[],
    sfx: SoundFX
  ): void {
    for (const d of this.dogs) {
      d.stateTimer -= dt;
      d.tailPhase += dt * 6.5;

      // Tail always has gentle wag
      d.tail.rotation.y = Math.sin(d.tailPhase) * 0.35;
      d.tail.rotation.z = Math.cos(d.tailPhase * 0.5) * 0.12;

      // Distance to player
      const dxPlayer = playerPos.x - d.currentX;
      const dzPlayer = playerPos.z - d.currentZ;
      const distPlayer = Math.hypot(dxPlayer, dzPlayer);

      // Check nearby moving vehicles (threat response)
      let vehicleThreat = false;
      for (const v of movingVehicles) {
        if (Math.abs(v.speed) > 2.5) {
          const vDist = Math.hypot(v.x - d.currentX, v.z - d.currentZ);
          if (vDist < 6.5) {
            vehicleThreat = true;
            // Flee away from vehicle
            d.state = 'fleeing';
            d.stateTimer = 2.5;
            d.targetYaw = Math.atan2(d.currentX - v.x, d.currentZ - v.z);
            break;
          }
        }
      }

      // Occasional gentle bark if player is within 6m
      if (distPlayer < 6.0 && now - d.lastBarkTime > 28000 && Math.random() < 0.08) {
        d.lastBarkTime = now;
        sfx.playDogBark();
        // Head perked up
        d.head.rotation.x = -0.25;
      }

      // State transitions
      if (d.stateTimer <= 0 && !vehicleThreat) {
        const roll = Math.random();
        if (roll < 0.35) {
          d.state = 'walking';
          d.stateTimer = 4 + Math.random() * 5;
          // Pick target direction within 12m of home
          const fromHomeX = d.currentX - d.homeX;
          const fromHomeZ = d.currentZ - d.homeZ;
          if (Math.hypot(fromHomeX, fromHomeZ) > 12) {
            // Head back towards home
            d.targetYaw = Math.atan2(-fromHomeX, -fromHomeZ) + (Math.random() - 0.5) * 0.5;
          } else {
            d.targetYaw = Math.random() * Math.PI * 2;
          }
        } else if (roll < 0.70) {
          d.state = 'sniffing';
          d.stateTimer = 3 + Math.random() * 4;
        } else if (roll < 0.88) {
          d.state = 'idle';
          d.stateTimer = 3 + Math.random() * 4;
        } else {
          d.state = 'resting';
          d.stateTimer = 6 + Math.random() * 7;
        }
      }

      // Turn towards target yaw smoothly
      let diff = d.targetYaw - d.yaw;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      d.yaw += diff * Math.min(1, dt * 5.0);

      // Apply behaviors
      if (d.state === 'walking' || d.state === 'fleeing') {
        const speed = d.state === 'fleeing' ? d.walkSpeed * 2.2 : d.walkSpeed;
        const moveDist = speed * dt;
        d.currentX += Math.sin(d.yaw) * moveDist;
        d.currentZ += Math.cos(d.yaw) * moveDist;

        // Animated 4-leg trot
        d.legPhase += dt * (speed * 4.8);
        const swing = Math.sin(d.legPhase) * 0.45;
        d.legs[0].rotation.x = swing;
        d.legs[1].rotation.x = -swing;
        d.legs[2].rotation.x = -swing;
        d.legs[3].rotation.x = swing;

        // Subtle head bob
        d.head.position.y = 0.72 + Math.abs(Math.sin(d.legPhase)) * 0.05;
        d.head.rotation.x = -0.05;
      } else if (d.state === 'sniffing') {
        // Head low sniffing ground
        d.head.rotation.x = 0.38;
        d.head.position.y = 0.58;
        // Legs stationary
        for (const leg of d.legs) leg.rotation.x = 0;
      } else if (d.state === 'resting') {
        // Lying down comfortably on footpath
        d.mesh.position.y = -0.16;
        d.head.rotation.x = 0.1;
        for (const leg of d.legs) leg.rotation.x = 0.45;
      } else {
        // Idle alert stance
        d.mesh.position.y = 0;
        d.head.rotation.x = distPlayer < 5.0 ? -0.15 : 0;
        for (const leg of d.legs) leg.rotation.x = 0;
      }

      if (d.state !== 'resting') {
        d.mesh.position.y = 0;
      }

      d.mesh.position.x = d.currentX;
      d.mesh.position.z = d.currentZ;
      d.mesh.rotation.y = d.yaw;
    }
  }
}
