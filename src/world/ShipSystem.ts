import * as THREE from 'three';

interface Ship {
  group: THREE.Group;
  x: number;
  z: number;
  yaw: number;
  speed: number;
  bobPhase: number;
  turnTimer: number;
  nextTurnIn: number;
  targetYaw: number;
}

/** Builds a detailed Indian ocean vessel (container ship, tanker, or passenger ferry) */
function buildShipMesh(variant: 'cargo' | 'tanker' | 'ferry', scale = 1): THREE.Group {
  const g = new THREE.Group();

  const hullColor = variant === 'cargo' ? 0x1e3a5f : variant === 'tanker' ? 0x7f1d1d : 0x0f172a;
  const hullMat = new THREE.MeshStandardMaterial({ color: hullColor, roughness: 0.72, metalness: 0.15 });
  const redBootMat = new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.78 });
  const deckMat = new THREE.MeshStandardMaterial({
    color: variant === 'tanker' ? 0x475569 : 0x64748b,
    roughness: 0.82,
  });
  const cabinMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.55 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    emissive: 0xfef08a,
    emissiveIntensity: 0.45,
    roughness: 0.2,
    metalness: 0.7,
  });

  // Lower red waterline hull
  const boot = new THREE.Mesh(new THREE.BoxGeometry(3.4 * scale, 0.45 * scale, 9.2 * scale), redBootMat);
  boot.position.y = -0.25 * scale;
  g.add(boot);

  // Main Hull
  const hull = new THREE.Mesh(new THREE.BoxGeometry(3.5 * scale, 1.0 * scale, 9.4 * scale), hullMat);
  hull.position.y = 0.45 * scale;
  hull.castShadow = true;
  hull.receiveShadow = true;
  g.add(hull);

  // Tapered Bow (two stepped bow sections to form a pointed prow at +Z)
  const bowMid = new THREE.Mesh(new THREE.BoxGeometry(2.3 * scale, 1.15 * scale, 1.8 * scale), hullMat);
  bowMid.position.set(0, 0.45 * scale, 5.2 * scale);
  bowMid.castShadow = true;
  g.add(bowMid);

  const bowTip = new THREE.Mesh(new THREE.BoxGeometry(1.1 * scale, 1.25 * scale, 1.4 * scale), hullMat);
  bowTip.position.set(0, 0.5 * scale, 6.4 * scale);
  bowTip.castShadow = true;
  g.add(bowTip);

  // Deck
  const deck = new THREE.Mesh(new THREE.BoxGeometry(3.25 * scale, 0.18 * scale, 8.8 * scale), deckMat);
  deck.position.y = 1.0 * scale;
  deck.receiveShadow = true;
  g.add(deck);

  // Superstructure / Bridge
  const bridgeZ = variant === 'ferry' ? 0.4 * scale : -2.6 * scale;
  const bridgeLen = variant === 'ferry' ? 5.2 * scale : 2.3 * scale;
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(2.7 * scale, 1.5 * scale, bridgeLen), cabinMat);
  cabin.position.set(0, 1.8 * scale, bridgeZ);
  cabin.castShadow = true;
  g.add(cabin);

  // Upper Wheelhouse + glowing bridge windows
  const wheelhouse = new THREE.Mesh(new THREE.BoxGeometry(2.2 * scale, 0.9 * scale, 1.6 * scale), cabinMat);
  wheelhouse.position.set(0, 2.9 * scale, bridgeZ + (variant === 'ferry' ? 1.0 * scale : 0));
  wheelhouse.castShadow = true;
  g.add(wheelhouse);

  const bridgeWin = new THREE.Mesh(new THREE.BoxGeometry(2.26 * scale, 0.36 * scale, 1.1 * scale), glassMat);
  bridgeWin.position.set(0, 3.0 * scale, bridgeZ + (variant === 'ferry' ? 1.1 * scale : 0.15 * scale));
  g.add(bridgeWin);

  // Funnel with Indian saffron/navy band
  const funnel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.3 * scale, 0.38 * scale, 1.5 * scale, 10),
    new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.65 })
  );
  funnel.position.set(0, 3.95 * scale, bridgeZ - 0.55 * scale);
  funnel.castShadow = true;
  g.add(funnel);

  const funnelCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32 * scale, 0.31 * scale, 0.3 * scale, 10),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.8 })
  );
  funnelCap.position.set(0, 4.75 * scale, bridgeZ - 0.55 * scale);
  g.add(funnelCap);

  // Variant-specific deck cargo
  if (variant === 'cargo') {
    const containerColors = [0xdc2626, 0x0284c7, 0xd97706, 0x16a34a, 0x1d4ed8];
    let cIdx = 0;
    for (let zOff = -0.3; zOff <= 3.6; zOff += 1.9) {
      for (const xOff of [-0.75, 0.75]) {
        const stacks = (cIdx % 2) + 1;
        for (let tier = 0; tier < stacks; tier++) {
          const cMat = new THREE.MeshStandardMaterial({
            color: containerColors[cIdx % containerColors.length],
            roughness: 0.72,
          });
          const box = new THREE.Mesh(new THREE.BoxGeometry(1.15 * scale, 0.85 * scale, 1.65 * scale), cMat);
          box.position.set(xOff * scale, (1.5 + tier * 0.86) * scale, zOff * scale);
          box.castShadow = true;
          g.add(box);
          cIdx++;
        }
      }
    }
  } else if (variant === 'tanker') {
    const pipeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.5, roughness: 0.4 });
    const manifold = new THREE.Mesh(new THREE.CylinderGeometry(0.25 * scale, 0.25 * scale, 5.4 * scale, 8), pipeMat);
    manifold.rotation.x = Math.PI / 2;
    manifold.position.set(0, 1.35 * scale, 1.8 * scale);
    g.add(manifold);
  }

  // Mast + navigation lights (red port, green starboard, white masthead)
  const mast = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05 * scale, 0.08 * scale, 2.4 * scale, 6),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.7 })
  );
  mast.position.set(0, 4.4 * scale, bridgeZ + 0.3 * scale);
  g.add(mast);

  const mastLight = new THREE.Mesh(
    new THREE.SphereGeometry(0.14 * scale, 6, 6),
    new THREE.MeshBasicMaterial({ color: 0xfef9c3 })
  );
  mastLight.position.set(0, 5.65 * scale, bridgeZ + 0.3 * scale);
  g.add(mastLight);

  const portNav = new THREE.Mesh(
    new THREE.SphereGeometry(0.12 * scale, 6, 6),
    new THREE.MeshBasicMaterial({ color: 0xef4444 })
  );
  portNav.position.set(-1.35 * scale, 3.1 * scale, bridgeZ + 0.4 * scale);
  g.add(portNav);

  const stbdNav = new THREE.Mesh(
    new THREE.SphereGeometry(0.12 * scale, 6, 6),
    new THREE.MeshBasicMaterial({ color: 0x22c55e })
  );
  stbdNav.position.set(1.35 * scale, 3.1 * scale, bridgeZ + 0.4 * scale);
  g.add(stbdNav);

  // Subtle trailing stern wake foam behind the ship (-Z)
  const wakeMat = new THREE.MeshBasicMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
  });
  const wake = new THREE.Mesh(new THREE.PlaneGeometry(2.6 * scale, 9.5 * scale), wakeMat);
  wake.rotation.x = -Math.PI / 2;
  wake.position.set(0, 0.05, -9.2 * scale);
  g.add(wake);

  return g;
}

