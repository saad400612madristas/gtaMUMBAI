import * as THREE from 'three';

export interface ColliderBox {
  id: string;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  height: number;
  kind: 'building' | 'seawall' | 'prop';
  color?: string;
}

export interface RoadRect {
  x: number;
  z: number;
  width: number;
  depth: number;
}

export interface DistrictZone {
  name: string;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export type VehicleKind = 'auto' | 'taxi' | 'bus' | 'hatchback' | 'police' | 'scooter' | 'sumo' | 'ambassador' | 'tempo';

export interface VehicleConfig {
  kind: VehicleKind;
  label: string;
  maxSpeed: number;        // units/sec (1 unit = 1m, so 22 m/s ~ 79 km/h)
  reverseSpeed: number;
  accel: number;
  brakeDecel: number;
  drag: number;
  turnSpeed: number;       // rad/sec at speed
  radius: number;          // collision circle radius
  halfLength: number;
  halfWidth: number;
  hornFreqs: [number, number];
  exitOffsetX: number;
  maxHp: number;
}

export interface VehicleInstance {
  id: string;
  config: VehicleConfig;
  mesh: THREE.Group;
  wheels: THREE.Object3D[];
  frontSteerPivots: THREE.Object3D[];
  position: THREE.Vector3;
  yaw: number;
  speed: number;
  steerAngle: number;
  occupied: boolean;
  isAI: boolean;
  isPolice?: boolean;
  policeLights?: { red: THREE.Mesh; blue: THREE.Mesh };
  headlightMeshes?: THREE.Mesh[];
  taillightMeshes?: THREE.Mesh[];
  headlightBeams?: THREE.Group;
  headlightSpot?: THREE.SpotLight;
  hp: number;
  maxHp: number;
  wrecked: boolean;
  wreckTimer: number;
  // Scooter-specific
  isScooter?: boolean;
  npcRiderMesh?: THREE.Group;
  carjackAnim?: { phase: 'throw' | 'mount'; timer: number };
}

export interface Waypoint {
  x: number;
  z: number;
}

export type SignalColor = 'green' | 'yellow' | 'red';

export type WeaponId = 'fists' | 'pistol' | 'ak47' | 'rpg' | 'grenade';

export interface WeaponDef {
  id: WeaponId;
  name: string;
  shortName: string;
  keyNum: string;
  fireRate: number; // seconds between shots
  automatic: boolean;
  damage: number;
  range: number;
}

export interface InputState {
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
  sprint: boolean;
  action: boolean; // Space (jump / handbrake)
  horn: boolean;
}
