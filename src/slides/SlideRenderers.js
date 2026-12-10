/**
 * SlideRenderers: Renders each of the 15 interactive slides and wires
 * 3D tilt cards, timelines, break-even chart sliders, polaroid modals,
 * lightbox zoom, and open-system particle animations.
 */

export function attachTiltCards(root) {
  const cards = root.querySelectorAll('.tilt-card');
  cards.forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 9).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg) translateY(-4px)`;
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });
}

export function renderSlideContent(slide, viewport, ctx) {
  const headerHTML = `
    <header class="slide-header stagger-item">
      <div class="slide-eyebrow">${slide.eyebrow}</div>
      <h1 class="slide-h1">${slide.title}</h1>
    </header>
  `;

  let bodyHTML = '';

  switch (slide.type) {
    case 'timeline': {
      bodyHTML = `
        <div class="slide-content">
          <div class="timeline-track stagger-item">
            ${slide.milestones
              .map(
                (m, i) => `
              <button type="button" class="timeline-node ${i === 0 ? 'is-active' : ''}" data-idx="${i}">
                <span class="timeline-dot"></span>
                <span class="timeline-era">${m.era}</span>
                <span class="timeline-short">${m.short}</span>
              </button>
            `
              )
              .join('')}
          </div>
          <div id="timeline-detail" class="timeline-detail-card stagger-item"></div>
        </div>
      `;
      viewport.innerHTML = headerHTML + bodyHTML;
      const detailBox = viewport.querySelector('#timeline-detail');
      const btns = viewport.querySelectorAll('.timeline-node');
      const updateMilestone = (idx) => {
        const m = slide.milestones[idx];
        btns.forEach((b, i) => b.classList.toggle('is-active', i === idx));
        detailBox.innerHTML = `
          <div style="flex:1;">
            <div class="slide-eyebrow" style="margin-bottom:6px;">${m.era} · ${m.short}</div>
            <h2 class="slide-h2" style="margin-bottom:10px; color: var(--accent-amber);">${m.title}</h2>
            <p class="slide-body-text">${m.detail}</p>
          </div>
          <div class="mono-box" style="max-width:340px; text-align:center;">
            ${m.highlight}
          </div>
        `;
      };
      btns.forEach((btn, i) => btn.addEventListener('click', () => updateMilestone(i)));
      updateMilestone(0);
      break;
    }

    case 'split-lightbox': {
      bodyHTML = `
        <div class="slide-content">
          <div class="split-layout">
            <div class="card-surface stagger-item" style="display:flex; flex-direction:column; gap:20px;">
              <ul class="bullet-list">
                ${slide.bullets
                  .map(
                    (b) => `
                  <li><span class="bullet-dot"></span><span>${b}</span></li>
                `
                  )
                  .join('')}
              </ul>
              <button type="button" id="btn-open-history" class="btn-action-pill">
                <i data-lucide="book-open" class="icon-sm"></i>
                <span>Mở hồ sơ DuPont &amp; General Electric</span>
              </button>
            </div>
            <div id="ww2-lightbox-trigger" class="image-lightbox-trigger stagger-item" role="button" tabindex="0">
              <img src="${slide.image}" alt="${slide.imageCaption}" />
              <div class="image-caption-bar">
                <span>${slide.imageCaption}</span>
                <i data-lucide="zoom-in" class="icon-sm"></i>
              </div>
            </div>
          </div>
        </div>
      `;
      viewport.innerHTML = headerHTML + bodyHTML;
      viewport.querySelector('#btn-open-history').addEventListener('click', () => {
        ctx.openModal(`
          <div class="slide-eyebrow" style="color: var(--accent-amber); margin-bottom:8px;">HỒ SƠ LỊCH SỬ HẬU CHIẾN</div>
          <h2 class="slide-h2" style="margin-bottom:16px;">${slide.popupTitle}</h2>
          <p>${slide.popupText}</p>
        `);
      });
      const trigger = viewport.querySelector('#ww2-lightbox-trigger');
      trigger.addEventListener('click', () => {
        ctx.openModal(`
          <div style="text-align:center;">
            <img src="${slide.image}" alt="${slide.imageCaption}" style="width:100%; max-height:66vh; object-fit:contain; border-radius:14px; margin-bottom:14px;" />
            <p style="color: var(--accent-amber); font-weight:700;">${slide.imageCaption}</p>
          </div>
        `);
      });
      break;
    }

    case 'pillars-3d': {
      bodyHTML = `
        <div class="slide-content">
          <div class="grid-3 stagger-item">
            ${slide.cards
              .map(
                (c, i) => `
              <div class="card-surface tilt-card" style="display:flex; flex-direction:column; justify-content:space-between; gap:14px;">
                <div>
                  <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:12px;">
                    <span class="branch-node-num">${c.num}</span>
                    <i data-lucide="${c.icon}" class="icon-lg" style="color:var(--accent-teal);"></i>
                  </div>
                  <h2 class="slide-h2" style="color:var(--accent-amber); margin-bottom:10px;">${c.title}</h2>
                  <p class="slide-body-text">${c.summary}</p>
                </div>
                <button type="button" class="btn-outline-pill pillar-detail-btn" data-idx="${i}">
                  <span>Xem phân tích</span>
                  <i data-lucide="arrow-up-right" class="icon-sm"></i>
                </button>
              </div>
            `
              )
              .join('')}
          </div>
          <div class="card-surface stagger-item" style="padding:14px 24px; text-align:center; border-color:rgba(217,164,65,0.5);">
            <span class="slide-body-text">${slide.bridgeText}</span>
          </div>
        </div>
      `;
      viewport.innerHTML = headerHTML + bodyHTML;
      attachTiltCards(viewport);
      viewport.querySelectorAll('.pillar-detail-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const c = slide.cards[Number(btn.dataset.idx)];
          ctx.openModal(`
            <div class="slide-eyebrow" style="color:var(--accent-teal); margin-bottom:8px;">TRỤ CỘT ${c.num}</div>
            <h2 class="slide-h2" style="color:var(--accent-amber); margin-bottom:14px;">${c.title}</h2>
            <p style="margin-bottom:14px;">${c.summary}</p>
            <div class="did-you-know">${c.detail}</div>
          `);
        });
      });
      break;
    }

    case 'compare-2': {
      bodyHTML = `
        <div class="slide-content">
          <div class="stagger-item" style="display:inline-flex; align-items:center; gap:12px; padding:10px 22px; border-radius:999px; background:rgba(245,158,11,0.16); border:2px solid #D97706; color:#92400E; font-weight:700; font-size:var(--fs-caption); align-self:flex-start;">
            <i data-lucide="alert-triangle" class="icon-md"></i>
            <span>${slide.warningBadge}</span>
          </div>
          <div class="grid-2 stagger-item">
            <div class="card-surface" style="border-top:5px solid #64748B;">
              <div class="slide-eyebrow" style="color:#475569;">${slide.leftCol.tag}</div>
              <h2 class="slide-h2" style="margin-bottom:6px;">${slide.leftCol.title}</h2>
              <p style="font-size:var(--fs-caption); font-weight:700; color:#0F5E55; margin-bottom:14px;">${slide.leftCol.author}</p>
              <ul class="bullet-list">
                ${slide.leftCol.points.map((p) => `<li><span class="bullet-dot" style="background:#64748B;"></span><span>${p}</span></li>`).join('')}
              </ul>
            </div>
            <div class="card-surface" style="border-top:5px solid #0F5E55; background:linear-gradient(155deg,#FFFFFF,#EAF7F4);">
              <div class="slide-eyebrow" style="color:#0F5E55;">${slide.rightCol.tag}</div>
              <h2 class="slide-h2" style="margin-bottom:6px; color:#0B1D1B;">${slide.rightCol.title}</h2>
              <p style="font-size:var(--fs-caption); font-weight:700; color:#9B6B12; margin-bottom:14px;">${slide.rightCol.author}</p>
              <ul class="bullet-list">
                ${slide.rightCol.points.map((p) => `<li><span class="bullet-dot"></span><span>${p}</span></li>`).join('')}
              </ul>
            </div>
          </div>
        </div>
      `;
      viewport.innerHTML = headerHTML + bodyHTML;
      break;
    }

    case 'math-tools': {
      bodyHTML = `
        <div class="slide-content">
          <div class="tools-layout stagger-item">
            <div class="tool-buttons-col">
              ${slide.tools
                .map(
                  (t, i) => `
                <button type="button" class="tool-btn ${i === 0 ? 'is-active' : ''}" data-idx="${i}">
                  <span>${i + 1}. ${t.name}</span>
                  <i data-lucide="chevron-right" class="icon-md"></i>
                </button>
              `
                )
                .join('')}
            </div>
            <div id="math-tool-panel" class="card-surface" style="display:flex; flex-direction:column; justify-content:center; gap:18px;"></div>
          </div>
        </div>
      `;
      viewport.innerHTML = headerHTML + bodyHTML;
      const btns = viewport.querySelectorAll('.tool-btn');
      const panel = viewport.querySelector('#math-tool-panel');
      const renderTool = (idx) => {
        const t = slide.tools[idx];
        btns.forEach((b, i) => b.classList.toggle('is-active', i === idx));
        panel.innerHTML = `
          <div class="slide-eyebrow" style="color:var(--accent-teal);">${t.en}</div>
          <h2 class="slide-h2" style="color:var(--accent-amber);">${t.name}</h2>
          <p class="slide-body-text">${t.desc}</p>
          <div class="mono-box">${t.formula}</div>
          <div class="did-you-know" style="margin-top:0;">
            <strong>Ví dụ:</strong> ${t.example}
          </div>
        `;
      };
      btns.forEach((b) => b.addEventListener('click', () => renderTool(Number(b.dataset.idx))));
      renderTool(0);
      break;
    }

    case 'polaroid-cases': {
      bodyHTML = `
        <div class="slide-content">
          <p class="slide-body-text stagger-item" style="color:var(--accent-teal); font-weight:600;">${slide.subtitle}</p>
          <div class="polaroid-wire-stage stagger-item">
            <svg class="polaroid-wire" viewBox="0 0 1000 48" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0,10 Q250,42 500,22 Q750,6 1000,26" fill="none" stroke="#D9A441" stroke-width="2.5" stroke-opacity="0.7"/>
              <circle cx="170" cy="24" r="6" fill="#FDE68A"/>
              <circle cx="500" cy="22" r="6" fill="#FDE68A"/>
              <circle cx="830" cy="19" r="6" fill="#FDE68A"/>
            </svg>
            <div class="polaroid-grid">
              ${slide.cases
                .map(
                  (c, i) => `
                <button type="button" class="polaroid-card" data-case-idx="${i}">
                  <img src="${c.image}" alt="${c.title}" />
                  <div class="polaroid-title">${c.title}</div>
                  <div class="polaroid-sub">${c.caption}</div>
                </button>
              `
                )
                .join('')}
            </div>
          </div>
        </div>
      `;
      viewport.innerHTML = headerHTML + bodyHTML;

      const openCaseModal = (idx) => {
        const total = slide.cases.length;
        const c = slide.cases[idx];
        ctx.openModal(`
          <div class="modal-polaroid-grid">
            <div class="modal-polaroid-frame">
              <img src="${c.image}" alt="${c.title}" />
              <div style="font-family:var(--font-display); font-weight:700; font-size:24px;">${c.title}</div>
            </div>
            <div>
              <div class="slide-eyebrow" style="color:var(--accent-amber); margin-bottom:6px;">${c.region}</div>
              <h2 class="slide-h2" style="margin-bottom:12px;">${c.title}</h2>
              <p>${c.summary}</p>
              <div class="modal-tags">
                ${c.tags.map((tag) => `<span class="modal-tag">${tag}</span>`).join('')}
              </div>
              <div class="did-you-know">
                <strong>Bạn có biết?</strong> ${c.didYouKnow}
              </div>
              <div style="display:flex; align-items:center; gap:14px; margin-top:18px;">
                <button type="button" id="modal-case-prev" class="btn-nav-circle" style="width:44px; height:44px;">
                  <i data-lucide="chevron-left" class="icon-md"></i>
                </button>
                <span style="font-family:var(--font-mono); font-weight:700; font-size:20px;">0${idx + 1} / 0${total}</span>
                <button type="button" id="modal-case-next" class="btn-nav-circle" style="width:44px; height:44px;">
                  <i data-lucide="chevron-right" class="icon-md"></i>
                </button>
              </div>
            </div>
          </div>
        `);
        document.getElementById('modal-case-prev')?.addEventListener('click', () => openCaseModal((idx - 1 + total) % total));
        document.getElementById('modal-case-next')?.addEventListener('click', () => openCaseModal((idx + 1) % total));
      };

      viewport.querySelectorAll('.polaroid-card').forEach((card) => {
        card.addEventListener('click', () => openCaseModal(Number(card.dataset.caseIdx)));
      });
      break;
    }

    case 'ops-scope': {
      bodyHTML = `
        <div class="slide-content">
          <div class="split-layout">
            <div class="card-surface stagger-item">
              <h2 class="slide-h2" style="color:#0F5E55; margin-bottom:18px;">Từ phân xưởng ra toàn tổ chức</h2>
              <ul class="bullet-list">
                ${slide.bullets.map((b) => `<li><span class="bullet-dot"></span><span>${b}</span></li>`).join('')}
              </ul>
            </div>
            <div class="card-surface stagger-item" style="background:linear-gradient(155deg,#122B28,#0B1D1B); color:#F8F6F0; text-align:center;">
              <div class="slide-eyebrow" style="color:var(--accent-amber); margin-bottom:14px;">VÙNG LÕI VẬN HÀNH</div>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:12px; margin-bottom:22px;">
                ${slide.coreDomains
                  .map(
                    (d) => `
                  <span style="padding:10px 22px; border-radius:999px; background:var(--accent-amber); color:#0B1D1B; font-weight:700; font-size:var(--fs-body);">${d}</span>
                `
                  )
                  .join('')}
              </div>
              <div style="font-size:28px; color:var(--accent-teal); margin-bottom:14px;">↓ Mở rộng sang ↓</div>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:12px;">
                ${slide.expandedDomains
                  .map(
                    (d) => `
                  <span style="padding:10px 20px; border-radius:999px; border:2px solid var(--accent-teal); color:var(--accent-teal); font-weight:700; font-size:max(20px, calc(21px * var(--font-scale)));">${d}</span>
                `
                  )
                  .join('')}
              </div>
            </div>
          </div>
        </div>
      `;
      viewport.innerHTML = headerHTML + bodyHTML;
      break;
    }

    case 'ops-wheel-breakeven': {
      bodyHTML = `
        <div class="slide-content">
          <div class="ops-layout stagger-item">
            <div class="wheel-panel">
              ${slide.techniques
                .map(
                  (t, i) => `
                <button type="button" class="wheel-ring-btn ${i === 0 ? 'is-active' : ''}" data-idx="${i}">
                  <span class="wheel-num">${t.num}</span>
                  <span>${t.name}</span>
                </button>
              `
                )
                .join('')}
            </div>
            <div id="ops-detail-panel" class="card-surface" style="display:flex; flex-direction:column; gap:12px;"></div>
          </div>
        </div>
      `;
      viewport.innerHTML = headerHTML + bodyHTML;

      const btns = viewport.querySelectorAll('.wheel-ring-btn');
      const panel = viewport.querySelector('#ops-detail-panel');

      const renderBreakEvenSVG = (F, P) => {
        const V = 40; // Variable cost 40k/unit
        const maxQ = 20000;
        const qStar = Math.round((F * 1000) / (P - V)); // units
        const revAtStar = Math.round((qStar * P) / 1000); // million VND

        const mapX = (q) => 70 + (q / maxQ) * 480;
        const maxMoney = 2000;
        const mapY = (m) => 220 - Math.min(m, maxMoney) / maxMoney * 185;

        const yF = mapY(F);
        const yCostEnd = mapY(F + (maxQ * V) / 1000);
        const yRevEnd = mapY((maxQ * P) / 1000);
        const bx = mapX(Math.min(qStar, maxQ));
        const by = mapY(revAtStar);

        return {
          qStar,
          revAtStar,
          svg: `
            <svg viewBox="0 0 580 260" style="width:100%; height:clamp(140px, 20vh, 215px); background:rgba(7,19,18,0.72); border-radius:14px; border:1px solid rgba(45,212,191,0.3);">
              <line x1="70" y1="220" x2="555" y2="220" stroke="#F8F6F0" stroke-opacity="0.45" stroke-width="2"/>
              <line x1="70" y1="25" x2="70" y2="220" stroke="#F8F6F0" stroke-opacity="0.45" stroke-width="2"/>
              <!-- Fixed Cost Line -->
              <line x1="70" y1="${yF}" x2="550" y2="${yF}" stroke="#94A3B8" stroke-dasharray="6 5" stroke-width="2"/>
              <!-- Total Cost Line -->
              <line x1="70" y1="${yF}" x2="550" y2="${yCostEnd}" stroke="#F59E0B" stroke-width="3.5"/>
              <!-- Revenue Line -->
              <line x1="70" y1="220" x2="550" y2="${yRevEnd}" stroke="#2DD4BF" stroke-width="3.5"/>
              <!-- Break-even Marker -->
              ${
                qStar <= maxQ
                  ? `
                <line x1="${bx}" y1="${by}" x2="${bx}" y2="220" stroke="#D9A441" stroke-dasharray="4 4" stroke-width="2"/>
                <circle cx="${bx}" cy="${by}" r="9" fill="#D9A441" stroke="#0B1D1B" stroke-width="3"/>
                <text x="${Math.min(bx + 12, 410)}" y="${Math.max(by - 12, 34)}" fill="#D9A441" font-family="monospace" font-size="18" font-weight="bold">Q* = ${qStar.toLocaleString('vi-VN')} sp</text>
              `
                  : ''
              }
              <text x="82" y="42" fill="#2DD4BF" font-family="sans-serif" font-size="18" font-weight="bold">Doanh thu</text>
              <text x="82" y="${Math.max(yF - 8, 66)}" fill="#F59E0B" font-family="sans-serif" font-size="18" font-weight="bold">Tổng chi phí (F=${F}tr)</text>
              <text x="548" y="246" text-anchor="end" fill="#F8F6F0" font-family="sans-serif" font-size="18">Sản lượng (Q)</text>
            </svg>
          `
        };
      };

      const renderTech = (idx) => {
        const tech = slide.techniques[idx];
        btns.forEach((b, i) => b.classList.toggle('is-active', i === idx));

        if (tech.interactive) {
          let F = 400; // triệu
          let P = 90; // nghìn/sp (V = 40)
          const updateChart = () => {
            const res = renderBreakEvenSVG(F, P);
            panel.querySelector('#be-chart-slot').innerHTML = res.svg;
            panel.querySelector('#be-qstar-readout').textContent = `Điểm hòa vốn Q* = ${res.qStar.toLocaleString('vi-VN')} sản phẩm (Doanh thu ${res.revAtStar.toLocaleString('vi-VN')} triệu)`;
            panel.querySelector('#val-f').textContent = `${F} triệu`;
            panel.querySelector('#val-p').textContent = `${P} nghìn`;
          };

          panel.style.padding = '14px 20px';
          panel.style.gap = '8px';
          panel.innerHTML = `
            <h2 class="slide-h2" style="color:var(--accent-amber);">${tech.name}</h2>
            <div id="be-chart-slot"></div>
            <div id="be-qstar-readout" class="mono-box" style="padding:8px 14px; text-align:center;"></div>
            <div class="breakeven-sliders">
              <div class="slider-box">
                <label for="slider-f"><span>Định phí (F)</span><span id="val-f" style="color:var(--accent-amber);">400 triệu</span></label>
                <input id="slider-f" type="range" min="200" max="800" step="50" value="400" />
              </div>
              <div class="slider-box">
                <label for="slider-p"><span>Giá bán (P) · V=40k</span><span id="val-p" style="color:var(--accent-teal);">90 nghìn</span></label>
                <input id="slider-p" type="range" min="65" max="150" step="5" value="90" />
              </div>
            </div>
          `;
          panel.querySelector('#slider-f').addEventListener('input', (e) => {
            F = Number(e.target.value);
            updateChart();
          });
          panel.querySelector('#slider-p').addEventListener('input', (e) => {
            P = Number(e.target.value);
            updateChart();
          });
          updateChart();
        } else {
          panel.innerHTML = `
            <div class="slide-eyebrow" style="color:var(--accent-teal);">KỸ THUẬT ${tech.num}</div>
            <h2 class="slide-h2" style="color:var(--accent-amber);">${tech.name}</h2>
            <p class="slide-body-text">${tech.desc}</p>
            <div class="mono-box">${tech.formula}</div>
            <div class="did-you-know" style="margin-top:0;">
              <strong>Ứng dụng thực tế:</strong> ${tech.example}
            </div>
          `;
        }
      };

      btns.forEach((b) => b.addEventListener('click', () => renderTech(Number(b.dataset.idx))));
      renderTech(0);
      break;
    }

    case 'enterprise-3d': {
      bodyHTML = `
        <div class="slide-content">
          <div class="grid-3 stagger-item">
            ${slide.cards
              .map(
                (c, i) => `
              <div class="card-surface tilt-card" style="display:flex; flex-direction:column; justify-content:space-between; gap:14px;">
                <div>
                  <div class="slide-eyebrow" style="color:#0F5E55; margin-bottom:8px;">${c.badge}</div>
                  <h2 class="slide-h2" style="color:#141E1C; margin-bottom:10px;">${c.company}</h2>
                  <p class="slide-body-text">${c.summary}</p>
                </div>
                <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; border-top:1px solid rgba(20,30,28,0.12); padding-top:14px;">
                  <span style="font-family:var(--font-mono); font-weight:700; font-size:var(--fs-caption); color:#9B6B12;">${c.metric}</span>
                  <button type="button" class="btn-outline-pill ent-detail-btn" data-idx="${i}">Chi tiết</button>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      `;
      viewport.innerHTML = headerHTML + bodyHTML;
      attachTiltCards(viewport);
      viewport.querySelectorAll('.ent-detail-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const c = slide.cards[Number(btn.dataset.idx)];
          ctx.openModal(`
            <div class="slide-eyebrow" style="color:var(--accent-teal); margin-bottom:8px;">${c.badge}</div>
            <h2 class="slide-h2" style="color:var(--accent-amber); margin-bottom:14px;">${c.company}</h2>
            <p style="margin-bottom:14px;">${c.summary}</p>
            <div class="did-you-know">${c.detail}</div>
          `);
        });
      });
      break;
    }

    case 'system-flow': {
      bodyHTML = `
        <div class="slide-content">
          <div class="system-flow-wrap stagger-item">
            <canvas id="system-flow-canvas" width="1100" height="210" style="width:100%; height:195px; display:block;"></canvas>
          </div>
          <div class="grid-2 stagger-item">
            <div class="card-surface">
              <h2 class="slide-h2" style="color:var(--accent-amber); margin-bottom:8px;">${slide.synergy.title}</h2>
              <p class="slide-body-text" style="margin-bottom:8px;">${slide.synergy.desc}</p>
              <p style="font-size:var(--fs-caption); color:var(--accent-teal); font-weight:700;">${slide.synergy.example}</p>
            </div>
            <div class="card-surface">
              <h2 class="slide-h2" style="color:#F59E0B; margin-bottom:8px;">${slide.entropy.title}</h2>
              <p class="slide-body-text">${slide.entropy.desc}</p>
            </div>
          </div>
        </div>
      `;
      viewport.innerHTML = headerHTML + bodyHTML;

      const canvas = viewport.querySelector('#system-flow-canvas');
      const c2d = canvas.getContext('2d');
      const nodes = [
        { x: 145, y: 85, w: 220, h: 86, title: 'ĐẦU VÀO', sub: 'Nhân lực · Vốn · CN', color: '#2DD4BF' },
        { x: 550, y: 85, w: 230, h: 86, title: 'CHUYỂN HÓA', sub: 'Quản trị & Vận hành', color: '#D9A441' },
        { x: 955, y: 85, w: 220, h: 86, title: 'ĐẦU RA', sub: 'Sản phẩm · Dịch vụ', color: '#34D399' }
      ];
      let t = 0;
      const drawFlow = () => {
        if (!document.body.contains(canvas)) return;
        t += 0.015;
        c2d.clearRect(0, 0, canvas.width, canvas.height);

        // Forward arrows
        c2d.strokeStyle = 'rgba(45, 212, 191, 0.55)';
        c2d.lineWidth = 4;
        c2d.beginPath();
        c2d.moveTo(255, 85);
        c2d.lineTo(435, 85);
        c2d.moveTo(665, 85);
        c2d.lineTo(845, 85);
        c2d.stroke();

        // Feedback loop arc
        c2d.strokeStyle = 'rgba(217, 164, 65, 0.65)';
        c2d.setLineDash([8, 6]);
        c2d.beginPath();
        c2d.moveTo(955, 128);
        c2d.quadraticCurveTo(550, 215, 145, 128);
        c2d.stroke();
        c2d.setLineDash([]);

        // Feedback label
        c2d.fillStyle = '#D9A441';
        c2d.font = 'bold 19px "Be Vietnam Pro", sans-serif';
        c2d.textAlign = 'center';
        c2d.fillText('↺ PHẢN HỒI MÔI TRƯỜNG', 550, 192);

        // Moving particles on forward + feedback paths
        for (let p = 0; p < 6; p++) {
          const prog = (t + p / 6) % 1;
          const px = 255 + prog * 590;
          c2d.fillStyle = '#2DD4BF';
          c2d.beginPath();
          c2d.arc(px, 85, 6, 0, Math.PI * 2);
          c2d.fill();

          const fp = (t * 0.8 + p / 6) % 1;
          const u = 1 - fp;
          const fx = u * u * 955 + 2 * u * fp * 550 + fp * fp * 145;
          const fy = u * u * 128 + 2 * u * fp * 215 + fp * fp * 128;
          c2d.fillStyle = '#D9A441';
          c2d.beginPath();
          c2d.arc(fx, fy, 5.5, 0, Math.PI * 2);
          c2d.fill();
        }

        // Draw boxes
        nodes.forEach((n) => {
          c2d.fillStyle = '#0B1D1B';
          c2d.strokeStyle = n.color;
          c2d.lineWidth = 3;
          c2d.beginPath();
          c2d.roundRect(n.x - n.w / 2, n.y - n.h / 2, n.w, n.h, 16);
          c2d.fill();
          c2d.stroke();

          c2d.fillStyle = n.color;
          c2d.font = 'bold 22px "Be Vietnam Pro", sans-serif';
          c2d.textAlign = 'center';
          c2d.fillText(n.title, n.x, n.y - 6);

          c2d.fillStyle = '#F8F6F0';
          c2d.font = '600 18px "Be Vietnam Pro", sans-serif';
          c2d.fillText(n.sub, n.x, n.y + 24);
        });

        requestAnimationFrame(drawFlow);
      };
      drawFlow();
      break;
    }

    case 'modern-40': {
      bodyHTML = `
        <div class="slide-content">
          <div class="grid-4 stagger-item">
            ${slide.cards
              .map(
                (c, i) => `
              <div class="card-surface tilt-card" style="display:flex; flex-direction:column; justify-content:space-between; gap:10px;">
                <div style="display:flex; align-items:center; justify-content:space-between;">
                  <div style="display:flex; align-items:center; gap:12px;">
                    <i data-lucide="${c.icon}" class="icon-lg" style="color:#0F5E55;"></i>
                    <h2 class="slide-h2">${c.title}</h2>
                  </div>
                  <span style="font-family:var(--font-mono); font-weight:700; font-size:var(--fs-caption); padding:6px 14px; border-radius:999px; background:#0B1D1B; color:#D9A441;">${c.stat}</span>
                </div>
                <p class="slide-body-text">${c.summary}</p>
                <button type="button" class="btn-outline-pill modern-btn" data-idx="${i}" style="align-self:flex-start;">
                  <span>Xem sâu hơn</span>
                </button>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      `;
      viewport.innerHTML = headerHTML + bodyHTML;
      attachTiltCards(viewport);
      viewport.querySelectorAll('.modern-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const c = slide.cards[Number(btn.dataset.idx)];
          ctx.openModal(`
            <div class="slide-eyebrow" style="color:var(--accent-teal); margin-bottom:8px;">ĐỊNH LƯỢNG 4.0 · ${c.stat}</div>
            <h2 class="slide-h2" style="color:var(--accent-amber); margin-bottom:14px;">${c.title}</h2>
            <p style="margin-bottom:14px;">${c.summary}</p>
            <div class="did-you-know">${c.detail}</div>
          `);
        });
      });
      break;
    }

    case 'contingency': {
      bodyHTML = `
        <div class="slide-content">
          <p class="slide-body-text stagger-item">${slide.thesis}</p>
          <div class="var-pills stagger-item">
            ${slide.variables
              .map(
                (v, i) => `
              <button type="button" class="var-pill-btn ${i === 0 ? 'is-active' : ''}" data-idx="${i}">${v.name}</button>
            `
              )
              .join('')}
          </div>
          <div class="grid-2 stagger-item">
            <div id="contingency-var-box" class="card-surface" style="display:flex; flex-direction:column; justify-content:center;"></div>
            <div class="card-surface" style="border-color:rgba(217,164,65,0.65); background:linear-gradient(145deg,rgba(217,164,65,0.14),rgba(18,43,40,0.9));">
              <div class="slide-eyebrow" style="color:var(--accent-amber); margin-bottom:6px;">CASE STUDY ĐIỂN HÌNH</div>
              <h2 class="slide-h2" style="margin-bottom:8px;">${slide.caseStudy.company}</h2>
              <p style="font-size:max(20px, calc(21px * var(--font-scale))); color:#FBBF24; font-weight:700; margin-bottom:8px;">${slide.caseStudy.shock}</p>
              <p style="font-size:max(20px, calc(21px * var(--font-scale))); margin-bottom:12px;">${slide.caseStudy.action}</p>
              <button type="button" id="btn-cisco-modal" class="btn-action-pill">Bài học rút ra</button>
            </div>
          </div>
        </div>
      `;
      viewport.innerHTML = headerHTML + bodyHTML;
      const pills = viewport.querySelectorAll('.var-pill-btn');
      const box = viewport.querySelector('#contingency-var-box');
      const selectVar = (idx) => {
        const v = slide.variables[idx];
        pills.forEach((p, i) => p.classList.toggle('is-active', i === idx));
        box.innerHTML = `
          <div class="slide-eyebrow" style="color:var(--accent-teal); margin-bottom:8px;">BIẾN SỐ TÌNH HUỐNG 0${idx + 1}</div>
          <h2 class="slide-h2" style="color:var(--accent-amber); margin-bottom:10px;">${v.name}</h2>
          <p class="slide-body-text">${v.desc}</p>
        `;
      };
      pills.forEach((p) => p.addEventListener('click', () => selectVar(Number(p.dataset.idx))));
      selectVar(0);
      viewport.querySelector('#btn-cisco-modal').addEventListener('click', () => {
        ctx.openModal(`
          <div class="slide-eyebrow" style="color:var(--accent-amber); margin-bottom:8px;">CASE STUDY · 2001</div>
          <h2 class="slide-h2" style="margin-bottom:14px;">${slide.caseStudy.company}</h2>
          <p style="margin-bottom:12px;"><strong>Biến cố:</strong> ${slide.caseStudy.shock}</p>
          <p style="margin-bottom:14px;"><strong>Ứng biến:</strong> ${slide.caseStudy.action}</p>
          <div class="did-you-know"><strong>Kết luận:</strong> ${slide.caseStudy.lesson}</div>
        `);
      });
      break;
    }

    case 'contributions': {
      bodyHTML = `
        <div class="slide-content">
          <div style="display:flex; flex-direction:column; gap:14px;" class="stagger-item">
            ${slide.items
              .map(
                (item) => `
              <div class="card-surface" style="display:flex; align-items:center; gap:22px; padding:18px 24px;">
                <span class="branch-node-num" style="min-width:60px; height:60px; font-size:24px; background:#0B1D1B; color:#D9A441;">${item.num}</span>
                <div>
                  <h2 class="slide-h2" style="color:#0F5E55; margin-bottom:4px;">${item.title}</h2>
                  <p class="slide-body-text">${item.desc}</p>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      `;
      viewport.innerHTML = headerHTML + bodyHTML;
      break;
    }

    case 'limitations': {
      bodyHTML = `
        <div class="slide-content">
          <div class="grid-3 stagger-item">
            ${slide.items
              .map(
                (item, i) => `
              <div class="card-surface tilt-card" style="border-top:5px solid #F59E0B; display:flex; flex-direction:column; justify-content:space-between; gap:14px;">
                <div>
                  <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:12px;">
                    <span class="branch-node-num" style="border-color:#F59E0B; color:#F59E0B;">${item.num}</span>
                    <i data-lucide="alert-octagon" class="icon-lg" style="color:#F59E0B;"></i>
                  </div>
                  <h2 class="slide-h2" style="color:#FBBF24; margin-bottom:10px;">${item.title}</h2>
                  <p class="slide-body-text">${item.summary}</p>
                </div>
                <button type="button" class="btn-outline-pill lim-btn" data-idx="${i}" style="border-color:#F59E0B; color:#FBBF24;">
                  <span>Ví dụ cảnh báo</span>
                </button>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      `;
      viewport.innerHTML = headerHTML + bodyHTML;
      attachTiltCards(viewport);
      viewport.querySelectorAll('.lim-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = slide.items[Number(btn.dataset.idx)];
          ctx.openModal(`
            <div class="slide-eyebrow" style="color:#F59E0B; margin-bottom:8px;">HẠN CHẾ ${item.num}</div>
            <h2 class="slide-h2" style="color:#FBBF24; margin-bottom:14px;">${item.title}</h2>
            <p style="margin-bottom:14px;">${item.summary}</p>
            <div class="did-you-know">${item.detail}</div>
          `);
        });
      });
      break;
    }

    case 'finale': {
      bodyHTML = `
        <div class="slide-content" style="align-items:center; text-align:center; gap:26px;">
          <blockquote class="finale-quote stagger-item">${slide.quote}</blockquote>
          <div class="synthesis-chain stagger-item">
            ${slide.chain
              .map(
                (c, i) => `
              ${i > 0 ? '<span style="font-size:28px; color:var(--accent-amber); font-weight:700;">+</span>' : ''}
              <div class="synth-chip">
                <span style="color:var(--accent-amber);">${c.label}</span>
                <span style="color:var(--text-ivory-muted); font-weight:500;"> (${c.sub})</span>
              </div>
            `
              )
              .join('')}
          </div>
          <div class="stagger-item" style="display:flex; gap:18px; flex-wrap:wrap; justify-content:center;">
            <button type="button" id="btn-finale-tree" class="btn-cta-hero">
              <i data-lucide="git-branch" class="icon-md"></i>
              <span>Trở về Cây Tri Thức 3D</span>
            </button>
            <button type="button" id="btn-finale-restart" class="btn-outline-pill" style="padding:14px 28px; font-size:max(20px, calc(22px * var(--font-scale)));">
              <i data-lucide="rotate-ccw" class="icon-md"></i>
              <span>Xem lại từ đầu</span>
            </button>
          </div>
        </div>
      `;
      viewport.innerHTML = headerHTML + bodyHTML;
      viewport.querySelector('#btn-finale-tree').addEventListener('click', () => ctx.backToTree());
      viewport.querySelector('#btn-finale-restart').addEventListener('click', () => ctx.goToSlide(0));
      break;
    }
  }

  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Rhythmic GSAP entrance animation
  const staggerItems = viewport.querySelectorAll('.stagger-item');
  if (window.gsap && staggerItems.length) {
    window.gsap.fromTo(
      staggerItems,
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.48, stagger: 0.08, ease: 'power3.out' }
    );
  }
}
