import * as THREE from 'three';
import type { ColliderBox, DistrictZone, RoadRect } from '../types';

export interface CityMapData {
  group: THREE.Group;
  colliders: ColliderBox[];
  roads: RoadRect[];
  districts: DistrictZone[];
  worldBounds: { minX: number; maxX: number; minZ: number; maxZ: number };
  waterMesh: THREE.Mesh;
  waterNormalMap: THREE.CanvasTexture;
  streetlightBulbs: THREE.Mesh[];
  streetGroundLightPools: THREE.Mesh[];
  buildingMaterials: THREE.MeshStandardMaterial[];
  vendorStalls: { name: string; position: THREE.Vector3; type: string }[];
}

function createSignTexture(
  title: string,
  subtitle: string,
  bg: string,
  fg: string,
  borderColor = '#fbbf24'
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  grad.addColorStop(0, bg);
  grad.addColorStop(1, '#09090b');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.globalAlpha = 0.22;
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.globalAlpha = 1;

  ctx.strokeStyle = borderColor;
  ctx.lineWidth = 6;
  ctx.strokeRect(5, 5, canvas.width - 10, canvas.height - 10);

  ctx.fillStyle = fg;
  ctx.font = 'bold 34px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, canvas.width / 2, 46);

  ctx.fillStyle = '#fde68a';
  ctx.font = 'bold 20px "Segoe UI", Arial, sans-serif';
  ctx.fillText(subtitle, canvas.width / 2, 92);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

let cachedLightPoolTex: THREE.CanvasTexture | null = null;
function createLightPoolTexture(): THREE.CanvasTexture {
  if (cachedLightPoolTex) return cachedLightPoolTex;
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, 'rgba(254, 240, 138, 0.90)');
  grad.addColorStop(0.35, 'rgba(251, 191, 36, 0.58)');
  grad.addColorStop(0.7, 'rgba(217, 119, 6, 0.20)');
  grad.addColorStop(1, 'rgba(217, 119, 6, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  cachedLightPoolTex = new THREE.CanvasTexture(canvas);
  return cachedLightPoolTex;
}

/** Realistic grainy tarmac asphalt diffuse + bump texture */
function createAsphaltTextures(): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;

  const b = document.createElement('canvas');
  b.width = size;
  b.height = size;
  const bctx = b.getContext('2d')!;

  ctx.fillStyle = '#212730';
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);

  // Subtle tire wear tracks
  ctx.fillStyle = 'rgba(15, 20, 26, 0.28)';
  ctx.fillRect(46, 0, 44, size);
  ctx.fillRect(166, 0, 44, size);

  // Fine mineral aggregate speckle
  for (let i = 0; i < 4200; i++) {
    const x = (i * 73) % size;
    const y = ((i * 197) + Math.floor(i / 3) * 19) % size;
    const shade = (i % 5) * 14 + 24;
    ctx.fillStyle = i % 3 === 0 ? `rgba(255,255,255,0.06)` : `rgba(0,0,0,0.12)`;
    ctx.fillRect(x, y, 2, 2);
    bctx.fillStyle = `rgb(${110 + shade}, ${110 + shade}, ${110 + shade})`;
    bctx.fillRect(x, y, 2, 2);
  }

  // Occasional weathered tar crack line
  ctx.strokeStyle = 'rgba(10, 12, 16, 0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(20, 40);
  ctx.lineTo(80, 95);
  ctx.lineTo(130, 110);
  ctx.stroke();

  const map = new THREE.CanvasTexture(c);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(3, 42);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(b);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(3, 42);

  return { map, bumpMap };
}

/** Realistic concrete & paver-block ground texture */
function createPavementTexture(baseHex: string, gridSize: number, repeatX: number, repeatY: number): THREE.CanvasTexture {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 1800; i++) {
    const x = (i * 97) % size;
    const y = (i * 151) % size;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)';
    ctx.fillRect(x, y, 2, 2);
  }

  ctx.strokeStyle = 'rgba(0, 0, 0, 0.16)';
  ctx.lineWidth = 2;
  const step = size / gridSize;
  for (let i = 0; i <= size; i += step) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(size, i);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Procedural tileable water wave normal map for realistic Arabian Sea sunlight shimmer */
function createWaterNormalMap(): THREE.CanvasTexture {
  const size = 256;
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x / size) * Math.PI * 2;
      const v = (y / size) * Math.PI * 2;
      // Seamless multi-frequency wave derivatives
      const dx =
        Math.cos(u * 3 + v * 2) * 0.35 +
        Math.cos(u * 6 - v * 4) * 0.22 +
        Math.sin(u * 10 + v * 7) * 0.12;
      const dy =
        Math.sin(v * 4 + u * 2) * 0.35 +
        Math.cos(v * 7 + u * 5) * 0.22 +
        Math.cos(v * 11 - u * 6) * 0.12;

      const nx = -dx * 0.5;
      const ny = -dy * 0.5;
      const nz = 1.0;
      const len = Math.hypot(nx, ny, nz);

      const idx = (y * size + x) * 4;
      data[idx] = Math.round(((nx / len) * 0.5 + 0.5) * 255);
      data[idx + 1] = Math.round(((ny / len) * 0.5 + 0.5) * 255);
      data[idx + 2] = Math.round(((nz / len) * 0.5 + 0.5) * 255);
      data[idx + 3] = 255;
    }
  }

  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(28, 28);
  tex.needsUpdate = true;
  return tex as unknown as THREE.CanvasTexture;
}

