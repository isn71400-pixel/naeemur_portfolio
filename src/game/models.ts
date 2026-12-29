import * as THREE from 'three';

export interface RunnerRig {
  root: THREE.Group;
  bodyGroup: THREE.Group;
  headGroup: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
  backpackGlow: THREE.Mesh;
  visorGlow: THREE.Mesh;
  flashMaterials: THREE.MeshStandardMaterial[];
}

/**
 * Stylized multi-part procedural 3D runner avatar (12+ parts, grounded pivot y=0).
 * Original futuristic creative-coder courier identity matching NAEEMUR. colors.
 */
export function buildRunnerCharacter(): RunnerRig {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const jacketMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.62,
    metalness: 0.18,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: 0x2563eb,
    roughness: 0.32,
    metalness: 0.45,
  });
  const pantsMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.78,
    metalness: 0.08,
  });
  const shoeMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.48,
    metalness: 0.12,
  });
  const helmetMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.24,
    metalness: 0.35,
  });
  const glowMat = new THREE.MeshStandardMaterial({
    color: 0x38fadb,
    emissive: 0x14b8a6,
    emissiveIntensity: 1.5,
    roughness: 0.2,
    metalness: 0.1,
  });
  const visorMat = new THREE.MeshStandardMaterial({
    color: 0x0b1220,
    roughness: 0.12,
    metalness: 0.85,
  });

  // Torso jacket (primary silhouette)
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.76, 0.4), jacketMat);
  torso.position.y = 1.18;
  torso.castShadow = true;
  bodyGroup.add(torso);

  // Electric-blue shoulder trim collar
  const collar = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.16, 0.44), accentMat);
  collar.position.y = 1.49;
  collar.castShadow = true;
  bodyGroup.add(collar);

  // Back design: tech courier backpack with glowing teal core strip
  const pack = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.56, 0.22), accentMat);
  pack.position.set(0, 1.2, 0.28);
  pack.castShadow = true;
  bodyGroup.add(pack);

  const backpackGlow = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.34, 0.06), glowMat);
  backpackGlow.position.set(0, 1.2, 0.4);
  bodyGroup.add(backpackGlow);

  // Head group (pivots cleanly at neck)
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.62, 0);
  bodyGroup.add(headGroup);

  const helmet = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.46, 0.48), helmetMat);
  helmet.position.y = 0.23;
  helmet.castShadow = true;
  headGroup.add(helmet);

  // Visor on front (-Z faces forward away from camera)
  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.18, 0.08), visorMat);
  visor.position.set(0, 0.25, -0.22);
  headGroup.add(visor);

  const visorGlow = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.06, 0.04), glowMat);
  visorGlow.position.set(0, 0.25, -0.26);
  headGroup.add(visorGlow);

  // Side headphone rings
  const earGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.08, 12);
  earGeo.rotateZ(Math.PI / 2);
  const leftEar = new THREE.Mesh(earGeo, accentMat);
  leftEar.position.set(-0.26, 0.24, 0);
  const rightEar = new THREE.Mesh(earGeo, accentMat);
  rightEar.position.set(0.26, 0.24, 0);
  headGroup.add(leftEar, rightEar);

  // Articulated arms (shoulder pivots)
  const makeArm = (side: -1 | 1) => {
    const g = new THREE.Group();
    g.position.set(side * 0.45, 1.48, 0);
    const upper = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.56, 0.22), jacketMat);
    upper.position.y = -0.24;
    upper.castShadow = true;
    const cuff = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.13, 0.24), glowMat);
    cuff.position.y = -0.5;
    g.add(upper, cuff);
    return g;
  };
  const leftArm = makeArm(-1);
  const rightArm = makeArm(1);
  bodyGroup.add(leftArm, rightArm);

  // Articulated legs (hip pivots)
  const makeLeg = (side: -1 | 1) => {
    const g = new THREE.Group();
    g.position.set(side * 0.18, 0.82, 0);
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.66, 0.26), pantsMat);
    leg.position.y = -0.33;
    leg.castShadow = true;
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.18, 0.42), shoeMat);
    shoe.position.set(0, -0.73, -0.06);
    shoe.castShadow = true;
    const sole = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.05, 0.44), accentMat);
    sole.position.set(0, -0.81, -0.06);
    g.add(leg, shoe, sole);
    return g;
  };
  const leftLeg = makeLeg(-1);
  const rightLeg = makeLeg(1);
  bodyGroup.add(leftLeg, rightLeg);

  return {
    root,
    bodyGroup,
    headGroup,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
    backpackGlow,
    visorGlow,
    flashMaterials: [accentMat, glowMat],
  };
}

export type ObstacleType = 'barrier' | 'low' | 'overhead' | 'moving';

/**
 * Multi-part procedural obstacles pivoted cleanly at ground y=0.
 */
