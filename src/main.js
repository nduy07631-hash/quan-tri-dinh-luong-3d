import { BRANCHES, SLIDES } from './data/slidesData.js';
import { KnowledgeTreeScene } from './scene/KnowledgeTreeScene.js';
import { SlideManager } from './slides/SlideManager.js';

document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }

  const introOverlay = document.getElementById('intro-overlay');
  const btnExplore = document.getElementById('btn-explore-tree');
  const btnToggleIntro = document.getElementById('btn-toggle-intro');
  const btnStartLinear = document.getElementById('btn-start-linear');

  let treeScene;

  const slideManager = new SlideManager({
    slides: SLIDES,
    branches: BRANCHES,
    onBackToTree: () => {
      treeScene.flyBackToTree();
    }
  });

  treeScene = new KnowledgeTreeScene({
    canvas: document.getElementById('tree-canvas'),
    nodesContainer: document.getElementById('branch-nodes-layer'),
    branches: BRANCHES,
    onSelectBranch: (branchIndex) => {
      slideManager.openAtBranch(branchIndex);
    }
  });

  let introCollapsed = false;
  const setIntroState = (collapsed) => {
    introCollapsed = collapsed;
    introOverlay.classList.toggle('is-collapsed', collapsed);
    treeScene.setIntroCollapsed(collapsed);
  };

  btnExplore.addEventListener('click', () => {
    setIntroState(true);
    // Briefly pulse branch nodes 01 -> 05 to draw presenter attention
    const nodes = document.querySelectorAll('.branch-node');
    if (window.gsap) {
      window.gsap.fromTo(
        nodes,
        { scale: 0.94 },
        { scale: 1.05, duration: 0.35, stagger: 0.08, yoyo: true, repeat: 1, ease: 'power2.out' }
      );
    }
  });

  btnToggleIntro.addEventListener('click', () => {
    setIntroState(!introCollapsed);
  });

  btnStartLinear.addEventListener('click', () => {
    treeScene.flyIntoBranch(0);
  });
});
