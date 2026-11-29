import * as THREE from 'three';

let cachedFabricBump: THREE.CanvasTexture | null = null;
export function getFabricBumpTexture(): THREE.CanvasTexture {
  if (cachedFabricBump) return cachedFabricBump;
  const size = 128;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);
  for (let y = 0; y < size; y += 2) {
    for (let x = 0; x < size; x += 2) {
      const weave = ((x + y) % 4 === 0 ? 22 : -18) + (((x * 13 + y * 7) % 15) - 7);
      const v = Math.max(0, Math.min(255, 128 + weave));
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(x, y, 2, 2);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  cachedFabricBump = tex;
  return tex;
}

const faceTexCache = new Map<number, THREE.CanvasTexture>();
export function getHumanHeadTexture(skinHex: number, hasBeard = false): THREE.CanvasTexture {
  const key = skinHex * 2 + (hasBeard ? 1 : 0);
  const hit = faceTexCache.get(key);
  if (hit) return hit;

  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext('2d')!;

  const baseColor = '#' + new THREE.Color(skinHex).getHexString();
  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, 256, 128);

  // Subtle skin tone shading
  ctx.fillStyle = 'rgba(0,0,0,0.08)';
  ctx.fillRect(0, 0, 256, 36); // hairline shadow
  ctx.fillRect(120, 56, 16, 20); // subtle nose bridge shadow

  // Hair on back & sides (UV u=0..0.25 and u=0.75..1.0 wrap behind head; front face at center u=0.5 / x=128)
  ctx.fillStyle = '#14171f';
  ctx.fillRect(0, 0, 256, 34); // top hair
  ctx.fillRect(0, 0, 72, 108); // back/left hair
  ctx.fillRect(184, 0, 72, 108); // back/right hair

  // Eyebrows (around center x=128)
  ctx.fillStyle = '#111827';
  ctx.fillRect(102, 46, 18, 4);
  ctx.fillRect(136, 46, 18, 4);

  // Eyes (sclera + dark iris)
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(104, 53, 14, 7);
  ctx.fillRect(138, 53, 14, 7);
  ctx.fillStyle = '#1e1b18';
  ctx.fillRect(109, 53, 6, 7);
  ctx.fillRect(141, 53, 6, 7);

  // Subtle Indian moustache / stubble or clean jaw
  if (hasBeard) {
    ctx.fillStyle = 'rgba(17, 24, 39, 0.72)';
    ctx.fillRect(114, 78, 28, 5); // moustache
    ctx.fillStyle = 'rgba(17, 24, 39, 0.32)';
    ctx.fillRect(96, 80, 64, 42); // short trimmed beard
  }

  // Lips
  ctx.fillStyle = 'rgba(120, 50, 45, 0.65)';
  ctx.fillRect(119, 85, 18, 4);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  faceTexCache.set(key, tex);
  return tex;
}

// Shared sculpted anatomical geometries (reused for Player, Pedestrians, and Scooter Riders)
export const CHAR_GEOS = (() => {
  // Torso tapered cylinder (broader shoulders than waist)
  const torso = new THREE.CylinderGeometry(0.22, 0.175, 0.58, 14);
  torso.scale(1.12, 1, 0.68);

  // Pelvis / hip joint cap
  const pelvis = new THREE.CylinderGeometry(0.185, 0.175, 0.16, 14);
  pelvis.scale(1.08, 1, 0.7);

  // Collar
  const collar = new THREE.TorusGeometry(0.105, 0.025, 8, 14);
  collar.rotateX(Math.PI / 2);

  // Neck
  const neck = new THREE.CylinderGeometry(0.062, 0.072, 0.13, 12);

  // Head sphere oriented so UV front (u=0.5) points +Z -> rotateY(-PI/2)
  const head = new THREE.SphereGeometry(0.155, 18, 14);
  head.rotateY(-Math.PI / 2);
  head.scale(0.95, 1.12, 1.0);

  // Sculpted hair cap
  const hairCap = new THREE.SphereGeometry(0.162, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.56);
  hairCap.scale(0.97, 1.14, 1.02);

  // Arms: Capsule pivoted near top shoulder
  const armSleeve = new THREE.CapsuleGeometry(0.068, 0.2, 6, 10);
  armSleeve.translate(0, -0.13, 0);

  const armFore = new THREE.CapsuleGeometry(0.052, 0.22, 6, 10);
  armFore.translate(0, -0.35, 0);

  const hand = new THREE.SphereGeometry(0.052, 10, 8);
  hand.scale(0.85, 1.15, 0.95);
  hand.translate(0, -0.5, 0);

  // Legs: Capsule pivoted at hip
  const leg = new THREE.CapsuleGeometry(0.082, 0.46, 6, 10);
  leg.translate(0, -0.32, 0);

  // Contoured sneaker / shoe
  const shoeUpper = new THREE.CapsuleGeometry(0.065, 0.14, 6, 10);
  shoeUpper.rotateX(Math.PI / 2);
  shoeUpper.scale(1.15, 0.8, 1.0);
  shoeUpper.translate(0, -0.68, 0.05);

  const shoeSole = new THREE.CapsuleGeometry(0.068, 0.145, 4, 10);
  shoeSole.rotateX(Math.PI / 2);
  shoeSole.scale(1.18, 0.35, 1.02);
  shoeSole.translate(0, -0.72, 0.05);

  return {
    torso,
    pelvis,
    collar,
    neck,
    head,
    hairCap,
    armSleeve,
    armFore,
    hand,
    leg,
    shoeUpper,
    shoeSole,
  };
})();