function createUniqueWindowTextures(
  wallColor: string,
  windowColor: string,
  litColor: string,
  style: 'glass' | 'colonial' | 'slum' | 'indian_society'
): { map: THREE.CanvasTexture; emissiveMap: THREE.CanvasTexture } {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  const emCanvas = document.createElement('canvas');
  emCanvas.width = 256;
  emCanvas.height = 256;
  const emCtx = emCanvas.getContext('2d')!;

  // Diffuse base plaster
  ctx.fillStyle = wallColor;
  ctx.fillRect(0, 0, 256, 256);

  // Subtle Mumbai monsoon weathering streaks
  for (let i = 0; i < 42; i++) {
    const sx = (i * 37) % 256;
    const sh = 24 + ((i * 53) % 70);
    ctx.fillStyle = i % 2 === 0 ? 'rgba(0,0,0,0.055)' : 'rgba(255,255,255,0.05)';
    ctx.fillRect(sx, 0, 5 + (i % 6), sh);
    ctx.fillRect((sx + 19) % 256, 128, 4, sh);
  }

  emCtx.fillStyle = '#000000';
  emCtx.fillRect(0, 0, 256, 256);

  if (style === 'glass') {
    ctx.fillStyle = windowColor;
    ctx.fillRect(4, 4, 248, 248);
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 3;
    for (let x = 0; x <= 256; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 256);
      ctx.stroke();
    }
    for (let y = 0; y <= 256; y += 48) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(256, y);
      ctx.stroke();
    }
    ctx.fillStyle = litColor;
    ctx.fillRect(36, 12, 54, 232);
    ctx.fillRect(160, 48, 48, 160);

    emCtx.fillStyle = litColor;
    emCtx.fillRect(36, 12, 54, 232);
    emCtx.fillRect(160, 48, 48, 160);
    emCtx.fillStyle = '#38bdf8';
    emCtx.fillRect(96, 24, 52, 90);
    emCtx.fillRect(16, 110, 60, 100);
  } else if (style === 'indian_society') {
    // 5-floor Indian Co-op Society bay pattern (1 tile vertically = all 5 floors or repeated 4-5 floors)
    const cols = 4;
    const rows = 5;
    const cellW = 256 / cols;
    const cellH = 256 / rows;

    for (let r = 0; r < rows; r++) {
      // Concrete floor band / weathered stain line under slab
      ctx.fillStyle = 'rgba(0,0,0,0.16)';
      ctx.fillRect(0, r * cellH, 256, 4);

      for (let c = 0; c < cols; c++) {
        const bx = c * cellW + 7;
        const by = r * cellH + 8;
        const bw = cellW - 14;
        const bh = cellH - 14;

        // Concrete sun-shade chajja shadow above window
        ctx.fillStyle = 'rgba(0,0,0,0.22)';
        ctx.fillRect(bx - 2, by - 3, bw + 4, 4);

        // Dark window recess & sliding frame
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(bx, by, bw, bh * 0.72);

        const isLit = (r * 7 + c * 5) % 3 !== 0;
        const isWarm = (r + c) % 2 === 0;
        const flatGlow = isWarm ? litColor : '#e0f2fe';
        ctx.fillStyle = isLit ? flatGlow : windowColor;
        ctx.fillRect(bx + 3, by + 3, bw - 6, bh * 0.72 - 6);

        // Center sliding window mullion + iron safety grill bars
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(bx + bw / 2 - 1, by, 2, bh * 0.72);
        ctx.fillStyle = 'rgba(15, 23, 42, 0.55)';
        for (let gy = by + 5; gy < by + bh * 0.7; gy += 5) {
          ctx.fillRect(bx + 2, gy, bw - 4, 1);
        }

        // Balcony lower parapet & iron railing bar
        ctx.fillStyle = 'rgba(30, 41, 59, 0.25)';
        ctx.fillRect(bx - 1, by + bh * 0.72, bw + 2, bh * 0.28);
        ctx.fillStyle = '#334155';
        ctx.fillRect(bx - 1, by + bh * 0.72, bw + 2, 2);

        // Occasional AC outdoor unit box beside window
        if ((r * 3 + c) % 4 === 1) {
          ctx.fillStyle = '#e2e8f0';
          ctx.fillRect(bx + bw - 13, by + bh * 0.75, 11, 8);
          ctx.fillStyle = '#475569';
          ctx.fillRect(bx + bw - 11, by + bh * 0.77, 6, 5);
        }

        // Occasional balcony clothes drying (colorful Indian touch!)
        if ((r * 5 + c * 2) % 7 === 0) {
          ctx.fillStyle = c % 2 === 0 ? '#ea580c' : '#0284c7';
          ctx.fillRect(bx + 5, by + bh * 0.75, 10, 9);
        }

        if (isLit) {
          emCtx.fillStyle = flatGlow;
          emCtx.fillRect(bx + 3, by + 3, bw - 6, bh * 0.72 - 6);
        }
      }
    }
  } else if (style === 'slum') {
    ctx.fillStyle = '#451a03';
    for (let y = 0; y < 256; y += 16) {
      ctx.fillRect(0, y, 256, 3);
    }
    ctx.fillStyle = '#1d4ed8';
    ctx.fillRect(12, 18, 64, 48);
    ctx.fillRect(140, 110, 80, 52);
    ctx.fillStyle = '#78350f';
    ctx.fillRect(80, 40, 70, 75);
    ctx.fillRect(20, 150, 90, 80);
    ctx.fillStyle = '#1c1917';
    ctx.fillRect(170, 40, 40, 40);
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(175, 45, 12, 12);

    emCtx.fillStyle = '#f59e0b';
    emCtx.fillRect(170, 40, 40, 40);
    emCtx.fillStyle = '#fef08a';
    emCtx.fillRect(175, 45, 12, 12);
  } else {
    // Heritage Colonial / Bombay Gothic style (4-5 floors)
    const cols = 4;
    const rows = 4;
    const padX = 14;
    const padY = 16;
    const cellW = 256 / cols;
    const cellH = 256 / rows;
    for (let r = 0; r < rows; r++) {
      ctx.fillStyle = 'rgba(0,0,0,0.14)';
      ctx.fillRect(0, r * cellH, 256, 4);
      for (let c = 0; c < cols; c++) {
        const wx = c * cellW + padX * 0.5;
        const wy = r * cellH + padY * 0.5;
        const ww = cellW - padX;
        const wh = cellH - padY;
        ctx.fillStyle = '#3f2e21';
        ctx.fillRect(wx - 3, wy - 3, ww + 6, wh + 6);
        const isLit = (r * 5 + c * 3) % 2 === 0;
        ctx.fillStyle = isLit ? litColor : windowColor;
        ctx.fillRect(wx, wy, ww, wh);

        // Colonial wooden shutter border & arch cap
        ctx.fillStyle = '#78350f';
        ctx.fillRect(wx - 2, wy - 4, ww + 4, 4);
        ctx.fillRect(wx + ww / 2 - 1, wy, 2, wh);

        if (isLit) {
          emCtx.fillStyle = litColor;
          emCtx.fillRect(wx, wy, ww, wh);
        }
      }
    }
  }

  const map = new THREE.CanvasTexture(canvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const emissiveMap = new THREE.CanvasTexture(emCanvas);
  emissiveMap.wrapS = THREE.RepeatWrapping;
  emissiveMap.wrapT = THREE.RepeatWrapping;

  return { map, emissiveMap };
}

interface IndianSocietyOpts {
  id: string;
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
  floors: number;
  wallColor: string;
  trimColor?: number;
  winColor?: string;
  litColor?: string;
  style?: 'indian_society' | 'colonial';
  societySign: {
    title: string;
    subtitle: string;
    bg: string;
    fg: string;
    side: 'N' | 'S' | 'E' | 'W';
  };
  shopSign?: {
    title: string;
    subtitle: string;
    bg: string;
    fg: string;
    side: 'N' | 'S' | 'E' | 'W';
    awningColor: number;
  };
}

function attachWallSign(
  group: THREE.Group,
  bx: number,
  bz: number,
  bw: number,
  bd: number,
  y: number,
  side: 'N' | 'S' | 'E' | 'W',
  title: string,
  subtitle: string,
  bg: string,
  fg: string,
  width: number,
  height: number
): void {
  const tex = createSignTexture(title, subtitle, bg, fg);
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(width, height),
    new THREE.MeshBasicMaterial({ map: tex })
  );
  const eps = 0.34;
  if (side === 'S') {
    mesh.position.set(bx, y, bz + bd / 2 + eps);
  } else if (side === 'N') {
    mesh.position.set(bx, y, bz - bd / 2 - eps);
    mesh.rotation.y = Math.PI;
  } else if (side === 'E') {
    mesh.position.set(bx + bw / 2 + eps, y, bz);
    mesh.rotation.y = Math.PI / 2;
  } else {
    mesh.position.set(bx - bw / 2 - eps, y, bz);
    mesh.rotation.y = -Math.PI / 2;
  }
  group.add(mesh);
}

/**
 * Builds an authentic 4-to-5 storey Indian Co-operative Housing Society / Mixed Commercial building
 * complete with projecting balcony chajjas, parapet wall, rooftop Sintex water tanks,
 * staircase mumty, DTH satellite dish, ground-floor shop awnings, and Society Nameboard.
 */
