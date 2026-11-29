import * as THREE from 'three';
import { SoundFX } from '../audio/SoundFX';

export interface AeroplaneInstance {
  mesh: THREE.Group;
  startX: number;
  startZ: number;
  endX: number;
  endZ: number;
  altitude: number;
  progress: number;
  speed: number;
  strobeTimer: number;
  strobeMesh: THREE.Mesh;
  hasTriggeredSound: boolean;
}

export class SkySystem {
  // 5 real minutes Day (300s) + 5 real minutes Night (300s) = 600s total
  public static readonly DAY_DURATION = 300;
  public static readonly NIGHT_DURATION = 300;
  public static readonly TOTAL_CYCLE = SkySystem.DAY_DURATION + SkySystem.NIGHT_DURATION;

  private elapsedGameSeconds = 60; // Start at pleasant early-morning 8:00 AM
  private cloudsGroup = new THREE.Group();
  private starfield: THREE.Points;
  private moonLight: THREE.DirectionalLight;
  private moonGroup: THREE.Group;
  private activePlane: AeroplaneInstance | null = null;
  private nextPlaneTimer = 25; // First plane appears within 25 seconds
  private skyDome: THREE.Mesh;
  private skyMat: THREE.ShaderMaterial;

  // Cloud materials
  private cloudMat: THREE.MeshStandardMaterial;

