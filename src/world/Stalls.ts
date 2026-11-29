// Food stall definitions with added Indian vendor stalls
import * as THREE from 'three';
import type { ColliderBox } from '../types';

export interface FoodStall {
  id: string;
  name: string;
  x: number;
  z: number;
  cost: number;
  healAmount: number;
  ringMesh: THREE.Mesh;
}

export interface StallsData {
  group: THREE.Group;
  stalls: FoodStall[];
  colliders: ColliderBox[];
}

function createStallSignTexture(text: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#9a3412';
  ctx.fillRect(0, 0, 256, 64);
  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 4;
  ctx.strokeRect(3, 3, 250, 58);
  ctx.fillStyle = '#fef3c7';
  ctx.font = 'bold 24px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 128, 32);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createFoodStalls(): StallsData {
  const group = new THREE.Group();
  const stalls: FoodStall[] = [];
  const colliders: ColliderBox[] = [];

  // Base stalls + new Indian vendor stalls
  const specs = [
    { id: 'stall-colaba', name: 'Raju Vada Pav & Chai', x: -11.8, z: -11.8, rotY: Math.PI * 0.25 },
    { id: 'stall-marine', name: 'Marine Drive Cutting Chai', x: -95.5, z: 10, rotY: Math.PI * 0.5 },
    { id: 'stall-dadar', name: 'Dadar Garam Samosa Cart', x: 11.8, z: -11.8, rotY: -Math.PI * 0.25 },
    // Additional Indian vendor stalls
    { id: 'stall-bandra', name: 'Bandra Bhel Puri Corner', x: 30.5, z: 22.1, rotY: Math.PI * 0.75 },
    { id: 'stall-chowpatty', name: 'Chowpatty Pav Bhaji', x: 5.2, z: -65.3, rotY: Math.PI * 0.1 },
    { id: 'stall-colaba2', name: 'Colaba Chaat & Masala', x: -45.0, z: -5.0, rotY: Math.PI * 0.3 },
  ];

  const woodMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.75 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xd4d4d8, metalness: 0.6, roughness: 0.3 });
  const umbrellaMat = new THREE.MeshStandardMaterial({
    color: 0xf97316,
    roughness: 0.65,
    side: THREE.DoubleSide,
  });
  const lanternMat = new THREE.MeshStandardMaterial({
    color: 0xfef08a,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.9,
  });

  for (const s of specs) {
    const cart = new THREE.Group();
    cart.position.set(s.x, 0.2, s.z);
    cart.rotation.y = s.rotY;

    // Cart counter
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.95, 1.0), woodMat);
    body.position.y = 0.55;
    body.castShadow = true;
    body.receiveShadow = true;
    cart.add(body);

    // Steel counter top
    const top = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.08, 1.08), steelMat);
    top.position.y = 1.06;
    cart.add(top);

    // Kettle & Vada Pav tray props
    const kettle = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.34, 10), steelMat);
    kettle.position.set(-0.45, 1.27, 0);
    cart.add(kettle);

    const tray = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 0.08, 0.45),
      new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.6 })
    );
    tray.position.set(0.32, 1.14, 0.05);
    cart.add(tray);

    // Front signboard – use stall name dynamically
    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(1.5, 0.38),
      new THREE.MeshBasicMaterial({ map: createStallSignTexture(s.name.toUpperCase()) })
    );
    sign.position.set(0, 0.62, 0.52);
    cart.add(sign);

    // Umbrella pole + canopy
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.3, 6), steelMat);
    pole.position.set(0, 1.85, -0.2);
    cart.add(pole);

    const canopy = new THREE.Mesh(new THREE.ConeGeometry(1.45, 0.55, 8), umbrellaMat);
    canopy.position.set(0, 3.05, -0.2);
    canopy.castShadow = true;
    cart.add(canopy);

    // Warm hanging bulb
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), lanternMat);
    bulb.position.set(0, 2.55, 0.2);
    cart.add(bulb);

    group.add(cart);

    // Ground healing ring around stall
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(2.1, 2.45, 28),
      new THREE.MeshBasicMaterial({
        color: 0x4ade80,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.75,
      })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(s.x, 0.25, s.z);
    group.add(ring);

    colliders.push({
      id: s.id,
      minX: s.x - 0.95,
      maxX: s.x + 0.95,
      minZ: s.z - 0.65,
      maxZ: s.z + 0.65,
      height: 1.5,
      kind: 'prop',
    });

    stalls.push({
      id: s.id,
      name: s.name,
      x: s.x,
      z: s.z,
      cost: 30,
      healAmount: 40,
      ringMesh: ring,
    });
  }

  return { group, stalls, colliders };
}
