import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { GameSoundEngine } from './sound';
import {
  createBuildingWindowTexture,
  createContactShadowTexture,
  createHazardTexture,
  createRoadTexture,
} from './textures';
import {
  buildCollectibleMesh,
  buildObstacleMesh,
  buildRunnerCharacter,
  type CollectibleType,
  type ObstacleType,
  type RunnerRig,
} from './models';

export type GamePhase = 'menu' | 'playing' | 'paused' | 'gameover';

export interface GameHudSnapshot {
  phase: GamePhase;
  score: number;
  coins: number;
  distance: number;
  bestScore: number;
  speed: number;
  newRecord: boolean;
}

interface PooledObstacle {
  active: boolean;
  type: ObstacleType;
  lane: number; // 0, 1, 2
  z: number;
  baseX: number;
  movePhase: number;
  mesh: THREE.Group;
}

interface PooledCollectible {
  active: boolean;
  type: CollectibleType;
  lane: number;
  baseY: number;
  z: number;
  phase: number;
  mesh: THREE.Group;
}

interface BurstParticle {
  active: boolean;
  mesh: THREE.Mesh;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  maxLife: number;
}

const LANE_XS = [-2.6, 0, 2.6] as const;
const BEST_SCORE_KEY = 'naeemur-pixel-run-best';
const BASE_SPEED = 18.5;
const MAX_SPEED = 39;
const GRAVITY = -38;
const JUMP_VY = 13.8;
const SLIDE_DURATION = 0.68;

function loadBestScore(): number {
  try {
    const raw = window.localStorage.getItem(BEST_SCORE_KEY);
    const n = raw ? parseInt(raw, 10) : 0;
    return Number.isFinite(n) && n > 0 ? n : 0;
  } catch {
    return 0;
  }
}

function saveBestScore(score: number) {
  try {
    window.localStorage.setItem(BEST_SCORE_KEY, String(score));
  } catch {
    // ignore storage errors
  }
}

/**
 * Decoupled Three.js WebGL 3D endless runner engine for "Naeem's Pixel Run".
 */
export class PixelRunEngine {
  private container: HTMLElement;
  private onHud: (snap: GameHudSnapshot) => void;
  private sound = new GameSoundEngine();

  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private isSoftwareGl: boolean;
  private envRT: THREE.WebGLRenderTarget;

  private roadTex: THREE.CanvasTexture;
  private hazardTex: THREE.CanvasTexture;
  private buildingTextures: THREE.CanvasTexture[] = [];
  private shadowTex: THREE.CanvasTexture;

  private runner: RunnerRig;
  private contactShadow: THREE.Mesh;

  // World scenery pools
  private buildings: THREE.Group[] = [];
  private arches: THREE.Group[] = [];
  private starsMesh!: THREE.InstancedMesh;

  // Gameplay object pools
  private obstaclePool: PooledObstacle[] = [];
  private collectiblePool: PooledCollectible[] = [];
  private particles: BurstParticle[] = [];

  // Reusable math vars (zero GC in loop)
  private _dummy = new THREE.Object3D();

  // State
  private phase: GamePhase = 'menu';
  private targetLane = 1;
  private playerX = 0;
  private playerY = 0;
  private playerVy = 0;
  private slideTimer = 0;
  private flashTimer = 0;
  private runCycle = 0;
  private shakeTimer = 0;

  private speed = BASE_SPEED;
  private distance = 0;
  private coins = 0;
  private bonusScore = 0;
  private bestScore = loadBestScore();
  private newRecord = false;
  private lastMilestone = 0;

  private spawnTimer = 0;
  private hudAccum = 0;
  private elapsed = 0;

  private frameId = 0;
  private disposed = false;
  private lastNow = 0;
  private resizeObserver: ResizeObserver;

