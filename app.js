(() => {
  'use strict';
  const EMAIL = 'shubhangam_20231158@students.iisertirupati.ac.in';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  // Year
  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  // iOS detection (PDF iframes only show the first page on iOS)
  const isIOS = /iP(hone|ad|od)/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (isIOS) document.documentElement.classList.add('is-ios');

  // ---------- Mobile navigation ----------
  const toggle = $('#navToggle');
  const nav = $('#siteNav');
  const setNav = (open) => {
    if (!toggle || !nav) return;
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  if (toggle && nav) {
    toggle.addEventListener('click', () => setNav(!nav.classList.contains('open')));
    $$('a', nav).forEach((a) => a.addEventListener('click', () => setNav(false)));
    document.addEventListener('click', (e) => {
      if (nav.classList.contains('open') && !nav.contains(e.target) && !toggle.contains(e.target)) setNav(false);
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setNav(false); });
    window.addEventListener('resize', () => { if (window.innerWidth > 960) setNav(false); });
  }

  // ---------- Toast ----------
  let toastTimer;
  const toast = (msg) => {
    let t = $('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  };
  const copy = async (text) => {
    try { await navigator.clipboard.writeText(text); toast('Copied to clipboard'); }
    catch {
      const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); toast('Copied to clipboard'); } catch { toast('Could not copy'); }
      ta.remove();
    }
  };
  $$('[data-copy]').forEach((b) => b.addEventListener('click', () => {
    const src = b.getAttribute('data-copy');
    const el = src.startsWith('#') ? $(src) : null;
    copy(el ? el.textContent.trim() : src);
  }));

  // ---------- Modal (click a card to open its details) ----------
  const modal = $('#modal');
  let lastFocus = null;
  const openModal = (titleHTML, bodyNode, wide) => {
    if (!modal) return;
    lastFocus = document.activeElement;
    $('#modalTitle', modal).innerHTML = titleHTML;
    const body = $('.modal-body', modal);
    body.innerHTML = '';
    body.appendChild(bodyNode);
    modal.classList.toggle('modal-image', !!wide);
    document.body.classList.add('modal-open');
    if (typeof modal.showModal === 'function') modal.showModal(); else modal.setAttribute('open', '');
    body.scrollTop = 0;
  };
  const closeModal = () => {
    if (!modal) return;
    if (typeof modal.close === 'function' && modal.open) modal.close(); else modal.removeAttribute('open');
  };
  if (modal) {
    modal.addEventListener('close', () => {
      document.body.classList.remove('modal-open');
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    });
    $('.modal-close', modal).addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  }
  $$('[data-modal]').forEach((card) => {
    card.addEventListener('click', () => {
      const tpl = document.getElementById(card.getAttribute('data-modal'));
      if (!tpl) return;
      const frag = tpl.content.cloneNode(true);
      const titleEl = frag.querySelector('[data-title]');
      const title = titleEl ? titleEl.innerHTML : '';
      if (titleEl) titleEl.remove();
      const wrap = document.createElement('div');
      wrap.appendChild(frag);
      openModal(title, wrap, false);
    });
  });
  // Figure lightbox
  $$('[data-lightbox]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const img = document.createElement('img');
      img.src = btn.getAttribute('data-lightbox');
      img.alt = btn.getAttribute('data-alt') || '';
      img.style.maxHeight = '75vh';
      img.style.width = 'auto';
      openModal(btn.getAttribute('data-caption') || 'Figure', img, true);
    });
  });

  // ---------- Filters (research page) ----------
  const filters = $$('.filter');
  if (filters.length) {
    const apply = (val) => {
      filters.forEach((f) => f.setAttribute('aria-pressed', String(f.dataset.filter === val)));
      $$('[data-category]').forEach((c) => {
        c.classList.toggle('is-hidden', !(val === 'all' || c.dataset.category.split(' ').includes(val)));
      });
    };
    filters.forEach((f) => f.addEventListener('click', () => apply(f.dataset.filter)));
  }

  // ---------- Contact: report request builder ----------
  const form = $('#requestForm');
  if (form) {
    const sel = $('#project', form);
    const nameIn = $('#senderName', form);
    const msgIn = $('#message', form);
    const params = new URLSearchParams(location.search);
    const pre = params.get('project');
    if (pre) {
      const match = Array.from(sel.options).find((o) => o.value === pre);
      if (match) sel.value = pre;
    }
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const project = sel.value;
      const who = nameIn.value.trim();
      const extra = msgIn.value.trim();
      const subject = project === 'general' ? 'Enquiry from your website' : `Request for project report — ${project}`;
      const lines = ['Hello Shubhangam,', ''];
      if (project === 'general') lines.push(extra || 'I would like to get in touch about your work.');
      else {
        lines.push(`I am writing to request the project report for: ${project}.`);
        if (extra) lines.push('', extra);
      }
      lines.push('', 'Thank you.');
      if (who) lines.push(who);
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
    });
  }

  // ---------- Page-specific hero animations ----------
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TAU = Math.PI * 2;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const GOLD = '233,185,73', TEAL = '46,196,182', VIOLET = '139,124,246', CORAL = '242,118,90', SKY = '63,167,245', ROSE = '232,96,140', WHITE = '255,255,255';
  // Focus point: right side on wide screens so text stays readable.
  const focus = (w, h) => (w > 860 ? { x: w * .74, y: h * .5 } : { x: w * .5, y: h * .55 });
  const rrect = (ctx, x, y, w, h, r) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  };

  const ANIMS = {
    // HOME — a living network (complex systems / network science)
    network(ctx, w, h) {
      const COLS = [GOLD, TEAL, VIOLET, WHITE];
      const n = Math.max(20, Math.min(95, Math.round((w * h) / 15000)));
      const nodes = Array.from({ length: n }, () => ({ x: rnd(0, w), y: rnd(0, h), vx: rnd(-.35, .35), vy: rnd(-.35, .35), r: rnd(1.2, 3.4), c: pick(COLS) }));
      const LINK = 150;
      return (t) => {
        ctx.clearRect(0, 0, w, h);
        for (const p of nodes) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > h) p.vy *= -1; }
        for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
          const a = nodes[i], b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK) { ctx.strokeStyle = `rgba(${a.c},${(1 - d / LINK) * .3})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        for (const p of nodes) {
          const pulse = 1 + .35 * Math.sin(t * 2 + p.x * .01);
          ctx.fillStyle = `rgba(${p.c},.9)`; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * pulse, 0, TAU); ctx.fill();
        }
      };
    },

    // RESEARCH — two Lorenz trajectories diverging (chaos, nonlinear dynamics)
    lorenz(ctx, w, h) {
      const f = focus(w, h);
      const S = Math.min(w > 860 ? w * .4 : w * .9, h * 1.05) / 58;
      const mk = (x, col) => ({ s: [x, 1, 1.05], pts: [], col });
      const tr = [mk(.1, TEAL), mk(.1001, GOLD)];
      const MAX = 2600, dt = .005;
      const stepL = (s) => { const [x, y, z] = s; s[0] += 10 * (y - x) * dt; s[1] += (x * (28 - z) - y) * dt; s[2] += (x * y - 8 / 3 * z) * dt; };
      for (let i = 0; i < 1200; i++) tr.forEach((q) => stepL(q.s));
      tr[1].s = tr[0].s.slice(); tr[1].s[0] += 1e-4;
      for (let i = 0; i < MAX; i++) tr.forEach((q) => { stepL(q.s); q.pts.push(q.s.slice()); });
      return (t) => {
        ctx.clearRect(0, 0, w, h);
        const th = .55 * Math.sin(t * .18), c = Math.cos(th), sn = Math.sin(th);
        for (const q of tr) {
          for (let k = 0; k < 6; k++) { stepL(q.s); q.pts.push(q.s.slice()); }
          if (q.pts.length > MAX) q.pts.splice(0, q.pts.length - MAX);
          const P = q.pts.map(([x, y, z]) => [f.x + (x * c - y * sn) * S, f.y + (25 - z) * S]);
          const seg = 60;
          for (let i = 1; i < P.length; i += seg) {
            const a = i / P.length;
            ctx.strokeStyle = `rgba(${q.col},${a * .75})`; ctx.lineWidth = .6 + a * 1.6;
            ctx.beginPath(); ctx.moveTo(P[i - 1][0], P[i - 1][1]);
            for (let j = i; j < Math.min(i + seg, P.length); j++) ctx.lineTo(P[j][0], P[j][1]);
            ctx.stroke();
          }
          const L = P[P.length - 1];
          if (L) {
            const g = ctx.createRadialGradient(L[0], L[1], 0, L[0], L[1], 16);
            g.addColorStop(0, `rgba(${q.col},.9)`); g.addColorStop(1, `rgba(${q.col},0)`);
            ctx.fillStyle = g; ctx.beginPath(); ctx.arc(L[0], L[1], 16, 0, TAU); ctx.fill();
            ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(L[0], L[1], 2.2, 0, TAU); ctx.fill();
          }
        }
      };
    },

    // PUBLICATIONS — floating paper pages joined by citation links
    papers(ctx, w, h) {
      const wide = w > 860;
      const n = wide ? 11 : 7;
      const mkP = (init) => {
        const pw = rnd(54, wide ? 112 : 84);
        return {
          x: wide ? rnd(w * .45, w - 40) : rnd(10, w - 40), y: init ? rnd(0, h) : h + rnd(20, 120),
          w: pw, h: pw * 1.32, r: rnd(-.35, .35), vr: rnd(-.002, .002), vy: rnd(.18, .42),
          a: rnd(.35, .9), kind: pick(['text', 'text', 'chart', 'plot', 'cols']), col: pick([GOLD, ROSE, VIOLET, TEAL])
        };
      };
      const ps = Array.from({ length: n }, () => mkP(true));
      const page = (p, t) => {
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r + Math.sin(t * .6 + p.x) * .03);
        const W = p.w, H = p.h, A = p.a;
        ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8;
        rrect(ctx, -W / 2, -H / 2, W, H, 5); ctx.fillStyle = `rgba(255,255,255,${.1 * A + .04})`; ctx.fill();
        ctx.shadowColor = 'transparent';
        ctx.strokeStyle = `rgba(255,255,255,${.35 * A})`; ctx.lineWidth = 1; ctx.stroke();
        // dog-ear
        ctx.fillStyle = `rgba(255,255,255,${.25 * A})`; ctx.beginPath(); ctx.moveTo(W / 2 - 12, -H / 2); ctx.lineTo(W / 2, -H / 2 + 12); ctx.lineTo(W / 2 - 12, -H / 2 + 12); ctx.fill();
        const pad = W * .13, x0 = -W / 2 + pad, iw = W - pad * 2;
        let y = -H / 2 + pad;
        ctx.fillStyle = `rgba(${p.col},${.9 * A})`; ctx.fillRect(x0, y, iw * .78, 3.2); y += 7;
        ctx.fillStyle = `rgba(255,255,255,${.5 * A})`; ctx.fillRect(x0, y, iw * .5, 2); y += 9;
        const line = (k) => { ctx.fillStyle = `rgba(255,255,255,${.32 * A})`; ctx.fillRect(x0, y, iw * k, 1.6); y += 5.5; };
        if (p.kind === 'chart') {
          const bh = H * .26; for (let i = 0; i < 6; i++) { const v = .3 + .7 * Math.abs(Math.sin(i * 1.7 + p.w)); ctx.fillStyle = `rgba(${p.col},${.55 * A})`; ctx.fillRect(x0 + i * iw / 6, y + bh * (1 - v), iw / 6 - 2, bh * v); }
          y += bh + 6;
        } else if (p.kind === 'plot') {
          const bh = H * .26; ctx.strokeStyle = `rgba(${p.col},${.8 * A})`; ctx.lineWidth = 1.2; ctx.beginPath();
          for (let i = 0; i <= 20; i++) { const xx = x0 + iw * i / 20, yy = y + bh * (1 - Math.pow(i / 20, 2.2)) - Math.sin(i + t) * 2; i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
          ctx.stroke(); y += bh + 6;
        } else if (p.kind === 'cols') {
          const yy = y; for (let i = 0; i < 7; i++) { ctx.fillStyle = `rgba(255,255,255,${.3 * A})`; ctx.fillRect(x0, y, iw * .46, 1.5); ctx.fillRect(x0 + iw * .54, y, iw * .46, 1.5); y += 5.5; } y = Math.max(y, yy);
        }
        while (y < H / 2 - pad) line(y > H / 2 - pad - 6 ? .55 : rnd(.8, 1) > .9 ? .92 : 1);
        ctx.restore();
      };
      return (t) => {
        ctx.clearRect(0, 0, w, h);
        for (const p of ps) { p.y -= p.vy; p.r += p.vr; if (p.y < -p.h) Object.assign(p, mkP(false)); }
        ctx.setLineDash([3, 5]);
        for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) {
          const a = ps[i], b = ps[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 230) { ctx.strokeStyle = `rgba(${GOLD},${(1 - d / 230) * .35})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        ctx.setLineDash([]);
        ps.slice().sort((a, b) => a.w - b.w).forEach((p) => page(p, t));
      };
    },

    // TALKS — broadcast ripples, a speaking waveform and an equaliser
    waves(ctx, w, h) {
      const f = focus(w, h);
      const bars = Math.floor(w / 12);
      return (t) => {
        ctx.clearRect(0, 0, w, h);
        // ripples from the "speaker"
        for (let k = 0; k < 6; k++) {
          const ph = ((t * .45 + k / 6) % 1), r = 18 + ph * Math.min(w, h) * .55;
          ctx.strokeStyle = `rgba(${k % 2 ? CORAL : VIOLET},${(1 - ph) * .55})`; ctx.lineWidth = 2 * (1 - ph) + .5;
          ctx.beginPath(); ctx.arc(f.x, f.y, r, 0, TAU); ctx.stroke();
        }
        const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, 46);
        g.addColorStop(0, `rgba(${CORAL},.9)`); g.addColorStop(1, `rgba(${CORAL},0)`);
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(f.x, f.y, 46, 0, TAU); ctx.fill();
        // microphone glyph
        ctx.save(); ctx.translate(f.x, f.y); ctx.strokeStyle = '#fff'; ctx.fillStyle = '#fff'; ctx.lineWidth = 2;
        rrect(ctx, -6, -15, 12, 20, 6); ctx.fill();
        ctx.beginPath(); ctx.arc(0, -2, 11, 0, Math.PI); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, 9); ctx.lineTo(0, 16); ctx.moveTo(-6, 16); ctx.lineTo(6, 16); ctx.stroke(); ctx.restore();
        // speaking waveform across the band
        for (let L = 0; L < 3; L++) {
          ctx.strokeStyle = `rgba(${[ROSE, VIOLET, GOLD][L]},${.45 - L * .1})`; ctx.lineWidth = 1.6 - L * .4; ctx.beginPath();
          for (let x = 0; x <= w; x += 6) {
            const env = Math.exp(-Math.pow((x - f.x) / (w * .35), 2));
            const y = f.y + env * (Math.sin(x * .03 + t * (3 + L)) * 24 + Math.sin(x * .011 - t * 2) * 16) * (1 - L * .25);
            x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
          }
          ctx.stroke();
        }
        // equaliser
        for (let i = 0; i < bars; i++) {
          const v = (Math.sin(t * 2.4 + i * .35) + Math.sin(t * 3.7 + i * .13) + 2) / 4;
          const bh = 8 + v * h * .2, x = i * 12;
          const gr = ctx.createLinearGradient(0, h - bh, 0, h);
          gr.addColorStop(0, `rgba(${CORAL},.45)`); gr.addColorStop(1, `rgba(${VIOLET},.05)`);
          ctx.fillStyle = gr; ctx.fillRect(x, h - bh, 6, bh);
        }
      };
    },

    // ACADEMICS — equations drifting over graph paper
    equations(ctx, w, h) {
      const EQ = ['∫ e^(−x²) dx = √π', '∑ 1/n² = π²/6', 'e^(iπ) + 1 = 0', 'det(A − λI) = 0', 'ẋ = σ(y − x)', '∂u/∂t = α ∇²u',
        'P(A|B) = P(B|A)P(A)/P(B)', '∮ f(z) dz = 2πi Σ Res', 'Gal(L/K)', 'ℤ/pℤ', '‖Ax − b‖₂', 'lim (1 + 1/n)ⁿ = e', 'H ψ = E ψ',
        'f: X → Y', '∀ε > 0 ∃δ > 0', 'a ≡ b (mod n)', 'Var(X) = E[X²] − E[X]²', 'L = T − V', 'G / N ≅ H', 'λ₁ ≥ λ₂ ≥ … ≥ λₙ'];
      const n = w > 860 ? 22 : 12;
      const mk = (init) => ({ s: pick(EQ), x: w > 860 ? rnd(w * .38, w - 80) : rnd(-20, w - 60), y: init ? rnd(0, h) : h + 30, vy: rnd(.15, .45), size: rnd(13, w > 860 ? 30 : 22), a: rnd(.18, .6), col: pick([WHITE, WHITE, SKY, TEAL, GOLD]), it: Math.random() > .4 });
      const items = Array.from({ length: n }, () => mk(true));
      return (t) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(255,255,255,.045)'; ctx.lineWidth = 1;
        const gs = 28, off = (t * 6) % gs;
        ctx.beginPath();
        for (let x = 0; x < w; x += gs) { ctx.moveTo(x + .5, 0); ctx.lineTo(x + .5, h); }
        for (let y = -off; y < h; y += gs) { ctx.moveTo(0, y + .5); ctx.lineTo(w, y + .5); }
        ctx.stroke();
        // a function being plotted
        const f = focus(w, h);
        ctx.strokeStyle = `rgba(${SKY},.5)`; ctx.lineWidth = 2; ctx.beginPath();
        const span = w > 860 ? w * .45 : w * .9, x0 = f.x - span / 2;
        for (let i = 0; i <= 120; i++) { const u = i / 120, x = x0 + u * span, y = f.y + Math.sin(u * 12 + t) * Math.exp(-u * 1.5) * 60; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
        ctx.stroke();
        for (const e of items) {
          e.y -= e.vy; if (e.y < -30) Object.assign(e, mk(false));
          ctx.font = `${e.it ? 'italic ' : ''}500 ${e.size}px Fraunces, Georgia, serif`;
          ctx.fillStyle = `rgba(${e.col},${e.a})`; ctx.fillText(e.s, e.x, e.y);
        }
      };
    },

    // ACHIEVEMENTS — twinkling stars, golden sparkles and shooting stars
    stars(ctx, w, h) {
      const stars = Array.from({ length: Math.round(w * h / 5000) }, () => ({ x: rnd(0, w), y: rnd(0, h), r: rnd(.4, 1.6), p: rnd(0, TAU), s: rnd(.8, 2.5) }));
      const mkS = (init) => ({ x: w > 860 ? rnd(w * .45, w) : rnd(0, w), y: init ? rnd(0, h) : h + 20, vy: rnd(.2, .55), size: rnd(6, 18), rot: rnd(0, TAU), vr: rnd(-.01, .01), col: pick([GOLD, GOLD, CORAL, WHITE]) });
      const sparks = Array.from({ length: w > 860 ? 16 : 9 }, () => mkS(true));
      let shoot = null, next = 1;
      const sparkle = (x, y, s, rot, col, a) => {
        ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = `rgba(${col},${a})`; ctx.beginPath();
        for (let i = 0; i < 8; i++) { const r = i % 2 ? s * .22 : s; const an = i * Math.PI / 4; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); }
        ctx.closePath(); ctx.fill(); ctx.restore();
      };
      return (t) => {
        ctx.clearRect(0, 0, w, h);
        for (const s of stars) { ctx.fillStyle = `rgba(255,255,255,${.25 + .55 * (.5 + .5 * Math.sin(t * s.s + s.p))})`; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, TAU); ctx.fill(); }
        const f = focus(w, h);
        const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, Math.min(w, h) * .45);
        g.addColorStop(0, `rgba(${GOLD},${.16 + .05 * Math.sin(t * 1.5)})`); g.addColorStop(1, `rgba(${GOLD},0)`);
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
        for (const s of sparks) {
          s.y -= s.vy; s.rot += s.vr; if (s.y < -20) Object.assign(s, mkS(false));
          sparkle(s.x, s.y, s.size * (1 + .15 * Math.sin(t * 3 + s.x)), s.rot, s.col, .75);
        }
        if (!shoot && t > next) { shoot = { x: rnd(w * .2, w), y: rnd(0, h * .4), vx: -rnd(7, 11), vy: rnd(3, 5), life: 1 }; }
        if (shoot) {
          const s = shoot; s.x += s.vx; s.y += s.vy; s.life -= .018;
          const gr = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * 14, s.y - s.vy * 14);
          gr.addColorStop(0, `rgba(255,255,255,${s.life})`); gr.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.strokeStyle = gr; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x - s.vx * 14, s.y - s.vy * 14); ctx.stroke();
          if (s.life <= 0) { shoot = null; next = t + rnd(1.5, 3.5); }
        }
      };
    },

    // CONTACT — paper planes circling a rotating globe
    planes(ctx, w, h) {
      const f = focus(w, h);
      const R = Math.min(h * .36, w > 860 ? w * .16 : w * .32);
      const planes = Array.from({ length: 4 }, (_, i) => ({ a: i * TAU / 4, rx: R * rnd(1.35, 1.9), ry: R * rnd(.45, .8), tilt: rnd(-.5, .5), sp: rnd(.25, .45) * (i % 2 ? 1 : -1), col: [GOLD, ROSE, TEAL, SKY][i], trail: [] }));
      return (t) => {
        ctx.clearRect(0, 0, w, h);
        // globe
        const gg = ctx.createRadialGradient(f.x - R * .3, f.y - R * .3, R * .1, f.x, f.y, R);
        gg.addColorStop(0, 'rgba(63,167,245,.28)'); gg.addColorStop(1, 'rgba(139,124,246,.06)');
        ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(f.x, f.y, R, 0, TAU); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,.22)'; ctx.lineWidth = 1; ctx.stroke();
        for (let k = 0; k < 6; k++) {
          const ph = (t * .35 + k * Math.PI / 6) % Math.PI; const rx = Math.abs(Math.cos(ph)) * R;
          ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.beginPath(); ctx.ellipse(f.x, f.y, rx, R, 0, 0, TAU); ctx.stroke();
        }
        for (let k = -2; k <= 2; k++) { const y = f.y + k * R / 3, hw = Math.sqrt(Math.max(0, R * R - (y - f.y) ** 2)); ctx.beginPath(); ctx.moveTo(f.x - hw, y); ctx.lineTo(f.x + hw, y); ctx.stroke(); }
        // planes
        for (const p of planes) {
          p.a += p.sp * .02;
          const ct = Math.cos(p.tilt), st = Math.sin(p.tilt);
          const ex = Math.cos(p.a) * p.rx, ey = Math.sin(p.a) * p.ry;
          const x = f.x + ex * ct - ey * st, y = f.y + ex * st + ey * ct;
          p.trail.push([x, y]); if (p.trail.length > 70) p.trail.shift();
          const behind = Math.sin(p.a) * Math.sign(p.sp) < -0.2 ? .45 : 1;
          ctx.setLineDash([2, 6]); ctx.strokeStyle = `rgba(${p.col},${.55 * behind})`; ctx.lineWidth = 1.4; ctx.beginPath();
          p.trail.forEach(([tx, ty], i) => (i ? ctx.lineTo(tx, ty) : ctx.moveTo(tx, ty))); ctx.stroke(); ctx.setLineDash([]);
          const tl = p.trail, q = tl[Math.max(0, tl.length - 4)], ang = Math.atan2(y - q[1], x - q[0]);
          ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(1.5, 1.5); ctx.globalAlpha = behind;
          ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(12, 0); ctx.lineTo(-9, -8); ctx.lineTo(-4, 0); ctx.lineTo(-9, 8); ctx.closePath(); ctx.fill();
          ctx.fillStyle = `rgba(${p.col},1)`; ctx.beginPath(); ctx.moveTo(12, 0); ctx.lineTo(-4, 0); ctx.lineTo(-9, 8); ctx.closePath(); ctx.fill();
          ctx.restore();
        }
      };
    }
  };

  $$('canvas.net').forEach((cv) => {
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    const make = ANIMS[cv.dataset.anim] || ANIMS.network;
    let frame = null, visible = true, raf = 0, t0 = performance.now();
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = cv.getBoundingClientRect();
      if (!r.width || !r.height) return;
      cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      frame = make(ctx, r.width, r.height);
      if (reduced) { for (let i = 0; i < 90; i++) frame(i / 60); } else frame((performance.now() - t0) / 1000);
    };
    const loop = (now) => { if (frame) frame((now - t0) / 1000); raf = visible ? requestAnimationFrame(loop) : 0; };
    resize();
    let rt, lastW = window.innerWidth;
    window.addEventListener('resize', () => {
      clearTimeout(rt);
      rt = setTimeout(() => { if (Math.abs(window.innerWidth - lastW) > 40 || !frame) { lastW = window.innerWidth; resize(); } }, 160);
    });
    if (!reduced) {
      const wake = () => { if (visible && !raf) raf = requestAnimationFrame(loop); };
      if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { visible = e.isIntersecting && !document.hidden; wake(); }).observe(cv);
      else raf = requestAnimationFrame(loop);
      document.addEventListener('visibilitychange', () => { visible = !document.hidden; wake(); });
    }
  });

  // ---------- Card spotlight follows the pointer ----------
  if (window.matchMedia('(hover: hover)').matches) {
    $$('.card').forEach((c) => c.addEventListener('pointermove', (e) => {
      const r = c.getBoundingClientRect();
      c.style.setProperty('--mx', `${e.clientX - r.left}px`);
      c.style.setProperty('--my', `${e.clientY - r.top}px`);
    }));
  }

  // ---------- Scroll reveal ----------
  if (!reduced && 'IntersectionObserver' in window) {
    const items = $$('main .card, main .panel, main .pub, main .quote, main .section-head, main .note');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const t = e.target;
        t.classList.add('in'); io.unobserve(t);
        setTimeout(() => { t.classList.remove('reveal', 'in'); t.style.transitionDelay = ''; }, 1000);
      });
    }, { threshold: .08, rootMargin: '0px 0px -40px 0px' });
    items.forEach((el, i) => {
      if (el.closest('.band')) return;
      el.classList.add('reveal');
      el.style.transitionDelay = `${(i % 3) * 70}ms`;
      io.observe(el);
    });
  }

  // ---------- Report viewer ----------
  const viewer = $('#reportFrame');
  if (viewer) {
    const reports = {
      numerical: {
        title: 'Exploiting Matrix Sparsity – A Tree-Specific Direct Solver',
        meta: 'Numerical Linear Algebra course project · Co-authored by Shashank M. Pandey and Shubhangam Shukla · Supervisor: Dr. Prajakta Bedkar, IISER Tirupati · 11 pages',
        file: 'numerical-linear-algebra-report.pdf'
      },
      banknote: {
        title: 'Banknote Authentication with Classical Machine Learning',
        meta: 'Course project · Authors: Shubhangam Shukla, Riddhi Dakhole, Lean Chainani and Pranit Chikte · Supervisor: Dr. Debashish Koner · 5 pages',
        file: 'banknote-authentication-report.pdf'
      },
      climate: {
        title: 'Comprehensive Nonlinear Dynamical Analysis of Arabian Sea SST (1870–2026)',
        meta: 'Climate dynamics research project · Supervisor: Prof. G. Ambika, IISER Thiruvananthapuram · 16 pages',
        file: 'arabian-sea-sst-report.pdf'
      }
    };
    const report = reports[new URLSearchParams(location.search).get('doc')];
    const title = $('#reportTitle'), meta = $('#reportMeta'), open = $('#openPdf'), wrap = $('#viewerWrap');
    if (!report) {
      title.textContent = 'Report not found';
      meta.textContent = 'Please go back to the Research page and choose one of the available project reports.';
      open.hidden = true;
      $('#downloadPdf').hidden = true;
    } else {
      document.title = `${report.title} | Shubhangam Shukla`;
      title.textContent = report.title;
      meta.textContent = report.meta;
      open.href = report.file;
      $('#downloadPdf').href = report.file;
      $('#downloadPdf').setAttribute('download', report.file);
      viewer.src = `${report.file}#view=FitH`;
      viewer.title = `${report.title} (PDF)`;
      wrap.hidden = false;
    }
  }
})();
