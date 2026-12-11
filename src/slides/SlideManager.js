import { renderSlideContent } from './SlideRenderers.js';

/**
 * SlideManager: Manages fullscreen 15-slide presentation mode,
 * ambient drifting red-orange slide particles, dot rail, A-/A+,
 * fullscreen toggle, keyboard shortcuts, and modals.
 */
export class SlideManager {
  constructor({ slides, branches, onBackToTree, onVisitBranch }) {
    this.slides = slides;
    this.branches = branches;
    this.onBackToTree = onBackToTree;
    this.onVisitBranch = onVisitBranch;

    this.stageEl = document.getElementById('slide-stage');
    this.viewportEl = document.getElementById('slide-viewport');
    this.branchBadgeEl = document.getElementById('slide-branch-badge');
    this.counterEl = document.getElementById('slide-counter');
    this.dotsRailEl = document.getElementById('slide-dots-rail');
    this.particlesCanvas = document.getElementById('slide-particles-canvas');

    this.modalBackdrop = document.getElementById('modal-backdrop');
    this.modalBody = document.getElementById('modal-body');

    this.currentIndex = 0;
    this.isOpen = false;
    this.fontScale = 1.0;

    this._buildDotsRail();
    this._bindControls();
    this._initAmbientParticles();
  }

  _initAmbientParticles() {
    const ctx = this.particlesCanvas.getContext('2d');
    const resize = () => {
      this.particlesCanvas.width = window.innerWidth;
      this.particlesCanvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const motes = Array.from({ length: 42 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 1.5 + Math.random() * 3.2,
      vx: 0.15 + Math.random() * 0.35,
      vy: -0.15 - Math.random() * 0.35,
      alpha: 0.16 + Math.random() * 0.32,
      color: Math.random() > 0.35 ? '#E04F26' : '#F27B35'
    }));

    const loop = () => {
      requestAnimationFrame(loop);
      if (!this.isOpen) return;
      const w = this.particlesCanvas.width;
      const h = this.particlesCanvas.height;
      ctx.clearRect(0, 0, w, h);

      motes.forEach((m) => {
        m.x += m.vx;
        m.y += m.vy;
        if (m.y < -10) m.y = h + 10;
        if (m.x > w + 10) m.x = -10;
        ctx.globalAlpha = m.alpha;
        ctx.fillStyle = m.color;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      });
    };
    loop();
  }

  _buildDotsRail() {
    this.dotsRailEl.innerHTML = '';
    this.dotBtns = this.slides.map((s, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'slide-dot-btn';
      btn.title = `Slide ${s.id}`;
      btn.ariaLabel = `Chuyển đến Slide ${s.id}`;
      btn.addEventListener('click', () => this.goToSlide(idx));
      this.dotsRailEl.appendChild(btn);
      return btn;
    });
  }

  _bindControls() {
    document.getElementById('btn-back-tree').addEventListener('click', () => this.closeToTree());
    document.getElementById('btn-prev-slide').addEventListener('click', () => this.prev());
    document.getElementById('btn-next-slide').addEventListener('click', () => this.next());

    document.getElementById('btn-font-dec').addEventListener('click', () => this._adjustFontScale(-0.08));
    document.getElementById('btn-font-inc').addEventListener('click', () => this._adjustFontScale(0.08));

    document.getElementById('btn-fullscreen').addEventListener('click', () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.().catch(() => {});
      } else {
        document.exitFullscreen?.().catch(() => {});
      }
    });

    document.getElementById('btn-close-modal').addEventListener('click', () => this.closeModal());
    this.modalBackdrop.addEventListener('click', (e) => {
      if (e.target === this.modalBackdrop) this.closeModal();
    });

    window.addEventListener('keydown', (e) => {
      if (!this.isOpen) return;
      if (!this.modalBackdrop.classList.contains('hidden')) {
        if (e.key === 'Escape') this.closeModal();
        return;
      }
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        this.next();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        this.prev();
      } else if (e.key === 'Escape') {
        this.closeToTree();
      }
    });
  }

  _adjustFontScale(delta) {
    this.fontScale = Math.min(1.24, Math.max(0.92, Number((this.fontScale + delta).toFixed(2))));
    document.documentElement.style.setProperty('--font-scale', String(this.fontScale));
    document.getElementById('font-scale-label').textContent = `${Math.round(this.fontScale * 100)}%`;
  }

  openAtBranch(branchIndex) {
    const branch = this.branches[branchIndex];
    this.openAtSlide(branch.slideStart);
  }

  openAtSlide(slideIndex) {
    this.isOpen = true;
    this.stageEl.classList.remove('hidden');
    this.stageEl.setAttribute('aria-hidden', 'false');
    this.goToSlide(slideIndex);
    window.gsap.fromTo(this.stageEl, { opacity: 0 }, { opacity: 1, duration: 0.36, ease: 'power2.out' });
  }

  closeToTree() {
    this.closeModal();
    this.isOpen = false;
    window.gsap.to(this.stageEl, {
      opacity: 0,
      duration: 0.28,
      ease: 'power2.in',
      onComplete: () => {
        this.stageEl.classList.add('hidden');
        this.stageEl.setAttribute('aria-hidden', 'true');
        this.onBackToTree();
      }
    });
  }

  goToSlide(index) {
    this.closeModal();
    const clamped = Math.max(0, Math.min(this.slides.length - 1, index));
    this.currentIndex = clamped;
    const slide = this.slides[clamped];
    const branch = this.branches[slide.branchId];
    if (this.onVisitBranch) this.onVisitBranch(slide.branchId);

    this.stageEl.classList.toggle('theme-dark', slide.theme === 'dark');
    this.stageEl.classList.toggle('theme-light', slide.theme === 'light');

    this.branchBadgeEl.textContent = `NHÁNH ${branch.num} · ${branch.shortTitle.toUpperCase()}`;
    this.counterEl.textContent = `${String(clamped + 1).padStart(2, '0')} / ${this.slides.length}`;

    this.dotBtns.forEach((d, i) => d.classList.toggle('is-active', i === clamped));

    renderSlideContent(slide, this.viewportEl, {
      openModal: (html) => this.openModal(html),
      backToTree: () => this.closeToTree(),
      goToSlide: (idx) => this.goToSlide(idx)
    });
  }

  next() {
    if (this.currentIndex < this.slides.length - 1) {
      this.goToSlide(this.currentIndex + 1);
    }
  }

  prev() {
    if (this.currentIndex > 0) {
      this.goToSlide(this.currentIndex - 1);
    }
  }

  openModal(html) {
    this.modalBody.innerHTML = html;
    this.modalBackdrop.classList.remove('hidden');
    if (window.lucide) window.lucide.createIcons();
    window.gsap.fromTo(
      document.getElementById('modal-card'),
      { opacity: 0, scale: 0.94, y: 12 },
      { opacity: 1, scale: 1, y: 0, duration: 0.26, ease: 'power3.out' }
    );
  }

  closeModal() {
    this.modalBackdrop.classList.add('hidden');
    this.modalBody.innerHTML = '';
  }
}
