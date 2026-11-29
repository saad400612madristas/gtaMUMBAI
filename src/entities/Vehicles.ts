import * as THREE from 'three';
import type { VehicleConfig, VehicleInstance, VehicleKind } from '../types';

export const VEHICLE_CONFIGS: Record<VehicleKind, VehicleConfig> = {
  auto: {
    kind: 'auto',
    label: 'Kaali-Peeli Auto',
    maxSpeed: 21, reverseSpeed: 8, accel: 18, brakeDecel: 26, drag: 4.5,
    turnSpeed: 2.8, radius: 1.55, halfLength: 1.45, halfWidth: 0.85,
    hornFreqs: [490, 615], exitOffsetX: -1.65, maxHp: 75,
  },
  taxi: {
    kind: 'taxi',
    label: 'Kaali-Peeli Taxi',
    maxSpeed: 28, reverseSpeed: 10, accel: 19, brakeDecel: 28, drag: 3.8,
    turnSpeed: 2.3, radius: 2.1, halfLength: 2.1, halfWidth: 1.0,
    hornFreqs: [370, 466], exitOffsetX: -1.85, maxHp: 110,
  },
  bus: {
    kind: 'bus',
    label: 'BEST City Bus',
    maxSpeed: 19, reverseSpeed: 7, accel: 11, brakeDecel: 20, drag: 3.0,
    turnSpeed: 1.5, radius: 3.5, halfLength: 4.2, halfWidth: 1.35,
    hornFreqs: [185, 233], exitOffsetX: -2.4, maxHp: 200,
  },
  hatchback: {
    kind: 'hatchback',
    label: 'Desi Hatchback',
    maxSpeed: 30, reverseSpeed: 11, accel: 21, brakeDecel: 30, drag: 3.6,
    turnSpeed: 2.45, radius: 2.0, halfLength: 1.95, halfWidth: 0.96,
    hornFreqs: [410, 515], exitOffsetX: -1.8, maxHp: 100,
  },
  police: {
    kind: 'police',
    label: 'Mumbai Police Jeep',
    maxSpeed: 33, reverseSpeed: 12, accel: 25, brakeDecel: 32, drag: 3.4,
    turnSpeed: 2.7, radius: 2.2, halfLength: 2.15, halfWidth: 1.05,
    hornFreqs: [480, 580], exitOffsetX: -1.9, maxHp: 140,
  },
  // === NEW INDIAN VEHICLES ===
  scooter: {
    kind: 'scooter',
    label: 'Hero Splendor Scooter',
    maxSpeed: 22, reverseSpeed: 5, accel: 20, brakeDecel: 24, drag: 5.0,
    turnSpeed: 3.4, radius: 0.9, halfLength: 0.95, halfWidth: 0.42,
    hornFreqs: [600, 740], exitOffsetX: -1.0, maxHp: 40,
  },
  sumo: {
    kind: 'sumo',
    label: 'Tata Sumo',
    maxSpeed: 26, reverseSpeed: 9, accel: 16, brakeDecel: 24, drag: 3.5,
    turnSpeed: 2.0, radius: 2.4, halfLength: 2.4, halfWidth: 1.15,
    hornFreqs: [300, 380], exitOffsetX: -2.0, maxHp: 160,
  },
  ambassador: {
    kind: 'ambassador',
    label: 'Hindustan Ambassador',
    maxSpeed: 24, reverseSpeed: 9, accel: 15, brakeDecel: 22, drag: 4.0,
    turnSpeed: 2.1, radius: 2.0, halfLength: 2.0, halfWidth: 1.0,
    hornFreqs: [340, 430], exitOffsetX: -1.85, maxHp: 120,
  },
  tempo: {
    kind: 'tempo',
    label: 'Vikram Tempo',
    maxSpeed: 18, reverseSpeed: 7, accel: 13, brakeDecel: 20, drag: 4.2,
    turnSpeed: 2.2, radius: 1.8, halfLength: 1.9, halfWidth: 1.0,
    hornFreqs: [420, 530], exitOffsetX: -1.7, maxHp: 90,
  },
};

function makeWheel(radius: number, width: number): THREE.Mesh {
  const geo = new THREE.CylinderGeometry(radius, radius, width, 16);
  geo.rotateZ(Math.PI / 2);
  const mat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.85 });
  const wheel = new THREE.Mesh(geo, mat);
  wheel.castShadow = true;

  const rim = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.52, radius * 0.52, width + 0.02, 10),
    new THREE.MeshStandardMaterial({ color: 0xd4d4d8, metalness: 0.6, roughness: 0.35 })
  );
  rim.rotation.z = Math.PI / 2;
  wheel.add(rim);

  return wheel;
}