function buildIndianSocietyBuilding(
  opts: IndianSocietyOpts,
  group: THREE.Group,
  colliders: ColliderBox[],
  buildingMaterials: THREE.MeshStandardMaterial[]
): void {
  const { x, z, w, d, h, floors } = opts;
  const tex = createUniqueWindowTextures(
    opts.wallColor,
    opts.winColor ?? '#1e293b',
    opts.litColor ?? '#fde68a',
    opts.style ?? 'indian_society'
  );
  const uRep = Math.max(1, Math.round(w / 9));
  tex.map.repeat.set(uRep, 1);
  tex.emissiveMap.repeat.set(uRep, 1);

  const bMat = new THREE.MeshStandardMaterial({
    map: tex.map,
    emissiveMap: tex.emissiveMap,
    emissive: new THREE.Color(0xffffff),
    emissiveIntensity: 0.9,
    roughness: 0.85,
  });
  buildingMaterials.push(bMat);

  // Main 4-5 floor structure
  const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), bMat);
  body.position.set(x, h / 2 + 0.2, z);
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Ground-floor stone plinth / stilt base
  const trimMat = new THREE.MeshStandardMaterial({
    color: opts.trimColor ?? 0xd6d3d1,
    roughness: 0.88,
  });
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(w + 0.35, 1.0, d + 0.35), trimMat);
  plinth.position.set(x, 0.7, z);
  plinth.receiveShadow = true;
  group.add(plinth);

  // Projecting horizontal balcony/chajja ledges for every floor (classic Indian flat architecture)
  const floorH = h / floors;
  const railMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.7, metalness: 0.3 });
  for (let f = 1; f < floors; f++) {
    const fy = 0.2 + f * floorH;
    const ledge = new THREE.Mesh(new THREE.BoxGeometry(w + 0.56, 0.22, d + 0.56), trimMat);
    ledge.position.set(x, fy, z);
    ledge.castShadow = true;
    ledge.receiveShadow = true;
    group.add(ledge);

    // Subtle dark balcony grill band slightly above slab
    const rail = new THREE.Mesh(new THREE.BoxGeometry(w + 0.58, 0.14, d + 0.58), railMat);
    rail.position.set(x, fy + 0.42, z);
    group.add(rail);
  }

  // Roof parapet wall
  const roofY = h + 0.2;
  const parapetH = 0.95;
  const pThick = 0.4;
  const parapetN = new THREE.Mesh(new THREE.BoxGeometry(w + 0.4, parapetH, pThick), trimMat);
  parapetN.position.set(x, roofY + parapetH / 2, z - d / 2);
  parapetN.castShadow = true;
  group.add(parapetN);

  const parapetS = new THREE.Mesh(new THREE.BoxGeometry(w + 0.4, parapetH, pThick), trimMat);
  parapetS.position.set(x, roofY + parapetH / 2, z + d / 2);
  parapetS.castShadow = true;
  group.add(parapetS);

  const parapetW = new THREE.Mesh(new THREE.BoxGeometry(pThick, parapetH, d), trimMat);
  parapetW.position.set(x - w / 2, roofY + parapetH / 2, z);
  parapetW.castShadow = true;
  group.add(parapetW);

  const parapetE = new THREE.Mesh(new THREE.BoxGeometry(pThick, parapetH, d), trimMat);
  parapetE.position.set(x + w / 2, roofY + parapetH / 2, z);
  parapetE.castShadow = true;
  group.add(parapetE);

  // Staircase tower (mumty) on terrace
  const mumty = new THREE.Mesh(
    new THREE.BoxGeometry(Math.min(4.2, w * 0.25), 2.5, Math.min(4.2, d * 0.25)),
    new THREE.MeshStandardMaterial({ color: opts.wallColor, roughness: 0.88 })
  );
  mumty.position.set(x - w * 0.18, roofY + 1.25, z - d * 0.18);
  mumty.castShadow = true;
  group.add(mumty);

  // Iconic Indian Black Ribbed Sintex Water Tanks on Terrace!
  const tankMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.55, metalness: 0.1 });
  const blueTankMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.55 });
  for (let t = 0; t < 2; t++) {
    const tx = x + w * 0.22 - t * 2.1;
    const tz = z + d * 0.16;
    const stand = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.5, 1.3), trimMat);
    stand.position.set(tx, roofY + 0.25, tz);
    group.add(stand);

    const tank = new THREE.Mesh(
      new THREE.CylinderGeometry(0.62, 0.62, 1.45, 12),
      t === 0 ? tankMat : blueTankMat
    );
    tank.position.set(tx, roofY + 1.22, tz);
    tank.castShadow = true;
    group.add(tank);
  }

  // DTH Satellite Dishes on roof parapet
  const dishMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.45, side: THREE.DoubleSide });
  for (const dxOff of [-w * 0.28, w * 0.3]) {
    const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.1, 0.22, 10), dishMat);
    dish.position.set(x + dxOff, roofY + 1.2, z + d * 0.36);
    dish.rotation.x = Math.PI * 0.32;
    group.add(dish);
  }

  // Prominent Co-operative Housing Society Nameboard
  attachWallSign(
    group,
    x,
    z,
    w,
    d,
    Math.min(h - 1.2, 6.2),
    opts.societySign.side,
    opts.societySign.title,
    opts.societySign.subtitle,
    opts.societySign.bg,
    opts.societySign.fg,
    Math.min(w - 2.5, 12.5),
    2.2
  );

  // Optional ground-floor shopfront board + striped awning
  if (opts.shopSign) {
    attachWallSign(
      group,
      x,
      z,
      w,
      d,
      3.55,
      opts.shopSign.side,
      opts.shopSign.title,
      opts.shopSign.subtitle,
      opts.shopSign.bg,
      opts.shopSign.fg,
      Math.min(w - 3, 11.2),
      1.9
    );

    const awningMat = new THREE.MeshStandardMaterial({ color: opts.shopSign.awningColor, roughness: 0.72 });
    let awW = Math.min(w - 2.5, 12);
    let awD = 2.0;
    let ax = x;
    let az = z;
    if (opts.shopSign.side === 'S') az = z + d / 2 + 1.0;
    else if (opts.shopSign.side === 'N') az = z - d / 2 - 1.0;
    else if (opts.shopSign.side === 'E') {
      awW = 2.0;
      awD = Math.min(d - 2.5, 12);
      ax = x + w / 2 + 1.0;
    } else {
      awW = 2.0;
      awD = Math.min(d - 2.5, 12);
      ax = x - w / 2 - 1.0;
    }
    const awning = new THREE.Mesh(new THREE.BoxGeometry(awW, 0.22, awD), awningMat);
    awning.position.set(ax, 2.35, az);
    awning.castShadow = true;
    group.add(awning);
  }

  colliders.push({
    id: opts.id,
    minX: x - w / 2,
    maxX: x + w / 2,
    minZ: z - d / 2,
    maxZ: z + d / 2,
    height: h,
    kind: 'building',
  });
}

function buildPalmTree(x: number, z: number): THREE.Group {
  const tree = new THREE.Group();
  tree.position.set(x, 0, z);

  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x7c5338, roughness: 0.9 });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x2e7d32, roughness: 0.75, side: THREE.DoubleSide });

  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.36, 7.2, 7), trunkMat);
  trunk.position.y = 3.6;
  trunk.rotation.z = (Math.random() - 0.5) * 0.15;
  trunk.castShadow = true;
  tree.add(trunk);

  for (let i = 0; i < 7; i++) {
    const angle = (i / 7) * Math.PI * 2;
    const frond = new THREE.Mesh(new THREE.ConeGeometry(0.95, 3.4, 4), leafMat);
    frond.position.set(Math.cos(angle) * 1.2, 7.1, Math.sin(angle) * 1.2);
    frond.rotation.z = -Math.cos(angle) * 1.15;
    frond.rotation.x = Math.sin(angle) * 1.15;
    frond.castShadow = true;
    tree.add(frond);
  }

  return tree;
}

function buildLeafyTree(x: number, z: number, scale = 1, foliageHex = 0x15803d): THREE.Group {
  const tree = new THREE.Group();
  tree.position.set(x, 0, z);
  tree.scale.setScalar(scale);

  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.95 });
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.48, 4.8, 7), trunkMat);
  trunk.position.y = 2.4;
  trunk.rotation.z = (Math.random() - 0.5) * 0.12;
  trunk.castShadow = true;
  tree.add(trunk);

  const leafMat = new THREE.MeshStandardMaterial({ color: foliageHex, roughness: 0.85 });
  const clusters = [
    { x: 0, y: 5.2, z: 0, r: 2.4 },
    { x: -1.2, y: 4.8, z: 0.8, r: 1.8 },
    { x: 1.1, y: 4.9, z: -0.7, r: 1.9 },
    { x: 0.6, y: 6.1, z: 0.6, r: 1.7 },
  ];
  for (const c of clusters) {
    const sphere = new THREE.Mesh(new THREE.DodecahedronGeometry(c.r, 1), leafMat);
    sphere.position.set(c.x, c.y, c.z);
    sphere.castShadow = true;
    tree.add(sphere);
  }

  return tree;
}

