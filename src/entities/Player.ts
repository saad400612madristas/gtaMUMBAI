import * as THREE from 'three';
import type { WeaponId } from '../types';
import { CHAR_GEOS, getFabricBumpTexture, getHumanHeadTexture } from './CharacterVisuals';
import { buildWeaponMesh } from './Weapons';

export class Player {
  public readonly mesh: THREE.Group;
  public readonly position: THREE.Vector3;
  public yaw = 0;
  public verticalVel = 0;
  public isGrounded = true;
  public readonly radius = 0.48;
  public visible = true;
  public equippedWeapon: WeaponId = 'fists';

  private leftArm: THREE.Object3D;
  private rightArm: THREE.Object3D;
  private leftLeg: THREE.Object3D;
  private rightLeg: THREE.Object3D;
  private torso: THREE.Object3D;
  private handMount: THREE.Group;
  private weaponMesh: THREE.Group | null = null;
  private walkPhase = 0;
  private fireAnimTimer = 0;
  private fireAnimDuration = 0.28;

  constructor(startX: number, startZ: number) {
    this.position = new THREE.Vector3(startX, 0, startZ);
    this.mesh = new THREE.Group();
    this.mesh.position.copy(this.position);

    const fabricBump = getFabricBumpTexture();
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xc6865c, roughness: 0.62 });
    const headMat = new THREE.MeshStandardMaterial({
      map: getHumanHeadTexture(0xc6865c, true),
      roughness: 0.58,
    });
    const shirtMat = new THREE.MeshStandardMaterial({
      color: 0x0369a1,
      bumpMap: fabricBump,
      bumpScale: 0.015,
      roughness: 0.72,
    });
    const jacketMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      bumpMap: fabricBump,
      bumpScale: 0.015,
      roughness: 0.78,
    });
    const pantsMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      bumpMap: fabricBump,
      bumpScale: 0.018,
      roughness: 0.84,
    });
    const hairMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.85 });
    const shoeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.55 });
    const soleMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.8 });

    // Sculpted Athletic Torso + Collar + Pelvis
    const torsoGroup = new THREE.Group();
    torsoGroup.position.y = 1.12;
    const chest = new THREE.Mesh(CHAR_GEOS.torso, shirtMat);
    chest.castShadow = true;
    chest.receiveShadow = true;
    torsoGroup.add(chest);

    const pelvis = new THREE.Mesh(CHAR_GEOS.pelvis, pantsMat);
    pelvis.position.y = -0.32;
    torsoGroup.add(pelvis);

    const collar = new THREE.Mesh(CHAR_GEOS.collar, jacketMat);
    collar.position.y = 0.28;
    torsoGroup.add(collar);

    this.torso = torsoGroup;
    this.mesh.add(this.torso);

    // Neck + Sculpted Head + Hair
    const neck = new THREE.Mesh(CHAR_GEOS.neck, skinMat);
    neck.position.y = 1.44;
    this.mesh.add(neck);

    const head = new THREE.Mesh(CHAR_GEOS.head, headMat);
    head.position.y = 1.63;
    head.castShadow = true;
    this.mesh.add(head);

    const hair = new THREE.Mesh(CHAR_GEOS.hairCap, hairMat);
    hair.position.set(0, 1.64, -0.01);
    hair.castShadow = true;
    this.mesh.add(hair);

    // Sculpted Anatomical Arms (sleeve + forearm + hand)
    const buildArm = (x: number): THREE.Group => {
      const arm = new THREE.Group();
      arm.position.set(x, 1.38, 0);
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

    this.leftArm = buildArm(-0.29);
    this.mesh.add(this.leftArm);

    this.rightArm = buildArm(0.29);
    this.mesh.add(this.rightArm);

    // Weapon mount at right hand
    this.handMount = new THREE.Group();
    this.handMount.position.set(0, -0.49, 0.07);
    this.handMount.rotation.x = Math.PI / 2;
    this.rightArm.add(this.handMount);

    // Sculpted Legs + Contoured Sneakers
    const buildLeg = (x: number): THREE.Group => {
      const legGroup = new THREE.Group();
      legGroup.position.set(x, 0.78, 0);
      const legMesh = new THREE.Mesh(CHAR_GEOS.leg, pantsMat);
      legMesh.castShadow = true;
      legGroup.add(legMesh);
      const shoe = new THREE.Mesh(CHAR_GEOS.shoeUpper, shoeMat);
      shoe.castShadow = true;
      legGroup.add(shoe);
      const sole = new THREE.Mesh(CHAR_GEOS.shoeSole, soleMat);
      legGroup.add(sole);
      return legGroup;
    };

    this.leftLeg = buildLeg(-0.12);
    this.mesh.add(this.leftLeg);

    this.rightLeg = buildLeg(0.12);
    this.mesh.add(this.rightLeg);
  }

  public setVisible(v: boolean): void {
    this.visible = v;
    this.mesh.visible = v;
  }

  public setWeapon(id: WeaponId): void {
    this.equippedWeapon = id;
    if (this.weaponMesh) {
      this.handMount.remove(this.weaponMesh);
      this.weaponMesh = null;
    }
    if (id !== 'fists') {
      this.weaponMesh = buildWeaponMesh(id);
      this.handMount.add(this.weaponMesh);
    }
    this.fireAnimTimer = 0;
  }

  public triggerFireAnim(id: WeaponId): void {
    this.fireAnimDuration =
      id === 'ak47'
        ? 0.11
        : id === 'pistol'
        ? 0.18
        : id === 'rpg'
        ? 0.42
        : id === 'grenade'
        ? 0.45
        : 0.28;
    this.fireAnimTimer = this.fireAnimDuration;
  }

  public getMuzzleWorldPosition(): THREE.Vector3 {
    const out = new THREE.Vector3();
    if (this.weaponMesh) {
      this.mesh.updateMatrixWorld(true);
      this.handMount.getWorldPosition(out);
      const fx = Math.sin(this.yaw);
      const fz = Math.cos(this.yaw);
      const forwardOffset =
        this.equippedWeapon === 'rpg'
          ? 0.9
          : this.equippedWeapon === 'ak47'
          ? 0.72
          : 0.38;
      out.x += fx * forwardOffset;
      out.z += fz * forwardOffset;
      return out;
    }
    out.set(
      this.position.x + Math.sin(this.yaw) * 0.55,
      this.position.y + 1.35,
      this.position.z + Math.cos(this.yaw) * 0.55
    );
    return out;
  }

  public updateAnimation(moveSpeed: number, dt: number): void {
    if (this.fireAnimTimer > 0) {
      this.fireAnimTimer = Math.max(0, this.fireAnimTimer - dt);
    }

    const damp = Math.min(1, dt * 12);
    if (moveSpeed > 0.2 && this.isGrounded) {
      this.walkPhase += dt * (moveSpeed * 1.9);
      const swing = Math.sin(this.walkPhase) * 0.65;
      this.leftLeg.rotation.x = swing;
      this.rightLeg.rotation.x = -swing;
      this.leftArm.rotation.x = -swing * 0.85;
      this.rightArm.rotation.x = swing * 0.85;
    } else {
      this.leftLeg.rotation.x *= 1 - damp;
      this.rightLeg.rotation.x *= 1 - damp;
      this.leftArm.rotation.x *= 1 - damp;
      this.rightArm.rotation.x *= 1 - damp;
    }

    this.leftArm.rotation.z *= 1 - damp;
    this.rightArm.rotation.z *= 1 - damp;
    this.torso.rotation.x *= 1 - damp;
    this.torso.rotation.y *= 1 - damp;

    const animProgress =
      this.fireAnimTimer > 0 ? 1 - this.fireAnimTimer / this.fireAnimDuration : 0;
    const kick = this.fireAnimTimer > 0 ? Math.sin(animProgress * Math.PI) : 0;

    // Distinct holding & firing animations per weapon
    if (this.equippedWeapon === 'fists') {
      if (this.fireAnimTimer > 0) {
        this.rightArm.rotation.x = -kick * 1.65;
        this.leftArm.rotation.x = kick * 0.45;
        this.torso.rotation.y = kick * 0.28;
      }
    } else if (this.equippedWeapon === 'pistol') {
      this.rightArm.rotation.x = -1.48 - kick * 0.36;
      this.rightArm.rotation.z = 0.08;
    } else if (this.equippedWeapon === 'ak47') {
      this.rightArm.rotation.x = -1.35 - kick * 0.16;
      this.rightArm.rotation.z = 0.12;
      this.leftArm.rotation.x = -1.32 - kick * 0.14;
      this.leftArm.rotation.z = -0.38;
      this.torso.rotation.x = -kick * 0.06;
    } else if (this.equippedWeapon === 'rpg') {
      this.rightArm.rotation.x = -1.56 - kick * 0.42;
      this.leftArm.rotation.x = -1.48 - kick * 0.3;
      this.leftArm.rotation.z = -0.4;
      this.torso.rotation.x = -kick * 0.22;
    } else if (this.equippedWeapon === 'grenade') {
      if (this.fireAnimTimer > 0) {
        // Overhand throw wind-up (+0.9) -> follow-through (-2.1)
        this.rightArm.rotation.x = 0.9 - animProgress * 3.0;
        this.leftArm.rotation.x = -0.6 * (1 - animProgress);
        this.torso.rotation.x = (animProgress - 0.5) * 0.35;
      }
    }

    this.mesh.position.copy(this.position);
    this.mesh.rotation.y = this.yaw;
  }
}