function buildHeadlightBeams(forwardZ: number, widthX: number, heightY: number): THREE.Group {
  const group = new THREE.Group();

  const coneMat = new THREE.MeshBasicMaterial({
    color: 0xfffde7,
    transparent: true,
    opacity: 0.16,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const offsets = widthX > 0 ? [-widthX, widthX] : [0];
  for (const ox of offsets) {
    const beam = new THREE.Mesh(new THREE.ConeGeometry(2.2, 16, 10, 1, true), coneMat);
    beam.rotation.x = -Math.PI / 2;
    beam.position.set(ox, heightY, forwardZ + 8);
    group.add(beam);
  }

  // Forward road illumination projection
  const roadMat = new THREE.MeshBasicMaterial({
    color: 0xfef08a,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const roadPool = new THREE.Mesh(new THREE.PlaneGeometry(Math.max(3.2, widthX * 2.8), 14), roadMat);
  roadPool.rotation.x = -Math.PI / 2;
  roadPool.position.set(0, 0.05, forwardZ + 7.5);
  group.add(roadPool);

  group.visible = false;
  return group;
}

export interface BuiltVehicle {
  mesh: THREE.Group;
  wheels: THREE.Object3D[];
  frontSteerPivots: THREE.Object3D[];
  headlightMeshes: THREE.Mesh[];
  taillightMeshes: THREE.Mesh[];
  headlightBeams: THREE.Group;
  policeLights?: { red: THREE.Mesh; blue: THREE.Mesh };
}

function buildAutoMesh(): BuiltVehicle {
  const mesh = new THREE.Group();
  const wheels: THREE.Object3D[] = [];
  const frontSteerPivots: THREE.Object3D[] = [];
  const headlightMeshes: THREE.Mesh[] = [];
  const taillightMeshes: THREE.Mesh[] = [];

  const blackMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.45 });
  const yellowMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.5 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.55 });
  const headMat = new THREE.MeshStandardMaterial({ color: 0xfef9c3, emissive: 0xfef08a, emissiveIntensity: 0.7 });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 0.5 });

  // Chassis base
  const base = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.55, 2.55), blackMat);
  base.position.set(0, 0.52, 0);
  base.castShadow = true;
  mesh.add(base);

  // Rear passenger cabin back
  const rearBack = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.95, 1.15), blackMat);
  rearBack.position.set(0, 1.22, -0.7);
  rearBack.castShadow = true;
  mesh.add(rearBack);

  // Yellow canopy roof
  const canopy = new THREE.Mesh(new THREE.BoxGeometry(1.46, 0.28, 2.3), yellowMat);
  canopy.position.set(0, 1.82, -0.05);
  canopy.castShadow = true;
  mesh.add(canopy);

  // Yellow side stripe
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.14, 2.56), yellowMat);
  stripe.position.set(0, 0.72, 0);
  mesh.add(stripe);

  // Front cowling + windshield
  const cowl = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.65, 0.55), blackMat);
  cowl.position.set(0, 0.85, 1.05);
  cowl.castShadow = true;
  mesh.add(cowl);

  const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.62, 0.08), glassMat);
  windshield.position.set(0, 1.42, 0.95);
  windshield.rotation.x = -0.22;
  mesh.add(windshield);

  // Front A-pillars
  for (const sx of [-0.62, 0.62]) {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.05, 0.08), blackMat);
    pillar.position.set(sx, 1.32, 0.92);
    mesh.add(pillar);
  }

  // Headlight & taillights
  const headlight = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.08, 12), headMat);
  headlight.rotation.x = Math.PI / 2;
  headlight.position.set(0, 0.85, 1.34);
  mesh.add(headlight);
  headlightMeshes.push(headlight);

  for (const sx of [-0.52, 0.52]) {
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 0.06), tailMat);
    tail.position.set(sx, 0.66, -1.29);
    mesh.add(tail);
    taillightMeshes.push(tail);
  }

  const beams = buildHeadlightBeams(1.34, 0, 0.85);
  mesh.add(beams);

  // Front wheel with steer pivot
  const frontPivot = new THREE.Group();
  frontPivot.position.set(0, 0.28, 1.08);
  const fWheel = makeWheel(0.28, 0.18);
  frontPivot.add(fWheel);
  mesh.add(frontPivot);
  frontSteerPivots.push(frontPivot);
  wheels.push(fWheel);

  // Rear wheels
  for (const sx of [-0.72, 0.72]) {
    const rWheel = makeWheel(0.28, 0.18);
    rWheel.position.set(sx, 0.28, -0.78);
    mesh.add(rWheel);
    wheels.push(rWheel);
  }

  return { mesh, wheels, frontSteerPivots, headlightMeshes, taillightMeshes, headlightBeams: beams };
}

