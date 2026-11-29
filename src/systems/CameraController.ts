import * as THREE from 'three';

function normalizeAngle(a: number): number {
  let angle = a;
  while (angle > Math.PI) angle -= Math.PI * 2;
  while (angle < -Math.PI) angle += Math.PI * 2;
  return angle;
}

export class CameraController {
  public yaw = Math.PI; // Start behind player facing +Z
  public pitch = 0.28;

  private currentPos = new THREE.Vector3(0, 6, -10);
  private currentLook = new THREE.Vector3(0, 1.5, 0);
  private lastLookInputTime = 0;

  public onMouseMove(dx: number, dy: number): void {
    this.yaw -= dx * 0.0028;
    this.pitch = Math.max(-0.15, Math.min(1.05, this.pitch + dy * 0.0024));
    this.lastLookInputTime = performance.now();
  }

  /**
   * Returns unit XZ camera forward and screen-right vectors for walking movement.
   */
  public getPlanarBasis(): { forwardX: number; forwardZ: number; rightX: number; rightZ: number } {
    return {
      forwardX: -Math.sin(this.yaw),
      forwardZ: -Math.cos(this.yaw),
      rightX: Math.cos(this.yaw),
      rightZ: -Math.sin(this.yaw),
    };
  }

  public getAimDirection(camera: THREE.PerspectiveCamera): THREE.Vector3 {
    const dir = new THREE.Vector3();
    camera.getWorldDirection(dir);
    return dir.normalize();
  }

  public update(
    camera: THREE.PerspectiveCamera,
    targetPos: THREE.Vector3,
    targetYaw: number,
    isDriving: boolean,
    vehicleSpeed: number,
    dt: number
  ): void {
    // Gently chase-align behind vehicle when driving if mouse wasn't just moved
    const sinceMove = performance.now() - this.lastLookInputTime;
    if (isDriving && sinceMove > 1800 && Math.abs(vehicleSpeed) > 1.5) {
      const desiredCamYaw = targetYaw + Math.PI;
      const diff = normalizeAngle(desiredCamYaw - this.yaw);
      this.yaw += diff * Math.min(1, dt * 2.4);
    }

    const dist = isDriving ? 9.5 + Math.min(3.5, Math.abs(vehicleSpeed) * 0.1) : 5.4;
    const heightOffset = isDriving ? 2.1 : 1.65;

    const horizDist = Math.cos(this.pitch) * dist;
    const vertDist = Math.sin(this.pitch) * dist;

    // Slight over-the-shoulder right offset when on foot so crosshair isn't blocked by player's head
    const rightOffset = isDriving ? 0 : 0.72;
    const rightX = Math.cos(this.yaw) * rightOffset;
    const rightZ = -Math.sin(this.yaw) * rightOffset;

    const desiredPos = new THREE.Vector3(
      targetPos.x + rightX + Math.sin(this.yaw) * horizDist,
      Math.max(1.1, targetPos.y + heightOffset + vertDist),
      targetPos.z + rightZ + Math.cos(this.yaw) * horizDist
    );

    const desiredLook = new THREE.Vector3(
      targetPos.x + rightX * 0.65,
      targetPos.y + (isDriving ? 1.35 : 1.55) - Math.sin(this.pitch) * 0.8,
      targetPos.z + rightZ * 0.65
    );

    const posLerp = Math.min(1, dt * 12);
    const lookLerp = Math.min(1, dt * 15);

    this.currentPos.lerp(desiredPos, posLerp);
    this.currentLook.lerp(desiredLook, lookLerp);

    camera.position.copy(this.currentPos);
    camera.lookAt(this.currentLook);
  }
}
