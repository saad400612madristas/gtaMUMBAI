import * as THREE from 'three';
import type { WeaponDef, WeaponId } from '../types';

export const WEAPON_ORDER: WeaponId[] = ['fists', 'pistol', 'ak47', 'rpg', 'grenade'];

export const WEAPONS: Record<WeaponId, WeaponDef> = {
  fists: {
    id: 'fists',
    name: 'Fists (Melee)',
    shortName: 'Fists',
    keyNum: '1',
    fireRate: 0.36,
    automatic: false,
    damage: 34,
    range: 2.4,
  },
  pistol: {
    id: 'pistol',
    name: '9mm Pistol',
    shortName: 'Pistol',
    keyNum: '2',
    fireRate: 0.28,
    automatic: false,
    damage: 45,
    range: 55,
  },
  ak47: {
    id: 'ak47',
    name: 'AK-47 Rifle',
    shortName: 'AK-47',
    keyNum: '3',
    fireRate: 0.1,
    automatic: true,
    damage: 34,
    range: 70,
  },
  rpg: {
    id: 'rpg',
    name: 'RPG-7 Launcher',
    shortName: 'RPG',
    keyNum: '4',
    fireRate: 1.1,
    automatic: false,
    damage: 160,
    range: 95,
  },
  grenade: {
    id: 'grenade',
    name: 'Frag Grenade',
    shortName: 'Grenade',
    keyNum: '5',
    fireRate: 0.75,
    automatic: false,
    damage: 140,
    range: 25,
  },
};

export function buildWeaponMesh(id: WeaponId): THREE.Group {
  const group = new THREE.Group();
  const metalMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.7, roughness: 0.35 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.75 });
  const oliveMat = new THREE.MeshStandardMaterial({ color: 0x3f6212, roughness: 0.65 });

  if (id === 'pistol') {
    const slide = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.09, 0.32), metalMat);
    slide.position.set(0, 0.04, 0.12);
    group.add(slide);

    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.16, 0.09), metalMat);
    grip.position.set(0, -0.05, 0.0);
    grip.rotation.x = 0.2;
    group.add(grip);
  } else if (id === 'ak47') {
    const receiver = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.11, 0.42), metalMat);
    receiver.position.set(0, 0.02, 0.12);
    group.add(receiver);

    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.48, 8), metalMat);
    barrel.rotation.x = Math.PI / 2;
    barrel.position.set(0, 0.035, 0.52);
    group.add(barrel);

    const handguard = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.08, 0.24), woodMat);
    handguard.position.set(0, 0.015, 0.4);
    group.add(handguard);

    const stock = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.12, 0.28), woodMat);
    stock.position.set(0, -0.01, -0.2);
    stock.rotation.x = 0.12;
    group.add(stock);

    const mag = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.22, 0.09), metalMat);
    mag.position.set(0, -0.12, 0.2);
    mag.rotation.x = -0.3;
    group.add(mag);
  } else if (id === 'rpg') {
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 1.15, 10), oliveMat);
    tube.rotation.x = Math.PI / 2;
    tube.position.set(0, 0.06, 0.1);
    group.add(tube);

    const wrap = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.35, 10), woodMat);
    wrap.rotation.x = Math.PI / 2;
    wrap.position.set(0, 0.06, 0.18);
    group.add(wrap);

    const warhead = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.32, 10), oliveMat);
    warhead.rotation.x = Math.PI / 2;
    warhead.position.set(0, 0.06, 0.8);
    group.add(warhead);
  } else if (id === 'grenade') {
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 10), oliveMat);
    body.position.set(0, 0.02, 0.04);
    group.add(body);

    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.05, 0.04), metalMat);
    cap.position.set(0, 0.11, 0.04);
    group.add(cap);
  }

  return group;
}