function buildCarMesh(
  bodyColor: number,
  roofColor: number,
  isTaxi: boolean
): BuiltVehicle {
  const mesh = new THREE.Group();
  const wheels: THREE.Object3D[] = [];
  const frontSteerPivots: THREE.Object3D[] = [];
  const headlightMeshes: THREE.Mesh[] = [];
  const taillightMeshes: THREE.Mesh[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: bodyColor, roughness: 0.35, metalness: 0.2 });
  const roofMat = new THREE.MeshStandardMaterial({ color: roofColor, roughness: 0.35, metalness: 0.15 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.15, metalness: 0.6 });
  const headMat = new THREE.MeshStandardMaterial({ color: 0xfef9c3, emissive: 0xfef08a, emissiveIntensity: 0.75 });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 0.55 });
  const bumperMat = new THREE.MeshStandardMaterial({ color: 0xd4d4d8, metalness: 0.75, roughness: 0.25 });

  // Lower body
  const lower = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.68, 3.85), bodyMat);
  lower.position.set(0, 0.62, 0);
  lower.castShadow = true;
  lower.receiveShadow = true;
  mesh.add(lower);

  // Cabin
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.56, 2.05), roofMat);
  cabin.position.set(0, 1.24, -0.15);
  cabin.castShadow = true;
  mesh.add(cabin);

  // Windows band
  const windows = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.42, 1.92), glassMat);
  windows.position.set(0, 1.2, -0.15);
  mesh.add(windows);

  // Bumpers
  const fBumper = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.16, 0.14), bumperMat);
  fBumper.position.set(0, 0.42, 1.95);
  mesh.add(fBumper);

  const rBumper = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.16, 0.14), bumperMat);
  rBumper.position.set(0, 0.42, -1.95);
  mesh.add(rBumper);

  // Headlights & Taillights
  for (const sx of [-0.64, 0.64]) {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.16, 0.08), headMat);
    hl.position.set(sx, 0.68, 1.93);
    mesh.add(hl);
    headlightMeshes.push(hl);

    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.08), tailMat);
    tl.position.set(sx, 0.68, -1.93);
    mesh.add(tl);
    taillightMeshes.push(tl);
  }

  const beams = buildHeadlightBeams(1.93, 0.64, 0.68);
  mesh.add(beams);

  if (isTaxi) {
    const sign = new THREE.Mesh(
      new THREE.BoxGeometry(0.65, 0.18, 0.28),
      new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xfacc15, emissiveIntensity: 0.45 })
    );
    sign.position.set(0, 1.61, 0.15);
    mesh.add(sign);
  }

  // 4 Wheels
  const wheelZFront = 1.18;
  const wheelZRear = -1.18;
  const wheelX = 0.9;

  for (const sx of [-wheelX, wheelX]) {
    const pivot = new THREE.Group();
    pivot.position.set(sx, 0.34, wheelZFront);
    const fw = makeWheel(0.34, 0.22);
    pivot.add(fw);
    mesh.add(pivot);
    frontSteerPivots.push(pivot);
    wheels.push(fw);

    const rw = makeWheel(0.34, 0.22);
    rw.position.set(sx, 0.34, wheelZRear);
    mesh.add(rw);
    wheels.push(rw);
  }

  return { mesh, wheels, frontSteerPivots, headlightMeshes, taillightMeshes, headlightBeams: beams };
}

