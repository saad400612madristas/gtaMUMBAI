import * as THREE from 'three';

interface Particle {
  mesh: THREE.Mesh;
  vx: number;
  vy: number;
  vz: number;
  gravity: number;
  age: number;
  maxAge: number;
  startScale: number;
  endScale: number;
  baseOpacity: number;
}

const puffGeo = new THREE.DodecahedronGeometry(0.45, 0);
const bloodDropGeo = new THREE.SphereGeometry(0.09, 6, 6);
const bloodPoolGeo = new THREE.CircleGeometry(0.55, 14);
const ringGeo = new THREE.RingGeometry(0.8, 1.4, 24);
const tracerGeo = new THREE.BoxGeometry(0.06, 0.06, 1.0);

export class EffectsSystem {
  public readonly group = new THREE.Group();
  private particles: Particle[] = [];

  public spawnSmoke(x: number, y: number, z: number, fiery = false): void {
    if (this.particles.length > 180) return;

    const color = fiery ? (Math.random() < 0.55 ? 0xf97316 : 0xef4444) : 0x475569;
    const mat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: fiery ? 0.85 : 0.6,
    });
    const mesh = new THREE.Mesh(puffGeo, mat);
    mesh.position.set(
      x + (Math.random() - 0.5) * 0.6,
      y,
      z + (Math.random() - 0.5) * 0.6
    );
    this.group.add(mesh);

    this.particles.push({
      mesh,
      vx: (Math.random() - 0.5) * 1.1,
      vy: 2.2 + Math.random() * 1.8,
      vz: (Math.random() - 0.5) * 1.1,
      gravity: 0,
      age: 0,
      maxAge: fiery ? 0.55 : 1.0,
      startScale: fiery ? 0.55 : 0.45,
      endScale: fiery ? 1.3 : 1.7,
      baseOpacity: fiery ? 0.85 : 0.6,
    });
  }

  public spawnMuzzleFlash(x: number, y: number, z: number): void {
    const mat = new THREE.MeshBasicMaterial({
      color: 0xfef08a,
      transparent: true,
      opacity: 0.95,
    });
    const mesh = new THREE.Mesh(puffGeo, mat);
    mesh.position.set(x, y, z);
    this.group.add(mesh);

    this.particles.push({
      mesh,
      vx: 0,
      vy: 0,
      vz: 0,
      gravity: 0,
      age: 0,
      maxAge: 0.07,
      startScale: 0.45,
      endScale: 0.15,
      baseOpacity: 0.95,
    });
  }

  public spawnBulletTracer(start: THREE.Vector3, end: THREE.Vector3): void {
    const dist = start.distanceTo(end);
    if (dist < 0.2) return;
    const mat = new THREE.MeshBasicMaterial({
      color: 0xfde047,
      transparent: true,
      opacity: 0.85,
    });
    const mesh = new THREE.Mesh(tracerGeo, mat);
    mesh.position.copy(start).lerp(end, 0.5);
    mesh.scale.set(1, 1, dist);
    mesh.lookAt(end);
    this.group.add(mesh);

    this.particles.push({
      mesh,
      vx: 0,
      vy: 0,
      vz: 0,
      gravity: 0,
      age: 0,
      maxAge: 0.075,
      startScale: -1, // sentinel: preserve custom non-uniform scale
      endScale: -1,
      baseOpacity: 0.85,
    });
  }

  public spawnBloodSplatter(
    x: number,
    y: number,
    z: number,
    dirX: number,
    dirZ: number,
    heavy = false
  ): void {
    const dropCount = heavy ? 14 : 9;
    for (let i = 0; i < dropCount; i++) {
      if (this.particles.length > 220) break;
      const mat = new THREE.MeshBasicMaterial({
        color: i % 3 === 0 ? 0x7f1d1d : 0xdc2626,
        transparent: true,
        opacity: 0.95,
      });
      const mesh = new THREE.Mesh(bloodDropGeo, mat);
      mesh.position.set(x, y, z);
      this.group.add(mesh);

      const spread = 2.6;
      this.particles.push({
        mesh,
        vx: dirX * (2.5 + Math.random() * 3.5) + (Math.random() - 0.5) * spread,
        vy: 1.5 + Math.random() * 2.8,
        vz: dirZ * (2.5 + Math.random() * 3.5) + (Math.random() - 0.5) * spread,
        gravity: 16,
        age: 0,
        maxAge: 0.45 + Math.random() * 0.25,
        startScale: 0.7 + Math.random() * 0.6,
        endScale: 0.35,
        baseOpacity: 0.95,
      });
    }

    // Ground blood pool decal
    const poolMat = new THREE.MeshBasicMaterial({
      color: 0x7f1d1d,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
    });
    const pool = new THREE.Mesh(bloodPoolGeo, poolMat);
    pool.rotation.x = -Math.PI / 2;
    pool.position.set(x + (Math.random() - 0.5) * 0.4, 0.23, z + (Math.random() - 0.5) * 0.4);
    this.group.add(pool);

    this.particles.push({
      mesh: pool,
      vx: 0,
      vy: 0,
      vz: 0,
      gravity: 0,
      age: 0,
      maxAge: 7.5,
      startScale: heavy ? 1.1 : 0.7,
      endScale: heavy ? 1.45 : 0.95,
      baseOpacity: 0.78,
    });
  }

  public spawnExplosion(x: number, z: number): void {
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xfacc15,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(x, 0.25, z);
    this.group.add(ring);
    this.particles.push({
      mesh: ring,
      vx: 0,
      vy: 0,
      vz: 0,
      gravity: 0,
      age: 0,
      maxAge: 0.55,
      startScale: 0.8,
      endScale: 6.5,
      baseOpacity: 0.9,
    });

    for (let i = 0; i < 20; i++) {
      const isFire = i < 12;
      const mat = new THREE.MeshBasicMaterial({
        color: isFire ? (i % 2 === 0 ? 0xf97316 : 0xfacc15) : 0x1e293b,
        transparent: true,
        opacity: isFire ? 0.95 : 0.78,
      });
      const mesh = new THREE.Mesh(puffGeo, mat);
      mesh.position.set(x, 0.9, z);
      this.group.add(mesh);

      const angle = Math.random() * Math.PI * 2;
      const speed = isFire ? 3 + Math.random() * 6 : 2 + Math.random() * 4;

      this.particles.push({
        mesh,
        vx: Math.cos(angle) * speed,
        vy: (isFire ? 4 : 5.5) + Math.random() * 5,
        vz: Math.sin(angle) * speed,
        gravity: 0,
        age: 0,
        maxAge: isFire ? 0.65 + Math.random() * 0.25 : 1.2 + Math.random() * 0.5,
        startScale: isFire ? 1.1 : 0.9,
        endScale: isFire ? 2.6 : 3.2,
        baseOpacity: isFire ? 0.95 : 0.78,
      });
    }
  }

  public update(dt: number): void {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.age += dt;
      if (p.age >= p.maxAge) {
        this.group.remove(p.mesh);
        (p.mesh.material as THREE.Material).dispose();
        this.particles.splice(i, 1);
        continue;
      }

      const t = p.age / p.maxAge;
      if (p.gravity > 0) {
        p.vy -= p.gravity * dt;
      }
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y = Math.max(0.08, p.mesh.position.y + p.vy * dt);
      p.mesh.position.z += p.vz * dt;

      if (p.startScale >= 0) {
        const s = p.startScale + (p.endScale - p.startScale) * t;
        p.mesh.scale.set(s, s, s);
      }

      const mat = p.mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = (1 - t) * p.baseOpacity;
    }
  }
}
