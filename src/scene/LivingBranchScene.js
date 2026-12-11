import * as THREE from 'three';

/**
 * Sylva-style 3D Living Branch Hub (with Module A Upgrades):
 * 1. Organic <-> Wireframe/Data 1.4s sweep scan (Key W / Pill button) using clippingPlanes
 * 2. Progress blooming (visitedBranches): unvisited (~65% vibrance) vs visited (100% bloom + card badge)
 * 3. Chapter-reactive dynamic lighting & Branch 4 particle constellation network
 */
export class LivingBranchScene {
  constructor({ canvas, fgCanvas, cardsContainer, branches, onSelectBranch, onWireframeChange }) {
    this.canvas = canvas;
    this.fgCanvas = fgCanvas;
    this.fgCtx = fgCanvas.getContext('2d');
    this.cardsContainer = cardsContainer;
    this.branches = branches;
    this.onSelectBranch = onSelectBranch;
    this.onWireframeChange = onWireframeChange;

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x1b2026, 0.026);

    this.camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
    this.heroCamPos = new THREE.Vector3(-0.6, 0.2, 11.4);
    this.heroTarget = new THREE.Vector3(-0.2, 0.0, 0.0);
    this.overviewCamPos = new THREE.Vector3(0.0, 0.1, 12.8);
    this.overviewTarget = new THREE.Vector3(0.0, 0.05, 0.0);

    this.baseCamPos = this.heroCamPos.clone();
    this.baseTarget = this.heroTarget.clone();
    this.camera.position.copy(this.baseCamPos);
    this.cameraTarget = this.baseTarget.clone();

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.renderer.localClippingEnabled = true;

    this._resizeFgCanvas();

    this.pointer = { x: 0, y: 0 };
    this.hoveredBranch = -1;
    this.activeLightingBranch = -1;
    this.overviewMode = false;
    this.isAnimatingCamera = false;
    this.isPaused = false;

    // Module A State 1: Organic <-> Wireframe Clipping Scan
    this.isWireframeMode = false;
    this.scanX = -10.5;
    this.organicClipPlane = new THREE.Plane(new THREE.Vector3(1, 0, 0), -this.scanX);
    this.wireClipPlane = new THREE.Plane(new THREE.Vector3(-1, 0, 0), this.scanX);

    // Module A State 2: Progress blooming
    this.visitedBranches = new Set();

    // Module A State 3: Constellation opacity
    this.constellationState = { opacity: 0 };

    this.branchAnchors = [];
    this.branchMaterials = [];
    this.cardElements = [];
    this.fgBlossoms = [];

    this.raycaster = new THREE.Raycaster();
    this.mouseNDC = new THREE.Vector2(-99, -99);

    this._initLights();
    this.blossomSprite = this._createBlossomCanvas();
    this._buildDiagonalBranchTree();
    this._buildScanBeam();
    this._buildAmbientParticlesAndConstellation();
    this._buildForegroundOverlapBlossoms();
    this._createBranchCardsUI();
    this._bindEvents();

