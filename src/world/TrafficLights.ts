import * as THREE from 'three';
import type { SignalColor } from '../types';

interface JunctionSignal {
  x: number;
  z: number;
  timer: number;
  nsColor: SignalColor;
  ewColor: SignalColor;
  nsMeshes: { red: THREE.Mesh; yellow: THREE.Mesh; green: THREE.Mesh };
  ewMeshes: { red: THREE.Mesh; yellow: THREE.Mesh; green: THREE.Mesh };
}

const CYCLE_GREEN = 7.5;
const CYCLE_YELLOW = 2.0;
const HALF_CYCLE = CYCLE_GREEN + CYCLE_YELLOW;
const FULL_CYCLE = HALF_CYCLE * 2;

export class TrafficLights {
  public readonly group = new THREE.Group();
  private junctions: JunctionSignal[] = [];

  constructor() {
    const coords: Array<[number, number, number]> = [
      [0, 0, 0],
      [0, -82, HALF_CYCLE * 0.5],
      [0, 82, HALF_CYCLE * 0.5],
      [-82, 0, HALF_CYCLE],
      [82, 0, HALF_CYCLE],
    ];

    for (const [jx, jz, offset] of coords) {
      this.createJunction(jx, jz, offset);
    }
  }

  private buildSignalHead(
    poleX: number,
    poleZ: number,
    faceYaw: number
  ): { red: THREE.Mesh; yellow: THREE.Mesh; green: THREE.Mesh } {
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 });
    const housingMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.6 });

    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 4.6, 6), poleMat);
    pole.position.set(poleX, 2.3, poleZ);
    pole.castShadow = true;
    this.group.add(pole);

    const headGroup = new THREE.Group();
    headGroup.position.set(poleX, 4.4, poleZ);
    headGroup.rotation.y = faceYaw;

    const box = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.35, 0.36), housingMat);
    headGroup.add(box);

    const makeBulb = (y: number) => {
      const bulb = new THREE.Mesh(
        new THREE.SphereGeometry(0.14, 10, 10),
        new THREE.MeshBasicMaterial({ color: 0x334155 })
      );
      bulb.position.set(0, y, 0.18);
      headGroup.add(bulb);
      return bulb;
    };

    const red = makeBulb(0.42);
    const yellow = makeBulb(0);
    const green = makeBulb(-0.42);

    this.group.add(headGroup);
    return { red, yellow, green };
  }

  private createJunction(jx: number, jz: number, startTimer: number): void {
    // Place two visible corner poles per junction (one facing NS traffic, one facing EW traffic)
    const nsMeshes = this.buildSignalHead(jx - 10.2, jz - 10.2, 0);
    const ewMeshes = this.buildSignalHead(jx + 10.2, jz + 10.2, -Math.PI / 2);

    this.junctions.push({
      x: jx,
      z: jz,
      timer: startTimer % FULL_CYCLE,
      nsColor: 'green',
      ewColor: 'red',
      nsMeshes,
      ewMeshes,
    });
  }

  private applyBulbColors(
    meshes: { red: THREE.Mesh; yellow: THREE.Mesh; green: THREE.Mesh },
    active: SignalColor
  ): void {
    (meshes.red.material as THREE.MeshBasicMaterial).color.setHex(
      active === 'red' ? 0xef4444 : 0x2a1215
    );
    (meshes.yellow.material as THREE.MeshBasicMaterial).color.setHex(
      active === 'yellow' ? 0xfacc15 : 0x2b2410
    );
    (meshes.green.material as THREE.MeshBasicMaterial).color.setHex(
      active === 'green' ? 0x22c55e : 0x0f291a
    );
  }

  public update(dt: number): void {
    for (const j of this.junctions) {
      j.timer = (j.timer + dt) % FULL_CYCLE;
      const t = j.timer;

      if (t < CYCLE_GREEN) {
        j.nsColor = 'green';
        j.ewColor = 'red';
      } else if (t < HALF_CYCLE) {
        j.nsColor = 'yellow';
        j.ewColor = 'red';
      } else if (t < HALF_CYCLE + CYCLE_GREEN) {
        j.nsColor = 'red';
        j.ewColor = 'green';
      } else {
        j.nsColor = 'red';
        j.ewColor = 'yellow';
      }

      this.applyBulbColors(j.nsMeshes, j.nsColor);
      this.applyBulbColors(j.ewMeshes, j.ewColor);
    }
  }

  /**
   * Returns true if an AI vehicle at (x, z) moving in unit direction (dirX, dirZ)
   * is approaching a red/yellow junction stop-line and should brake.
   */
  public shouldStop(x: number, z: number, dirX: number, dirZ: number): boolean {
    const isNS = Math.abs(dirZ) > Math.abs(dirX);

    for (const j of this.junctions) {
      const color = isNS ? j.nsColor : j.ewColor;
      if (color === 'green') continue;

      if (isNS) {
        if (Math.abs(x - j.x) > 10) continue;
        // Distance ahead along Z to stop line (10.5m before junction center)
        const distToCenter = (j.z - z) * Math.sign(dirZ);
        if (distToCenter > 9.8 && distToCenter < 16.5) {
          return true;
        }
      } else {
        if (Math.abs(z - j.z) > 10) continue;
        const distToCenter = (j.x - x) * Math.sign(dirX);
        if (distToCenter > 9.8 && distToCenter < 16.5) {
          return true;
        }
      }
    }

    return false;
  }
}