function buildVendorThela(
  type: 'coconut' | 'bhutta' | 'chai' | 'chaat',
  x: number,
  z: number,
  yaw: number
): { group: THREE.Group; label: string; collider: ColliderBox } {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  group.rotation.y = yaw;

  const woodMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.9 });
  const cartTop = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.22, 1.4), woodMat);
  cartTop.position.y = 1.0;
  cartTop.castShadow = true;
  group.add(cartTop);

  const frameMat = new THREE.MeshStandardMaterial({ color: 0x292524, roughness: 0.7 });
  for (const [lx, lz] of [[-1.0, -0.55], [1.0, -0.55], [-1.0, 0.55], [1.0, 0.55]]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.95, 6), frameMat);
    leg.position.set(lx, 0.48, lz);
    group.add(leg);
  }

  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x1c1917, roughness: 0.8 });
  for (const wx of [-0.9, 0.9]) {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.12, 12), wheelMat);
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(wx, 0.42, 0);
    group.add(wheel);
  }

  const vendorGroup = new THREE.Group();
  vendorGroup.position.set(0, 0, -1.05);

  const pantsMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.8 });
  const vendorLegs = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.95, 0.3), pantsMat);
  vendorLegs.position.y = 0.48;
  vendorGroup.add(vendorLegs);

  const shirtMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.8 });
  const vendorBody = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.75, 0.35), shirtMat);
  vendorBody.position.y = 1.32;
  vendorGroup.add(vendorBody);

  const skinMat = new THREE.MeshStandardMaterial({ color: 0xa16207, roughness: 0.8 });
  const vendorHead = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), skinMat);
  vendorHead.position.y = 1.85;
  vendorGroup.add(vendorHead);

  const capMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 });
  const cap = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.3), capMat);
  cap.position.y = 2.0;
  vendorGroup.add(cap);

  group.add(vendorGroup);

  let label = 'STREET VENDOR';

  if (type === 'coconut') {
    label = 'NARIYAL PANI (TENDER COCONUT)';
    const cocoMat = new THREE.MeshStandardMaterial({ color: 0x65a30d, roughness: 0.6 });
    for (let row = 0; row < 3; row++) {
      for (let col = -0.9; col <= 0.9 - row * 0.45; col += 0.5) {
        const coco = new THREE.Mesh(new THREE.SphereGeometry(0.18, 7, 7), cocoMat);
        coco.position.set(col, 1.22 + row * 0.28, (Math.random() - 0.5) * 0.25);
        coco.castShadow = true;
        group.add(coco);
      }
    }
    const block = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.38, 8), woodMat);
    block.position.set(0.7, 1.22, 0.1);
    group.add(block);

    const signTex = createSignTexture('FRESH NARIYAL PANI', 'SWEET COCONUT WATER ₹40', '#15803d', '#fef08a');
    const signMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 0.45), new THREE.MeshBasicMaterial({ map: signTex }));
    signMesh.position.set(0, 0.65, 0.72);
    group.add(signMesh);
  } else if (type === 'bhutta') {
    label = 'GARAM BHUTTA (ROASTED CORN)';
    const grill = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.32, 0.42, 10), new THREE.MeshStandardMaterial({ color: 0x27272a, roughness: 0.8 }));
    grill.position.set(-0.4, 1.3, 0);
    group.add(grill);

    const embers = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.05, 10), new THREE.MeshBasicMaterial({ color: 0xf97316 }));
    embers.position.set(-0.4, 1.48, 0);
    group.add(embers);

    const cornMat = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.7 });
    for (let i = 0; i < 4; i++) {
      const cob = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.38, 6), cornMat);
      cob.rotation.z = Math.PI / 2 + (i - 1.5) * 0.15;
      cob.position.set(-0.4 + (i - 1.5) * 0.12, 1.54, 0);
      group.add(cob);
    }

    const signTex = createSignTexture('GARAM BHUTTA', 'SPICY LEMON CORN ₹30', '#c2410c', '#fef08a');
    const signMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 0.45), new THREE.MeshBasicMaterial({ map: signTex }));
    signMesh.position.set(0, 0.65, 0.72);
    group.add(signMesh);
  } else if (type === 'chai') {
    label = 'CUTTING CHAI TAPRI';
    const kettle = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.25, 0.45, 8), new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.8, roughness: 0.3 }));
    kettle.position.set(-0.5, 1.32, 0);
    group.add(kettle);

    const glassMat = new THREE.MeshStandardMaterial({ color: 0xe0f2fe, roughness: 0.2, transparent: true, opacity: 0.85 });
    for (let gx = 0.1; gx <= 0.6; gx += 0.25) {
      for (let gz = -0.2; gz <= 0.2; gz += 0.25) {
        const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.04, 0.14, 6), glassMat);
        glass.position.set(gx, 1.18, gz);
        group.add(glass);
      }
    }

    const stool = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.48, 0.5), new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.6 }));
    stool.position.set(1.4, 0.24, 0.4);
    group.add(stool);

    const signTex = createSignTexture('SPECIAL CUTTING CHAI', 'MASALA TEA & BISCUITS ₹10', '#78350f', '#fde047');
    const signMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 0.45), new THREE.MeshBasicMaterial({ map: signTex }));
    signMesh.position.set(0, 0.65, 0.72);
    group.add(signMesh);
  } else {
    label = 'CHANA CHOR GARAM & CHAAT';
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.2, 6), frameMat);
    pole.position.set(0, 2.0, 0);
    group.add(pole);

    const canopy = new THREE.Mesh(new THREE.ConeGeometry(1.5, 0.5, 10), new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.7 }));
    canopy.position.set(0, 2.9, 0);
    group.add(canopy);

    const jarMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.4 });
    for (let jx = -0.6; jx <= 0.6; jx += 0.4) {
      const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.22, 7), jarMat);
      jar.position.set(jx, 1.22, 0.2);
      group.add(jar);
    }

    const signTex = createSignTexture('CHANA CHOR GARAM', 'CRUNCHY BOMBAY CHAAT ₹25', '#b91c1c', '#fef08a');
    const signMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 0.45), new THREE.MeshBasicMaterial({ map: signTex }));
    signMesh.position.set(0, 0.65, 0.72);
    group.add(signMesh);
  }

  const collider: ColliderBox = {
    id: `vendor-${type}-${Math.round(x)}-${Math.round(z)}`,
    minX: x - 1.4,
    maxX: x + 1.4,
    minZ: z - 1.4,
    maxZ: z + 1.4,
    height: 2.2,
    kind: 'prop',
  };

  return { group, label, collider };
}

/** Authentic Mumbai Red BEST Bus Stop Shelter */
function buildBestBusStop(x: number, z: number, yaw: number, stopName: string): { group: THREE.Group; collider: ColliderBox } {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.rotation.y = yaw;

  const redMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.5, metalness: 0.35 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.4, metalness: 0.7 });

  // Roof canopy
  const roof = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.16, 1.4), redMat);
  roof.position.set(0, 2.55, 0);
  roof.castShadow = true;
  g.add(roof);

  // Back frame + pillars
  for (const px of [-1.6, 1.6]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.55, 8), steelMat);
    post.position.set(px, 1.28, -0.45);
    post.castShadow = true;
    g.add(post);
  }

  const backPanel = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.4, 0.08), steelMat);
  backPanel.position.set(0, 1.45, -0.48);
  g.add(backPanel);

  // Stainless bench
  const bench = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.1, 0.45), steelMat);
  bench.position.set(0, 0.55, -0.15);
  g.add(bench);

  // BEST Bus Stop Signboard on roof front
  const signTex = createSignTexture('BEST BUS STOP', stopName, '#b91c1c', '#ffffff', '#facc15');
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.55), new THREE.MeshBasicMaterial({ map: signTex }));
  sign.position.set(0, 2.85, 0.55);
  g.add(sign);

  const collider: ColliderBox = {
    id: `bus-stop-${Math.round(x)}-${Math.round(z)}`,
    minX: x - 1.2,
    maxX: x + 1.2,
    minZ: z - 1.2,
    maxZ: z + 1.2,
    height: 2.8,
    kind: 'prop',
  };

  return { group: g, collider };
}

/** Roadside Indian Mini Mandir (Shree Mandir Chabutra) */
function buildRoadsideMandir(x: number, z: number): { group: THREE.Group; collider: ColliderBox } {
  const g = new THREE.Group();
  g.position.set(x, 0, z);

  const marbleMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 });
  const saffronMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.6 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.75, roughness: 0.3 });

  const base = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.5, 2.4), marbleMat);
  base.position.y = 0.25;
  base.receiveShadow = true;
  g.add(base);

  const sanctum = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.4, 1.5), marbleMat);
  sanctum.position.y = 1.2;
  sanctum.castShadow = true;
  g.add(sanctum);

  const shikhar = new THREE.Mesh(new THREE.ConeGeometry(1.15, 1.5, 4), saffronMat);
  shikhar.rotation.y = Math.PI / 4;
  shikhar.position.y = 2.65;
  shikhar.castShadow = true;
  g.add(shikhar);

  const kalash = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), goldMat);
  kalash.position.y = 3.48;
  g.add(kalash);

  // Glowing warm diya/arch inside
  const diya = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 8, 8),
    new THREE.MeshBasicMaterial({ color: 0xfbbf24 })
  );
  diya.position.set(0, 1.15, 0.78);
  g.add(diya);

  return {
    group: g,
    collider: {
      id: `mandir-${Math.round(x)}-${Math.round(z)}`,
      minX: x - 1.3,
      maxX: x + 1.3,
      minZ: z - 1.3,
      maxZ: z + 1.3,
      height: 3.5,
      kind: 'prop',
    },
  };
}