  constructor(container: HTMLElement, onHud: (snap: GameHudSnapshot) => void) {
    this.container = container;
    this.onHud = onHud;

    // Detect software WebGL per renderer string (not UA)
    this.isSoftwareGl = (() => {
      try {
        const gl = document.createElement('canvas').getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    const w = Math.max(container.clientWidth, 320);
    const h = Math.max(container.clientHeight, 320);

    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isSoftwareGl,
      powerPreference: 'high-performance',
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.setPixelRatio(
      this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    );
    this.renderer.setSize(w, h);
    this.renderer.shadowMap.enabled = !this.isSoftwareGl;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.domElement.style.display = 'block';
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
    container.appendChild(this.renderer.domElement);

    // Scene & twilight-navy atmospheric fog
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0b1226);
    this.scene.fog = new THREE.FogExp2(0x0b1226, 0.0115);

    // Procedural Studio PMREM Environment Map
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    this.scene.environment = this.envRT.texture;
    pmrem.dispose();

    // Perspective camera behind runner
    this.camera = new THREE.PerspectiveCamera(62, w / h, 0.2, 220);
    this.camera.position.set(0, 4.4, 7.6);
    this.camera.lookAt(0, 1.5, -14);

    // Three-point warm/cool lighting rig
    const hemi = new THREE.HemisphereLight(0x93c5fd, 0x0f172a, 0.95);
    this.scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.2);
    keyLight.position.set(10, 22, 12);
    if (!this.isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 2;
      keyLight.shadow.camera.far = 70;
      keyLight.shadow.camera.left = -16;
      keyLight.shadow.camera.right = 16;
      keyLight.shadow.camera.top = 18;
      keyLight.shadow.camera.bottom = -34;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    this.scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38fadb, 1.2);
    rimLight.position.set(-10, 9, -24);
    this.scene.add(rimLight);

    // Procedural textures
    const maxAniso = this.renderer.capabilities.getMaxAnisotropy();
    this.roadTex = createRoadTexture(maxAniso);
    this.hazardTex = createHazardTexture(maxAniso);
    this.shadowTex = createContactShadowTexture();
    const palettes = ['#38bdf8', '#2dd4bf', '#a78bfa', '#fde047', '#f472b6'];
    this.buildingTextures = palettes.map((c) => createBuildingWindowTexture(c, maxAniso));

    // Build World
    this.buildTrackAndGround();
    this.buildCitySkyline();
    this.buildOverheadArches();
    this.buildStarfield();

    // Build Runner & grounded contact shadow
    this.runner = buildRunnerCharacter();
    this.scene.add(this.runner.root);

    this.contactShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(1.75, 1.75),
      new THREE.MeshBasicMaterial({
        map: this.shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.58,
      })
    );
    this.contactShadow.rotation.x = -Math.PI / 2;
    this.contactShadow.position.y = 0.03;
    this.scene.add(this.contactShadow);

    // Build Object Pools
    this.initPools();

    // Compile shaders on real GPU
    if (!this.isSoftwareGl) {
      this.renderer.compile(this.scene, this.camera);
    }

    // Handle responsive resize
    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(container);

    // Emit initial HUD snapshot & start loop
    this.emitHud();
    this.lastNow = performance.now();
    this.scheduleNextFrame();
  }

