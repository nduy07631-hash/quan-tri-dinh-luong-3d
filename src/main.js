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
  const branchPills = document.querySelectorAll('.branch-pill-tab');

  let branchScene;

  const slideManager = new SlideManager({
    slides: SLIDES,
    branches: BRANCHES,
    onBackToTree: () => {
      branchScene.flyBackToTree();
    }
  });

  branchScene = new LivingBranchScene({
    canvas: document.getElementById('tree-canvas'),
    fgCanvas: document.getElementById('foreground-canvas'),
    cardsContainer: document.getElementById('branch-cards-layer'),
    branches: BRANCHES,
    onSelectBranch: (branchIndex) => {
      slideManager.openAtBranch(branchIndex);
    }
  });

  // Render Lucide arrow icons inside newly created Sylva cards
  if (window.lucide) {
    window.lucide.createIcons();
  }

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