function buildPoliceMesh(): BuiltVehicle {
  const mesh = new THREE.Group();
  const wheels: THREE.Object3D[] = [];
  const frontSteerPivots: THREE.Object3D[] = [];
  const headlightMeshes: THREE.Mesh[] = [];
  const taillightMeshes: THREE.Mesh[] = [];

  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35 });
  const blueMat = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.4 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.15, metalness: 0.6 });
  const headMat = new THREE.MeshStandardMaterial({ color: 0xfef9c3, emissive: 0xfef08a, emissiveIntensity: 0.85 });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 0.6 });
  const bumperMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5 });

  // Main Jeep Lower Body
  const lower = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.76, 4.1), whiteMat);
  lower.position.set(0, 0.68, 0);
  lower.castShadow = true;
  lower.receiveShadow = true;
  mesh.add(lower);

  // Mumbai Police Navy Blue Side Stripe
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.97, 0.22, 4.12), blueMat);
  stripe.position.set(0, 0.72, 0);
  mesh.add(stripe);

  // Cabin / Hardtop Roof
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.72, 2.3), whiteMat);
  cabin.position.set(0, 1.38, -0.2);
  cabin.castShadow = true;
  mesh.add(cabin);

  // Cabin Windows Band
  const windows = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.46, 2.2), glassMat);
  windows.position.set(0, 1.34, -0.2);
  mesh.add(windows);

  // Heavy Duty Police Bull-Bar Front Bumper
  const bullBar = new THREE.Mesh(new THREE.BoxGeometry(2.02, 0.38, 0.2), bumperMat);
  bullBar.position.set(0, 0.56, 2.1);
  bullBar.castShadow = true;
  mesh.add(bullBar);

  const rBumper = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.2, 0.14), bumperMat);
  rBumper.position.set(0, 0.46, -2.1);
  mesh.add(rBumper);

  // Headlights & Taillights
  for (const sx of [-0.68, 0.68]) {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.18, 0.08), headMat);
    hl.position.set(sx, 0.72, 2.06);
    mesh.add(hl);
    headlightMeshes.push(hl);

    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.16, 0.08), tailMat);
    tl.position.set(sx, 0.72, -2.06);
    mesh.add(tl);
    taillightMeshes.push(tl);
  }

  const beams = buildHeadlightBeams(2.06, 0.68, 0.72);
  mesh.add(beams);

  // Roof Siren Light Bar Mount
  const barMount = new THREE.Mesh(
    new THREE.BoxGeometry(1.15, 0.08, 0.24),
    new THREE.MeshStandardMaterial({ color: 0x18181b, metalness: 0.8, roughness: 0.2 })
  );
  barMount.position.set(0, 1.78, -0.05);
  mesh.add(barMount);

  // Red & Blue Siren Bulbs
  const redSiren = new THREE.Mesh(
    new THREE.BoxGeometry(0.48, 0.16, 0.22),
    new THREE.MeshStandardMaterial({
      color: 0xef4444,
      emissive: 0xdc2626,
      emissiveIntensity: 1.2,
      roughness: 0.2,
    })
  );
  redSiren.position.set(-0.28, 1.88, -0.05);
  mesh.add(redSiren);

  const blueSiren = new THREE.Mesh(
    new THREE.BoxGeometry(0.48, 0.16, 0.22),
    new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      emissive: 0x2563eb,
      emissiveIntensity: 1.2,
      roughness: 0.2,
    })
  );
  blueSiren.position.set(0.28, 1.88, -0.05);
  mesh.add(blueSiren);

  // 4 Wheels
  const wheelZFront = 1.24;
  const wheelZRear = -1.24;
  const wheelX = 0.98;

  for (const sx of [-wheelX, wheelX]) {
    const pivot = new THREE.Group();
    pivot.position.set(sx, 0.38, wheelZFront);
    const fw = makeWheel(0.38, 0.25);
    pivot.add(fw);
    mesh.add(pivot);
    frontSteerPivots.push(pivot);
    wheels.push(fw);

    const rw = makeWheel(0.38, 0.25);
    rw.position.set(sx, 0.38, wheelZRear);
    mesh.add(rw);
    wheels.push(rw);
  }

  return {
    mesh,
    wheels,
    frontSteerPivots,
    headlightMeshes,
    taillightMeshes,
    headlightBeams: beams,
    policeLights: { red: redSiren, blue: blueSiren },
  };
}

function buildBusMesh(): BuiltVehicle {
  const mesh = new THREE.Group();
  const wheels: THREE.Object3D[] = [];
  const frontSteerPivots: THREE.Object3D[] = [];
  const headlightMeshes: THREE.Mesh[] = [];
  const taillightMeshes: THREE.Mesh[] = [];

  const redMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.4 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.5 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.15, metalness: 0.5 });
  const headMat = new THREE.MeshStandardMaterial({ color: 0xfef9c3, emissive: 0x000000, roughness: 0.2 });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0x000000, roughness: 0.2 });

  const body = new THREE.Mesh(new THREE.BoxGeometry(2.55, 2.55, 8.2), redMat);
  body.position.set(0, 1.75, 0);
  body.castShadow = true;
  body.receiveShadow = true;
  mesh.add(body);

  // White Mumbai BEST stripe
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.58, 0.28, 8.24), whiteMat);
  stripe.position.set(0, 1.4, 0);
  mesh.add(stripe);

  // Passenger windows band
  const sideWin = new THREE.Mesh(new THREE.BoxGeometry(2.59, 0.82, 7.2), glassMat);
  sideWin.position.set(0, 2.25, -0.1);
  mesh.add(sideWin);

  // Front windshield & route board
  const frontWin = new THREE.Mesh(new THREE.BoxGeometry(2.25, 1.0, 0.08), glassMat);
  frontWin.position.set(0, 2.1, 4.1);
  mesh.add(frontWin);

  const routeBoard = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 0.26, 0.08),
    new THREE.MeshBasicMaterial({ color: 0xfacc15 })
  );
  routeBoard.position.set(0, 2.82, 4.11);
  mesh.add(routeBoard);

  // Headlights & taillights
  for (const sx of [-0.88, 0.88]) {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.2, 0.08), headMat);
    hl.position.set(sx, 0.85, 4.11);
    mesh.add(hl);
    headlightMeshes.push(hl);

    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.22, 0.08), tailMat);
    tl.position.set(sx, 0.9, -4.11);
    mesh.add(tl);
    taillightMeshes.push(tl);
  }

  const beams = buildHeadlightBeams(4.11, 0.88, 0.85);
  mesh.add(beams);

  for (const sx of [-1.25, 1.25]) {
    const pivot = new THREE.Group();
    pivot.position.set(sx, 0.52, 2.55);
    const fw = makeWheel(0.52, 0.3);
    pivot.add(fw);
    mesh.add(pivot);
    frontSteerPivots.push(pivot);
    wheels.push(fw);

    const rw = makeWheel(0.52, 0.3);
    rw.position.set(sx, 0.52, -2.55);
    mesh.add(rw);
    wheels.push(rw);
  }

  return { mesh, wheels, frontSteerPivots, headlightMeshes, taillightMeshes, headlightBeams: beams };
}