  private buildTrackAndGround() {
    // Extended ground plain so the world reaches into horizon fog cleanly
    const groundMat = new THREE.MeshStandardMaterial({
      color: 0x090f20,
      roughness: 0.92,
      metalness: 0.08,
    });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(240, 260), groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(0, -0.08, -95);
    ground.receiveShadow = true;
    this.scene.add(ground);

    // Primary 3-lane track elevated slightly above ground plane (avoids Z-fighting)
    const roadMat = new THREE.MeshStandardMaterial({
      map: this.roadTex,
      roughness: 0.72,
      metalness: 0.16,
    });
    const road = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.12, 220), roadMat);
    road.position.set(0, -0.06, -90);
    road.receiveShadow = true;
    this.scene.add(road);

    // Side walkway rails
    const railMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.48,
      metalness: 0.6,
    });
    const lRail = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.24, 220), railMat);
    lRail.position.set(-4.52, 0.1, -90);
    const rRail = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.24, 220), railMat);
    rRail.position.set(4.52, 0.1, -90);
    this.scene.add(lRail, rRail);
  }

  private buildCitySkyline() {
    const trimColors = [0x38bdf8, 0x14b8a6, 0x8b5cf6, 0xf59e0b, 0xf472b6];
    for (let i = 0; i < 28; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const idx = Math.floor(i / 2);
      const tex = this.buildingTextures[i % this.buildingTextures.length];
      const accent = trimColors[i % trimColors.length];

      const bWidth = 4.6 + ((i * 1.7) % 4.4);
      const bHeight = 11 + ((i * 4.9) % 24);
      const bDepth = 5.2 + ((i * 2.3) % 4.8);

      const g = new THREE.Group();
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(bWidth, bHeight, bDepth),
        new THREE.MeshStandardMaterial({
          map: tex,
          roughness: 0.56,
          metalness: 0.28,
        })
      );
      body.position.y = bHeight / 2;
      g.add(body);

      // Rooftop glowing accent crown strip
      const crown = new THREE.Mesh(
        new THREE.BoxGeometry(bWidth + 0.18, 0.36, bDepth + 0.18),
        new THREE.MeshStandardMaterial({
          color: accent,
          emissive: accent,
          emissiveIntensity: 1.1,
          roughness: 0.25,
        })
      );
      crown.position.y = bHeight + 0.12;
      g.add(crown);

      // Occasional spire antenna for skyline rhythm
      if (i % 3 === 0) {
        const spire = new THREE.Mesh(
          new THREE.CylinderGeometry(0.08, 0.16, 4.5, 6),
          new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.8, roughness: 0.3 })
        );
        spire.position.y = bHeight + 2.4;
        g.add(spire);
      }

      const xOffset = 9.2 + (idx % 2) * 3.8 + ((i * 1.1) % 3);
      g.position.set(side * xOffset, -0.08, 10 - idx * 14);
      this.scene.add(g);
      this.buildings.push(g);
    }
  }

  private buildOverheadArches() {
    const colors = [0x2563eb, 0x14b8a6, 0x8b5cf6];
    for (let i = 0; i < 6; i++) {
      const g = new THREE.Group();
      const pillarMat = new THREE.MeshStandardMaterial({
        color: 0x1e293b,
        metalness: 0.72,
        roughness: 0.38,
      });
      const neonMat = new THREE.MeshStandardMaterial({
        color: colors[i % colors.length],
        emissive: colors[i % colors.length],
        emissiveIntensity: 1.35,
        roughness: 0.2,
      });
      const pL = new THREE.Mesh(new THREE.BoxGeometry(0.42, 7.6, 0.42), pillarMat);
      pL.position.set(-4.65, 3.8, 0);
      const pR = new THREE.Mesh(new THREE.BoxGeometry(0.42, 7.6, 0.42), pillarMat);
      pR.position.set(4.65, 3.8, 0);
      const beam = new THREE.Mesh(new THREE.BoxGeometry(9.8, 0.36, 0.42), pillarMat);
      beam.position.set(0, 7.6, 0);
      const strip = new THREE.Mesh(new THREE.BoxGeometry(9.4, 0.16, 0.5), neonMat);
      strip.position.set(0, 7.45, 0);

      g.add(pL, pR, beam, strip);
      g.position.z = -18 - i * 32;
      this.scene.add(g);
      this.arches.push(g);
    }
  }

  private buildStarfield() {
    const count = 90;
    const geo = new THREE.OctahedronGeometry(0.18, 0);
    const mat = new THREE.MeshBasicMaterial({ color: 0xe2e8f0 });
    this.starsMesh = new THREE.InstancedMesh(geo, mat, count);
    this.starsMesh.frustumCulled = false;

    const c = new THREE.Color();
    const hues = [0xffffff, 0x93c5fd, 0x5eead4, 0xfde047];
    for (let i = 0; i < count; i++) {
      this._dummy.position.set(
        (Math.random() - 0.5) * 140,
        14 + Math.random() * 40,
        -25 - Math.random() * 140
      );
      const sc = 0.6 + Math.random() * 1.1;
      this._dummy.scale.setScalar(sc);
      this._dummy.updateMatrix();
      this.starsMesh.setMatrixAt(i, this._dummy.matrix);
      c.setHex(hues[i % hues.length]);
      this.starsMesh.setColorAt(i, c);
    }
    this.starsMesh.instanceMatrix.needsUpdate = true;
    if (this.starsMesh.instanceColor) this.starsMesh.instanceColor.needsUpdate = true;
    this.starsMesh.computeBoundingSphere();
    this.scene.add(this.starsMesh);
  }

  private initPools() {
    const obsTypes: ObstacleType[] = [
      'barrier', 'barrier', 'barrier', 'barrier', 'barrier',
      'low', 'low', 'low', 'low',
      'overhead', 'overhead', 'overhead',
      'moving', 'moving',
    ];
    for (const type of obsTypes) {
      const mesh = buildObstacleMesh(type, this.hazardTex);
      mesh.visible = false;
      this.scene.add(mesh);
      this.obstaclePool.push({
        active: false,
        type,
        lane: 1,
        z: 30,
        baseX: 0,
        movePhase: 0,
        mesh,
      });
    }

    const colTypes: CollectibleType[] = [
      ...Array<CollectibleType>(24).fill('coin'),
      ...Array<CollectibleType>(10).fill('pixel'),
      ...Array<CollectibleType>(4).fill('star'),
    ];
    for (const type of colTypes) {
      const mesh = buildCollectibleMesh(type);
      mesh.visible = false;
      this.scene.add(mesh);
      this.collectiblePool.push({
        active: false,
        type,
        lane: 1,
        baseY: 1,
        z: 30,
        phase: Math.random() * Math.PI * 2,
        mesh,
      });
    }

    // Pickup burst particle pool
    const pGeo = new THREE.BoxGeometry(0.18, 0.18, 0.18);
    const pColors = [0xfde047, 0x38fadb, 0xf472b6, 0x60a5fa];
    for (let i = 0; i < 24; i++) {
      const mesh = new THREE.Mesh(
        pGeo,
        new THREE.MeshBasicMaterial({ color: pColors[i % pColors.length] })
      );
      mesh.visible = false;
      this.scene.add(mesh);
      this.particles.push({
        active: false,
        mesh,
        vx: 0,
        vy: 0,
        vz: 0,
        life: 0,
        maxLife: 0.45,
      });
    }
  }

  private getFreeObstacle(type: ObstacleType): PooledObstacle | null {
    return this.obstaclePool.find((o) => !o.active && o.type === type) ?? null;
  }

  private getFreeCollectible(type: CollectibleType): PooledCollectible | null {
    return this.collectiblePool.find((c) => !c.active && c.type === type) ?? null;
  }

  private spawnCollectibleLine(lane: number, startZ: number, count: number, type: CollectibleType, arc = false) {
    for (let i = 0; i < count; i++) {
      const c = this.getFreeCollectible(type);
      if (!c) return;
      c.active = true;
      c.lane = lane;
      c.z = startZ - i * 2.15;
      const t = count > 1 ? i / (count - 1) : 0.5;
      c.baseY = arc ? 1.05 + Math.sin(t * Math.PI) * 1.55 : 1.02;
      c.mesh.position.set(LANE_XS[lane], c.baseY, c.z);
      c.mesh.visible = true;
    }
  }

  private spawnObstacle(type: ObstacleType, lane: number, z: number) {
    const o = this.getFreeObstacle(type);
    if (!o) return false;
    o.active = true;
    o.type = type;
    o.lane = lane;
    o.z = z;
    o.baseX = LANE_XS[lane];
    o.movePhase = Math.random() * Math.PI * 2;
    o.mesh.position.set(o.baseX, 0, z);
    o.mesh.visible = true;
    return true;
  }

  /**
   * Fair pattern spawner — ALWAYS guarantees at least one survivable path!
   */
  private spawnPattern(spawnZ: number) {
    const diff = Math.min(this.distance / 320, 1); // 0..1 difficulty ramp
    const roll = Math.random();

    if (roll < 0.22) {
      // Pattern 1: Single barrier + coin line in another open lane
      const bLane = Math.floor(Math.random() * 3);
      const cLane = (bLane + 1 + Math.floor(Math.random() * 2)) % 3;
      this.spawnObstacle('barrier', bLane, spawnZ);
      this.spawnCollectibleLine(cLane, spawnZ + 2, 4, 'coin');
    } else if (roll < 0.42) {
      // Pattern 2: Low jump hurdle with inviting coin arc right over it!
      const lane = Math.floor(Math.random() * 3);
      this.spawnObstacle('low', lane, spawnZ);
      this.spawnCollectibleLine(lane, spawnZ + 4, 5, 'pixel', true);
      if (diff > 0.25) {
        this.spawnObstacle('barrier', (lane + 1) % 3, spawnZ);
      }
    } else if (roll < 0.62) {
      // Pattern 3: Overhead gantry slide gate + low collectible trail underneath
      const lane = Math.floor(Math.random() * 3);
      this.spawnObstacle('overhead', lane, spawnZ);
      this.spawnCollectibleLine(lane, spawnZ + 3, 4, 'coin');
      const side = (lane + 1 + Math.floor(Math.random() * 2)) % 3;
      if (diff > 0.2) this.spawnObstacle('barrier', side, spawnZ);
    } else if (roll < 0.8 && diff > 0.12) {
      // Pattern 4: Two barriers leaving 1 crystal-clear escape lane + bonus star!
      const openLane = Math.floor(Math.random() * 3);
      for (let l = 0; l < 3; l++) {
        if (l !== openLane) this.spawnObstacle('barrier', l, spawnZ);
      }
      const star = this.getFreeCollectible('star');
      if (star) {
        star.active = true;
        star.lane = openLane;
        star.baseY = 1.15;
        star.z = spawnZ;
        star.mesh.position.set(LANE_XS[openLane], 1.15, spawnZ);
        star.mesh.visible = true;
      }
    } else if (diff > 0.18) {
      // Pattern 5: Moving cyber drone sweeper + pixels
      const lane = Math.floor(Math.random() * 3);
      this.spawnObstacle('moving', lane, spawnZ);
      this.spawnCollectibleLine((lane + 1) % 3, spawnZ + 2, 3, 'pixel');
    } else {
      // Friendly early-run pattern: open lane with bright coins + low hurdle
      const lane = Math.floor(Math.random() * 3);
      this.spawnCollectibleLine(lane, spawnZ + 3, 5, 'coin');
      this.spawnObstacle('low', (lane + 1) % 3, spawnZ);
    }
  }

  private emitBurst(x: number, y: number, z: number) {
    let spawned = 0;
    for (const p of this.particles) {
      if (p.active) continue;
      p.active = true;
      p.life = 0;
      p.maxLife = 0.38 + Math.random() * 0.2;
      p.mesh.position.set(x, y, z);
      p.mesh.scale.setScalar(1);
      p.mesh.visible = true;
      const a = (spawned / 8) * Math.PI * 2 + Math.random() * 0.4;
      const spd = 2.6 + Math.random() * 3.8;
      p.vx = Math.cos(a) * spd;
      p.vy = 2.2 + Math.random() * 3.5;
      p.vz = Math.sin(a) * spd * 0.5;
      spawned++;
      if (spawned >= 8) break;
    }
  }

  private emitHud() {
    const score = Math.floor(this.distance * 1.4 + this.bonusScore);
    this.onHud({
      phase: this.phase,
      score,
      coins: this.coins,
      distance: Math.floor(this.distance),
      bestScore: Math.max(this.bestScore, score),
      speed: this.speed,
      newRecord: this.newRecord,
    });
  }

  // ---------------- Public Controls ----------------

  start() {
    this.resetWorld();
    this.phase = 'playing';
    this.sound.playMilestone();
    this.emitHud();
  }

  restart() {
    this.start();
  }

  pause() {
    if (this.phase === 'playing') {
      this.phase = 'paused';
      this.emitHud();
    }
  }

  resume() {
    if (this.phase === 'paused') {
      this.phase = 'playing';
      this.lastNow = performance.now();
      this.emitHud();
    }
  }

  setMuted(muted: boolean) {
    this.sound.setMuted(muted);
  }

  isMuted(): boolean {
    return this.sound.isMuted();
  }

  moveLeft() {
    if (this.phase !== 'playing') return;
    if (this.targetLane > 0) {
      this.targetLane--;
      this.sound.playLaneSwitch();
    }
  }

  moveRight() {
    if (this.phase !== 'playing') return;
    if (this.targetLane < 2) {
      this.targetLane++;
      this.sound.playLaneSwitch();
    }
  }

  jump() {
    if (this.phase !== 'playing') return;
    if (this.playerY <= 0.06) {
      this.slideTimer = 0; // cancel slide cleanly into jump
      this.playerVy = JUMP_VY;
      this.sound.playJump();
    }
  }

  slide() {
    if (this.phase !== 'playing') return;
    if (this.playerY > 0.2) {
      // Fast-drop slam to slide!
      this.playerVy = Math.min(this.playerVy, -24);
    }
    this.slideTimer = SLIDE_DURATION;
    this.sound.playSlide();
  }

  private resetWorld() {
    this.targetLane = 1;
    this.playerX = 0;
    this.playerY = 0;
    this.playerVy = 0;
    this.slideTimer = 0;
    this.flashTimer = 0;
    this.shakeTimer = 0;
    this.speed = BASE_SPEED;
    this.distance = 0;
    this.coins = 0;
    this.bonusScore = 0;
    this.newRecord = false;
    this.lastMilestone = 0;
    this.spawnTimer = 0.65;

    for (const o of this.obstaclePool) {
      o.active = false;
      o.mesh.visible = false;
    }
    for (const c of this.collectiblePool) {
      c.active = false;
      c.mesh.visible = false;
    }
    for (const p of this.particles) {
      p.active = false;
      p.mesh.visible = false;
    }

    // Seed inviting opening coin trail
    this.spawnCollectibleLine(1, -18, 5, 'coin');
    this.spawnPattern(-44);
    this.spawnPattern(-70);
  }

  private triggerGameOver() {
    if (this.phase === 'gameover') return;
    this.phase = 'gameover';
    this.shakeTimer = 0.42;
    this.sound.playCrash();

    const finalScore = Math.floor(this.distance * 1.4 + this.bonusScore);
    if (finalScore > this.bestScore) {
      this.bestScore = finalScore;
      this.newRecord = true;
      saveBestScore(finalScore);
    }
    this.emitHud();
  }

  private handleResize() {
    if (this.disposed) return;
    const w = Math.max(this.container.clientWidth, 320);
    const h = Math.max(this.container.clientHeight, 320);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  // Software-WebGL safe scheduling (never starves main thread)
  private afterDraw(cb: () => void) {
    const gl = this.renderer.getContext() as WebGL2RenderingContext;
    if (!gl || typeof gl.fenceSync !== 'function') {
      this.frameId = window.setTimeout(cb, 80);
      return;
    }
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      if (this.disposed) {
        if (sync) gl.deleteSync(sync);
        return;
      }
      const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
      if (state === gl.UNSIGNALED) {
        this.frameId = window.setTimeout(poll, 5);
      } else {
        if (sync) gl.deleteSync(sync);
        this.frameId = window.setTimeout(cb, 80);
      }
    };
    this.frameId = window.setTimeout(poll, 5);
  }

  private scheduleNextFrame() {
    if (this.disposed) return;
    if (this.isSoftwareGl) {
      this.afterDraw(() => this.tick());
    } else {
      this.frameId = window.requestAnimationFrame(() => this.tick());
    }
  }

  private tick() {
    if (this.disposed) return;

    const now = performance.now();
    const dt = Math.min((now - this.lastNow) / 1000, 0.05);
    this.lastNow = now;
    this.elapsed += dt;

    const activeSpeed =
      this.phase === 'playing'
        ? this.speed
        : this.phase === 'menu'
        ? 8.5 // inviting live background cruise on start screen
        : 0;

    // Scroll infinite track texture & flanking futuristic city
    if (activeSpeed > 0) {
      this.roadTex.offset.y -= activeSpeed * dt * 0.064;

      for (const b of this.buildings) {
        b.position.z += activeSpeed * dt;
        if (b.position.z > 20) b.position.z -= 196;
      }
      for (const a of this.arches) {
        a.position.z += activeSpeed * dt;
        if (a.position.z > 16) a.position.z -= 192;
      }
    }

    // Active gameplay simulation
    if (this.phase === 'playing') {
      this.distance += this.speed * dt;
      // Progressive difficulty curve
      this.speed = Math.min(MAX_SPEED, BASE_SPEED + this.distance * 0.022);

      // Quiet milestone chime every 250m
      const m = Math.floor(this.distance / 250);
      if (m > this.lastMilestone) {
        this.lastMilestone = m;
        this.sound.playMilestone();
      }

      // Smooth damped lane switch
      const targetX = LANE_XS[this.targetLane];
      this.playerX = THREE.MathUtils.damp(this.playerX, targetX, 14, dt);

      // Jump / gravity integration
      this.playerY += this.playerVy * dt;
      this.playerVy += GRAVITY * dt;
      if (this.playerY < 0) {
        this.playerY = 0;
        this.playerVy = 0;
      }

      // Slide countdown
      if (this.slideTimer > 0) {
        this.slideTimer = Math.max(0, this.slideTimer - dt);
      }

      // Spawn progressive fair obstacle patterns
      this.spawnTimer -= dt;
      if (this.spawnTimer <= 0) {
        this.spawnPattern(-96);
        const gapDist = Math.max(19, 30 - (this.speed - BASE_SPEED) * 0.42);
        this.spawnTimer = gapDist / this.speed;
      }

      // Update & collide obstacles
      const sliding = this.slideTimer > 0 && this.playerY < 0.25;
      const pTop = this.playerY + (sliding ? 0.85 : 1.88);
      const pBottom = this.playerY;

      for (const o of this.obstaclePool) {
        if (!o.active) continue;
        o.z += this.speed * dt;

        let ox = o.baseX;
        if (o.type === 'moving') {
          ox = Math.sin(this.elapsed * 2.2 + o.movePhase) * 2.6;
        }
        o.mesh.position.set(ox, 0, o.z);

        // Forgiving, crisp AABB collision check
        if (Math.abs(o.z) < 0.82 && Math.abs(ox - this.playerX) < 1.05) {
          if (o.type === 'overhead') {
            if (pTop > 1.24) {
              this.triggerGameOver();
              break;
            }
          } else if (o.type === 'low') {
            if (pBottom < 0.86) {
              this.triggerGameOver();
              break;
            }
          } else if (o.type === 'moving') {
            if (pBottom < 1.28) {
              this.triggerGameOver();
              break;
            }
          } else {
            // barrier
            if (pBottom < 1.8) {
              this.triggerGameOver();
              break;
            }
          }
        }

        if (o.z > 14) {
          o.active = false;
          o.mesh.visible = false;
        }
      }

      // Update & collect coins / pixels / stars
      for (const c of this.collectiblePool) {
        if (!c.active) continue;
        c.z += this.speed * dt;
        const bob = Math.sin(this.elapsed * 4.5 + c.phase) * 0.14;
        c.mesh.position.set(LANE_XS[c.lane], c.baseY + bob, c.z);
        c.mesh.rotation.y += dt * (c.type === 'star' ? 3.2 : 2.6);

        if (
          Math.abs(c.z) < 1.05 &&
          Math.abs(LANE_XS[c.lane] - this.playerX) < 1.08 &&
          Math.abs(c.baseY - (this.playerY + (sliding ? 0.5 : 1.0))) < 1.28
        ) {
          c.active = false;
          c.mesh.visible = false;
          this.coins += c.type === 'star' ? 3 : 1;
          this.bonusScore += c.type === 'star' ? 35 : c.type === 'pixel' ? 15 : 10;
          this.flashTimer = 0.18;
          this.emitBurst(c.mesh.position.x, c.mesh.position.y, c.mesh.position.z);
          if (c.type === 'star') this.sound.playStar();
          else this.sound.playCoin();
        }

        if (c.z > 14) {
          c.active = false;
          c.mesh.visible = false;
        }
      }

      // Throttled HUD update (~12 fps)
      this.hudAccum += dt;
      if (this.hudAccum >= 0.085) {
        this.hudAccum = 0;
        this.emitHud();
      }
    }

    // Update pickup burst particles
    for (const p of this.particles) {
      if (!p.active) continue;
      p.life += dt;
      if (p.life >= p.maxLife) {
        p.active = false;
        p.mesh.visible = false;
        continue;
      }
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += p.vz * dt;
      p.vy -= 9.5 * dt;
      p.mesh.rotation.x += dt * 7;
      p.mesh.rotation.y += dt * 6;
      p.mesh.scale.setScalar(1 - p.life / p.maxLife);
    }

    // Animate Runner Character (sprint, jump, slide, lean, pickup flash)
    this.updateRunnerPose(dt, activeSpeed);

    // Camera follow with smooth damping + dynamic speed FOV + crash shake
    const desiredCamX = this.playerX * 0.56;
    const desiredCamY = 4.35 + this.playerY * 0.32;
    this.camera.position.x = THREE.MathUtils.damp(this.camera.position.x, desiredCamX, 8, dt);
    this.camera.position.y = THREE.MathUtils.damp(this.camera.position.y, desiredCamY, 7, dt);

    if (this.shakeTimer > 0) {
      this.shakeTimer = Math.max(0, this.shakeTimer - dt);
      const amp = this.shakeTimer * 0.7;
      this.camera.position.x += (Math.random() - 0.5) * amp;
      this.camera.position.y += (Math.random() - 0.5) * amp;
    }

    const targetFov = this.phase === 'playing' ? 62 + (this.speed - BASE_SPEED) * 0.42 : 60;
    this.camera.fov = THREE.MathUtils.damp(this.camera.fov, targetFov, 4, dt);
    this.camera.updateProjectionMatrix();
    this.camera.lookAt(this.playerX * 0.25, 1.45 + this.playerY * 0.2, -14);

    // Grounded contact shadow tracks player height softly
    this.contactShadow.position.x = this.playerX;
    const shScale = Math.max(0.45, 1 - this.playerY * 0.16);
    this.contactShadow.scale.setScalar(shScale);
    (this.contactShadow.material as THREE.MeshBasicMaterial).opacity =
      Math.max(0.18, 0.6 - this.playerY * 0.14);

    this.renderer.render(this.scene, this.camera);
    this.scheduleNextFrame();
  }

  private updateRunnerPose(dt: number, activeSpeed: number) {
    const r = this.runner;
    r.root.position.set(this.playerX, this.playerY, 0);

    // Subtle lateral lean into lane changes
    const targetX = LANE_XS[this.targetLane];
    const lean = THREE.MathUtils.clamp((this.playerX - targetX) * 0.16, -0.3, 0.3);
    r.bodyGroup.rotation.z = THREE.MathUtils.damp(r.bodyGroup.rotation.z, lean, 12, dt);

    // Pickup flash glow
    if (this.flashTimer > 0) {
      this.flashTimer = Math.max(0, this.flashTimer - dt);
      const s = 1 + this.flashTimer * 0.45;
      r.root.scale.setScalar(s);
    } else {
      r.root.scale.setScalar(1);
    }

    if (this.phase === 'gameover') {
      r.bodyGroup.rotation.x = THREE.MathUtils.damp(r.bodyGroup.rotation.x, -1.35, 10, dt);
      r.bodyGroup.position.y = THREE.MathUtils.damp(r.bodyGroup.position.y, 0.2, 10, dt);
      return;
    }

    const sliding = this.slideTimer > 0 && this.playerY < 0.25;
    if (sliding) {
      // Heroic forward low slide pose
      r.bodyGroup.scale.y = THREE.MathUtils.damp(r.bodyGroup.scale.y, 0.48, 18, dt);
      r.bodyGroup.rotation.x = THREE.MathUtils.damp(r.bodyGroup.rotation.x, 0.95, 18, dt);
      r.bodyGroup.position.y = THREE.MathUtils.damp(r.bodyGroup.position.y, 0.05, 18, dt);
      r.leftLeg.rotation.x = -0.9;
      r.rightLeg.rotation.x = 0.5;
      r.leftArm.rotation.x = -0.9;
      r.rightArm.rotation.x = 0.6;
      return;
    }

    r.bodyGroup.scale.y = THREE.MathUtils.damp(r.bodyGroup.scale.y, 1, 14, dt);

    if (this.playerY > 0.12) {
      // Dynamic mid-air tucked jump pose
      r.bodyGroup.rotation.x = THREE.MathUtils.damp(r.bodyGroup.rotation.x, 0.22, 12, dt);
      r.bodyGroup.position.y = THREE.MathUtils.damp(r.bodyGroup.position.y, 0, 14, dt);
      r.leftLeg.rotation.x = THREE.MathUtils.damp(r.leftLeg.rotation.x, -0.7, 14, dt);
      r.rightLeg.rotation.x = THREE.MathUtils.damp(r.rightLeg.rotation.x, 0.55, 14, dt);
      r.leftArm.rotation.x = THREE.MathUtils.damp(r.leftArm.rotation.x, -1.0, 14, dt);
      r.rightArm.rotation.x = THREE.MathUtils.damp(r.rightArm.rotation.x, -0.5, 14, dt);
      return;
    }

    // Continuous sprint animation cycle
    const freq = this.phase === 'paused' ? 0 : 9.5 + (activeSpeed / MAX_SPEED) * 6;
    this.runCycle += dt * freq;
    const swing = Math.sin(this.runCycle);
    const bounce = Math.abs(Math.sin(this.runCycle)) * 0.11;

    r.bodyGroup.rotation.x = THREE.MathUtils.damp(r.bodyGroup.rotation.x, 0.14, 10, dt);
    r.bodyGroup.position.y = bounce;
    r.leftLeg.rotation.x = swing * 0.78;
    r.rightLeg.rotation.x = -swing * 0.78;
    r.leftArm.rotation.x = -swing * 0.72;
    r.rightArm.rotation.x = swing * 0.72;
    r.headGroup.rotation.y = Math.sin(this.runCycle * 0.5) * 0.08;
  }

  dispose() {
    this.disposed = true;
    window.cancelAnimationFrame(this.frameId);
    window.clearTimeout(this.frameId);
    this.resizeObserver.disconnect();
    this.sound.dispose();

    this.scene.traverse((obj) => {
      const m = obj as THREE.Mesh;
      if (m.geometry) m.geometry.dispose();
      if (m.material) {
        if (Array.isArray(m.material)) m.material.forEach((mat) => mat.dispose());
        else m.material.dispose();
      }
    });

    this.roadTex.dispose();
    this.hazardTex.dispose();
    this.shadowTex.dispose();
    this.buildingTextures.forEach((t) => t.dispose());
    this.envRT.dispose();
    this.renderer.dispose();

    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
