/**
 * SlideRenderers: Renders each of the 15 interactive slides with Slate-Vermilion-Paper aesthetic,
 * 3D tilt cards, timelines, 3-slider Break-even interactive chart, Sylva case cards,
 * animated count-up stats, and Open System particle flow.
 */

export function attachTiltCards(root) {
  const cards = root.querySelectorAll('.tilt-card');
  cards.forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-4px)`;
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
            <h2 class="slide-h2" style="margin-bottom:10px; color: var(--accent-orange);">${m.title}</h2>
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
            <div class="card-surface stagger-item" style="display:flex; flex-direction:column; gap:18px;">
              <ul class="bullet-list">
                ${slide.bullets.map((b) => `<li><span class="bullet-dot"></span><span>${b}</span></li>`).join('')}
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
          <div class="slide-eyebrow" style="color: var(--accent-orange); margin-bottom:8px;">HỒ SƠ LỊCH SỬ HẬU CHIẾN</div>
          <h2 class="slide-h2" style="margin-bottom:16px;">${slide.popupTitle}</h2>
          <p>${slide.popupText}</p>
        `);
      });
      viewport.querySelector('#ww2-lightbox-trigger').addEventListener('click', () => {
        ctx.openModal(`
          <div style="text-align:center;">
            <img src="${slide.image}" alt="${slide.imageCaption}" style="width:100%; max-height:66vh; object-fit:contain; border-radius:14px; margin-bottom:14px;" />
            <p style="color: var(--accent-orange); font-weight:700;">${slide.imageCaption}</p>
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
                    <span style="font-family:var(--font-mono); font-weight:700; font-size:20px; padding:6px 14px; border-radius:12px; background:rgba(224,79,38,0.18); color:var(--accent-orange);">${c.num}</span>
                    <i data-lucide="${c.icon}" class="icon-lg" style="color:var(--accent-vermilion);"></i>
                  </div>
                  <h2 class="slide-h2" style="color:#FFFFFF; margin-bottom:10px;">${c.title}</h2>
                  <p class="slide-body-text" style="color:var(--text-slate-light);">${c.summary}</p>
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
          <div class="card-surface stagger-item" style="padding:14px 24px; text-align:center; border-color:rgba(224,79,38,0.65); background:rgba(224,79,38,0.14);">
            <span class="slide-body-text" style="color:#FFFFFF;">${slide.bridgeText}</span>
          </div>
        </div>
      `;
      viewport.innerHTML = headerHTML + bodyHTML;
      attachTiltCards(viewport);
      viewport.querySelectorAll('.pillar-detail-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const c = slide.cards[Number(btn.dataset.idx)];
          ctx.openModal(`
            <div class="slide-eyebrow" style="color:var(--accent-orange); margin-bottom:8px;">TRỤ CỘT ${c.num}</div>
            <h2 class="slide-h2" style="margin-bottom:14px;">${c.title}</h2>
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
          <div class="stagger-item" style="display:inline-flex; align-items:center; gap:12px; padding:10px 22px; border-radius:999px; background:rgba(224,79,38,0.12); border:2px solid var(--accent-vermilion); color:#B32E17; font-weight:700; font-size:var(--fs-caption); align-self:flex-start;">
            <i data-lucide="alert-triangle" class="icon-md"></i>
            <span>${slide.warningBadge}</span>
          </div>
          <div class="grid-2 stagger-item">
            <div class="card-surface" style="border-top:5px solid #64748B;">
              <div class="slide-eyebrow" style="color:#475569;">${slide.leftCol.tag}</div>
              <h2 class="slide-h2" style="margin-bottom:6px;">${slide.leftCol.title}</h2>
              <p style="font-size:var(--fs-caption); font-weight:700; color:#475569; margin-bottom:14px;">${slide.leftCol.author}</p>
              <ul class="bullet-list">
                ${slide.leftCol.points.map((p) => `<li><span class="bullet-dot" style="background:#64748B;"></span><span>${p}</span></li>`).join('')}
              </ul>
            </div>
            <div class="card-surface" style="border-top:5px solid var(--accent-vermilion); background:#161B20; color:#F5F6F7;">
              <div class="slide-eyebrow" style="color:var(--accent-orange);">${slide.rightCol.tag}</div>
              <h2 class="slide-h2" style="margin-bottom:6px; color:#FFFFFF;">${slide.rightCol.title}</h2>
              <p style="font-size:var(--fs-caption); font-weight:700; color:var(--accent-orange); margin-bottom:14px;">${slide.rightCol.author}</p>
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
            <div id="math-tool-panel" class="card-surface" style="display:flex; flex-direction:column; justify-content:center; gap:16px;"></div>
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
          <div class="slide-eyebrow" style="color:var(--accent-orange);">${t.en}</div>
          <h2 class="slide-h2" style="color:#FFFFFF;">${t.name}</h2>
          <p class="slide-body-text" style="color:var(--text-slate-light);">${t.desc}</p>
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

    case 'sylva-cases': {
      bodyHTML = `
        <div class="slide-content">
          <p class="slide-body-text stagger-item" style="color:var(--accent-orange); font-weight:600;">${slide.subtitle}</p>
          <div class="case-grid-3 stagger-item">
            ${slide.cases
              .map(
                (c, i) => `
              <button type="button" class="case-white-card tilt-card" data-case-idx="${i}">
                <div style="display:flex; align-items:center; justify-content:space-between; width:100%;">
                  <span style="font-family:var(--font-mono); font-size:18px; font-weight:700; color:var(--accent-vermilion);">CASE 0${i + 1}</span>
                  <span class="sylva-card-arrow"><i data-lucide="arrow-up-right" class="icon-sm"></i></span>
                </div>
                <img src="${c.image}" alt="${c.title}" />
                <h2 class="slide-h2" style="color:#14181D;">${c.title}</h2>
                <p style="font-size:20px; color:#3A434D; font-weight:500;">${c.caption}</p>
              </button>
            `
              )
              .join('')}
          </div>
        </div>
      `;
      viewport.innerHTML = headerHTML + bodyHTML;
      attachTiltCards(viewport);

      const openCaseModal = (idx) => {
        const total = slide.cases.length;
        const c = slide.cases[idx];
        ctx.openModal(`
          <div class="modal-case-grid">
            <div class="modal-case-img-frame">
              <img src="${c.image}" alt="${c.title}" />
              <div style="font-weight:700; font-size:22px;">${c.title}</div>
            </div>
            <div>
              <div class="slide-eyebrow" style="color:var(--accent-orange); margin-bottom:6px;">${c.region}</div>
              <h2 class="slide-h2" style="margin-bottom:12px;">${c.title}</h2>
              <p>${c.summary}</p>
              <div class="modal-tags">
                ${c.tags.map((tag) => `<span class="modal-tag">${tag}</span>`).join('')}
              </div>
              <div class="did-you-know">
                <strong>Điểm nhấn:</strong> ${c.didYouKnow}
              </div>
              <div style="display:flex; align-items:center; gap:14px; margin-top:18px;">
                <button type="button" id="modal-case-prev" class="btn-nav-circle">
                  <i data-lucide="chevron-left" class="icon-md"></i>
                </button>
                <span style="font-family:var(--font-mono); font-weight:700; font-size:20px;">0${idx + 1} / 0${total}</span>
                <button type="button" id="modal-case-next" class="btn-nav-circle">
                  <i data-lucide="chevron-right" class="icon-md"></i>
                </button>
              </div>
            </div>
          </div>
        `);
        document.getElementById('modal-case-prev')?.addEventListener('click', () => openCaseModal((idx - 1 + total) % total));
        document.getElementById('modal-case-next')?.addEventListener('click', () => openCaseModal((idx + 1) % total));
      };

      viewport.querySelectorAll('.case-white-card').forEach((card) => {
        card.addEventListener('click', () => openCaseModal(Number(card.dataset.caseIdx)));
      });
      break;
    }

    case 'ops-scope': {
      bodyHTML = `
        <div class="slide-content">
          <div class="split-layout">
            <div class="card-surface stagger-item">
              <h2 class="slide-h2" style="color:var(--accent-vermilion); margin-bottom:18px;">Từ phân xưởng ra toàn tổ chức</h2>
              <ul class="bullet-list">
                ${slide.bullets.map((b) => `<li><span class="bullet-dot"></span><span>${b}</span></li>`).join('')}
              </ul>
            </div>
            <div class="card-surface stagger-item" style="background:#161B20; color:#F5F6F7; text-align:center;">
              <div class="slide-eyebrow" style="color:var(--accent-orange); margin-bottom:14px;">VÙNG LÕI VẬN HÀNH</div>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:12px; margin-bottom:22px;">
                ${slide.coreDomains
                  .map(
                    (d) => `
                  <span style="padding:10px 22px; border-radius:999px; background:var(--accent-vermilion); color:#FFFFFF; font-weight:700; font-size:var(--fs-body);">${d}</span>
                `
                  )
                  .join('')}
              </div>
              <div style="font-size:28px; color:var(--accent-orange); margin-bottom:14px;">↓ Mở rộng sang ↓</div>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:12px;">
                ${slide.expandedDomains
                  .map(
                    (d) => `
                  <span style="padding:10px 20px; border-radius:999px; border:2px solid var(--accent-orange); color:#F5F6F7; font-weight:600; font-size:max(20px, calc(21px * var(--font-scale)));">${d}</span>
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
            <div id="ops-detail-panel" class="card-surface" style="display:flex; flex-direction:column; gap:10px;"></div>
          </div>
        </div>
      `;
      viewport.innerHTML = headerHTML + bodyHTML;

      const btns = viewport.querySelectorAll('.wheel-ring-btn');
      const panel = viewport.querySelector('#ops-detail-panel');

      const renderBreakEvenSVG = (F, P, V) => {
        const margin = Math.max(10, P - V);
        const maxQ = 22000;
        const qStar = Math.round((F * 1000) / margin);
        const revAtStar = Math.round((qStar * P) / 1000);

        const mapX = (q) => 70 + (q / maxQ) * 480;
        const maxMoney = 2400;
        const mapY = (m) => 220 - (Math.min(m, maxMoney) / maxMoney) * 185;

        const yF = mapY(F);
        const yCostEnd = mapY(F + (maxQ * V) / 1000);
        const yRevEnd = mapY((maxQ * P) / 1000);
        const bx = mapX(Math.min(qStar, maxQ));
        const by = mapY(revAtStar);

        return {
          qStar,
          revAtStar,
          svg: `
            <svg viewBox="0 0 580 260" style="width:100%; height:clamp(145px, 21vh, 215px); background:#161B20; border-radius:16px; border:1px solid rgba(224,79,38,0.4);">
              <line x1="70" y1="220" x2="555" y2="220" stroke="#F5F6F7" stroke-opacity="0.4" stroke-width="2"/>
              <line x1="70" y1="25" x2="70" y2="220" stroke="#F5F6F7" stroke-opacity="0.4" stroke-width="2"/>
              <line x1="70" y1="${yF}" x2="550" y2="${yF}" stroke="#94A3B8" stroke-dasharray="6 5" stroke-width="2"/>
              <line x1="70" y1="${yF}" x2="550" y2="${yCostEnd}" stroke="#F5F6F7" stroke-width="3.5"/>
              <line x1="70" y1="220" x2="550" y2="${yRevEnd}" stroke="#E04F26" stroke-width="4"/>
              ${
                qStar <= maxQ
                  ? `
                <line x1="${bx}" y1="${by}" x2="${bx}" y2="220" stroke="#F27B35" stroke-dasharray="4 4" stroke-width="2"/>
                <circle cx="${bx}" cy="${by}" r="9" fill="#F27B35" stroke="#161B20" stroke-width="3"/>
                <text x="${Math.min(bx + 12, 395)}" y="${Math.max(by - 12, 34)}" fill="#F27B35" font-family="monospace" font-size="18" font-weight="bold">Q* = ${qStar.toLocaleString('vi-VN')} sp</text>
              `
                  : ''
              }
              <text x="82" y="42" fill="#E04F26" font-family="sans-serif" font-size="18" font-weight="bold">Doanh thu</text>
              <text x="82" y="${Math.max(yF - 8, 66)}" fill="#F5F6F7" font-family="sans-serif" font-size="18" font-weight="bold">Tổng chi phí</text>
              <text x="548" y="246" text-anchor="end" fill="#CBD2D9" font-family="sans-serif" font-size="18">Sản lượng (Q)</text>
            </svg>
          `
        };
      };

      const renderTech = (idx) => {
        const tech = slide.techniques[idx];
        btns.forEach((b, i) => b.classList.toggle('is-active', i === idx));

        if (tech.interactive) {
          let F = 400;
          let P = 95;
          let V = 45;
          const updateChart = () => {
            if (P <= V + 10) P = V + 15;
            const res = renderBreakEvenSVG(F, P, V);
            panel.querySelector('#be-chart-slot').innerHTML = res.svg;
            panel.querySelector('#be-qstar-readout').textContent = `Q* = ${res.qStar.toLocaleString('vi-VN')} sản phẩm · Doanh thu hòa vốn: ${res.revAtStar.toLocaleString('vi-VN')} triệu`;
            panel.querySelector('#val-f').textContent = `${F}tr`;
            panel.querySelector('#val-p').textContent = `${P}k`;
            panel.querySelector('#val-v').textContent = `${V}k`;
          };

          panel.style.padding = '14px 20px';
          panel.style.gap = '8px';
          panel.innerHTML = `
            <h2 class="slide-h2" style="color:var(--accent-vermilion);">${tech.name}</h2>
            <div id="be-chart-slot"></div>
            <div id="be-qstar-readout" class="mono-box" style="padding:8px 14px; text-align:center;"></div>
            <div class="breakeven-sliders-3">
              <div class="slider-box">
                <label for="slider-f"><span>Định phí F</span><span id="val-f" style="color:var(--accent-vermilion);">400tr</span></label>
                <input id="slider-f" type="range" min="200" max="800" step="50" value="400" />
              </div>
              <div class="slider-box">
                <label for="slider-p"><span>Giá bán P</span><span id="val-p" style="color:#14181D;">95k</span></label>
                <input id="slider-p" type="range" min="70" max="150" step="5" value="95" />
              </div>
              <div class="slider-box">
                <label for="slider-v"><span>Biến phí V</span><span id="val-v" style="color:#475569;">45k</span></label>
                <input id="slider-v" type="range" min="20" max="60" step="5" value="45" />
              </div>
            </div>
          `;
          panel.querySelector('#slider-f').addEventListener('input', (e) => {
            F = Number(e.target.value);
            updateChart();
          });
          panel.querySelector('#slider-p').addEventListener('input', (e) => {
            P = Number(e.target.value);
            if (P <= V + 10) {
              V = Math.max(20, P - 15);
              panel.querySelector('#slider-v').value = String(V);
            }
            updateChart();
          });
          panel.querySelector('#slider-v').addEventListener('input', (e) => {
            V = Number(e.target.value);
            if (P <= V + 10) {
              P = Math.min(150, V + 15);
              panel.querySelector('#slider-p').value = String(P);
            }
            updateChart();
          });
          updateChart();
        } else {
          panel.style.padding = '22px 26px';
          panel.style.gap = '14px';
          panel.innerHTML = `
            <div class="slide-eyebrow" style="color:var(--accent-vermilion);">KỸ THUẬT ${tech.num}</div>
            <h2 class="slide-h2">${tech.name}</h2>
            <p class="slide-body-text">${tech.desc}</p>
            <div class="mono-box">${tech.formula}</div>
            <div class="did-you-know" style="margin-top:0; background:rgba(224,79,38,0.08);">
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
              <div class="card-surface tilt-card" style="background:var(--card-white); color:var(--text-charcoal); display:flex; flex-direction:column; justify-content:space-between; gap:14px;">
                <div>
                  <div class="slide-eyebrow" style="color:var(--accent-vermilion); margin-bottom:8px;">${c.badge}</div>
                  <h2 class="slide-h2" style="color:#14181D; margin-bottom:10px;">${c.company}</h2>
                  <p class="slide-body-text" style="color:#3A434D;">${c.summary}</p>
                </div>
                <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; border-top:1px solid rgba(20,24,29,0.12); padding-top:14px;">
                  <span style="font-family:var(--font-mono); font-weight:700; font-size:18px; color:#B32E17;">${c.metric}</span>
                  <button type="button" class="btn-action-pill ent-detail-btn" data-idx="${i}">Chi tiết</button>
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
            <div class="slide-eyebrow" style="color:var(--accent-orange); margin-bottom:8px;">${c.badge}</div>
            <h2 class="slide-h2" style="margin-bottom:14px;">${c.company}</h2>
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
            <canvas id="system-flow-canvas" width="1100" height="210" style="width:100%; height:190px; display:block;"></canvas>
          </div>
          <div class="grid-2 stagger-item">
            <div class="card-surface">
              <h2 class="slide-h2" style="color:var(--accent-orange); margin-bottom:8px;">${slide.synergy.title}</h2>
              <p class="slide-body-text" style="margin-bottom:8px;">${slide.synergy.desc}</p>
              <p style="font-size:var(--fs-caption); color:#F5F6F7; font-weight:600;">${slide.synergy.example}</p>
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
        { x: 145, y: 85, w: 220, h: 86, title: 'ĐẦU VÀO', sub: 'NL · Nhân lực · Vốn · CN', color: '#CBD2D9' },
        { x: 550, y: 85, w: 230, h: 86, title: 'CHUYỂN HÓA', sub: 'Quản trị & Vận hành', color: '#E04F26' },
        { x: 955, y: 85, w: 220, h: 86, title: 'ĐẦU RA', sub: 'Sản phẩm · Dịch vụ', color: '#F27B35' }
      ];
      let t = 0;
      const drawFlow = () => {
        if (!document.body.contains(canvas)) return;
        t += 0.015;
        c2d.clearRect(0, 0, canvas.width, canvas.height);

        c2d.strokeStyle = 'rgba(203, 210, 217, 0.45)';
        c2d.lineWidth = 4;
        c2d.beginPath();
        c2d.moveTo(255, 85);
        c2d.lineTo(435, 85);
        c2d.moveTo(665, 85);
        c2d.lineTo(845, 85);
        c2d.stroke();

        c2d.strokeStyle = 'rgba(224, 79, 38, 0.72)';
        c2d.setLineDash([8, 6]);
        c2d.beginPath();
        c2d.moveTo(955, 128);
        c2d.quadraticCurveTo(550, 215, 145, 128);
        c2d.stroke();
        c2d.setLineDash([]);

        c2d.fillStyle = '#F27B35';
        c2d.font = 'bold 19px "Lexend", sans-serif';
        c2d.textAlign = 'center';
        c2d.fillText('↺ PHẢN HỒI MÔI TRƯỜNG', 550, 192);

        for (let p = 0; p < 7; p++) {
          const prog = (t + p / 7) % 1;
          const px = 255 + prog * 590;
          c2d.fillStyle = '#F27B35';
          c2d.beginPath();
          c2d.arc(px, 85, 6.5, 0, Math.PI * 2);
          c2d.fill();

          const fp = (t * 0.8 + p / 7) % 1;
          const u = 1 - fp;
          const fx = u * u * 955 + 2 * u * fp * 550 + fp * fp * 145;
          const fy = u * u * 128 + 2 * u * fp * 215 + fp * fp * 128;
          c2d.fillStyle = '#E04F26';
          c2d.beginPath();
          c2d.arc(fx, fy, 6, 0, Math.PI * 2);
          c2d.fill();
        }

        nodes.forEach((n) => {
          c2d.fillStyle = '#161B20';
          c2d.strokeStyle = n.color;
          c2d.lineWidth = 3;
          c2d.beginPath();
          c2d.roundRect(n.x - n.w / 2, n.y - n.h / 2, n.w, n.h, 16);
          c2d.fill();
          c2d.stroke();

          c2d.fillStyle = n.color;
          c2d.font = 'bold 22px "Lexend", sans-serif';
          c2d.textAlign = 'center';
          c2d.fillText(n.title, n.x, n.y - 6);

          c2d.fillStyle = '#F5F6F7';
          c2d.font = '500 18px "Lexend", sans-serif';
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
                <div style="display:flex; align-items:center; justify-content:space-between; gap:10px;">
                  <div style="display:flex; align-items:center; gap:12px;">
                    <i data-lucide="${c.icon}" class="icon-lg" style="color:var(--accent-vermilion);"></i>
                    <h2 class="slide-h2">${c.title}</h2>
                  </div>
                  <span class="count-stat" data-target="${c.numTarget}" data-suffix="${c.suffix}" style="font-family:var(--font-mono); font-weight:700; font-size:18px; padding:6px 14px; border-radius:999px; background:#161B20; color:var(--accent-orange);">${c.stat}</span>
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

      // Count-up stat animation
      viewport.querySelectorAll('.count-stat').forEach((el) => {
        const target = Number(el.dataset.target);
        const suffix = el.dataset.suffix || '';
        const obj = { val: 0 };
        if (window.gsap) {
          window.gsap.to(obj, {
            val: target,
            duration: 0.9,
            ease: 'power2.out',
            onUpdate: () => {
              el.textContent = `${Math.round(obj.val)}${suffix}`;
            }
          });
        }
      });

      viewport.querySelectorAll('.modern-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const c = slide.cards[Number(btn.dataset.idx)];
          ctx.openModal(`
            <div class="slide-eyebrow" style="color:var(--accent-orange); margin-bottom:8px;">ĐỊNH LƯỢNG 4.0 · ${c.stat}</div>
            <h2 class="slide-h2" style="margin-bottom:14px;">${c.title}</h2>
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
            <div class="card-surface" style="border-color:rgba(224,79,38,0.65); background:linear-gradient(145deg,rgba(224,79,38,0.16),rgba(22,27,32,0.92));">
              <div class="slide-eyebrow" style="color:var(--accent-orange); margin-bottom:6px;">CASE STUDY ĐIỂN HÌNH</div>
              <h2 class="slide-h2" style="margin-bottom:8px;">${slide.caseStudy.company}</h2>
              <p style="font-size:max(20px, calc(21px * var(--font-scale))); color:var(--accent-orange); font-weight:700; margin-bottom:8px;">${slide.caseStudy.shock}</p>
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
          <div class="slide-eyebrow" style="color:var(--accent-orange); margin-bottom:8px;">BIẾN NGẪU NHIÊN 0${idx + 1}</div>
          <h2 class="slide-h2" style="color:#FFFFFF; margin-bottom:10px;">${v.name}</h2>
          <p class="slide-body-text" style="color:var(--text-slate-light);">${v.desc}</p>
        `;
      };
      pills.forEach((p) => p.addEventListener('click', () => selectVar(Number(p.dataset.idx))));
      selectVar(0);
      viewport.querySelector('#btn-cisco-modal').addEventListener('click', () => {
        ctx.openModal(`
          <div class="slide-eyebrow" style="color:var(--accent-orange); margin-bottom:8px;">CASE STUDY · 2001</div>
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
              <div class="card-surface" style="display:flex; align-items:center; gap:22px; padding:16px 24px;">
                <span style="font-family:var(--font-mono); font-weight:700; min-width:58px; height:58px; border-radius:16px; display:inline-flex; align-items:center; justify-content:center; font-size:22px; background:#161B20; color:var(--accent-orange);">${item.num}</span>
                <div>
                  <h2 class="slide-h2" style="color:#14181D; margin-bottom:4px;">${item.title}</h2>
                  <p class="slide-body-text" style="color:#3A434D;">${item.desc}</p>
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
              <div class="card-surface tilt-card" style="border-top:5px solid var(--accent-vermilion); display:flex; flex-direction:column; justify-content:space-between; gap:14px;">
                <div>
                  <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:12px;">
                    <span style="font-family:var(--font-mono); font-weight:700; font-size:20px; padding:6px 14px; border-radius:12px; background:rgba(224,79,38,0.2); color:var(--accent-orange);">${item.num}</span>
                    <i data-lucide="alert-octagon" class="icon-lg" style="color:var(--accent-vermilion);"></i>
                  </div>
                  <h2 class="slide-h2" style="color:#FFFFFF; margin-bottom:10px;">${item.title}</h2>
                  <p class="slide-body-text" style="color:var(--text-slate-light);">${item.summary}</p>
                </div>
                <button type="button" class="btn-outline-pill lim-btn" data-idx="${i}">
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
            <div class="slide-eyebrow" style="color:var(--accent-orange); margin-bottom:8px;">HẠN CHẾ ${item.num}</div>
            <h2 class="slide-h2" style="margin-bottom:14px;">${item.title}</h2>
            <p style="margin-bottom:14px;">${item.summary}</p>
            <div class="did-you-know">${item.detail}</div>
          `);
        });
      });
      break;
    }

    case 'finale': {
      bodyHTML = `
        <div class="slide-content" style="align-items:center; text-align:center; gap:24px;">
          <blockquote class="finale-quote stagger-item">${slide.quote}</blockquote>
          <div class="synthesis-chain stagger-item">
            ${slide.chain
              .map(
                (c, i) => `
              ${i > 0 ? '<span style="font-size:28px; color:var(--accent-orange); font-weight:700;">+</span>' : ''}
              <div class="synth-chip">
                <span style="color:var(--accent-orange);">${c.label}</span>
                <span style="color:var(--text-slate-light); font-weight:500;"> (${c.sub})</span>
              </div>
            `
              )
              .join('')}
          </div>
          <div class="stagger-item" style="display:flex; gap:18px; flex-wrap:wrap; justify-content:center;">
            <button type="button" id="btn-finale-tree" class="btn-liquid-metal-sm">
              <i data-lucide="arrow-left" class="icon-md"></i>
              <span>Quay lại Cây 3D</span>
            </button>
            <button type="button" id="btn-finale-restart" class="btn-liquid-metal-sm">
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

  const staggerItems = viewport.querySelectorAll('.stagger-item');
  if (window.gsap && staggerItems.length) {
    window.gsap.fromTo(
      staggerItems,
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.45, stagger: 0.07, ease: 'power3.out' }
    );
  }
}