export function buildObstacleMesh(
  type: ObstacleType,
  hazardTex: THREE.CanvasTexture
): THREE.Group {
  const g = new THREE.Group();

  const steelMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    roughness: 0.35,
    metalness: 0.78,
  });
  const hazardMat = new THREE.MeshStandardMaterial({
    map: hazardTex,
    roughness: 0.42,
    metalness: 0.2,
  });

  if (type === 'barrier') {
    // Tall road barrier — switch lanes!
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.55, 0.5), hazardMat);
    body.position.y = 1.05;
    body.castShadow = true;
    body.receiveShadow = true;
    const cap = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.22, 0.62), steelMat);
    cap.position.y = 1.9;
    cap.castShadow = true;
    const beaconMat = new THREE.MeshStandardMaterial({
      color: 0xff5e3a,
      emissive: 0xff3b1f,
      emissiveIntensity: 1.8,
      roughness: 0.2,
    });
    const legGeo = new THREE.BoxGeometry(0.18, 1.05, 0.42);
    const lLeg = new THREE.Mesh(legGeo, steelMat);
    lLeg.position.set(-0.82, 0.52, 0);
    const rLeg = new THREE.Mesh(legGeo, steelMat);
    rLeg.position.set(0.82, 0.52, 0);
    const lLamp = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.24), beaconMat);
    lLamp.position.set(-0.78, 2.06, 0);
    const rLamp = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.24), beaconMat);
    rLamp.position.set(0.78, 2.06, 0);
    g.add(body, cap, lLeg, rLeg, lLamp, rLamp);
  } else if (type === 'low') {
    // Low glowing hurdle — jump right over!
    const coralMat = new THREE.MeshStandardMaterial({
      color: 0xfb7185,
      emissive: 0xe11d48,
      emissiveIntensity: 0.85,
      roughness: 0.3,
      metalness: 0.35,
    });
    const beam = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.56, 0.42), coralMat);
    beam.position.y = 0.56;
    beam.castShadow = true;
    const trim = new THREE.Mesh(new THREE.BoxGeometry(2.16, 0.14, 0.48), hazardMat);
    trim.position.y = 0.88;
    const baseL = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.52, 0.44), steelMat);
    baseL.position.set(-0.9, 0.26, 0);
    const baseR = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.52, 0.44), steelMat);
    baseR.position.set(0.9, 0.26, 0);
    g.add(beam, trim, baseL, baseR);
  } else if (type === 'overhead') {
    // Overhead gantry sign beam — clear daylight underneath to slide!
    const neonMat = new THREE.MeshStandardMaterial({
      color: 0xa78bfa,
      emissive: 0x7c3aed,
      emissiveIntensity: 1.25,
      roughness: 0.28,
      metalness: 0.4,
    });
    const pillarGeo = new THREE.BoxGeometry(0.22, 3.05, 0.26);
    const pL = new THREE.Mesh(pillarGeo, steelMat);
    pL.position.set(-1.12, 1.525, 0);
    pL.castShadow = true;
    const pR = new THREE.Mesh(pillarGeo, steelMat);
    pR.position.set(1.12, 1.525, 0);
    pR.castShadow = true;
    // Lower edge sits cleanly at y = 1.18 so standing player (1.9) hits, sliding (0.85) sails under!
    const board = new THREE.Mesh(new THREE.BoxGeometry(2.26, 1.38, 0.36), neonMat);
    board.position.y = 1.88;
    board.castShadow = true;
    const lowerStrip = new THREE.Mesh(new THREE.BoxGeometry(2.28, 0.16, 0.42), hazardMat);
    lowerStrip.position.y = 1.22;
    g.add(pL, pR, board, lowerStrip);
  } else {
    // Moving cyber drone sweeper
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.25,
      metalness: 0.85,
    });
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 1.5,
      roughness: 0.2,
    });
    const core = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.92, 0.56), bodyMat);
    core.position.y = 0.85;
    core.castShadow = true;
    const band = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.18, 0.64), ringMat);
    band.position.y = 0.95;
    const sideL = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.16, 12), steelMat);
    sideL.position.set(-0.92, 0.85, 0);
    const sideR = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.16, 12), steelMat);
    sideR.position.set(0.92, 0.85, 0);
    g.add(core, band, sideL, sideR);
  }

  return g;
}

export type CollectibleType = 'coin' | 'pixel' | 'star';

export function buildCollectibleMesh(type: CollectibleType): THREE.Group {
  const g = new THREE.Group();

  if (type === 'coin') {
    const coinMat = new THREE.MeshStandardMaterial({
      color: 0xfde047,
      emissive: 0xca8a04,
      emissiveIntensity: 0.55,
      roughness: 0.2,
      metalness: 0.88,
    });
    const rimGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.12, 18);
    rimGeo.rotateX(Math.PI / 2);
    const coin = new THREE.Mesh(rimGeo, coinMat);
    coin.castShadow = true;
    const innerGeo = new THREE.CylinderGeometry(0.26, 0.26, 0.145, 14);
    innerGeo.rotateX(Math.PI / 2);
    const inner = new THREE.Mesh(
      innerGeo,
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.25, metalness: 0.9 })
    );
    g.add(coin, inner);
  } else if (type === 'pixel') {
    const pixMat = new THREE.MeshStandardMaterial({
      color: 0x38fadb,
      emissive: 0x0d9488,
      emissiveIntensity: 1.0,
      roughness: 0.2,
      metalness: 0.55,
    });
    const cube = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.48, 0.48), pixMat);
    cube.rotation.set(0.45, 0.65, 0);
    cube.castShadow = true;
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(0.58, 0.58, 0.58),
      new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: 0.45 })
    );
    frame.rotation.copy(cube.rotation);
    g.add(cube, frame);
  } else {
    const starMat = new THREE.MeshStandardMaterial({
      color: 0xf472b6,
      emissive: 0xdb2777,
      emissiveIntensity: 1.35,
      roughness: 0.18,
      metalness: 0.72,
    });
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.44, 0), starMat);
    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(0.58, 0.045, 8, 22),
      new THREE.MeshBasicMaterial({ color: 0xfde047 })
    );
    halo.rotation.x = Math.PI / 3;
    g.add(core, halo);
  }

  return g;
}