export function createMumbaiCity(): CityMapData {
  const group = new THREE.Group();
  const colliders: ColliderBox[] = [];
  const roads: RoadRect[] = [];
  const buildingMaterials: THREE.MeshStandardMaterial[] = [];
  const streetGroundLightPools: THREE.Mesh[] = [];

  const worldBounds = {
    minX: -104,
    maxX: 138,
    minZ: -138,
    maxZ: 138,
  };

  const districts: DistrictZone[] = [
    { name: 'MARINE DRIVE & PROMENADE', minX: -115, maxX: -60, minZ: -145, maxZ: 20 },
    { name: 'CHOWPATTY BEACH', minX: -115, maxX: -60, minZ: 20, maxZ: 145 },
    { name: 'COLABA CAUSEWAY', minX: -60, maxX: 0, minZ: -145, maxZ: 0 },
    { name: 'DONGRI SLUMS & BAZAAR', minX: 0, maxX: 145, minZ: -145, maxZ: 0 },
    { name: 'NARIMAN POINT DOWNTOWN', minX: -60, maxX: 0, minZ: 0, maxZ: 145 },
    { name: 'BANDRA WEST', minX: 0, maxX: 145, minZ: 0, maxZ: 145 },
  ];

  // 1. Realistic Animated Reflective Ocean Water
  const waterNormalMap = createWaterNormalMap();
  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x0369a1,
    roughness: 0.14,
    metalness: 0.78,
    normalMap: waterNormalMap,
    normalScale: new THREE.Vector2(0.55, 0.55),
    envMapIntensity: 1.35,
  });
  const waterMesh = new THREE.Mesh(new THREE.PlaneGeometry(800, 800), waterMat);
  waterMesh.rotation.x = -Math.PI / 2;
  waterMesh.position.set(16, -0.65, 0);
  waterMesh.receiveShadow = true;
  group.add(waterMesh);

  // 2. Sandy Beach Coastline on All 4 Perimeter Edges
  const sandTex = createPavementTexture('#d4b483', 2, 12, 48);
  const sandMat = new THREE.MeshStandardMaterial({ map: sandTex, roughness: 0.92 });

  const westBeach = new THREE.Mesh(new THREE.PlaneGeometry(36, 320), sandMat);
  westBeach.rotation.x = -Math.PI / 2;
  westBeach.position.set(-118, -0.15, 0);
  westBeach.receiveShadow = true;
  group.add(westBeach);

  const eastBeach = new THREE.Mesh(new THREE.PlaneGeometry(38, 320), sandMat);
  eastBeach.rotation.x = -Math.PI / 2;
  eastBeach.position.set(154, -0.15, 0);
  eastBeach.receiveShadow = true;
  group.add(eastBeach);

  const northBeach = new THREE.Mesh(new THREE.PlaneGeometry(320, 38), sandMat);
  northBeach.rotation.x = -Math.PI / 2;
  northBeach.position.set(18, -0.15, -154);
  northBeach.receiveShadow = true;
  group.add(northBeach);

  const southBeach = new THREE.Mesh(new THREE.PlaneGeometry(320, 38), sandMat);
  southBeach.rotation.x = -Math.PI / 2;
  southBeach.position.set(18, -0.15, 154);
  southBeach.receiveShadow = true;
  group.add(southBeach);

  // Beach Umbrellas along Chowpatty Beach
  const bColors = [0xef4444, 0x3b82f6, 0xfacc15, 0x10b981];
  for (let z = -110; z <= 110; z += 24) {
    const umbGroup = new THREE.Group();
    umbGroup.position.set(-114, 0, z);
    const uColor = bColors[Math.abs(z) % bColors.length];
    const uCone = new THREE.Mesh(
      new THREE.ConeGeometry(1.4, 0.45, 8),
      new THREE.MeshStandardMaterial({ color: uColor, roughness: 0.6 })
    );
    uCone.position.y = 1.9;
    const uPole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 2.0, 6),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc })
    );
    uPole.position.y = 1.0;
    umbGroup.add(uPole);
    umbGroup.add(uCone);
    group.add(umbGroup);
  }

  // 3. Textured Playable City Ground & Sidewalk Pavers
  const sidewalkTex = createPavementTexture('#64748b', 6, 36, 40);
  const cityGround = new THREE.Mesh(
    new THREE.PlaneGeometry(242, 276),
    new THREE.MeshStandardMaterial({ map: sidewalkTex, roughness: 0.92 })
  );
  cityGround.rotation.x = -Math.PI / 2;
  cityGround.position.set(18, -0.04, 0);
  cityGround.receiveShadow = true;
  group.add(cityGround);

  // Marine Drive Promenade & Seawall on West Shore
  const promenadeTex = createPavementTexture('#c2b29b', 4, 4, 56);
  const promenade = new THREE.Mesh(
    new THREE.BoxGeometry(16, 0.35, 280),
    new THREE.MeshStandardMaterial({ map: promenadeTex, roughness: 0.88 })
  );
  promenade.position.set(-99, 0.12, 0);
  promenade.receiveShadow = true;
  group.add(promenade);

  const seawall = new THREE.Mesh(
    new THREE.BoxGeometry(1.6, 1.25, 280),
    new THREE.MeshStandardMaterial({ color: 0x9ca3af, roughness: 0.85 })
  );
  seawall.position.set(-106.2, 0.6, 0);
  seawall.castShadow = true;
  seawall.receiveShadow = true;
  group.add(seawall);

  colliders.push({
    id: 'seawall',
    minX: -108,
    maxX: -104,
    minZ: -145,
    maxZ: 145,
    height: 1.5,
    kind: 'seawall',
  });

  // Marine Drive Palm Trees & Tetrapods
  const tetraMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.9 });
  for (let z = -128; z <= 128; z += 12) {
    const tetra = new THREE.Mesh(new THREE.DodecahedronGeometry(1.3, 0), tetraMat);
    tetra.position.set(-108.8, 0, z);
    tetra.rotation.set(z * 0.25, z * 0.35, 0);
    group.add(tetra);
  }

  for (let z = -120; z <= 120; z += 18) {
    group.add(buildPalmTree(-94, z));
  }

  // 4. High-Detail Textured City Asphalt Road Network
  const asphaltTex = createAsphaltTextures();
  const asphaltMat = new THREE.MeshStandardMaterial({
    map: asphaltTex.map,
    bumpMap: asphaltTex.bumpMap,
    bumpScale: 0.04,
    roughness: 0.86,
    metalness: 0.06,
  });
  const yellowLineMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
  const stripeMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });

  const roadCentersX = [-82, 0, 82];
  const roadCentersZ = [-82, 0, 82];
  const roadWidth = 18;
  const roadSpan = 276;

  for (const rx of roadCentersX) {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(roadWidth, roadSpan), asphaltMat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(rx, 0.01, 0);
    mesh.receiveShadow = true;
    group.add(mesh);
    roads.push({ x: rx - roadWidth / 2, z: -roadSpan / 2, width: roadWidth, depth: roadSpan });

    for (let z = -130; z <= 130; z += 10) {
      if (roadCentersZ.some((rz) => Math.abs(z - rz) < 10)) continue;
      const dash = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 4.5), yellowLineMat);
      dash.rotation.x = -Math.PI / 2;
      dash.position.set(rx, 0.025, z);
      group.add(dash);
    }
  }

  const asphaltMatH = asphaltMat.clone();
  const mapH = asphaltTex.map.clone();
  mapH.needsUpdate = true;
  mapH.repeat.set(36, 3);
  asphaltMatH.map = mapH;

  for (const rz of roadCentersZ) {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(240, roadWidth), asphaltMatH);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(22, 0.015, rz);
    mesh.receiveShadow = true;
    group.add(mesh);
    roads.push({ x: -98, z: rz - roadWidth / 2, width: 240, depth: roadWidth });

    for (let x = -72; x <= 132; x += 10) {
      if (roadCentersX.some((rx) => Math.abs(x - rx) < 10)) continue;
      const dash = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 0.32), stripeMat);
      dash.rotation.x = -Math.PI / 2;
      dash.position.set(x, 0.025, rz);
      group.add(dash);
    }
  }

  // Zebra crossings at central junction (0, 0)
  for (let i = -3; i <= 3; i++) {
    const zCrossN = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 3.8), stripeMat);
    zCrossN.rotation.x = -Math.PI / 2;
    zCrossN.position.set(i * 2.3, 0.03, -11.5);
    group.add(zCrossN);

    const zCrossS = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 3.8), stripeMat);
    zCrossS.rotation.x = -Math.PI / 2;
    zCrossS.position.set(i * 2.3, 0.03, 11.5);
    group.add(zCrossS);
  }

  // Indian Black & Yellow Painted Curbstones along central crossroads & Marine Drive edge
  const curbYellowMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.7 });
  const curbBlackMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.8 });
  for (let z = -66; z <= 66; z += 4) {
    if (Math.abs(z) < 12) continue;
    const mat = Math.floor((z + 100) / 4) % 2 === 0 ? curbYellowMat : curbBlackMat;
    for (const cx of [-9.4, 9.4]) {
      const curb = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.14, 3.8), mat);
      curb.position.set(cx, 0.07, z);
      group.add(curb);
    }
  }

  // -------------------------------------------------------------
  // 5. DISTRICT 1: NARIMAN POINT — ONLY 3 ICONIC SKYSCRAPERS + SEA-FACE SOCIETY
  // -------------------------------------------------------------
  const narimanBase = new THREE.Mesh(
    new THREE.BoxGeometry(62, 0.28, 62),
    new THREE.MeshStandardMaterial({ map: createPavementTexture('#475569', 5, 10, 10), roughness: 0.85 })
  );
  narimanBase.position.set(-41, 0.14, 41);
  narimanBase.receiveShadow = true;
  group.add(narimanBase);

  interface SkyscraperSpec {
    id: string;
    x: number;
    z: number;
    w: number;
    d: number;
    h: number;
    wallColor: string;
    winColor: string;
    litColor: string;
    spireHeight?: number;
    antenna?: boolean;
    hasHelipad?: boolean;
    nameSign?: string;
  }

  // Keep only 3 skyscrapers total in the city so skyline feels authentically Indian!
  const skyscrapers: SkyscraperSpec[] = [
    {
      id: 'tower-air-india',
      x: -56,
      z: 26,
      w: 19,
      d: 19,
      h: 78,
      wallColor: '#0284c7',
      winColor: '#0369a1',
      litColor: '#e0f2fe',
      spireHeight: 12,
      nameSign: 'AIR INDIA TOWER',
    },
    {
      id: 'tower-express',
      x: -56,
      z: 56,
      w: 20,
      d: 18,
      h: 66,
      wallColor: '#334155',
      winColor: '#38bdf8',
      litColor: '#ffffff',
      spireHeight: 9,
      nameSign: 'EXPRESS TOWERS',
    },
    {
      id: 'tower-oberoi',
      x: -26,
      z: 56,
      w: 18,
      d: 20,
      h: 72,
      wallColor: '#0f172a',
      winColor: '#0ea5e9',
      litColor: '#fef08a',
      antenna: true,
      hasHelipad: true,
      nameSign: 'THE TRIDENT NARIMAN',
    },
  ];

  for (const s of skyscrapers) {
    const tex = createUniqueWindowTextures(s.wallColor, s.winColor, s.litColor, 'glass');
    const uRep = Math.round(s.w / 4);
    const vRep = Math.round(s.h / 7);
    tex.map.repeat.set(uRep, vRep);
    tex.emissiveMap.repeat.set(uRep, vRep);

    const bMat = new THREE.MeshStandardMaterial({
      map: tex.map,
      emissiveMap: tex.emissiveMap,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.9,
      metalness: 0.82,
      roughness: 0.16,
      envMapIntensity: 1.4,
    });
    buildingMaterials.push(bMat);

    const mesh = new THREE.Mesh(new THREE.BoxGeometry(s.w, s.h, s.d), bMat);
    mesh.position.set(s.x, s.h / 2 + 0.2, s.z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);

    const crown = new THREE.Mesh(
      new THREE.BoxGeometry(s.w - 1, 3.5, s.d - 1),
      new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.85, roughness: 0.18 })
    );
    crown.position.set(s.x, s.h + 1.8, s.z);
    crown.castShadow = true;
    group.add(crown);

    if (s.spireHeight) {
      const spire = new THREE.Mesh(
        new THREE.ConeGeometry(1.2, s.spireHeight, 8),
        new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.2 })
      );
      spire.position.set(s.x, s.h + 3.5 + s.spireHeight / 2, s.z);
      group.add(spire);

      const beacon = new THREE.Mesh(
        new THREE.SphereGeometry(0.35, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0xef4444 })
      );
      beacon.position.set(s.x, s.h + 3.5 + s.spireHeight + 0.35, s.z);
      group.add(beacon);
    }

    if (s.antenna) {
      const pole = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.28, 12, 6),
        new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.9 })
      );
      pole.position.set(s.x, s.h + 9, s.z);
      group.add(pole);

      const blinker = new THREE.Mesh(
        new THREE.SphereGeometry(0.35, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0xef4444 })
      );
      blinker.position.set(s.x, s.h + 15, s.z);
      group.add(blinker);
    }

    if (s.hasHelipad) {
      const helipad = new THREE.Mesh(
        new THREE.PlaneGeometry(11, 11),
        new THREE.MeshBasicMaterial({ color: 0xfacc15 })
      );
      helipad.rotation.x = -Math.PI / 2;
      helipad.position.set(s.x, s.h + 3.6, s.z);
      group.add(helipad);
    }

    if (s.nameSign) {
      attachWallSign(group, s.x, s.z, s.w, s.d, 4.2, 'N', s.nameSign, 'NARIMAN POINT • DOWNTOWN', '#0f172a', '#38bdf8', Math.min(s.w - 2, 14), 2.4);
    }

    colliders.push({
      id: s.id,
      minX: s.x - s.w / 2,
      maxX: s.x + s.w / 2,
      minZ: s.z - s.d / 2,
      maxZ: s.z + s.d / 2,
      height: s.h,
      kind: 'building',
    });
  }

  // 4th plot in Nariman Point converted into a classic 5-floor Indian Society!
  buildIndianSocietyBuilding(
    {
      id: 'nariman-samudra-chs',
      x: -26,
      z: 26,
      w: 20,
      d: 20,
      h: 17.5,
      floors: 5,
      wallColor: '#f3e8d2',
      trimColor: 0xc2b29b,
      societySign: {
        title: 'SAMUDRA DARSHAN C.H.S.',
        subtitle: '5 FLOORS • NARIMAN POINT • EST 1986',
        bg: '#1e3a5f',
        fg: '#ffffff',
        side: 'N',
      },
    },
    group,
    colliders,
    buildingMaterials
  );

  // -------------------------------------------------------------
  // 6. DISTRICT 2: DONGRI — AUTHENTIC DENSE SLUMS & CHAWLS
  // -------------------------------------------------------------
  const dongriBase = new THREE.Mesh(
    new THREE.BoxGeometry(62, 0.18, 62),
    new THREE.MeshStandardMaterial({ color: 0x78716c, roughness: 0.96 })
  );
  dongriBase.position.set(41, 0.09, -41);
  dongriBase.receiveShadow = true;
  group.add(dongriBase);

  const dongriSignTex = createSignTexture('DONGRI BAZAAR', 'FISH WHARF • CHAWLS • NAKA', '#451a03', '#facc15');
  const dongriSign = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 2.8),
    new THREE.MeshBasicMaterial({ map: dongriSignTex })
  );
  dongriSign.position.set(16, 5.2, -12);
  group.add(dongriSign);

  interface SlumHutSpec {
    id: string;
    x: number;
    z: number;
    w: number;
    d: number;
    h: number;
    tint: string;
    roofTarp: number;
    angle: number;
  }

  const slumHuts: SlumHutSpec[] = [
    { id: 'dongri-1', x: 22, z: -58, w: 9, d: 8, h: 6.5, tint: '#b45309', roofTarp: 0x1d4ed8, angle: 0.05 },
    { id: 'dongri-2', x: 33, z: -58, w: 10, d: 9, h: 7.2, tint: '#78350f', roofTarp: 0x2563eb, angle: -0.08 },
    { id: 'dongri-3', x: 45, z: -58, w: 8, d: 8, h: 5.8, tint: '#92400e', roofTarp: 0x0284c7, angle: 0.12 },
    { id: 'dongri-4', x: 57, z: -58, w: 10, d: 8, h: 7.5, tint: '#a16207', roofTarp: 0x059669, angle: -0.06 },

    { id: 'dongri-5', x: 22, z: -43, w: 8, d: 9, h: 7.0, tint: '#713f12', roofTarp: 0x1e3a8a, angle: -0.1 },
    { id: 'dongri-6', x: 33, z: -43, w: 9, d: 8, h: 6.2, tint: '#854d0e', roofTarp: 0xd97706, angle: 0.08 },
    { id: 'dongri-7', x: 45, z: -43, w: 9, d: 9, h: 8.0, tint: '#451a03', roofTarp: 0x2563eb, angle: -0.04 },
    { id: 'dongri-8', x: 57, z: -43, w: 8, d: 8, h: 6.4, tint: '#78350f', roofTarp: 0x15803d, angle: 0.15 },

    { id: 'dongri-9', x: 22, z: -27, w: 9, d: 8, h: 6.8, tint: '#a16207', roofTarp: 0x1d4ed8, angle: 0.08 },
    { id: 'dongri-10', x: 33, z: -27, w: 8, d: 9, h: 7.4, tint: '#713f12', roofTarp: 0xb45309, angle: -0.12 },
    { id: 'dongri-11', x: 45, z: -27, w: 10, d: 8, h: 5.9, tint: '#854d0e', roofTarp: 0x2563eb, angle: 0.04 },
    { id: 'dongri-12', x: 57, z: -27, w: 8, d: 8, h: 7.1, tint: '#451a03', roofTarp: 0x0284c7, angle: -0.07 },
  ];

  for (const h of slumHuts) {
    const hutGroup = new THREE.Group();
    hutGroup.position.set(h.x, 0.2, h.z);
    hutGroup.rotation.y = h.angle;

    const tex = createUniqueWindowTextures(h.tint, '#0f172a', '#fef08a', 'slum');
    const hutMat = new THREE.MeshStandardMaterial({
      map: tex.map,
      emissiveMap: tex.emissiveMap,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.9,
      roughness: 0.95,
    });
    buildingMaterials.push(hutMat);
    const hutMesh = new THREE.Mesh(new THREE.BoxGeometry(h.w, h.h, h.d), hutMat);
    hutMesh.position.y = h.h / 2;
    hutMesh.castShadow = true;
    hutMesh.receiveShadow = true;
    hutGroup.add(hutMesh);

    const roofTarpMat = new THREE.MeshStandardMaterial({ color: h.roofTarp, roughness: 0.7, side: THREE.DoubleSide });
    const roof = new THREE.Mesh(new THREE.BoxGeometry(h.w + 0.8, 0.22, h.d + 0.8), roofTarpMat);
    roof.position.set(0, h.h + 0.2, 0);
    roof.rotation.x = 0.08;
    roof.rotation.z = (Math.random() - 0.5) * 0.08;
    roof.castShadow = true;
    hutGroup.add(roof);

    const tire = new THREE.Mesh(
      new THREE.TorusGeometry(0.65, 0.2, 8, 12),
      new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.9 })
    );
    tire.rotation.x = Math.PI / 2;
    tire.position.set((Math.random() - 0.5) * (h.w * 0.4), h.h + 0.45, (Math.random() - 0.5) * (h.d * 0.4));
    hutGroup.add(tire);

    group.add(hutGroup);

    colliders.push({
      id: h.id,
      minX: h.x - h.w / 2,
      maxX: h.x + h.w / 2,
      minZ: h.z - h.d / 2,
      maxZ: h.z + h.d / 2,
      height: h.h,
      kind: 'building',
    });
  }

  // -------------------------------------------------------------
  // 7. DISTRICT 3: COLABA CAUSEWAY — 4–5 FLOOR HERITAGE & INDIAN SOCIETIES
  // -------------------------------------------------------------
  const colabaBase = new THREE.Mesh(
    new THREE.BoxGeometry(62, 0.22, 62),
    new THREE.MeshStandardMaterial({ map: createPavementTexture('#94a3b8', 5, 10, 10), roughness: 0.9 })
  );
  colabaBase.position.set(-41, 0.11, -41);
  colabaBase.receiveShadow = true;
  group.add(colabaBase);

  const colabaSocieties: IndianSocietyOpts[] = [
    {
      id: 'colaba-leopold',
      x: -57,
      z: -57,
      w: 22,
      d: 22,
      h: 16.5,
      floors: 5,
      wallColor: '#e9d8a6',
      trimColor: 0xb49c73,
      style: 'colonial',
      societySign: {
        title: 'NAVRANG MANSION C.H.S.',
        subtitle: '5 FLOORS • COLABA CAUSEWAY',
        bg: '#451a03',
        fg: '#fef08a',
        side: 'S',
      },
      shopSign: {
        title: 'LEOPOLD CAFE',
        subtitle: 'COLABA • EST 1871',
        bg: '#7f1d1d',
        fg: '#ffffff',
        side: 'S',
        awningColor: 0xb91c1c,
      },
    },
    {
      id: 'colaba-hotel',
      x: -25,
      z: -57,
      w: 22,
      d: 22,
      h: 17.5,
      floors: 5,
      wallColor: '#df8c6c',
      trimColor: 0xe7d8c9,
      style: 'colonial',
      societySign: {
        title: 'LAXMI NIWAS C.H.S. LTD.',
        subtitle: 'HERITAGE WING • 5 FLOORS',
        bg: '#7c2d12',
        fg: '#fde68a',
        side: 'E',
      },
    },
    {
      id: 'colaba-vadapav',
      x: -57,
      z: -25,
      w: 22,
      d: 22,
      h: 14.5,
      floors: 4,
      wallColor: '#f3e8d2',
      trimColor: 0xd6c7b2,
      style: 'indian_society',
      societySign: {
        title: 'SEAGULL APARTMENTS C.H.S.',
        subtitle: '4 FLOORS • COLABA WEST',
        bg: '#1e3a5f',
        fg: '#ffffff',
        side: 'S',
      },
      shopSign: {
        title: 'SHARMA VADA PAV',
        subtitle: 'GARAM CHAI & SNACKS',
        bg: '#065f46',
        fg: '#ffffff',
        side: 'S',
        awningColor: 0xd97706,
      },
    },
    {
      id: 'colaba-arcade',
      x: -25,
      z: -25,
      w: 22,
      d: 22,
      h: 16.0,
      floors: 5,
      wallColor: '#d9e2ec',
      trimColor: 0x94a3b8,
      style: 'indian_society',
      societySign: {
        title: 'SAHYADRI CO-OP SOCIETY',
        subtitle: '5 FLOORS • A & B WING • COLABA',
        bg: '#0f172a',
        fg: '#fde047',
        side: 'E',
      },
    },
  ];

  for (const b of colabaSocieties) {
    buildIndianSocietyBuilding(b, group, colliders, buildingMaterials);
  }

  // -------------------------------------------------------------
  // 8. DISTRICT 4: BANDRA WEST — 4–5 FLOOR INDIAN HOUSING SOCIETIES
  // -------------------------------------------------------------
  const bandraBase = new THREE.Mesh(
    new THREE.BoxGeometry(62, 0.22, 62),
    new THREE.MeshStandardMaterial({ map: createPavementTexture('#94a3b8', 5, 10, 10), roughness: 0.9 })
  );
  bandraBase.position.set(41, 0.11, 41);
  bandraBase.receiveShadow = true;
  group.add(bandraBase);

  const bandraSocieties: IndianSocietyOpts[] = [
    {
      id: 'bandra-bakery',
      x: 22,
      z: 25,
      w: 16,
      d: 18,
      h: 15.5,
      floors: 4,
      wallColor: '#f4ccb4',
      trimColor: 0xe7d8c9,
      style: 'indian_society',
      societySign: {
        title: 'SHREE GANESH C.H.S.',
        subtitle: '4 FLOORS • PALI HILL BANDRA',
        bg: '#7c2d12',
        fg: '#fef08a',
        side: 'N',
      },
      shopSign: {
        title: 'BANDRA BAKERY',
        subtitle: 'PAV • BUN MASKA • BISCUITS',
        bg: '#831843',
        fg: '#ffffff',
        side: 'S',
        awningColor: 0xbe123c,
      },
    },
    {
      id: 'bandra-apts',
      x: 57,
      z: 25,
      w: 22,
      d: 22,
      h: 18.0,
      floors: 5,
      wallColor: '#f5e1a4',
      trimColor: 0xd6c7b2,
      style: 'indian_society',
      societySign: {
        title: 'GOKULDHAM CO-OP SOCIETY',
        subtitle: '5 FLOORS • B-WING • BANDRA WEST',
        bg: '#15803d',
        fg: '#fef08a',
        side: 'N',
      },
    },
    {
      id: 'bandra-medical',
      x: 25,
      z: 57,
      w: 21,
      d: 21,
      h: 14.5,
      floors: 4,
      wallColor: '#cde2d8',
      trimColor: 0x94a3b8,
      style: 'indian_society',
      societySign: {
        title: 'AASHIRWAD PALACE C.H.S.',
        subtitle: '4 FLOORS • MUMBAI-400050',
        bg: '#1e3a8a',
        fg: '#ffffff',
        side: 'W',
      },
      shopSign: {
        title: 'MUMBAI MEDICAL',
        subtitle: '24 HRS CHEMIST & DRUGS',
        bg: '#047857',
        fg: '#ffffff',
        side: 'S',
        awningColor: 0x059669,
      },
    },
    {
      id: 'bandra-mall',
      x: 57,
      z: 57,
      w: 22,
      d: 22,
      h: 17.5,
      floors: 5,
      wallColor: '#e4d4d8',
      trimColor: 0xcbd5e1,
      style: 'indian_society',
      societySign: {
        title: 'OM SAI KRIPA APARTMENTS',
        subtitle: '5 FLOORS • BANDRA WEST C.H.S.',
        bg: '#581c87',
        fg: '#fef08a',
        side: 'N',
      },
    },
  ];

  for (const b of bandraSocieties) {
    buildIndianSocietyBuilding(b, group, colliders, buildingMaterials);
  }

  // -------------------------------------------------------------
  // 9. OUTER RING 4–5 FLOOR INDIAN RESIDENTIAL SOCIETIES
  // -------------------------------------------------------------
  const outerSocieties: IndianSocietyOpts[] = [
    {
      id: 'north-w',
      x: -41,
      z: -118,
      w: 22,
      d: 24,
      h: 16.5,
      floors: 5,
      wallColor: '#eadbc8',
      trimColor: 0xbca88e,
      societySign: {
        title: 'MATOSHREE SADAN C.H.S.',
        subtitle: '5 FLOORS • NORTH COLABA',
        bg: '#9a3412',
        fg: '#fef08a',
        side: 'S',
      },
    },
    {
      id: 'north-e',
      x: 41,
      z: -118,
      w: 24,
      d: 24,
      h: 14.5,
      floors: 4,
      wallColor: '#e5a88b',
      trimColor: 0xd6d3d1,
      societySign: {
        title: 'SHIV SHAKTI RESIDENCY',
        subtitle: '4 FLOORS • DONGRI HEIGHTS',
        bg: '#7f1d1d',
        fg: '#ffffff',
        side: 'S',
      },
    },
    {
      id: 'south-w',
      x: -41,
      z: 118,
      w: 24,
      d: 24,
      h: 17.5,
      floors: 5,
      wallColor: '#dbe7f3',
      trimColor: 0x94a3b8,
      societySign: {
        title: 'MARINE VIEW CO-OP SOCIETY',
        subtitle: '5 FLOORS • NARIMAN SOUTH',
        bg: '#0f172a',
        fg: '#38bdf8',
        side: 'N',
      },
    },
    {
      id: 'south-e',
      x: 41,
      z: 118,
      w: 24,
      d: 24,
      h: 15.0,
      floors: 4,
      wallColor: '#f6e7c1',
      trimColor: 0xc2b29b,
      societySign: {
        title: 'MANGAL MURTI C.H.S. LTD.',
        subtitle: '4 FLOORS • SOUTH BANDRA',
        bg: '#166534',
        fg: '#fef08a',
        side: 'N',
      },
    },
    {
      id: 'east-n',
      x: 118,
      z: -41,
      w: 24,
      d: 24,
      h: 14.0,
      floors: 4,
      wallColor: '#d9a074',
      trimColor: 0x78716c,
      societySign: {
        title: 'SANGAM NAGAR CHAWL C.H.S.',
        subtitle: '4 FLOORS • EAST BAZAAR',
        bg: '#451a03',
        fg: '#facc15',
        side: 'W',
      },
    },
    {
      id: 'east-s',
      x: 118,
      z: 41,
      w: 24,
      d: 24,
      h: 17.0,
      floors: 5,
      wallColor: '#e9d5e8',
      trimColor: 0x94a3b8,
      societySign: {
        title: 'VASANT VIHAR APARTMENTS',
        subtitle: '5 FLOORS • BANDRA EAST',
        bg: '#1e3a5f',
        fg: '#fef9c3',
        side: 'W',
      },
    },
  ];

  for (const ob of outerSocieties) {
    buildIndianSocietyBuilding(ob, group, colliders, buildingMaterials);
  }

  // -------------------------------------------------------------
  // 10. AUTHENTIC MUMBAI TREES (BANYAN, NEEM, GULMOHAR & PALMS)
  // -------------------------------------------------------------
  for (let z = -120; z <= 120; z += 24) {
    if (Math.abs(z) < 14) continue;
    group.add(buildPalmTree(-102, z));
    const foliage = Math.abs(z) % 48 === 0 ? 0x991b1b : 0x15803d;
    group.add(buildLeafyTree(-78, z, 1.05, foliage));
  }

  const colabaTreeLocs = [
    [-68, -45], [-68, -15], [-68, 15],
    [-14, -68], [-14, -40], [-14, -18],
  ];
  for (const [tx, tz] of colabaTreeLocs) {
    group.add(buildLeafyTree(tx, tz, 0.95, 0x166534));
  }

  const cityTreeLocs = [
    [14, -68], [14, -45], [14, -18],
    [68, -68], [68, -35], [68, -12],
    [14, 18], [14, 45], [14, 68],
    [68, 18], [68, 48], [68, 70],
    [-68, 45], [-68, 70], [-14, 45], [-14, 70],
  ];
  for (const [tx, tz] of cityTreeLocs) {
    group.add(buildLeafyTree(tx, tz, 1.0, 0x15803d));
  }

  // -------------------------------------------------------------
  // 11. INDIAN STREET VENDORS, BEST BUS STOPS & ROADSIDE MANDIR
  // -------------------------------------------------------------
  const vendorStalls: { name: string; position: THREE.Vector3; type: string }[] = [];
  const vendorConfigs = [
    { type: 'coconut' as const, x: -92, z: 42, yaw: -Math.PI / 2 },
    { type: 'bhutta' as const, x: -92, z: 12, yaw: -Math.PI / 2 },
    { type: 'coconut' as const, x: -92, z: -45, yaw: -Math.PI / 2 },
    { type: 'chai' as const, x: 15, z: -25, yaw: Math.PI / 2 },
    { type: 'chai' as const, x: -38, z: -46, yaw: 0 },
    { type: 'chaat' as const, x: 28, z: 15, yaw: Math.PI },
    { type: 'chaat' as const, x: -35, z: 15, yaw: 0 },
  ];

  for (const vc of vendorConfigs) {
    const v = buildVendorThela(vc.type, vc.x, vc.z, vc.yaw);
    group.add(v.group);
    colliders.push(v.collider);
    vendorStalls.push({
      name: v.label,
      position: new THREE.Vector3(vc.x, 0, vc.z),
      type: vc.type,
    });
  }

  // Classic Mumbai Red BEST Bus Stop Shelters on safe sidewalk strips
  const busStopSpecs = [
    { x: -93, z: -30, yaw: Math.PI / 2, name: 'MARINE DRIVE • ROUTE 101' },
    { x: 11.5, z: 36, yaw: -Math.PI / 2, name: 'BANDRA WEST • ROUTE 211' },
    { x: -11.5, z: -30, yaw: Math.PI / 2, name: 'COLABA DEPOT • ROUTE 1' },
  ];
  for (const bs of busStopSpecs) {
    const stop = buildBestBusStop(bs.x, bs.z, bs.yaw, bs.name);
    group.add(stop.group);
    colliders.push(stop.collider);
  }

  // Roadside Mini Mandir at Colaba corner sidewalk
  const mandir = buildRoadsideMandir(-11.8, -56);
  group.add(mandir.group);
  colliders.push(mandir.collider);

  // -------------------------------------------------------------
  // 12. STREETLIGHTS & QUEEN'S NECKLACE ILLUMINATION POOLS
  // -------------------------------------------------------------
  const streetlightBulbs: THREE.Mesh[] = [];

  function addStreetlightPost(x: number, z: number, armDir: 1 | -1): void {
    const l = new THREE.Group();
    l.position.set(x, 0, z);

    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 6.2, 6), new THREE.MeshStandardMaterial({ color: 0x334155 }));
    post.position.y = 3.1;
    l.add(post);

    const arm = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.12, 0.12), new THREE.MeshStandardMaterial({ color: 0x334155 }));
    arm.position.set(armDir * 0.6, 6.1, 0);
    l.add(arm);

    const bulbMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x000000, roughness: 0.2 });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 8), bulbMat);
    bulb.position.set(armDir * 1.2, 5.9, 0);
    l.add(bulb);
    streetlightBulbs.push(bulb);
    group.add(l);

    const poolMat = new THREE.MeshBasicMaterial({
      map: createLightPoolTexture(),
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(16, 16), poolMat);
    pool.rotation.x = -Math.PI / 2;
    pool.position.set(x + armDir * 1.2, 0.04, z);
    group.add(pool);
    streetGroundLightPools.push(pool);
  }

  for (let z = -120; z <= 120; z += 24) {
    if (Math.abs(z) < 12) continue;
    addStreetlightPost(-10, z, 1);
    addStreetlightPost(10, z, -1);
  }

  // Marine Drive Seaface Promenade (Queen's Necklace!)
  for (let z = -120; z <= 120; z += 18) {
    addStreetlightPost(-92, z, 1);
  }

  for (let x = -80; x <= 120; x += 32) {
    if (Math.abs(x) < 16) continue;
    addStreetlightPost(x, -10, 1);
    addStreetlightPost(x, 10, -1);
  }

  return {
    group,
    colliders,
    roads,
    districts,
    worldBounds,
    waterMesh,
    waterNormalMap,
    streetlightBulbs,
    streetGroundLightPools,
    buildingMaterials,
    vendorStalls,
  };
}