    this.clock = new THREE.Clock();
    this._animate();
  }

  _resizeFgCanvas() {
    const dpr = Math.min(window.devicePixelRatio, 2);
    this.fgCanvas.width = Math.floor(window.innerWidth * dpr);
    this.fgCanvas.height = Math.floor(window.innerHeight * dpr);
    this.fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  _initLights() {
    this.hemiLight = new THREE.HemisphereLight(0x94a3b8, 0x2a140f, 1.05);
    this.scene.add(this.hemiLight);

    this.warmRimLight = new THREE.DirectionalLight(0xffb380, 2.25);
    this.warmRimLight.position.set(6, 9, 6);
    this.scene.add(this.warmRimLight);

    this.coolFillLight = new THREE.DirectionalLight(0x7c8ea3, 0.9);
    this.coolFillLight.position.set(-7, -3, 5);
    this.scene.add(this.coolFillLight);

    this.chapterGlowLight = new THREE.PointLight(0xe04f26, 2.2, 18);
    this.chapterGlowLight.position.set(1.0, -1.2, 3.6);
    this.scene.add(this.chapterGlowLight);
  }

  _createBarkTextures() {
    const size = 512;
    const colorCanvas = document.createElement('canvas');
    colorCanvas.width = size;
    colorCanvas.height = size;
    const cctx = colorCanvas.getContext('2d');

    const bumpCanvas = document.createElement('canvas');
    bumpCanvas.width = size;
    bumpCanvas.height = size;
    const bctx = bumpCanvas.getContext('2d');

    cctx.fillStyle = '#2A1F18';
    cctx.fillRect(0, 0, size, size);
    bctx.fillStyle = '#808080';
    bctx.fillRect(0, 0, size, size);

    for (let i = 0; i < 240; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      const w = 3 + Math.random() * 11;
      const h = 45 + Math.random() * 160;
      const dark = Math.random() > 0.45;
      cctx.fillStyle = dark ? 'rgba(22, 15, 11, 0.72)' : 'rgba(68, 50, 39, 0.55)';
      cctx.fillRect(x, y, w, h);

      bctx.fillStyle = dark ? 'rgba(30, 30, 30, 0.7)' : 'rgba(215, 215, 215, 0.6)';
      bctx.fillRect(x, y, w, h);
    }

    for (let i = 0; i < 55; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      const r = 4 + Math.random() * 14;
      cctx.fillStyle = 'rgba(116, 125, 120, 0.24)';
      cctx.beginPath();
      cctx.ellipse(x, y, r * 0.7, r * 1.4, Math.random() * 0.5, 0, Math.PI * 2);
      cctx.fill();
    }

    const map = new THREE.CanvasTexture(colorCanvas);
    map.wrapS = THREE.RepeatWrapping;
    map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(3, 1.5);
    map.colorSpace = THREE.SRGBColorSpace;

    const bumpMap = new THREE.CanvasTexture(bumpCanvas);
    bumpMap.wrapS = THREE.RepeatWrapping;
    bumpMap.wrapT = THREE.RepeatWrapping;
    bumpMap.repeat.set(3, 1.5);

    return { map, bumpMap };
  }

  _createBlossomCanvas() {
    const size = 512;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    const cx = size / 2;
    const cy = size / 2;

    ctx.clearRect(0, 0, size, size);

    const drawPetalCluster = (ox, oy, scale, palette) => {
      ctx.save();
      ctx.translate(ox, oy);
      ctx.scale(scale, scale);

      for (let l = 0; l < 5; l++) {
        ctx.save();
        ctx.rotate((l / 5) * Math.PI * 2 + 0.3);
        ctx.fillStyle = l % 2 === 0 ? '#591A0F' : '#8A2311';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(32, -46, 0, -98);
        ctx.quadraticCurveTo(-32, -46, 0, 0);
        ctx.fill();
        ctx.restore();
      }

      for (let p = 0; p < 5; p++) {
        ctx.save();
        ctx.rotate((p / 5) * Math.PI * 2);
        const grad = ctx.createRadialGradient(0, -34, 6, 0, -48, 56);
        grad.addColorStop(0, palette[0]);
        grad.addColorStop(0.55, palette[1]);
        grad.addColorStop(1, palette[2]);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, -8);
        ctx.bezierCurveTo(34, -22, 42, -78, 0, -88);
        ctx.bezierCurveTo(-42, -78, -34, -22, 0, -8);
        ctx.fill();
        ctx.restore();
      }

      ctx.fillStyle = '#3B110B';
      ctx.beginPath();
      ctx.arc(0, 0, 14, 0, Math.PI * 2);
      ctx.fill();

      for (let s = 0; s < 8; s++) {
        const ang = (s / 8) * Math.PI * 2;
        ctx.fillStyle = '#FFD199';
        ctx.beginPath();
        ctx.arc(Math.cos(ang) * 16, Math.sin(ang) * 16, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    drawPetalCluster(cx - 58, cy + 44, 0.88, ['#B32E17', '#591A0F', '#E04F26']);
    drawPetalCluster(cx + 68, cy + 32, 0.92, ['#E04F26', '#B32E17', '#F27B35']);
    drawPetalCluster(cx - 42, cy - 64, 0.82, ['#F27B35', '#E04F26', '#B32E17']);
    drawPetalCluster(cx + 52, cy - 58, 0.78, ['#E04F26', '#B32E17', '#F27B35']);
    drawPetalCluster(cx + 4, cy + 2, 1.05, ['#F27B35', '#E04F26', '#B32E17']);

    return canvas;
  }

  _createTaperedTube(curve, tubularSegments, radiusStart, radiusEnd, radialSegments = 14) {
    const geom = new THREE.TubeGeometry(curve, tubularSegments, 1, radialSegments, false);
    const pos = geom.attributes.position;
    const frames = curve.computeFrenetFrames(tubularSegments, false);

    for (let i = 0; i <= tubularSegments; i++) {
      const t = i / tubularSegments;
      const center = curve.getPointAt(t);
      const gnarl = 1 + Math.sin(t * Math.PI * 5) * 0.08;
      const radius = THREE.MathUtils.lerp(radiusStart, radiusEnd, Math.pow(t, 0.82)) * gnarl;
      const N = frames.normals[i];
      const B = frames.binormals[i];

      for (let j = 0; j <= radialSegments; j++) {
        const idx = i * (radialSegments + 1) + j;
        const v = (j / radialSegments) * Math.PI * 2;
        const sin = Math.sin(v);
        const cos = -Math.cos(v);
        pos.setXYZ(
          idx,
          center.x + radius * (cos * N.x + sin * B.x),
          center.y + radius * (cos * N.y + sin * B.y),
          center.z + radius * (cos * N.z + sin * B.z)
        );
      }
    }
    geom.computeVertexNormals();
    return geom;
  }

  _buildDiagonalBranchTree() {
    this.treeGroup = new THREE.Group();
    this.wireframeGroup = new THREE.Group();
    this.scene.add(this.treeGroup);
    this.scene.add(this.wireframeGroup);

    const { map, bumpMap } = this._createBarkTextures();
    const barkMat = new THREE.MeshStandardMaterial({
      map,
      bumpMap,
      bumpScale: 0.14,
      roughness: 0.88,
      metalness: 0.05,
      clippingPlanes: [this.organicClipPlane]
    });

    const wireOrangeMat = new THREE.MeshBasicMaterial({
      color: 0xf27b35,
      wireframe: true,
      transparent: true,
      opacity: 0.72,
      clippingPlanes: [this.wireClipPlane]
    });

    const wireSilverMat = new THREE.MeshBasicMaterial({
      color: 0xe2e8f0,
      wireframe: true,
      transparent: true,
      opacity: 0.38,
      clippingPlanes: [this.wireClipPlane]
    });

    // Main gnarled diagonal bough
    const mainCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-8.2, -3.7, -0.8),
      new THREE.Vector3(-4.5, -1.9, 0.15),
      new THREE.Vector3(-1.2, -0.35, 0.45),
      new THREE.Vector3(2.2, 1.05, 0.25),
      new THREE.Vector3(5.3, 2.2, -0.15),
      new THREE.Vector3(7.6, 3.15, -0.45)
    ]);
    const mainGeo = this._createTaperedTube(mainCurve, 60, 0.68, 0.1, 16);
    this.treeGroup.add(new THREE.Mesh(mainGeo, barkMat));
    this.wireframeGroup.add(new THREE.Mesh(mainGeo, wireOrangeMat));

    const subBranchDefs = [
      {
        pts: [
          new THREE.Vector3(-4.6, -1.95, 0.12),
          new THREE.Vector3(-4.9, -0.75, 0.55),
          new THREE.Vector3(-4.3, -2.55, 0.95)
        ],
        rStart: 0.24,
        rEnd: 0.04,
        overviewPos: new THREE.Vector3(-4.2, -1.65, 1.1),
        heroPos: new THREE.Vector3(2.45, -1.55, 1.1)
      },
      {
        pts: [
          new THREE.Vector3(-2.1, -0.75, 0.35),
          new THREE.Vector3(-2.6, 0.85, 0.65),
          new THREE.Vector3(-1.85, 2.15, 0.3)
        ],
        rStart: 0.24,
        rEnd: 0.04,
        overviewPos: new THREE.Vector3(-2.1, 1.65, 0.85),
        heroPos: new THREE.Vector3(3.3, 1.65, 0.85)
      },
      {
        pts: [
          new THREE.Vector3(-0.1, 0.1, 0.42),
          new THREE.Vector3(0.55, -1.05, 0.78),
          new THREE.Vector3(1.25, -2.15, 0.9)
        ],
        rStart: 0.22,
        rEnd: 0.04,
        overviewPos: new THREE.Vector3(0.15, -1.85, 0.95),
        heroPos: new THREE.Vector3(0.15, -1.85, 0.95)
      },
      {
        pts: [
          new THREE.Vector3(1.9, 0.95, 0.28),
          new THREE.Vector3(1.7, 2.25, 0.6),
          new THREE.Vector3(2.9, 2.95, 0.3)
        ],
        rStart: 0.21,
        rEnd: 0.035,
        overviewPos: new THREE.Vector3(2.35, 1.85, 0.85),
        heroPos: new THREE.Vector3(2.35, 1.85, 0.85)
      },
      {
        pts: [
          new THREE.Vector3(4.2, 1.8, -0.05),
          new THREE.Vector3(5.1, 0.6, 0.55),
          new THREE.Vector3(6.2, -0.65, 0.65)
        ],
        rStart: 0.19,
        rEnd: 0.03,
        overviewPos: new THREE.Vector3(4.35, -1.45, 0.85),
        heroPos: new THREE.Vector3(4.35, -1.45, 0.85)
      }
    ];
    this.subBranchDefs = subBranchDefs;

    const extraTwigs = [
      [new THREE.Vector3(-6.2, -2.75, -0.35), new THREE.Vector3(-5.8, -1.2, -0.2), new THREE.Vector3(-6.4, 0.1, 0.1)],
      [new THREE.Vector3(-0.9, -0.2, 0.4), new THREE.Vector3(-0.35, 1.4, 0.15), new THREE.Vector3(0.4, 2.5, -0.2)],
      [new THREE.Vector3(4.9, 2.05, -0.1), new THREE.Vector3(5.6, 3.1, 0.2), new THREE.Vector3(6.9, 3.65, 0.0)]
    ];
    extraTwigs.forEach((pts) => {
      const c = new THREE.CatmullRomCurve3(pts);
      const g = this._createTaperedTube(c, 22, 0.13, 0.02, 10);
      this.treeGroup.add(new THREE.Mesh(g, barkMat));
      this.wireframeGroup.add(new THREE.Mesh(g, wireSilverMat));
    });

    // Organic Blossom InstancedMesh
    const blossomTex = new THREE.CanvasTexture(this.blossomSprite);
    blossomTex.colorSpace = THREE.SRGBColorSpace;

    const p1 = new THREE.PlaneGeometry(1, 1);
    const p2 = new THREE.PlaneGeometry(1, 1);
    p2.rotateY(Math.PI * 0.48);
    p2.rotateX(0.28);

    const clusterGeo = new THREE.BufferGeometry();
    const pos1 = p1.attributes.position.array;
    const pos2 = p2.attributes.position.array;
    const norm1 = p1.attributes.normal.array;
    const norm2 = p2.attributes.normal.array;
    const uv1 = p1.attributes.uv.array;
    const uv2 = p2.attributes.uv.array;
    const idx1 = Array.from(p1.index.array);
    const idx2 = Array.from(p2.index.array).map((v) => v + 4);

    clusterGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([...pos1, ...pos2]), 3));
    clusterGeo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array([...norm1, ...norm2]), 3));
    clusterGeo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([...uv1, ...uv2]), 2));
    clusterGeo.setIndex([...idx1, ...idx2]);

    const blossomMat = new THREE.MeshStandardMaterial({
      map: blossomTex,
      alphaTest: 0.18,
      transparent: true,
      side: THREE.DoubleSide,
      roughness: 0.55,
      metalness: 0.04,
      emissive: new THREE.Color(0x591a0f),
      emissiveIntensity: 0.32,
      clippingPlanes: [this.organicClipPlane]
    });

    const clusterCount = 320;
    this.blossomMesh = new THREE.InstancedMesh(clusterGeo, blossomMat, clusterCount);
    this.blossomData = [];
    const dummy = new THREE.Object3D();
    const tint = new THREE.Color();
    const tints = [0xffffff, 0xffd2b8, 0xff9a6e, 0xe86a45];

    const subCurves = subBranchDefs.map((def, bIdx) => {
      const bMat = barkMat.clone();
      bMat.emissive = new THREE.Color(0xe04f26);
      bMat.emissiveIntensity = 0.04;
      bMat.clippingPlanes = [this.organicClipPlane];
      this.branchMaterials.push(bMat);

      const curve = new THREE.CatmullRomCurve3(def.pts);
      const tGeo = this._createTaperedTube(curve, 28, def.rStart, def.rEnd, 12);
      const tMesh = new THREE.Mesh(tGeo, bMat);
      tMesh.userData.branchIndex = bIdx;
      this.treeGroup.add(tMesh);

      const wMesh = new THREE.Mesh(tGeo, bIdx % 2 === 0 ? wireOrangeMat : wireSilverMat);
      this.wireframeGroup.add(wMesh);

      const anchor = new THREE.Object3D();
      anchor.position.copy(def.heroPos);
      this.treeGroup.add(anchor);
      this.branchAnchors.push(anchor);

      return curve;
    });

    // Data lattice points & glowing LineSegments for Wireframe Data Mode
    const dataNodePositions = new Float32Array(clusterCount * 3);
    const dataNodeColors = new Float32Array(clusterCount * 3);
    const cOrange = new THREE.Color(0xf27b35);
    const cSilver = new THREE.Color(0xe2e8f0);

    for (let i = 0; i < clusterCount; i++) {
      let basePoint;
      let branchIndex = -1;
      if (i < 120) {
        const t = 0.12 + Math.random() * 0.86;
        basePoint = mainCurve.getPointAt(t);
      } else {
        branchIndex = (i - 120) % subCurves.length;
        const t = 0.25 + Math.random() * 0.75;
        basePoint = subCurves[branchIndex].getPointAt(t);
      }

      const spread = 0.25 + Math.random() * 1.15;
      const ang = Math.random() * Math.PI * 2;
      const elev = (Math.random() - 0.35) * 1.15;
      const bx = basePoint.x + Math.cos(ang) * spread;
      const by = basePoint.y + elev * spread * 0.75;
      const bz = basePoint.z + Math.sin(ang) * spread * 0.8;

      const scale = 0.52 + Math.random() * 0.72;
      const rot = new THREE.Euler(
        (Math.random() - 0.5) * 1.4,
        Math.random() * Math.PI * 2,
        (Math.random() - 0.5) * 1.2
      );

      dummy.position.set(bx, by, bz);
      dummy.rotation.copy(rot);
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      this.blossomMesh.setMatrixAt(i, dummy.matrix);

      const baseTintHex = tints[i % tints.length];
      tint.setHex(baseTintHex);
      this.blossomMesh.setColorAt(i, tint);

      dataNodePositions[i * 3] = bx;
      dataNodePositions[i * 3 + 1] = by;
      dataNodePositions[i * 3 + 2] = bz;
      const dc = i % 3 === 0 ? cSilver : cOrange;
      dataNodeColors[i * 3] = dc.r;
      dataNodeColors[i * 3 + 1] = dc.g;
      dataNodeColors[i * 3 + 2] = dc.b;

      this.blossomData.push({
        basePos: new THREE.Vector3(bx, by, bz),
        rot,
        scale,
        baseTintHex,
        phase: Math.random() * Math.PI * 2,
        branchIndex
      });
    }

    this.blossomMesh.instanceMatrix.needsUpdate = true;
    if (this.blossomMesh.instanceColor) this.blossomMesh.instanceColor.needsUpdate = true;
    this.treeGroup.add(this.blossomMesh);

    // Build Wireframe Data Points + Data Lattice LineSegments
    const dataPtsGeo = new THREE.BufferGeometry();
    dataPtsGeo.setAttribute('position', new THREE.BufferAttribute(dataNodePositions, 3));
    dataPtsGeo.setAttribute('color', new THREE.BufferAttribute(dataNodeColors, 3));
    const dataPtsMat = new THREE.PointsMaterial({
      size: 0.14,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      clippingPlanes: [this.wireClipPlane]
    });
    this.wireframeGroup.add(new THREE.Points(dataPtsGeo, dataPtsMat));

    // Connect nearby data nodes into a shimmering digital mesh
    const latticeVerts = [];
    for (let i = 0; i < clusterCount; i++) {
      let links = 0;
      for (let j = i + 1; j < clusterCount && links < 2; j++) {
        const dx = dataNodePositions[i * 3] - dataNodePositions[j * 3];
        const dy = dataNodePositions[i * 3 + 1] - dataNodePositions[j * 3 + 1];
        const dz = dataNodePositions[i * 3 + 2] - dataNodePositions[j * 3 + 2];
        if (dx * dx + dy * dy + dz * dz < 1.15) {
          latticeVerts.push(
            dataNodePositions[i * 3],
            dataNodePositions[i * 3 + 1],
            dataNodePositions[i * 3 + 2],
            dataNodePositions[j * 3],
            dataNodePositions[j * 3 + 1],
            dataNodePositions[j * 3 + 2]
          );
          links++;
        }
      }
    }
    const latticeGeo = new THREE.BufferGeometry();
    latticeGeo.setAttribute('position', new THREE.Float32BufferAttribute(latticeVerts, 3));
    const latticeMat = new THREE.LineBasicMaterial({
      color: 0xe2e8f0,
      transparent: true,
      opacity: 0.42,
      clippingPlanes: [this.wireClipPlane]
    });
    this.wireframeGroup.add(new THREE.LineSegments(latticeGeo, latticeMat));
  }

  _buildScanBeam() {
    const beamGeo = new THREE.PlaneGeometry(0.18, 12);
    this.scanBeamMat = new THREE.MeshBasicMaterial({
      color: 0xf27b35,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    this.scanBeam = new THREE.Mesh(beamGeo, this.scanBeamMat);
    this.scanBeam.position.set(this.scanX, 0, 1.5);
    this.scene.add(this.scanBeam);
  }

  _buildAmbientParticlesAndConstellation() {
    const count = 160;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [
      new THREE.Color(0xe04f26),
      new THREE.Color(0xf27b35),
      new THREE.Color(0xffb599),
      new THREE.Color(0xcbd2d9)
    ];

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 17;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 9.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;

      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.09,
      vertexColors: true,
      transparent: true,
      opacity: 0.76,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    this.particles = new THREE.Points(geo, mat);
    this.scene.add(this.particles);

    // Constellation lines for Branch 4 (Hệ thống, Tình huống & 4.0)
    const maxSegments = 280;
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(maxSegments * 6), 3));
    lineGeo.setDrawRange(0, 0);
    this.constellationMat = new THREE.LineBasicMaterial({
      color: 0xe2e8f0,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this.constellationLines = new THREE.LineSegments(lineGeo, this.constellationMat);
    this.scene.add(this.constellationLines);
  }

  _buildForegroundOverlapBlossoms() {
    this.fgBlossoms = [
      { pos: new THREE.Vector3(1.5, -2.1, 3.0), size: 155, rot: -0.25, phase: 0.3, mode: 'both', branchIndex: 0 },
      { pos: new THREE.Vector3(4.5, -2.05, 3.1), size: 145, rot: 0.4, phase: 1.4, mode: 'both', branchIndex: 1 },
      { pos: new THREE.Vector3(2.45, 0.72, 3.2), size: 130, rot: -0.5, phase: 2.1, mode: 'both', branchIndex: 1 },
      { pos: new THREE.Vector3(-4.95, -2.35, 3.0), size: 150, rot: 0.35, phase: 0.9, mode: 'overview', branchIndex: 0 },
      { pos: new THREE.Vector3(-0.7, -2.55, 3.1), size: 155, rot: -0.35, phase: 2.8, mode: 'overview', branchIndex: 2 },
      { pos: new THREE.Vector3(5.35, 2.3, 2.9), size: 138, rot: 0.2, phase: 1.7, mode: 'both', branchIndex: 4 }
    ];
  }

  _createBranchCardsUI() {
    this.cardsContainer.innerHTML = '';
    this.cardElements = this.branches.map((branch, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sylva-card';
      btn.dataset.branchIndex = String(idx);
      btn.innerHTML = `
        <div class="sylva-card-head">
          <span class="sylva-card-num" style="display:inline-flex; align-items:center; gap:8px;">
            <span class="sylva-card-visited-dot" title="Đã hoàn thành nhánh"></span>
            <span>NHÁNH ${branch.num}</span>
          </span>
          <span class="sylva-card-arrow" aria-hidden="true">
            <i data-lucide="arrow-right" class="icon-sm"></i>
          </span>
        </div>
        <div class="sylva-card-title">${branch.title}</div>
        <div class="sylva-card-thumb">
          <img src="${branch.thumb}" alt="${branch.title}" />
        </div>
      `;

      btn.addEventListener('pointermove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        btn.style.transform = `translate(-50%, -50%) perspective(900px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-4px)`;
      });

      btn.addEventListener('pointerleave', () => {
        btn.style.transform = 'translate(-50%, -50%)';
        this.setHoveredBranch(-1);
      });

      btn.addEventListener('mouseenter', () => this.setHoveredBranch(idx));
      btn.addEventListener('click', () => this.flyIntoBranch(idx));
      this.cardsContainer.appendChild(btn);
      return btn;
    });

    this._syncCardVisibility();
  }

  _syncCardVisibility() {
    this.cardElements.forEach((el, idx) => {
      const hiddenInHero = !this.overviewMode && idx > 1;
      el.classList.toggle('is-hidden-in-hero', hiddenInHero);
    });
  }

  /**
   * Module A Feature 2: Update visitedBranches & refresh blossom intensity + card badges
   */
  setVisitedBranches(visitedSet) {
    this.visitedBranches = new Set(visitedSet);
    this.cardElements.forEach((el, idx) => {
      el.classList.toggle('is-visited', this.visitedBranches.has(idx));
    });

    // Tint unvisited clusters ~65% brightness vs visited clusters 100% vibrant bloom
    const c = new THREE.Color();
    for (let i = 0; i < this.blossomData.length; i++) {
      const bd = this.blossomData[i];
      c.setHex(bd.baseTintHex);
      const isVisited = bd.branchIndex === -1 || this.visitedBranches.has(bd.branchIndex);
      if (!isVisited) {
        c.multiplyScalar(0.68);
      }
      this.blossomMesh.setColorAt(i, c);
    }
    if (this.blossomMesh.instanceColor) this.blossomMesh.instanceColor.needsUpdate = true;
  }

  /**
   * Module A Feature 1: 1.4s sweeping scan Organic <-> Wireframe/Data
   */
  toggleWireframeScan(forceState) {
    const nextMode = typeof forceState === 'boolean' ? forceState : !this.isWireframeMode;
    this.isWireframeMode = nextMode;
    if (this.onWireframeChange) this.onWireframeChange(this.isWireframeMode);

    const targetX = this.isWireframeMode ? 10.5 : -10.5;
    window.gsap.killTweensOf(this, 'scanX');
    window.gsap.killTweensOf(this.scanBeamMat, 'opacity');

    window.gsap.fromTo(this.scanBeamMat, { opacity: 0 }, { opacity: 0.85, duration: 0.25 });
    window.gsap.to(this, {
      scanX: targetX,
      duration: 1.4,
      ease: 'power2.inOut',
      onUpdate: () => {
        this.organicClipPlane.constant = -this.scanX;
        this.wireClipPlane.constant = this.scanX;
        this.scanBeam.position.x = this.scanX;
      },
      onComplete: () => {
        window.gsap.to(this.scanBeamMat, { opacity: 0, duration: 0.25 });
      }
    });
  }

  /**
   * Module A Feature 3: Smooth Chapter Lighting + Constellation Mode
   */
  _applyChapterLighting(branchIndex) {
    if (this.activeLightingBranch === branchIndex) return;
    this.activeLightingBranch = branchIndex;

    // Presets per chapter
    let glowHex = 0xe04f26;
    let glowIntensity = 2.2;
    let rimHex = 0xffb380;
    let rimIntensity = 2.25;
    let constellationOpacity = 0;

    if (branchIndex === 0) {
      // Branch 1: Warm amber
      glowHex = 0xd97706;
      glowIntensity = 2.9;
      rimHex = 0xfbbf24;
      rimIntensity = 2.4;
    } else if (branchIndex === 1 || branchIndex === 2) {
      // Branch 2 & 3: Crisp orange-silver
      glowHex = 0xf27b35;
      glowIntensity = 2.8;
      rimHex = 0xe2e8f0;
      rimIntensity = 2.6;
    } else if (branchIndex === 3) {
      // Branch 4: Constellation network + cool-orange glow
      glowHex = 0xf27b35;
      glowIntensity = 2.7;
      rimHex = 0xcbd5e1;
      rimIntensity = 2.5;
      constellationOpacity = 0.58;
    } else if (branchIndex === 4) {
      // Branch 5: Harmonious full-tree glow across all 5 branches
      glowHex = 0xff8c42;
      glowIntensity = 3.4;
      rimHex = 0xffe4c4;
      rimIntensity = 2.9;
      constellationOpacity = 0.22;
    }

    const gCol = new THREE.Color(glowHex);
    const rCol = new THREE.Color(rimHex);
    window.gsap.to(this.chapterGlowLight.color, { r: gCol.r, g: gCol.g, b: gCol.b, duration: 0.65 });
    window.gsap.to(this.chapterGlowLight, { intensity: glowIntensity, duration: 0.65 });
    window.gsap.to(this.warmRimLight.color, { r: rCol.r, g: rCol.g, b: rCol.b, duration: 0.65 });
    window.gsap.to(this.warmRimLight, { intensity: rimIntensity, duration: 0.65 });
    window.gsap.to(this.constellationState, { opacity: constellationOpacity, duration: 0.65 });
  }

  setHoveredBranch(index) {
    this.hoveredBranch = index;
    this.cardElements.forEach((el, idx) => {
      el.classList.toggle('is-hovered', idx === index);
    });
    this._applyChapterLighting(index);
  }

  setOverviewMode(enabled) {
    this.overviewMode = enabled;
    this._syncCardVisibility();
    if (this.isAnimatingCamera) return;

    const targetCam = enabled ? this.overviewCamPos : this.heroCamPos;
    const targetLook = enabled ? this.overviewTarget : this.heroTarget;

    window.gsap.to(this.baseCamPos, {
      x: targetCam.x,
      y: targetCam.y,
      z: targetCam.z,
      duration: 1.05,
      ease: 'power3.out'
    });
    window.gsap.to(this.baseTarget, {
      x: targetLook.x,
      y: targetLook.y,
      z: targetLook.z,
      duration: 1.05,
      ease: 'power3.out'
    });

    this.subBranchDefs.forEach((def, idx) => {
      const dest = enabled ? def.overviewPos : def.heroPos;
      window.gsap.to(this.branchAnchors[idx].position, {
        x: dest.x,
        y: dest.y,
        z: dest.z,
        duration: 1.0,
        ease: 'power3.out'
      });
    });
  }

  flyIntoBranch(branchIndex) {
    if (this.isAnimatingCamera) return;
    this.isAnimatingCamera = true;
    this._applyChapterLighting(branchIndex);

    const worldTip = new THREE.Vector3();
    this.branchAnchors[branchIndex].getWorldPosition(worldTip);
    const camDest = worldTip.clone().add(new THREE.Vector3(0, 0.1, 2.4));

    window.gsap.to(this.cardsContainer, { opacity: 0, duration: 0.3 });
    window.gsap.to(this.fgCanvas, { opacity: 0, duration: 0.3 });
    window.gsap.to(this.camera.position, {
      x: camDest.x,
      y: camDest.y,
      z: camDest.z,
      duration: 0.9,
      ease: 'power3.inOut'
    });
    window.gsap.to(this.cameraTarget, {
      x: worldTip.x,
      y: worldTip.y,
      z: worldTip.z,
      duration: 0.9,
      ease: 'power3.inOut',
      onComplete: () => {
        this.isPaused = true;
        this.isAnimatingCamera = false;
        this.onSelectBranch(branchIndex);
      }
    });
  }

  flyBackToTree() {
    this.isPaused = false;
    this.isAnimatingCamera = true;
    this._applyChapterLighting(-1);
    window.gsap.to(this.cardsContainer, { opacity: 1, duration: 0.45, delay: 0.35 });
    window.gsap.to(this.fgCanvas, { opacity: 1, duration: 0.45, delay: 0.35 });
    window.gsap.to(this.camera.position, {
      x: this.baseCamPos.x,
      y: this.baseCamPos.y,
      z: this.baseCamPos.z,
      duration: 1.0,
      ease: 'power3.out'
    });
    window.gsap.to(this.cameraTarget, {
      x: this.baseTarget.x,
      y: this.baseTarget.y,
      z: this.baseTarget.z,
      duration: 1.0,
      ease: 'power3.out',
      onComplete: () => {
        this.isAnimatingCamera = false;
      }
    });
  }

  _bindEvents() {
    window.addEventListener('pointermove', (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      this.pointer.x = nx;
      this.pointer.y = ny;
      this.mouseNDC.set(nx, -ny);
    });

    this.canvas.addEventListener('click', () => {
      if (this.hoveredBranch >= 0) {
        this.flyIntoBranch(this.hoveredBranch);
      }
    });

    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
      this._resizeFgCanvas();
    });
  }

  _projectBranchCards() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const heroEl = document.getElementById('hero-overlay');
    const heroRect = !this.overviewMode && heroEl ? heroEl.getBoundingClientRect() : null;
    const minLeftX = heroRect && heroRect.width > 0 ? heroRect.right + 28 : 24;
    const minTopY = !this.overviewMode ? 138 : 90;

    const activeRects = [];

    this.branchAnchors.forEach((anchor, idx) => {
      const el = this.cardElements[idx];
      if (!this.overviewMode && idx > 1) return;

      const pos = new THREE.Vector3();
      anchor.getWorldPosition(pos);
      pos.project(this.camera);

      let sx = (pos.x * 0.5 + 0.5) * w;
      let sy = (-pos.y * 0.5 + 0.5) * h;

      const halfW = (el.offsetWidth || 270) / 2;
      const halfH = (el.offsetHeight || 220) / 2;
      sx = THREE.MathUtils.clamp(sx, halfW + minLeftX, w - halfW - 24);
      sy = THREE.MathUtils.clamp(sy, minTopY + halfH, h - 68 - halfH);

      activeRects.push({ idx, sx, sy, halfW, halfH });
    });

    for (let iter = 0; iter < 12; iter++) {
      for (let i = 0; i < activeRects.length; i++) {
        for (let j = i + 1; j < activeRects.length; j++) {
          const a = activeRects[i];
          const b = activeRects[j];
          const dx = b.sx - a.sx;
          const dy = b.sy - a.sy;
          const minDx = a.halfW + b.halfW + 18;
          const minDy = a.halfH + b.halfH + 18;
          if (Math.abs(dx) < minDx && Math.abs(dy) < minDy) {
            const overlapX = minDx - Math.abs(dx);
            const overlapY = minDy - Math.abs(dy);
            if (overlapY <= overlapX) {
              const pushY = overlapY * 0.55 * (dy >= 0 ? 1 : -1);
              a.sy -= pushY;
              b.sy += pushY;
            } else {
              const pushX = overlapX * 0.55 * (dx >= 0 ? 1 : -1);
              a.sx -= pushX;
              b.sx += pushX;
            }
            a.sx = THREE.MathUtils.clamp(a.sx, a.halfW + minLeftX, w - a.halfW - 24);
            b.sx = THREE.MathUtils.clamp(b.sx, b.halfW + minLeftX, w - b.halfW - 24);
            a.sy = THREE.MathUtils.clamp(a.sy, minTopY + a.halfH, h - 68 - a.halfH);
            b.sy = THREE.MathUtils.clamp(b.sy, minTopY + b.halfH, h - 68 - b.halfH);
          }
        }
      }
    }

    activeRects.forEach(({ idx, sx, sy }) => {
      const el = this.cardElements[idx];
      el.style.left = `${sx.toFixed(1)}px`;
      el.style.top = `${sy.toFixed(1)}px`;
    });
  }

  _renderForegroundBlossoms(t) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const ctx = this.fgCtx;
    ctx.clearRect(0, 0, w, h);

    this.fgBlossoms.forEach((b) => {
      if (b.mode === 'overview' && !this.overviewMode) return;
      // Sync with Organic <-> Wireframe scanX plane
      if (b.pos.x < this.scanX) return;

      const proj = b.pos.clone();
      proj.x += Math.sin(t * 1.1 + b.phase) * 0.08;
      proj.y += Math.cos(t * 0.9 + b.phase) * 0.06;
      const dist = this.camera.position.distanceTo(proj);
      proj.project(this.camera);

      const sx = (proj.x * 0.5 + 0.5) * w;
      const sy = (-proj.y * 0.5 + 0.5) * h;
      const isVisited = this.visitedBranches.has(b.branchIndex);
      const bloomScale = isVisited ? 1.06 : 0.85;
      const drawSize = b.size * bloomScale * (9.5 / Math.max(4, dist));

      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(b.rot + Math.sin(t * 1.2 + b.phase) * 0.08);
      ctx.globalAlpha = isVisited ? 0.96 : 0.78;
      ctx.drawImage(this.blossomSprite, -drawSize / 2, -drawSize / 2, drawSize, drawSize);
      ctx.restore();
    });
  }

  _updateConstellationNetwork(pPos) {
    this.constellationMat.opacity = this.constellationState.opacity;
    if (this.constellationState.opacity <= 0.01) {
      this.constellationLines.geometry.setDrawRange(0, 0);
      return;
    }

    const lineAttr = this.constellationLines.geometry.attributes.position;
    let segIdx = 0;
    const maxSeg = 280;
    const n = Math.min(75, pPos.count);

    for (let i = 0; i < n && segIdx < maxSeg; i++) {
      const ax = pPos.getX(i);
      const ay = pPos.getY(i);
      const az = pPos.getZ(i);
      for (let j = i + 1; j < n && segIdx < maxSeg; j++) {
        const dx = ax - pPos.getX(j);
        const dy = ay - pPos.getY(j);
        const dz = az - pPos.getZ(j);
        if (dx * dx + dy * dy + dz * dz < 6.5) {
          lineAttr.setXYZ(segIdx * 2, ax, ay, az);
          lineAttr.setXYZ(segIdx * 2 + 1, pPos.getX(j), pPos.getY(j), pPos.getZ(j));
          segIdx++;
        }
      }
    }
    lineAttr.needsUpdate = true;
    this.constellationLines.geometry.setDrawRange(0, segIdx * 2);
  }

  _animate = () => {
    requestAnimationFrame(this._animate);
    if (this.isPaused) return;

    const t = this.clock.getElapsedTime();
    const isAllGlow = this.hoveredBranch === 4;

    // Wind-sway + visited bloom scaling on InstancedMesh blossom clusters
    const dummy = new THREE.Object3D();
    for (let i = 0; i < this.blossomData.length; i++) {
      const bd = this.blossomData[i];
      const isVisited = bd.branchIndex === -1 || this.visitedBranches.has(bd.branchIndex);
      const bloomFactor = isVisited ? 1.08 : 0.78;
      const hoverBoost = isAllGlow || bd.branchIndex === this.hoveredBranch ? 1.24 : 1.0;

      dummy.position.set(
        bd.basePos.x + Math.sin(t * 1.3 + bd.phase) * 0.045,
        bd.basePos.y + Math.cos(t * 1.0 + bd.phase) * 0.04,
        bd.basePos.z
      );
      dummy.rotation.set(
        bd.rot.x + Math.sin(t * 0.9 + bd.phase) * 0.1,
        bd.rot.y + Math.cos(t * 0.8 + bd.phase) * 0.1,
        bd.rot.z
      );
      dummy.scale.setScalar(bd.scale * bloomFactor * hoverBoost);
      dummy.updateMatrix();
      this.blossomMesh.setMatrixAt(i, dummy.matrix);
    }
    this.blossomMesh.instanceMatrix.needsUpdate = true;

    // Drifting ambient particles + optional Branch 4 constellation lines
    const pPos = this.particles.geometry.attributes.position;
    for (let i = 0; i < pPos.count; i++) {
      let y = pPos.getY(i) + 0.004;
      let x = pPos.getX(i) + 0.002 + Math.sin(t * 0.4 + i) * 0.0012;
      if (y > 5.0) y = -4.8;
      if (x > 8.6) x = -8.5;
      pPos.setY(i, y);
      pPos.setX(i, x);
    }
    pPos.needsUpdate = true;
    this._updateConstellationNetwork(pPos);

    // Branch emissive glow: visited branches keep warm glow; Branch 5 illuminates all 5 harmoniously
    this.branchMaterials.forEach((mat, idx) => {
      let targetEmissive = this.visitedBranches.has(idx) ? 0.22 : 0.04;
      if (isAllGlow) targetEmissive = 0.46;
      else if (idx === this.hoveredBranch) targetEmissive = 0.56;
      mat.emissiveIntensity += (targetEmissive - mat.emissiveIntensity) * 0.12;
    });

    if (!this.isAnimatingCamera) {
      let hoverTiltX = 0;
      let hoverTiltY = 0;
      if (this.hoveredBranch >= 0) {
        const anchor = this.branchAnchors[this.hoveredBranch].position;
        hoverTiltX = anchor.x * 0.12;
        hoverTiltY = anchor.y * 0.1;
      }

      const desiredX = this.baseCamPos.x + this.pointer.x * 0.55 + hoverTiltX;
      const desiredY = this.baseCamPos.y - this.pointer.y * 0.35 + hoverTiltY;
      this.camera.position.x += (desiredX - this.camera.position.x) * 0.06;
      this.camera.position.y += (desiredY - this.camera.position.y) * 0.06;
      this.camera.position.z += (this.baseCamPos.z - this.camera.position.z) * 0.06;

      this.cameraTarget.x += (this.baseTarget.x + hoverTiltX * 0.4 - this.cameraTarget.x) * 0.06;
      this.cameraTarget.y += (this.baseTarget.y + hoverTiltY * 0.4 - this.cameraTarget.y) * 0.06;
      this.camera.lookAt(this.cameraTarget);

      this.raycaster.setFromCamera(this.mouseNDC, this.camera);
      const hits = this.raycaster.intersectObjects(this.treeGroup.children, false);
      const hitBranch = hits.find((h) => typeof h.object.userData.branchIndex === 'number');
      if (hitBranch && !this.cardsContainer.querySelector('.sylva-card:hover')) {
        this.setHoveredBranch(hitBranch.object.userData.branchIndex);
        this.canvas.style.cursor = 'pointer';
      } else if (!this.cardsContainer.querySelector('.sylva-card:hover')) {
        this.setHoveredBranch(-1);
        this.canvas.style.cursor = 'default';
      }
    }

    this._projectBranchCards();
    this.renderer.render(this.scene, this.camera);
    this._renderForegroundBlossoms(t);
  };
}