// ============================================================
// SCOOTER MESH — Hero Splendor style Indian two-wheeler
// ============================================================
function buildScooterMesh(): BuiltVehicle {
  const mesh = new THREE.Group();
  const wheels: THREE.Object3D[] = [];
  const frontSteerPivots: THREE.Object3D[] = [];
  const headlightMeshes: THREE.Mesh[] = [];
  const taillightMeshes: THREE.Mesh[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.4, metalness: 0.3 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.5 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xd4d4d8, metalness: 0.9, roughness: 0.1 });
  const headMat = new THREE.MeshStandardMaterial({ color: 0xfef9c3, emissive: 0xfef08a, emissiveIntensity: 0.7 });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 0.5 });

  // Frame / body step-through
  const frame = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.28, 1.5), bodyMat);
  frame.position.set(0, 0.55, 0);
  frame.castShadow = true;
  mesh.add(frame);

  // Fuel tank / upper body
  const tank = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.22, 0.6), bodyMat);
  tank.position.set(0, 0.78, 0.15);
  tank.castShadow = true;
  mesh.add(tank);

  // Seat
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.1, 0.65), darkMat);
  seat.position.set(0, 0.9, -0.12);
  mesh.add(seat);

  // Rear mudguard
  const mudguard = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.38), bodyMat);
  mudguard.position.set(0, 0.72, -0.65);
  mesh.add(mudguard);

  // Exhaust pipe
  const exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.6, 6), chromeMat);
  exhaust.rotation.z = Math.PI / 2;
  exhaust.position.set(0.18, 0.4, -0.3);
  mesh.add(exhaust);

  // Handlebar
  const hbar = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.06, 0.06), chromeMat);
  hbar.position.set(0, 1.05, 0.62);
  mesh.add(hbar);

  // Front fork
  const fork = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.42, 0.07), chromeMat);
  fork.position.set(0, 0.62, 0.72);
  mesh.add(fork);

  // Headlight
  const hl = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.07, 10), headMat);
  hl.rotation.x = Math.PI / 2;
  hl.position.set(0, 0.88, 0.8);
  mesh.add(hl);
  headlightMeshes.push(hl);

  // Taillight
  const tl = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.06), tailMat);
  tl.position.set(0, 0.78, -0.82);
  mesh.add(tl);
  taillightMeshes.push(tl);

  const beams = buildHeadlightBeams(0.8, 0, 0.88);
  mesh.add(beams);

  // Front wheel with steer pivot
  const frontPivot = new THREE.Group();
  frontPivot.position.set(0, 0.26, 0.72);
  const fWheel = makeWheel(0.26, 0.14);
  frontPivot.add(fWheel);
  mesh.add(frontPivot);
  frontSteerPivots.push(frontPivot);
  wheels.push(fWheel);

  // Rear wheel
  const rWheel = makeWheel(0.26, 0.14);
  rWheel.position.set(0, 0.26, -0.72);
  mesh.add(rWheel);
  wheels.push(rWheel);

  // NPC rider figure (shown when AI is riding)
  const npcGroup = new THREE.Group();
  const npcBodyMat = new THREE.MeshStandardMaterial({ color: 0x1e40af, roughness: 0.8 });
  const npcHeadMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.7 });
  const npcBody = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.45, 0.28), npcBodyMat);
  npcBody.position.set(0, 1.22, -0.1);
  npcGroup.add(npcBody);
  const npcHead = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.22), npcHeadMat);
  npcHead.position.set(0, 1.56, -0.08);
  npcGroup.add(npcHead);
  // Arms on handlebars
  for (const sx of [-0.22, 0.22]) {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.38), npcBodyMat);
    arm.position.set(sx, 1.12, 0.22);
    npcGroup.add(arm);
  }
  // Legs astride
  for (const sx of [-0.14, 0.14]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.38, 0.1), npcBodyMat);
    leg.position.set(sx, 0.98, -0.08);
    npcGroup.add(leg);
  }
  mesh.add(npcGroup);

  return {
    mesh,
    wheels,
    frontSteerPivots,
    headlightMeshes,
    taillightMeshes,
    headlightBeams: beams,
    // Store npc group ref in mesh.userData
    ...((mesh.userData.npcRiderGroup = npcGroup), {}),
  };
}