/**
 * Manages 3 distant ocean ships sailing out in the deep Arabian Sea off Nariman Point.
 * Strictly clamped to deep water (x <= -210) so ships never approach the beach or city.
 */
export class ShipSystem {
  private ships: Ship[] = [];
  public group = new THREE.Group();

  // Deep ocean boundaries (West beach ends at x=-136, seawall is at x=-106)
  private static readonly MIN_OCEAN_X = -345;
  private static readonly MAX_NEAR_SHORE_X = -210; // Always at least 75m past beach & 104m past seawall
  private static readonly OCEAN_Z_LIMIT = 240;

  constructor() {
    // Only 3 well-spaced ships cruising far out on the Arabian Sea horizon
    const configs: Array<{
      variant: 'cargo' | 'tanker' | 'ferry';
      x: number;
      z: number;
      yaw: number;
      speed: number;
      scale: number;
    }> = [
      { variant: 'cargo', x: -240, z: -75, yaw: 0.08, speed: 3.4, scale: 2.7 },
      { variant: 'ferry', x: -218, z: 95, yaw: Math.PI - 0.12, speed: 4.2, scale: 2.0 },
      { variant: 'tanker', x: -305, z: 15, yaw: -0.15, speed: 2.8, scale: 3.0 },
    ];

    for (const cfg of configs) {
      const mesh = buildShipMesh(cfg.variant, cfg.scale);
      mesh.position.set(cfg.x, -0.35, cfg.z);
      mesh.rotation.y = cfg.yaw;
      this.group.add(mesh);

      this.ships.push({
        group: mesh,
        x: cfg.x,
        z: cfg.z,
        yaw: cfg.yaw,
        speed: cfg.speed,
        bobPhase: Math.random() * Math.PI * 2,
        turnTimer: 0,
        nextTurnIn: 14 + Math.random() * 14,
        targetYaw: cfg.yaw,
      });
    }
  }