  constructor(scene: THREE.Scene) {
    // 0. Atmospheric Gradient Sky Dome with Sun Disc & Warm Coastal Horizon
    this.skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        uTopColor: { value: new THREE.Color(0x1d4ed8) },
        uHorizonColor: { value: new THREE.Color(0xbae6fd) },
        uSunDir: { value: new THREE.Vector3(0.4, 0.7, 0.4).normalize() },
        uSunColor: { value: new THREE.Color(0xfffbeb) },
        uSunStrength: { value: 1.0 },
      },
      vertexShader: `
        varying vec3 vLocalDir;
        void main() {
          vLocalDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uTopColor;
        uniform vec3 uHorizonColor;
        uniform vec3 uSunDir;
        uniform vec3 uSunColor;
        uniform float uSunStrength;
        varying vec3 vLocalDir;
        void main() {
          float h = clamp(vLocalDir.y, 0.0, 1.0);
          vec3 col = mix(uHorizonColor, uTopColor, pow(h, 0.52));
          float sunDot = max(dot(normalize(vLocalDir), normalize(uSunDir)), 0.0);
          float halo = pow(sunDot, 12.0) * 0.38 * uSunStrength;
          float core = smoothstep(0.9975, 0.9994, sunDot) * 1.45 * uSunStrength;
          col += uSunColor * (halo + core);
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    this.skyDome = new THREE.Mesh(new THREE.SphereGeometry(430, 32, 20), this.skyMat);
    scene.add(this.skyDome);

    // 1. Starfield for night sky
    const starCount = 1400;
    const starGeo = new THREE.BufferGeometry();
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      // Half-dome overhead
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0) * 0.5; // Upper dome
      const r = 380 + Math.random() * 40;
      starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = Math.max(25, r * Math.cos(phi));
      starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 1.8,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    this.starfield = new THREE.Points(starGeo, starMat);
    scene.add(this.starfield);

    // 2. Silvery Moonlight & Visible 3D Moon in Night Sky
    this.moonLight = new THREE.DirectionalLight(0xa5b4fc, 0);
    this.moonLight.position.set(-50, 70, -40);
    this.moonLight.castShadow = true;
    this.moonLight.shadow.mapSize.set(1024, 1024);
    this.moonLight.shadow.camera.near = 10;
    this.moonLight.shadow.camera.far = 350;
    const md = 65;
    this.moonLight.shadow.camera.left = -md;
    this.moonLight.shadow.camera.right = md;
    this.moonLight.shadow.camera.top = md;
    this.moonLight.shadow.camera.bottom = -md;
    this.moonLight.shadow.bias = -0.0005;
    scene.add(this.moonLight);
    scene.add(this.moonLight.target);

    this.moonGroup = this.buildMoonMesh();
    scene.add(this.moonGroup);

    // 3. 3D Clouds System
    this.cloudMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.95,
      transparent: true,
      opacity: 0.88,
    });
    this.generateClouds();
    scene.add(this.cloudsGroup);
  }

  private buildMoonMesh(): THREE.Group {
    const group = new THREE.Group();

    // 1. Lunar surface texture with realistic craters
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d')!;

    // Pale luminous lunar ivory base
    ctx.fillStyle = '#fefce8';
    ctx.fillRect(0, 0, 256, 256);

    // Darker lunar maria
    ctx.fillStyle = '#94a3b8';
    const mares = [
      { x: 90, y: 80, r: 42 },
      { x: 155, y: 70, r: 35 },
      { x: 110, y: 150, r: 52 },
      { x: 175, y: 145, r: 44 },
      { x: 60, y: 130, r: 28 },
    ];
    for (const m of mares) {
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fill();
    }
    // Crater dots
    ctx.fillStyle = '#64748b';
    for (let i = 0; i < 24; i++) {
      const cx = (i * 47) % 256;
      const cy = (i * 73) % 256;
      ctx.beginPath();
      ctx.arc(cx, cy, 5 + (i % 5), 0, Math.PI * 2);
      ctx.fill();
    }

    const moonTex = new THREE.CanvasTexture(canvas);

    // 2. Main 3D Moon Sphere
    const moonMat = new THREE.MeshBasicMaterial({ map: moonTex });
    const moonSphere = new THREE.Mesh(new THREE.SphereGeometry(9.5, 24, 24), moonMat);
    group.add(moonSphere);

    // 3. Glowing Atmospheric Halo Disc
    const haloCanvas = document.createElement('canvas');
    haloCanvas.width = 128;
    haloCanvas.height = 128;
    const hctx = haloCanvas.getContext('2d')!;
    const hgrad = hctx.createRadialGradient(64, 64, 28, 64, 64, 64);
    hgrad.addColorStop(0, 'rgba(254, 252, 232, 0.7)');
    hgrad.addColorStop(0.4, 'rgba(147, 197, 253, 0.35)');
    hgrad.addColorStop(1, 'rgba(147, 197, 253, 0)');
    hctx.fillStyle = hgrad;
    hctx.fillRect(0, 0, 128, 128);

    const haloTex = new THREE.CanvasTexture(haloCanvas);
    const haloMat = new THREE.MeshBasicMaterial({
      map: haloTex,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const halo = new THREE.Mesh(new THREE.PlaneGeometry(36, 36), haloMat);
    group.add(halo);

    group.visible = false;
    return group;
  }

  private generateClouds(): void {
    // 20 organic puffy cloud clusters
    for (let i = 0; i < 20; i++) {
      const cloud = new THREE.Group();
      const cx = (Math.random() - 0.5) * 500;
      const cy = 80 + Math.random() * 35;
      const cz = (Math.random() - 0.5) * 500;
      cloud.position.set(cx, cy, cz);

      // Merge 5-7 soft spheres to form a puffy cloud
      const puffCount = 5 + Math.floor(Math.random() * 3);
      for (let p = 0; p < puffCount; p++) {
        const radius = 9 + Math.random() * 7;
        const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(radius, 1), this.cloudMat);
        puff.position.set(
          (Math.random() - 0.5) * 24,
          (Math.random() - 0.5) * 8,
          (Math.random() - 0.5) * 18
        );
        puff.scale.set(1.4, 0.7, 1.0);
        cloud.add(puff);
      }
      this.cloudsGroup.add(cloud);
    }
  }

  private createAeroplaneMesh(): { group: THREE.Group; strobe: THREE.Mesh } {
    const plane = new THREE.Group();

    // Fuselage (main passenger jet cabin)
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 });
    const fuse = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.8, 28, 12), bodyMat);
    fuse.rotation.x = Math.PI / 2;
    fuse.castShadow = false;
    plane.add(fuse);

    // Nose cone
    const nose = new THREE.Mesh(new THREE.ConeGeometry(1.6, 4.5, 12), bodyMat);
    nose.rotation.x = -Math.PI / 2;
    nose.position.z = 16.2;
    plane.add(nose);

    // Swept-back Wings (Commercial jet airliner)
    const wingMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.45 });
    const wings = new THREE.Mesh(new THREE.BoxGeometry(32, 0.45, 6.5), wingMat);
    wings.position.set(0, -0.2, 2.5);
    wings.rotation.y = 0.05;
    plane.add(wings);

    // Jet engines under wings
    const engineMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.6 });
    for (const ex of [-6.8, 6.8]) {
      const eng = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 4.2, 10), engineMat);
      eng.rotation.x = Math.PI / 2;
      eng.position.set(ex, -1.2, 2.0);
      plane.add(eng);
    }

    // Horizontal tail stabilizers
    const tailStabs = new THREE.Mesh(new THREE.BoxGeometry(11, 0.35, 3.2), wingMat);
    tailStabs.position.set(0, 0.4, -12.5);
    plane.add(tailStabs);

    // Vertical Tailfin with Air India / IndiGo saffron-blue accent
    const finMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.5 });
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.4, 5.8, 4.2), finMat);
    fin.position.set(0, 3.8, -12.2);
    fin.rotation.x = 0.35;
    plane.add(fin);

    // Navigation lights: Port (Red), Starboard (Green)
    const redNav = new THREE.Mesh(new THREE.SphereGeometry(0.35, 6, 6), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
    redNav.position.set(-15.8, -0.2, 2.5);
    plane.add(redNav);

    const greenNav = new THREE.Mesh(new THREE.SphereGeometry(0.35, 6, 6), new THREE.MeshBasicMaterial({ color: 0x22c55e }));
    greenNav.position.set(15.8, -0.2, 2.5);
    plane.add(greenNav);

    // Flashing white anti-collision strobe
    const strobe = new THREE.Mesh(new THREE.SphereGeometry(0.45, 6, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    strobe.position.set(0, 6.8, -13.5);
    plane.add(strobe);

    return { group: plane, strobe };
  }

  public update(
    dt: number,
    scene: THREE.Scene,
    sunLight: THREE.DirectionalLight,
    hemiLight: THREE.HemisphereLight,
    streetlightBulbs: THREE.Mesh[],
    streetGroundLightPools: THREE.Mesh[],
    buildingMaterials: THREE.MeshStandardMaterial[],
    playerPos: THREE.Vector3,
    sfx: SoundFX
  ): { timeString: string; isNight: boolean; bloomStrength: number } {
    this.elapsedGameSeconds = (this.elapsedGameSeconds + dt) % SkySystem.TOTAL_CYCLE;

    // Day/Night Normalized Phase: [0, 1]
    const phase = this.elapsedGameSeconds / SkySystem.TOTAL_CYCLE;
    const isDay = phase < 0.5; // Exactly 5 min day (0 to 0.5), 5 min night (0.5 to 1.0)
    const dayProgress = phase < 0.5 ? phase / 0.5 : (phase - 0.5) / 0.5;

    // Clock simulation (6:00 AM to 6:00 PM for Day, 6:00 PM to 6:00 AM for Night)
    let simHours: number;
    let simMinutes: number;
    if (isDay) {
      const totalMinutes = 6 * 60 + dayProgress * (12 * 60); // 6:00 AM to 6:00 PM
      simHours = Math.floor(totalMinutes / 60) % 24;
      simMinutes = Math.floor(totalMinutes % 60);
    } else {
      const totalMinutes = 18 * 60 + dayProgress * (12 * 60); // 6:00 PM to 6:00 AM next day
      simHours = Math.floor(totalMinutes / 60) % 24;
      simMinutes = Math.floor(totalMinutes % 60);
    }
    const hh = simHours.toString().padStart(2, '0');
    const mm = simMinutes.toString().padStart(2, '0');
    const icon = isDay ? '☀️' : '🌙';
    const tag = isDay ? 'DAY' : 'NIGHT';
    const timeString = `${hh}:${mm} ${icon} ${tag}`;

    // Solar angle: sun travels across sky dome
    // Angle: 0 at sunrise (phase 0), PI/2 at noon (phase 0.25), PI at sunset (phase 0.5)
    const solarAngle = phase * Math.PI * 2;
    const sunElevation = Math.sin(solarAngle);
    const sunAzimuth = Math.cos(solarAngle);

    // Rich Zenith & Coastal Horizon Gradient Colors
    const dayTop = new THREE.Color(0x1d5fa7);
    const dayHorizon = new THREE.Color(0xbce3fa);
    const sunsetTop = new THREE.Color(0x3730a3);
    const sunsetHorizon = new THREE.Color(0xfb923c);
    const nightTop = new THREE.Color(0x030712);
    const nightHorizon = new THREE.Color(0x111c38);
    const dawnTop = new THREE.Color(0x4f46e5);
    const dawnHorizon = new THREE.Color(0xfda4af);

    const currentTop = new THREE.Color();
    const currentHorizon = new THREE.Color();

    if (phase < 0.08) {
      const t = phase / 0.08;
      currentTop.copy(nightTop).lerp(dawnTop, t * 0.7).lerp(dayTop, t);
      currentHorizon.copy(nightHorizon).lerp(dawnHorizon, t * 0.75).lerp(dayHorizon, t);
    } else if (phase < 0.42) {
      currentTop.copy(dayTop);
      currentHorizon.copy(dayHorizon);
    } else if (phase < 0.50) {
      const t = (phase - 0.42) / 0.08;
      currentTop.copy(dayTop).lerp(sunsetTop, t);
      currentHorizon.copy(dayHorizon).lerp(sunsetHorizon, t);
    } else if (phase < 0.58) {
      const t = (phase - 0.50) / 0.08;
      currentTop.copy(sunsetTop).lerp(nightTop, t);
      currentHorizon.copy(sunsetHorizon).lerp(nightHorizon, t);
    } else {
      currentTop.copy(nightTop);
      currentHorizon.copy(nightHorizon);
    }

    this.skyDome.position.set(playerPos.x, 0, playerPos.z);
    this.skyMat.uniforms.uTopColor.value.copy(currentTop);
    this.skyMat.uniforms.uHorizonColor.value.copy(currentHorizon);
    this.skyMat.uniforms.uSunDir.value.set(sunAzimuth, Math.max(-0.2, sunElevation), 0.45).normalize();
    this.skyMat.uniforms.uSunStrength.value = Math.max(0, Math.min(1, sunElevation * 3.0 + 0.15));
    this.skyMat.uniforms.uSunColor.value.setHex(phase > 0.40 && phase < 0.52 ? 0xfdba74 : 0xfffbeb);

    scene.background = currentHorizon.clone();
    if (scene.fog instanceof THREE.FogExp2) {
      scene.fog.color.copy(currentHorizon);
      scene.fog.density = isDay ? 0.0020 : 0.0026;
    } else if (scene.fog) {
      scene.fog.color.copy(currentHorizon);
    }

    // Sunlight & Moon positioning
    if (sunElevation > 0) {
      const sunIntensity = Math.min(2.1, sunElevation * 2.3);
      sunLight.intensity = sunIntensity;
      sunLight.color.setHex(sunElevation < 0.35 ? 0xffd29d : 0xfff6e5);
      sunLight.position.set(
        playerPos.x + sunAzimuth * 85,
        Math.max(16, sunElevation * 95),
        playerPos.z + 42
      );
      this.moonLight.intensity = 0;
      this.moonGroup.visible = false;
    } else {
      sunLight.intensity = 0;
      const moonElevation = -sunElevation;
      this.moonGroup.visible = true;
      const mx = playerPos.x - sunAzimuth * 220;
      const my = Math.max(45, moonElevation * 190);
      const mz = playerPos.z - 110;
      this.moonGroup.position.set(mx, my, mz);
      if (this.moonGroup.children[1]) {
        this.moonGroup.children[1].lookAt(playerPos.x, playerPos.y, playerPos.z);
      }

      this.moonLight.intensity = Math.min(0.9, moonElevation * 1.2);
      this.moonLight.position.set(mx, my, mz);
      this.moonLight.target.position.set(playerPos.x, 0, playerPos.z);
    }

    // Hemisphere light & PBR Environment Reflections
    if (isDay) {
      hemiLight.color.setHex(0xe0f2fe);
      hemiLight.groundColor.setHex(0x64748b);
      hemiLight.intensity = 0.78;
      scene.environmentIntensity = 0.85;
    } else {
      hemiLight.color.setHex(0x60a5fa);
      hemiLight.groundColor.setHex(0xb45309);
      hemiLight.intensity = 0.68;
      scene.environmentIntensity = 0.32;
    }

    // Starfield visibility (fades in at night)
    const starOpacity = Math.max(0, Math.min(1, (-sunElevation - 0.05) * 2.2));
    (this.starfield.material as THREE.PointsMaterial).opacity = starOpacity;
    this.starfield.position.set(playerPos.x, 0, playerPos.z);

    // Streetlight bulbs & ground illumination pools
    const isLampOn = !isDay || phase > 0.46 || phase < 0.04;
    for (const bulb of streetlightBulbs) {
      const mat = bulb.material as THREE.MeshStandardMaterial;
      if (mat) {
        mat.emissive.setHex(isLampOn ? 0xfef08a : 0x000000);
        mat.emissiveIntensity = isLampOn ? 1.6 : 0;
      }
    }
    for (const pool of streetGroundLightPools) {
      const mat = pool.material as THREE.MeshBasicMaterial;
      if (mat) {
        mat.opacity = isLampOn ? 0.72 : 0;
      }
    }

    // Building window lights in the night
    const winIntensity = isLampOn ? 1.35 : 0.05;
    for (const bMat of buildingMaterials) {
      bMat.emissiveIntensity = winIntensity;
    }

    // -------------------------------------------------------------
    // Clouds Drifting & Color Updating
    // -------------------------------------------------------------
    const windSpeed = 3.5;
    for (const cloud of this.cloudsGroup.children) {
      cloud.position.x += windSpeed * dt;
      if (cloud.position.x > 260) {
        cloud.position.x = -260;
        cloud.position.z = (Math.random() - 0.5) * 450;
      }
    }
    // Cloud tint follows sky
    if (isDay) {
      this.cloudMat.color.setHex(phase > 0.42 ? 0xfde68a : 0xffffff);
    } else {
      this.cloudMat.color.setHex(0x334155);
    }

    // -------------------------------------------------------------
    // Overhead Commercial Aeroplane Flight Simulation
    // -------------------------------------------------------------
    this.nextPlaneTimer -= dt;
    if (this.nextPlaneTimer <= 0 && !this.activePlane) {
      // Spawn new flight diagonally across Mumbai airspace
      const { group, strobe } = this.createAeroplaneMesh();
      const alt = 88 + Math.random() * 26;
      const startX = -220;
      const startZ = -140 + (Math.random() - 0.5) * 80;
      const endX = 220;
      const endZ = 140 + (Math.random() - 0.5) * 80;

      group.position.set(startX, alt, startZ);
      const heading = Math.atan2(endX - startX, endZ - startZ);
      group.rotation.y = heading;

      scene.add(group);
      this.activePlane = {
        mesh: group,
        startX,
        startZ,
        endX,
        endZ,
        altitude: alt,
        progress: 0,
        speed: 26 + Math.random() * 6,
        strobeTimer: 0,
        strobeMesh: strobe,
        hasTriggeredSound: false,
      };
      // Next plane between 50 and 85 seconds
      this.nextPlaneTimer = 50 + Math.random() * 35;
    }

    if (this.activePlane) {
      const plane = this.activePlane;
      const totalDist = Math.hypot(plane.endX - plane.startX, plane.endZ - plane.startZ);
      plane.progress += (plane.speed * dt) / totalDist;

      const px = plane.startX + (plane.endX - plane.startX) * plane.progress;
      const pz = plane.startZ + (plane.endZ - plane.startZ) * plane.progress;
      plane.mesh.position.set(px, plane.altitude, pz);

      // Flashing white strobe beacon (once per second)
      plane.strobeTimer += dt * 3;
      plane.strobeMesh.visible = Math.floor(plane.strobeTimer) % 2 === 0;

      // Distance to player for audio trigger
      const planeDist = Math.hypot(px - playerPos.x, pz - playerPos.z);
      if (planeDist < 160 && !plane.hasTriggeredSound) {
        plane.hasTriggeredSound = true;
        sfx.playJetFlyover(0.12);
      }

      if (plane.progress >= 1.0) {
        scene.remove(plane.mesh);
        this.activePlane = null;
      }
    }

    const bloomStrength = isDay ? (phase > 0.42 ? 0.34 : 0.24) : 0.48;
    return { timeString, isNight: !isDay, bloomStrength };
  }
}