// ============================================================
// TATA SUMO MESH — boxy Indian SUV
// ============================================================
function buildSumoMesh(): BuiltVehicle {
  const mesh = new THREE.Group();
  const wheels: THREE.Object3D[] = [];
  const frontSteerPivots: THREE.Object3D[] = [];
  const headlightMeshes: THREE.Mesh[] = [];
  const taillightMeshes: THREE.Mesh[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x78716c, roughness: 0.4, metalness: 0.15 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.15, metalness: 0.6 });
  const headMat = new THREE.MeshStandardMaterial({ color: 0xfef9c3, emissive: 0xfef08a, emissiveIntensity: 0.75 });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 0.55 });
  const bumperMat = new THREE.MeshStandardMaterial({ color: 0x44403c, roughness: 0.6 });

  // Large boxy body
  const lower = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.85, 4.4), bodyMat);
  lower.position.set(0, 0.72, 0);
  lower.castShadow = true; lower.receiveShadow = true;
  mesh.add(lower);

  // Tall cabin — Sumo is boxy
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.88, 1.05, 3.8), bodyMat);
  cabin.position.set(0, 1.6, -0.05);
  cabin.castShadow = true;
  mesh.add(cabin);

  const windows = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.68, 3.65), glassMat);
  windows.position.set(0, 1.6, -0.05);
  mesh.add(windows);

  // Front grill
  const grill = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.4, 0.12), bumperMat);
  grill.position.set(0, 0.72, 2.22);
  mesh.add(grill);

  const fBumper = new THREE.Mesh(new THREE.BoxGeometry(2.06, 0.22, 0.18), bumperMat);
  fBumper.position.set(0, 0.42, 2.22);
  mesh.add(fBumper);

  const rBumper = new THREE.Mesh(new THREE.BoxGeometry(2.06, 0.18, 0.14), bumperMat);
  rBumper.position.set(0, 0.42, -2.22);
  mesh.add(rBumper);

  // Spare tyre on back
  const spare = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.22, 12), bumperMat);
  spare.rotation.x = Math.PI / 2;
  spare.position.set(0, 1.1, -2.3);
  mesh.add(spare);

  for (const sx of [-0.68, 0.68]) {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.2, 0.08), headMat);
    hl.position.set(sx, 0.8, 2.22);
    mesh.add(hl); headlightMeshes.push(hl);
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.18, 0.08), tailMat);
    tl.position.set(sx, 0.8, -2.22);
    mesh.add(tl); taillightMeshes.push(tl);
  }

  const beams = buildHeadlightBeams(2.22, 0.68, 0.8);
  mesh.add(beams);

  for (const sx of [-0.98, 0.98]) {
    const pivot = new THREE.Group();
    pivot.position.set(sx, 0.4, 1.3);
    const fw = makeWheel(0.4, 0.26);
    pivot.add(fw); mesh.add(pivot);
    frontSteerPivots.push(pivot); wheels.push(fw);
    const rw = makeWheel(0.4, 0.26);
    rw.position.set(sx, 0.4, -1.3);
    mesh.add(rw); wheels.push(rw);
  }

  return { mesh, wheels, frontSteerPivots, headlightMeshes, taillightMeshes, headlightBeams: beams };
}

