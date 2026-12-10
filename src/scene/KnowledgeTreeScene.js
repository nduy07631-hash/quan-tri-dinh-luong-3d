import * as THREE from 'three';

/**
 * 3D Interactive Knowledge Tree Hub (Three.js + GSAP)
 * Builds procedural roots, trunk, 5 glowing branches, instanced canopy leaves,
 * floating firefly particles, mouse parallax, hover branch glow, and camera fly-in.
 */
export class KnowledgeTreeScene {
  constructor({ canvas, nodesContainer, branches, onSelectBranch }) {
    this.canvas = canvas;
    this.nodesContainer = nodesContainer;
    this.branches = branches;
    this.onSelectBranch = onSelectBranch;

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x0b1d1b, 0.038);

    this.camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 100);
    this.baseCamPos = new THREE.Vector3(0.4, 3.6, 12.6);
    this.baseTarget = new THREE.Vector3(0.3, 3.1, 0);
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
    this.renderer.toneMappingExposure = 1.18;

    this.pointer = { x: 0, y: 0 };
    this.hoveredBranch = -1;
    this.isAnimatingCamera = false;
    this.isPaused = false;
    this.introOpen = true;

    this.branchGroups = [];
    this.branchAnchors = [];
    this.branchMaterials = [];
    this.branchGlowMeshes = [];
    this.nodeElements = [];

    this.raycaster = new THREE.Raycaster();
    this.mouseNDC = new THREE.Vector2(-99, -99);

    this._initLights();
    this._buildFloorRoots();
    this._buildTreeStructure();
    this._buildFloatingParticles();
    this._createBranchNodesUI();
    this._bindEvents();

    this.clock = new THREE.Clock();
    this._animate();
  }

  _initLights() {
    const hemi = new THREE.HemisphereLight(0x8be9dc, 0x0b1d1b, 0.95);
    this.scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffdf9e, 1.9);
    keyLight.position.set(7, 12, 8);
    this.scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x2dd4bf, 1.45);
    rimLight.position.set(-8, 6, -6);
    this.scene.add(rimLight);

    const rootGlow = new THREE.PointLight(0xd9a441, 2.6, 11);
    rootGlow.position.set(0, 0.7, 1.8);
    this.scene.add(rootGlow);
  }

  _createTaperedTube(curve, tubularSegments, radiusStart, radiusEnd, radialSegments = 12) {
    const geom = new THREE.TubeGeometry(curve, tubularSegments, 1, radialSegments, false);
    const pos = geom.attributes.position;
    const frames = curve.computeFrenetFrames(tubularSegments, false);

    for (let i = 0; i <= tubularSegments; i++) {
      const t = i / tubularSegments;
      const center = curve.getPointAt(t);
      const radius = THREE.MathUtils.lerp(radiusStart, radiusEnd, Math.pow(t, 0.85));
      const N = frames.normals[i];
      const B = frames.binormals[i];

      for (let j = 0; j <= radialSegments; j++) {
        const idx = i * (radialSegments + 1) + j;
        const v = (j / radialSegments) * Math.PI * 2;
        const sin = Math.sin(v);
        const cos = -Math.cos(v);
        const vx = center.x + radius * (cos * N.x + sin * B.x);
        const vy = center.y + radius * (cos * N.y + sin * B.y);
        const vz = center.z + radius * (cos * N.z + sin * B.z);
        pos.setXYZ(idx, vx, vy, vz);
      }
    }
    geom.computeVertexNormals();
    return geom;
  }

  _buildFloorRoots() {
    // Organic ground disc
    const groundGeo = new THREE.CircleGeometry(7.2, 64);
    const groundMat = new THREE.MeshStandardMaterial({
      color: 0x0c211e,
      roughness: 0.92,
      metalness: 0.08
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.3;
    this.scene.add(ground);

    // Subtle concentric golden knowledge rings at root base
    [2.1, 3.3, 4.6].forEach((r, idx) => {
      const ringGeo = new THREE.RingGeometry(r - 0.015, r + 0.015, 72);
      const ringMat = new THREE.MeshBasicMaterial({
        color: idx === 1 ? 0xd9a441 : 0x2dd4bf,
        transparent: true,
        opacity: 0.25 - idx * 0.05,
        side: THREE.DoubleSide
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = -0.26;
      this.scene.add(ring);
    });
  }

  _buildTreeStructure() {
    this.treeGroup = new THREE.Group();
    this.treeGroup.position.set(1.9, 0, 0);
    this.scene.add(this.treeGroup);

    const trunkMat = new THREE.MeshStandardMaterial({
      color: 0x3a2a1e,
      roughness: 0.78,
      metalness: 0.14,
      emissive: 0x0e2c26,
      emissiveIntensity: 0.35
    });

    // Main Trunk
    const trunkCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.3, 0),
      new THREE.Vector3(-0.12, 1.1, 0.12),
      new THREE.Vector3(0.08, 2.4, -0.05),
      new THREE.Vector3(-0.04, 3.6, 0.08),
      new THREE.Vector3(0.0, 4.7, 0.0)
    ]);
    const trunkGeo = this._createTaperedTube(trunkCurve, 36, 0.48, 0.16, 14);
    this.treeGroup.add(new THREE.Mesh(trunkGeo, trunkMat));

    // Roots radiating outward (Classical & Behavioral foundations)
    const rootAngles = [0.2, 1.35, 2.45, 3.6, 4.8, 5.7];
    rootAngles.forEach((ang, i) => {
      const len = 2.0 + (i % 2) * 0.65;
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(Math.cos(ang) * 0.32, 0.55, Math.sin(ang) * 0.32),
        new THREE.Vector3(Math.cos(ang) * (len * 0.52), 0.08, Math.sin(ang) * (len * 0.52)),
        new THREE.Vector3(Math.cos(ang + 0.12) * len, -0.28, Math.sin(ang + 0.12) * len)
      ]);
      const rGeo = this._createTaperedTube(curve, 18, 0.17, 0.03, 8);
      this.treeGroup.add(new THREE.Mesh(rGeo, trunkMat));
    });

    // 5 Main Branches: well-separated 3D endpoints for zero-overlap 2D nodes
    const branchConfigs = [
      {
        start: new THREE.Vector3(-0.06, 2.1, 0.05),
        mid: new THREE.Vector3(-1.7, 2.5, 0.75),
        end: new THREE.Vector3(-3.3, 2.25, 1.25),
        camOffset: new THREE.Vector3(-1.8, 2.7, 5.0)
      },
      {
        start: new THREE.Vector3(-0.02, 3.2, -0.02),
        mid: new THREE.Vector3(-1.6, 4.3, -0.2),
        end: new THREE.Vector3(-3.2, 4.95, -0.15),
        camOffset: new THREE.Vector3(-1.6, 5.0, 4.6)
      },
      {
        start: new THREE.Vector3(0.0, 4.1, 0.04),
        mid: new THREE.Vector3(0.05, 5.3, 0.35),
        end: new THREE.Vector3(0.05, 6.4, 0.65),
        camOffset: new THREE.Vector3(0.4, 6.2, 4.8)
      },
      {
        start: new THREE.Vector3(0.05, 3.3, 0.02),
        mid: new THREE.Vector3(1.9, 4.25, 0.25),
        end: new THREE.Vector3(3.75, 4.65, 0.45),
        camOffset: new THREE.Vector3(2.4, 4.9, 4.7)
      },
      {
        start: new THREE.Vector3(0.06, 2.0, 0.08),
        mid: new THREE.Vector3(1.85, 2.2, 0.8),
        end: new THREE.Vector3(3.6, 2.0, 1.35),
        camOffset: new THREE.Vector3(2.5, 2.4, 5.0)
      }
    ];

    this.branchConfigs = branchConfigs;

    // Instanced leaves across all 5 canopies
    const leafGeo = new THREE.OctahedronGeometry(0.11, 0);
    leafGeo.scale(0.65, 1.45, 0.35);
    const leafMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.35,
      metalness: 0.2,
      emissive: 0x165e53,
      emissiveIntensity: 0.55
    });

    const leavesPerBranch = 76;
    const totalLeaves = branchConfigs.length * leavesPerBranch;
    this.leafMesh = new THREE.InstancedMesh(leafGeo, leafMat, totalLeaves);
    this.leafData = [];
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();

    branchConfigs.forEach((cfg, bIdx) => {
      const branchColor = new THREE.Color(this.branches[bIdx].color);
      const bMat = new THREE.MeshStandardMaterial({
        color: 0x453224,
        roughness: 0.68,
        metalness: 0.16,
        emissive: branchColor,
        emissiveIntensity: 0.18
      });
      this.branchMaterials.push(bMat);

      const curve = new THREE.CatmullRomCurve3([cfg.start, cfg.mid, cfg.end]);
      const tubeGeo = this._createTaperedTube(curve, 26, 0.22, 0.065, 10);
      const mesh = new THREE.Mesh(tubeGeo, bMat);
      mesh.userData.branchIndex = bIdx;
      this.treeGroup.add(mesh);

      // Sub-twigs for lush organic silhouette
      for (let t = 0; t < 2; t++) {
        const subStart = curve.getPointAt(0.55 + t * 0.25);
        const subEnd = cfg.end
          .clone()
          .add(new THREE.Vector3((t === 0 ? -0.75 : 0.75), 0.65, (t === 0 ? 0.45 : -0.4)));
        const subCurve = new THREE.CatmullRomCurve3([
          subStart,
          subStart.clone().lerp(subEnd, 0.5).add(new THREE.Vector3(0, 0.28, 0)),
          subEnd
        ]);
        const subGeo = this._createTaperedTube(subCurve, 14, 0.09, 0.025, 7);
        const subMesh = new THREE.Mesh(subGeo, bMat);
        subMesh.userData.branchIndex = bIdx;
        this.treeGroup.add(subMesh);
      }

      // Glowing Blossom Core Orb at tip
      const orbGeo = new THREE.SphereGeometry(0.18, 20, 20);
      const orbMat = new THREE.MeshBasicMaterial({
        color: branchColor,
        transparent: true,
        opacity: 0.92
      });
      const orb = new THREE.Mesh(orbGeo, orbMat);
      orb.position.copy(cfg.end);
      orb.userData.branchIndex = bIdx;
      this.treeGroup.add(orb);
      this.branchGlowMeshes.push(orb);

      // Anchor node for 2D projection
      const anchor = new THREE.Object3D();
      anchor.position.copy(cfg.end);
      this.treeGroup.add(anchor);
      this.branchAnchors.push(anchor);

      // Populate instanced leaves around branch canopy
      for (let l = 0; l < leavesPerBranch; l++) {
        const idx = bIdx * leavesPerBranch + l;
        const along = 0.48 + Math.random() * 0.52;
        const basePos = curve.getPointAt(along);
        const spread = 0.45 + Math.random() * 1.15;
        const theta = Math.random() * Math.PI * 2;
        const phi = (Math.random() - 0.35) * Math.PI;
        const lx = basePos.x + Math.cos(theta) * Math.cos(phi) * spread;
        const ly = basePos.y + Math.sin(phi) * spread * 0.78 + 0.15;
        const lz = basePos.z + Math.sin(theta) * Math.cos(phi) * spread;

        const scale = 0.65 + Math.random() * 0.95;
        const rot = new THREE.Euler(Math.random() * 3, Math.random() * 3, Math.random() * 3);
        dummy.position.set(lx, ly, lz);
        dummy.rotation.copy(rot);
        dummy.scale.setScalar(scale);
        dummy.updateMatrix();
        this.leafMesh.setMatrixAt(idx, dummy.matrix);

        // Blend emerald leaf with branch accent tint
        color.set(l % 5 === 0 ? branchColor : l % 2 === 0 ? 0x2dd4bf : 0x1e6b5e);
        this.leafMesh.setColorAt(idx, color);

        this.leafData.push({
          basePos: new THREE.Vector3(lx, ly, lz),
          rot,
          scale,
          phase: Math.random() * Math.PI * 2,
          branchIndex: bIdx
        });
      }
    });

    this.leafMesh.instanceMatrix.needsUpdate = true;
    if (this.leafMesh.instanceColor) this.leafMesh.instanceColor.needsUpdate = true;
    this.treeGroup.add(this.leafMesh);
  }

  _buildFloatingParticles() {
    const count = 240;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const cAmber = new THREE.Color(0xd9a441);
    const cTeal = new THREE.Color(0x2dd4bf);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = Math.random() * 8.5 - 0.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;

      const c = i % 3 === 0 ? cAmber : cTeal;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.085,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    this.particles = new THREE.Points(geo, mat);
    this.scene.add(this.particles);
  }

  _createBranchNodesUI() {
    this.nodesContainer.innerHTML = '';
    this.nodeElements = this.branches.map((branch, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'branch-node';
      btn.dataset.branchIndex = String(idx);
      btn.innerHTML = `
        <span class="branch-node-num">${branch.num}</span>
        <span class="branch-node-title">${branch.title}</span>
      `;
      btn.addEventListener('mouseenter', () => this.setHoveredBranch(idx));
      btn.addEventListener('mouseleave', () => this.setHoveredBranch(-1));
      btn.addEventListener('click', () => this.flyIntoBranch(idx));
      this.nodesContainer.appendChild(btn);
      return btn;
    });
  }

  setHoveredBranch(index) {
    this.hoveredBranch = index;
    this.nodeElements.forEach((el, idx) => {
      el.classList.toggle('is-active', idx === index);
    });
  }

  setIntroCollapsed(collapsed) {
    this.introOpen = !collapsed;
    if (this.isAnimatingCamera) return;
    const targetX = collapsed ? 0.0 : 1.9;
    window.gsap.to(this.treeGroup.position, {
      x: targetX,
      duration: 1.0,
      ease: 'power3.out'
    });
    window.gsap.to(this.baseCamPos, {
      x: collapsed ? 0.0 : 0.4,
      y: collapsed ? 3.5 : 3.6,
      z: collapsed ? 11.4 : 12.6,
      duration: 1.0,
      ease: 'power3.out'
    });
    window.gsap.to(this.baseTarget, {
      x: collapsed ? 0.0 : 0.3,
      y: collapsed ? 3.2 : 3.1,
      duration: 1.0,
      ease: 'power3.out'
    });
  }

  flyIntoBranch(branchIndex) {
    if (this.isAnimatingCamera) return;
    this.isAnimatingCamera = true;
    const worldTip = new THREE.Vector3();
    this.branchAnchors[branchIndex].getWorldPosition(worldTip);
    const camDest = worldTip.clone().add(new THREE.Vector3(0, 0.15, 2.2));

    window.gsap.to(this.nodesContainer, { opacity: 0, duration: 0.32 });
    window.gsap.to(this.camera.position, {
      x: camDest.x,
      y: camDest.y,
      z: camDest.z,
      duration: 0.95,
      ease: 'power3.inOut'
    });
    window.gsap.to(this.cameraTarget, {
      x: worldTip.x,
      y: worldTip.y,
      z: worldTip.z,
      duration: 0.95,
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
    window.gsap.to(this.nodesContainer, { opacity: 1, duration: 0.45, delay: 0.35 });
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
    });
  }

  _projectBranchNodes() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const rects = [];
    const introEl = document.getElementById('intro-overlay');
    const introRect = this.introOpen && introEl ? introEl.getBoundingClientRect() : null;
    const introMinX = introRect && introRect.width > 0 ? introRect.right + 20 : 24;

    this.branchAnchors.forEach((anchor, idx) => {
      const pos = new THREE.Vector3();
      anchor.getWorldPosition(pos);
      pos.project(this.camera);

      let sx = (pos.x * 0.5 + 0.5) * w;
      let sy = (-pos.y * 0.5 + 0.5) * h;

      // Use real rendered label dimensions to prevent any edge clipping or overlap
      const el = this.nodeElements[idx];
      const halfW = (el.offsetWidth || 300) / 2;
      const halfH = (el.offsetHeight || 72) / 2;
      sx = THREE.MathUtils.clamp(sx, halfW + introMinX, w - halfW - 24);
      sy = THREE.MathUtils.clamp(sy, 90 + halfH, h - 72 - halfH);

      rects.push({ idx, sx, sy, halfW, halfH });
    });

    // Multi-pass 2D separation so all 5 labels remain 100% collision-free
    for (let iter = 0; iter < 10; iter++) {
      for (let i = 0; i < rects.length; i++) {
        for (let j = i + 1; j < rects.length; j++) {
          const a = rects[i];
          const b = rects[j];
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
            a.sx = THREE.MathUtils.clamp(a.sx, a.halfW + introMinX, w - a.halfW - 24);
            b.sx = THREE.MathUtils.clamp(b.sx, b.halfW + introMinX, w - b.halfW - 24);
            a.sy = THREE.MathUtils.clamp(a.sy, 90 + a.halfH, h - 72 - a.halfH);
            b.sy = THREE.MathUtils.clamp(b.sy, 90 + b.halfH, h - 72 - b.halfH);
          }
        }
      }
    }

    rects.forEach(({ idx, sx, sy }) => {
      this.nodeElements[idx].style.left = `${sx.toFixed(1)}px`;
      this.nodeElements[idx].style.top = `${sy.toFixed(1)}px`;
    });
  }

  _animate = () => {
    requestAnimationFrame(this._animate);
    if (this.isPaused) return;

    const t = this.clock.getElapsedTime();

    // Gentle sway of leaves
    const dummy = new THREE.Object3D();
    for (let i = 0; i < this.leafData.length; i++) {
      const ld = this.leafData[i];
      const hoverBoost = ld.branchIndex === this.hoveredBranch ? 1.32 : 1.0;
      dummy.position.set(
        ld.basePos.x + Math.sin(t * 1.4 + ld.phase) * 0.035,
        ld.basePos.y + Math.cos(t * 1.1 + ld.phase) * 0.035,
        ld.basePos.z
      );
      dummy.rotation.set(
        ld.rot.x + Math.sin(t * 0.9 + ld.phase) * 0.12,
        ld.rot.y + Math.cos(t * 0.8 + ld.phase) * 0.12,
        ld.rot.z
      );
      dummy.scale.setScalar(ld.scale * hoverBoost);
      dummy.updateMatrix();
      this.leafMesh.setMatrixAt(i, dummy.matrix);
    }
    this.leafMesh.instanceMatrix.needsUpdate = true;

    // Drifting light particles
    const pPos = this.particles.geometry.attributes.position;
    for (let i = 0; i < pPos.count; i++) {
      let y = pPos.getY(i) + 0.0045;
      if (y > 8.2) y = -0.4;
      pPos.setY(i, y);
      pPos.setX(i, pPos.getX(i) + Math.sin(t * 0.5 + i) * 0.0012);
    }
    pPos.needsUpdate = true;

    // Branch emissive + orb pulse on hover
    this.branchMaterials.forEach((mat, idx) => {
      const targetEmissive = idx === this.hoveredBranch ? 0.92 : 0.18;
      mat.emissiveIntensity += (targetEmissive - mat.emissiveIntensity) * 0.12;
      const orb = this.branchGlowMeshes[idx];
      const s = idx === this.hoveredBranch ? 1.55 + Math.sin(t * 5) * 0.15 : 1.0 + Math.sin(t * 2 + idx) * 0.1;
      orb.scale.setScalar(s);
    });

    // Camera subtle parallax + hover tilt
    if (!this.isAnimatingCamera) {
      let hoverTiltX = 0;
      let hoverTiltY = 0;
      if (this.hoveredBranch >= 0) {
        const cfg = this.branchConfigs[this.hoveredBranch];
        hoverTiltX = cfg.end.x * 0.22;
        hoverTiltY = (cfg.end.y - 3.5) * 0.15;
      }

      const desiredCamX = this.baseCamPos.x + this.pointer.x * 0.65 + hoverTiltX;
      const desiredCamY = this.baseCamPos.y - this.pointer.y * 0.42 + hoverTiltY;
      this.camera.position.x += (desiredCamX - this.camera.position.x) * 0.06;
      this.camera.position.y += (desiredCamY - this.camera.position.y) * 0.06;
      this.camera.position.z += (this.baseCamPos.z - this.camera.position.z) * 0.06;

      this.cameraTarget.x += (this.baseTarget.x + hoverTiltX * 0.45 - this.cameraTarget.x) * 0.06;
      this.cameraTarget.y += (this.baseTarget.y + hoverTiltY * 0.45 - this.cameraTarget.y) * 0.06;
      this.camera.lookAt(this.cameraTarget);

      // Raycast 3D branches when pointer moves over canvas
      this.raycaster.setFromCamera(this.mouseNDC, this.camera);
      const hits = this.raycaster.intersectObjects(this.treeGroup.children, false);
      const hitBranch = hits.find((h) => typeof h.object.userData.branchIndex === 'number');
      if (hitBranch && !this.nodesContainer.querySelector('.branch-node:hover')) {
        this.setHoveredBranch(hitBranch.object.userData.branchIndex);
        this.canvas.style.cursor = 'pointer';
      } else if (!this.nodesContainer.querySelector('.branch-node:hover')) {
        this.setHoveredBranch(-1);
        this.canvas.style.cursor = 'default';
      }
    }

    this._projectBranchNodes();
    this.renderer.render(this.scene, this.camera);
  };
}
