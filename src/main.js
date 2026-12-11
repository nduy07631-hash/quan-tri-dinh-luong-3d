import { BRANCHES, SLIDES } from './data/slidesData.js';
import { LivingBranchScene } from './scene/LivingBranchScene.js';
import { SlideManager } from './slides/SlideManager.js';

document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }

  const heroOverlay = document.getElementById('hero-overlay');
  const microStats = document.querySelector('.hero-micro-stats');
  const btnExplore = document.getElementById('btn-explore-branches');
  const btnHeroPlay = document.getElementById('btn-hero-play');
  const pillHome = document.getElementById('pill-home');
  const pillOverview = document.getElementById('pill-overview');
  const pillWireframe = document.getElementById('pill-wireframe');
  const branchPills = document.querySelectorAll('.branch-pill-tab');

  const STORAGE_KEY = 'quan_tri_visited_branches';
  const loadVisited = () => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      return raw ? new Set(JSON.parse(raw)) : new Set();
    } catch {
      return new Set();
    }
  };
  const visitedBranches = loadVisited();

  let branchScene;

  const markBranchVisited = (branchId) => {
    if (!visitedBranches.has(branchId)) {
      visitedBranches.add(branchId);
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify([...visitedBranches]));
      } catch {
        /* ignore storage errors */
      }
      branchScene?.setVisitedBranches(visitedBranches);
    }
  };

  const slideManager = new SlideManager({
    slides: SLIDES,
    branches: BRANCHES,
    onVisitBranch: markBranchVisited,
    onBackToTree: () => {
      branchScene.setVisitedBranches(visitedBranches);
      branchScene.flyBackToTree();
    }
  });

  branchScene = new LivingBranchScene({
    canvas: document.getElementById('tree-canvas'),
    fgCanvas: document.getElementById('foreground-canvas'),
    cardsContainer: document.getElementById('branch-cards-layer'),
    branches: BRANCHES,
    onSelectBranch: (branchIndex) => {
      markBranchVisited(branchIndex);
      slideManager.openAtBranch(branchIndex);
    },
    onWireframeChange: (active) => {
      pillWireframe?.classList.toggle('is-wireframe', active);
    }
  });

  branchScene.setVisitedBranches(visitedBranches);

  // Render Lucide arrow icons inside newly created Sylva cards
  if (window.lucide) {
    window.lucide.createIcons();
  }

  pillWireframe?.addEventListener('click', () => {
    branchScene.toggleWireframeScan();
  });

  window.addEventListener('keydown', (e) => {
    if (slideManager.isOpen) return;
    if (e.key === 'w' || e.key === 'W') {
      branchScene.toggleWireframeScan();
    }
  });

  const setHubState = (overviewOpen) => {
    heroOverlay.classList.toggle('is-collapsed', overviewOpen);
    microStats.classList.toggle('is-dimmed', overviewOpen);
    branchScene.setOverviewMode(overviewOpen);

    if (overviewOpen) {
      const cards = document.querySelectorAll('.sylva-card');
      if (window.gsap) {
        window.gsap.fromTo(
          cards,
          { scale: 0.92 },
          { scale: 1, duration: 0.45, stagger: 0.06, ease: 'power3.out' }
        );
      }
    }
  };

  btnExplore.addEventListener('click', () => setHubState(true));
  pillHome.addEventListener('click', () => setHubState(false));
  pillOverview.addEventListener('click', () => setHubState(true));

  btnHeroPlay.addEventListener('click', () => {
    branchScene.flyIntoBranch(0);
  });

  branchPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const idx = Number(pill.dataset.branch);
      branchScene.flyIntoBranch(idx);
    });
  });
});