// ============================================================
// AMBASSADOR MESH — classic round-bodied Indian car
// ============================================================
function buildAmbassadorMesh(): BuiltVehicle {
  const mesh = new THREE.Group();
  const wheels: THREE.Object3D[] = [];
  const frontSteerPivots: THREE.Object3D[] = [];
  const headlightMeshes: THREE.Mesh[] = [];
  const taillightMeshes: THREE.Mesh[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xfef9c3, roughness: 0.35, metalness: 0.2 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.15, metalness: 0.6 });
  const headMat = new THREE.MeshStandardMaterial({ color: 0xfef9c3, emissive: 0xfef08a, emissiveIntensity: 0.75 });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 0.55 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xd4d4d8, metalness: 0.9, roughness: 0.1 });

  // Rounded lower body — wider in middle
  const lower = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.72, 3.65), bodyMat);
  lower.position.set(0, 0.6, 0);
  lower.castShadow = true; lower.receiveShadow = true;
  mesh.add(lower);

  // Dome-ish cabin
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.68, 1.9), bodyMat);
  cabin.position.set(0, 1.26, -0.1);
  cabin.castShadow = true;
  mesh.add(cabin);

  // Windows
  const windows = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.5, 1.78), glassMat);
  windows.position.set(0, 1.22, -0.1);
  mesh.add(windows);

  // Chrome grille strip
  const grille = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.32, 0.1), chromeMat);
  grille.position.set(0, 0.65, 1.84);
  mesh.add(grille);

  // Round headlights (Ambassador signature)
  for (const sx of [-0.5, 0.5]) {
    const hl = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.09, 12), headMat);
    hl.rotation.x = Math.PI / 2;
    hl.position.set(sx, 0.68, 1.85);
    mesh.add(hl); headlightMeshes.push(hl);
  }
  for (const sx of [-0.52, 0.52]) {
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.08), tailMat);
    tl.position.set(sx, 0.68, -1.85);
    mesh.add(tl); taillightMeshes.push(tl);
  }

  const beams = buildHeadlightBeams(1.85, 0.5, 0.68);
  mesh.add(beams);

  for (const sx of [-0.88, 0.88]) {
    const pivot = new THREE.Group();
    pivot.position.set(sx, 0.35, 1.1);
    const fw = makeWheel(0.35, 0.22);
    pivot.add(fw); mesh.add(pivot);
    frontSteerPivots.push(pivot); wheels.push(fw);
    const rw = makeWheel(0.35, 0.22);
    rw.position.set(sx, 0.35, -1.1);
    mesh.add(rw); wheels.push(rw);
  }

  return { mesh, wheels, frontSteerPivots, headlightMeshes, taillightMeshes, headlightBeams: beams };
}

// ============================================================
// VIKRAM TEMPO MESH — 3-wheeled Indian goods carrier
// ============================================================
function buildTempoMesh(): BuiltVehicle {
  const mesh = new THREE.Group();
  const wheels: THREE.Object3D[] = [];
  const frontSteerPivots: THREE.Object3D[] = [];
  const headlightMeshes: THREE.Mesh[] = [];
  const taillightMeshes: THREE.Mesh[] = [];

  const greenMat = new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.5 });
  const yellowMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.5 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.15, metalness: 0.5 });
  const headMat = new THREE.MeshStandardMaterial({ color: 0xfef9c3, emissive: 0xfef08a, emissiveIntensity: 0.7 });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 0.5 });

  // Cabin / engine forward section
  const cab = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.0, 1.4), greenMat);
  cab.position.set(0, 0.85, 0.85);
  cab.castShadow = true; cab.receiveShadow = true;
  mesh.add(cab);

  // Yellow stripe
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.18, 1.42), yellowMat);
  stripe.position.set(0, 0.72, 0.85);
  mesh.add(stripe);

  // Windshield
  const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.55, 0.08), glassMat);
  windshield.position.set(0, 1.1, 1.56);
  mesh.add(windshield);

  // Cargo bed open top
  const cargo = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.22, 2.2), greenMat);
  cargo.position.set(0, 0.62, -0.9);
  cargo.castShadow = true; cargo.receiveShadow = true;
  mesh.add(cargo);

  // Cargo walls
  for (const [ox, oz, w, d] of [
    [0, -2.0, 1.72, 0.1],  // back wall
    [-0.86, -0.9, 0.1, 2.2], // left wall
    [0.86, -0.9, 0.1, 2.2], // right wall
  ] as [number, number, number, number][]) {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(w, 0.5, d), greenMat);
    wall.position.set(ox, 0.9, oz);
    mesh.add(wall);
  }

  for (const sx of [-0.42, 0.42]) {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.08), headMat);
    hl.position.set(sx, 0.86, 1.56);
    mesh.add(hl); headlightMeshes.push(hl);
  }
  const tl = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.14, 0.08), tailMat);
  tl.position.set(0, 0.72, -2.0);
  mesh.add(tl); taillightMeshes.push(tl);

  const beams = buildHeadlightBeams(1.56, 0.42, 0.86);
  mesh.add(beams);

  // Single front wheel
  const frontPivot = new THREE.Group();
  frontPivot.position.set(0, 0.3, 1.3);
  const fWheel = makeWheel(0.3, 0.2);
  frontPivot.add(fWheel); mesh.add(frontPivot);
  frontSteerPivots.push(frontPivot); wheels.push(fWheel);

  // Two rear wheels
  for (const sx of [-0.78, 0.78]) {
    const rw = makeWheel(0.3, 0.2);
    rw.position.set(sx, 0.3, -0.85);
    mesh.add(rw); wheels.push(rw);
  }

  return { mesh, wheels, frontSteerPivots, headlightMeshes, taillightMeshes, headlightBeams: beams };
}