  update(dt: number): void {
    for (const s of this.ships) {
      s.turnTimer += dt;
      if (s.turnTimer >= s.nextTurnIn) {
        s.turnTimer = 0;
        s.nextTurnIn = 14 + Math.random() * 16;
        // Subtle open-sea course correction while keeping safely offshore
        const seaCenterX = -275;
        const steerToSea = Math.atan2(seaCenterX - s.x, Math.cos(s.yaw) >= 0 ? 120 : -120);
        s.targetYaw = steerToSea + (Math.random() - 0.5) * 0.35;
      }

      // Steer firmly away from shoreline if approaching MAX_NEAR_SHORE_X
      if (s.x > ShipSystem.MAX_NEAR_SHORE_X - 18) {
        const northSouth = Math.cos(s.yaw) >= 0 ? 1 : -1;
        s.targetYaw = Math.atan2(-1.2, northSouth * 0.8);
      } else if (s.x < ShipSystem.MIN_OCEAN_X + 18) {
        const northSouth = Math.cos(s.yaw) >= 0 ? 1 : -1;
        s.targetYaw = Math.atan2(0.8, northSouth);
      }

      if (s.z > ShipSystem.OCEAN_Z_LIMIT - 20) {
        s.targetYaw = Math.PI + (s.x > -265 ? -0.35 : 0.25);
      } else if (s.z < -ShipSystem.OCEAN_Z_LIMIT + 20) {
        s.targetYaw = s.x > -265 ? -0.35 : 0.25;
      }

      let diff = s.targetYaw - s.yaw;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      s.yaw += diff * Math.min(1, dt * 0.35);

      s.x += Math.sin(s.yaw) * s.speed * dt;
      s.z += Math.cos(s.yaw) * s.speed * dt;

      // Hard clamp so ships can never enter near-city coastal zone
      if (s.x > ShipSystem.MAX_NEAR_SHORE_X) s.x = ShipSystem.MAX_NEAR_SHORE_X;
      if (s.x < ShipSystem.MIN_OCEAN_X) s.x = ShipSystem.MIN_OCEAN_X;
      if (s.z > ShipSystem.OCEAN_Z_LIMIT) s.z = ShipSystem.OCEAN_Z_LIMIT;
      if (s.z < -ShipSystem.OCEAN_Z_LIMIT) s.z = -ShipSystem.OCEAN_Z_LIMIT;

      // Gentle ocean swell bobbing
      s.bobPhase += dt * 0.75;
      const bob = Math.sin(s.bobPhase) * 0.16;
      const roll = Math.sin(s.bobPhase * 0.7 + 1.2) * 0.022;
      const pitch = Math.cos(s.bobPhase * 0.5) * 0.015;

      s.group.position.set(s.x, -0.38 + bob, s.z);
      s.group.rotation.y = s.yaw;
      s.group.rotation.z = roll;
      s.group.rotation.x = pitch;
    }
  }
}
