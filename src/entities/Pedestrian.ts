import * as THREE from 'three';
import type { Waypoint } from '../types';
import { CHAR_GEOS, getFabricBumpTexture, getHumanHeadTexture } from './CharacterVisuals';

const SHIRT_COLORS = [0xea580c, 0x0f766e, 0x9f1239, 0xe2e8f0, 0xca8a04, 0x1d4ed8, 0x15803d, 0x7c2d12];
const SKIN_COLORS = [0xd49a6a, 0xc6865c, 0xa56947, 0x8d5524];

export class Pedestrian {
  public readonly mesh: THREE.Group;
  public readonly position: THREE.Vector3;
  public yaw = 0;
  public readonly radius = 0.42;
  public readonly route: Waypoint[];
  public waypointIndex = 1;
  public readonly walkSpeed: number;
  public knockVelX = 0;
  public knockVelZ = 0;
  public stunTimer = 0;
  public hp = 100;
  public dead = false;
  public respawnTimer = 0;
  public readonly baseGroundY: number;

  private leftArm: THREE.Object3D;
  private rightArm: THREE.Object3D;
  private leftLeg: THREE.Object3D;
  private rightLeg: THREE.Object3D;
  private walkPhase: number;

  constructor(idIndex: number, route: Waypoint[], startWpIdx: number, t: number, groundY = 0.2) {
    this.route = route;
    this.baseGroundY = groundY;
    const a = route[startWpIdx];
    const nextIdx = (startWpIdx + 1) % route.length;
    const b = route[nextIdx];
    this.waypointIndex = nextIdx;

    const x = a.x + (b.x - a.x) * t;
    const z = a.z + (b.z - a.z) * t;
    this.position = new THREE.Vector3(x, groundY, z);
    this.yaw = Math.atan2(b.x - a.x, b.z - a.z);
    this.walkSpeed = 1.8 + (idIndex % 4) * 0.28;
    this.walkPhase = idIndex * 1.3;

    this.mesh = new THREE.Group();
    this.mesh.position.copy(this.position);

    const skinHex = SKIN_COLORS[idIndex % SKIN_COLORS.length];
    const fabricBump = getFabricBumpTexture();
    const skinMat = new THREE.MeshStandardMaterial({
      color: skinHex,
      roughness: 0.65,
    });
    const headMat = new THREE.MeshStandardMaterial({
      map: getHumanHeadTexture(skinHex, idIndex % 3 === 0),
      roughness: 0.6,
    });
    const shirtMat = new THREE.MeshStandardMaterial({
      color: SHIRT_COLORS[idIndex % SHIRT_COLORS.length],
      bumpMap: fabricBump,
      bumpScale: 0.015,
      roughness: 0.75,
    });
    const pantsMat = new THREE.MeshStandardMaterial({
      color: idIndex % 2 === 0 ? 0x1e293b : 0x3f3f46,
      bumpMap: fabricBump,
      bumpScale: 0.018,
      roughness: 0.85,
    });
    const hairMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.88 });
    const shoeMat = new THREE.MeshStandardMaterial({ color: 0x27272a, roughness: 0.7 });

    const chest = new THREE.Mesh(CHAR_GEOS.torso, shirtMat);
    chest.position.y = 1.09;
    chest.scale.setScalar(0.95);
    chest.castShadow = true;
    this.mesh.add(chest);

    const pelvis = new THREE.Mesh(CHAR_GEOS.pelvis, pantsMat);
    pelvis.position.y = 0.79;
    pelvis.scale.setScalar(0.94);
    this.mesh.add(pelvis);

    const neck = new THREE.Mesh(CHAR_GEOS.neck, skinMat);
    neck.position.y = 1.4;
    this.mesh.add(neck);

    const head = new THREE.Mesh(CHAR_GEOS.head, headMat);
    head.position.y = 1.58;
    head.scale.setScalar(0.95);
    head.castShadow = true;
    this.mesh.add(head);

    const hair = new THREE.Mesh(CHAR_GEOS.hairCap, hairMat);
    hair.position.set(0, 1.59, -0.01);
    hair.scale.setScalar(0.96);
    this.mesh.add(hair);

    const buildArm = (sx: number): THREE.Group => {
      const arm = new THREE.Group();
      arm.position.set(sx, 1.34, 0);
      const sleeve = new THREE.Mesh(CHAR_GEOS.armSleeve, shirtMat);
      sleeve.castShadow = true;
      arm.add(sleeve);
      const fore = new THREE.Mesh(CHAR_GEOS.armFore, skinMat);
      fore.castShadow = true;
      arm.add(fore);
      const hand = new THREE.Mesh(CHAR_GEOS.hand, skinMat);
      arm.add(hand);
      return arm;
    };

    this.leftArm = buildArm(-0.27);
    this.mesh.add(this.leftArm);

    this.rightArm = buildArm(0.27);
    this.mesh.add(this.rightArm);

    const buildLeg = (sx: number): THREE.Group => {
      const legGroup = new THREE.Group();
      legGroup.position.set(sx, 0.75, 0);
      const leg = new THREE.Mesh(CHAR_GEOS.leg, pantsMat);
      leg.castShadow = true;
      legGroup.add(leg);
      const shoe = new THREE.Mesh(CHAR_GEOS.shoeUpper, shoeMat);
      legGroup.add(shoe);
      return legGroup;
    };

    this.leftLeg = buildLeg(-0.11);
    this.mesh.add(this.leftLeg);

    this.rightLeg = buildLeg(0.11);
    this.mesh.add(this.rightLeg);
  }

  public respawn(): void {
    this.hp = 100;
    this.dead = false;
    this.respawnTimer = 0;
    this.stunTimer = 0;
    this.knockVelX = 0;
    this.knockVelZ = 0;
    const wp = this.route[0];
    this.waypointIndex = 1 % this.route.length;
    this.position.set(wp.x, this.baseGroundY, wp.z);
    this.mesh.rotation.x = 0;
    this.mesh.position.copy(this.position);
  }

  public updateAnim(movingSpeed: number, dt: number): void {
    if (this.dead) {
      this.mesh.position.set(this.position.x, this.baseGroundY + 0.22, this.position.z);
      this.mesh.rotation.y = this.yaw;
      this.mesh.rotation.x = Math.PI / 2;
      return;
    }

    this.mesh.rotation.x = 0;
    if (movingSpeed > 0.15) {
      this.walkPhase += dt * movingSpeed * 2.4;
      const swing = Math.sin(this.walkPhase) * 0.55;
      this.leftLeg.rotation.x = swing;
      this.rightLeg.rotation.x = -swing;
      this.leftArm.rotation.x = -swing * 0.75;
      this.rightArm.rotation.x = swing * 0.75;
    } else {
      const damp = Math.min(1, dt * 10);
      this.leftLeg.rotation.x *= 1 - damp;
      this.rightLeg.rotation.x *= 1 - damp;
      this.leftArm.rotation.x *= 1 - damp;
      this.rightArm.rotation.x *= 1 - damp;
    }

    this.mesh.position.copy(this.position);
    this.mesh.rotation.y = this.yaw;
  }
}