export function updateVehicleNightLights(
  vehicles: VehicleInstance[],
  activeVehicle: VehicleInstance | null,
  isNight: boolean
): void {
  for (const v of vehicles) {
    const isPlayer = v === activeVehicle;
    const showLights = isNight && !v.wrecked;
    if (v.headlightBeams) {
      v.headlightBeams.visible = showLights;
      if (isPlayer && showLights) {
        v.headlightBeams.scale.set(1.15, 1, 1.25);
      } else {
        v.headlightBeams.scale.set(1, 1, 1);
      }
    }
    if (v.headlightMeshes) {
      for (const m of v.headlightMeshes) {
        const mat = m.material as THREE.MeshStandardMaterial;
        if (mat) {
          mat.emissive.setHex(showLights ? 0xfef9c3 : 0x000000);
          mat.emissiveIntensity = showLights ? 1.8 : 0;
        }
      }
    }
    if (v.taillightMeshes) {
      for (const m of v.taillightMeshes) {
        const mat = m.material as THREE.MeshStandardMaterial;
        if (mat) {
          mat.emissive.setHex(showLights ? 0xef4444 : 0x000000);
          mat.emissiveIntensity = showLights ? 1.2 : 0;
        }
      }
    }
  }
}

export function spawnVehicle(
  id: string,
  kind: VehicleKind,
  x: number,
  z: number,
  yaw: number,
  isAI = false
): VehicleInstance {
  const config = VEHICLE_CONFIGS[kind];
  let policeLights: { red: THREE.Mesh; blue: THREE.Mesh } | undefined;
  let npcRiderMesh: THREE.Group | undefined;

  let built: BuiltVehicle;

  if (kind === 'auto') {
    built = buildAutoMesh();
  } else if (kind === 'taxi') {
    built = buildCarMesh(0x111827, 0xfacc15, true);
  } else if (kind === 'bus') {
    built = buildBusMesh();
  } else if (kind === 'police') {
    const pol = buildPoliceMesh();
    built = pol;
    policeLights = pol.policeLights;
  } else if (kind === 'scooter') {
    built = buildScooterMesh();
    npcRiderMesh = built.mesh.userData.npcRiderGroup as THREE.Group;
    // Show NPC rider when it's an AI scooter
    if (npcRiderMesh) npcRiderMesh.visible = isAI;
  } else if (kind === 'sumo') {
    built = buildSumoMesh();
  } else if (kind === 'ambassador') {
    built = buildAmbassadorMesh();
  } else if (kind === 'tempo') {
    built = buildTempoMesh();
  } else {
    // hatchback with random Indian color
    const colors = [0xe2e8f0, 0xfef08a, 0xbfdbfe, 0xbbf7d0, 0xfecaca, 0xf5f5f4];
    const c = colors[Math.floor(Math.random() * colors.length)];
    built = buildCarMesh(c, c, false);
  }

  built.mesh.position.set(x, 0, z);
  built.mesh.rotation.y = yaw;

  return {
    id,
    config,
    mesh: built.mesh,
    wheels: built.wheels,
    frontSteerPivots: built.frontSteerPivots,
    headlightMeshes: built.headlightMeshes,
    taillightMeshes: built.taillightMeshes,
    headlightBeams: built.headlightBeams,
    position: new THREE.Vector3(x, 0, z),
    yaw,
    speed: 0,
    steerAngle: 0,
    occupied: false,
    isAI,
    isPolice: kind === 'police',
    policeLights,
    hp: config.maxHp,
    maxHp: config.maxHp,
    wrecked: false,
    wreckTimer: 0,
    isScooter: kind === 'scooter',
    npcRiderMesh,
  };
}

export function applyWreckedLook(vehicle: VehicleInstance): void {
  const charredMat = new THREE.MeshStandardMaterial({
    color: 0x1c1917,
    roughness: 0.95,
    metalness: 0.1,
  });
  vehicle.mesh.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.material = charredMat;
    }
  });
}
