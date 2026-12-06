(() => {
  'use strict';
  const $ = (selector) => document.querySelector(selector);
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const random = (min, max) => min + Math.random() * (max - min);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Hero: ambient network graphic ----------
  const heroCanvas = $('#heroCanvas');
  const heroCtx = heroCanvas.getContext('2d');
  let heroNodes = [];
  let heroFrame = 0;
  function resizeCanvas(canvas, ctx) {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(rect.width * dpr));
    canvas.height = Math.max(1, Math.round(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { width: rect.width, height: rect.height };
  }
  function seedHero() {
    const { width, height } = resizeCanvas(heroCanvas, heroCtx);
    heroNodes = Array.from({ length: 42 }, (_, i) => ({
      x: random(22, Math.max(23, width - 22)), y: random(35, Math.max(36, height - 35)),
      vx: random(-.18, .18), vy: random(-.16, .16), r: i % 7 === 0 ? 2.4 : random(.8, 1.55), phase: random(0, Math.PI * 2)
    }));
  }
  function drawHero() {
    const rect = heroCanvas.getBoundingClientRect();
    const w = rect.width, h = rect.height;
    heroCtx.clearRect(0, 0, w, h);
    const nodes = heroNodes;
    nodes.forEach((n, i) => {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 16 || n.x > w - 16) n.vx *= -1;
      if (n.y < 28 || n.y > h - 28) n.vy *= -1;
      n.x = clamp(n.x, 16, w - 16); n.y = clamp(n.y, 28, h - 28);
      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j], dx = n.x - m.x, dy = n.y - m.y, d = Math.hypot(dx, dy);
        if (d < 105) {
          heroCtx.beginPath(); heroCtx.moveTo(n.x, n.y); heroCtx.lineTo(m.x, m.y);
          heroCtx.strokeStyle = `rgba(130,205,224,${(1 - d / 105) * .18})`; heroCtx.lineWidth = .65; heroCtx.stroke();
        }
      }
      const pulse = .7 + Math.sin(heroFrame * .018 + n.phase) * .25;
      heroCtx.beginPath(); heroCtx.arc(n.x, n.y, n.r * pulse, 0, Math.PI * 2);
      heroCtx.fillStyle = i % 7 === 0 ? 'rgba(181,242,214,.9)' : 'rgba(130,205,224,.62)'; heroCtx.fill();
    });
    heroFrame++;
    if (!reducedMotion) requestAnimationFrame(drawHero);
  }
  seedHero(); drawHero();
  window.addEventListener('resize', () => { seedHero(); drawNetwork(); drawVelocityChart(); });

  // ---------- Agent economy sandbox ----------
  const networkCanvas = $('#networkCanvas');
  const networkCtx = networkCanvas.getContext('2d');
  const velocityCanvas = $('#velocityCanvas');
  const velocityCtx = velocityCanvas.getContext('2d');
  const controls = {
    count: $('#agentCount'), activity: $('#activityHeterogeneity'), spend: $('#spendPropensity')
  };
  const outputs = { count: $('#agentCountValue'), activity: $('#activityValue'), spend: $('#spendValue') };
  const state = { agents: [], edges: [], events: [], running: false, interval: null, speed: 1, tick: 0, transfers: 0, meanBalances: [], seed: Math.floor(Math.random() * 9000 + 1000), lastStep: 0 };

  function makeAgents() {
    const n = Number(controls.count.value);
    const heterogeneity = Number(controls.activity.value) / 100;
    state.agents = Array.from({ length: n }, (_, i) => {
      // A tunable log-normal-like activity spread: heterogeneity = 0 gives nearly equal rates.
      const raw = Math.exp(random(-2.0, 2.0) * heterogeneity);
      return {
        id: i + 1,
        x: random(.12, .88), y: random(.12, .88),
        balance: random(.45, 1.6) * (Math.random() < .12 ? random(1.5, 2.4) : 1),
        activity: raw,
        outgoing: 0,
        balanceSum: 0,
        samples: 0,
        attractiveness: random(.7, 1.3)
      };
    });
    const mean = state.agents.reduce((s, a) => s + a.activity, 0) / n;
    state.agents.forEach(a => a.activity /= mean || 1);
    state.edges = []; state.events = []; state.transfers = 0; state.tick = 0; state.meanBalances = [];
    $('#eventLog').innerHTML = '<div class="empty-event">Awaiting first transaction<span>Run the experiment to generate activity.</span></div>';
    $('#seedLabel').textContent = `SEED: ${state.seed}`;
    updateMetrics(); drawNetwork(); drawVelocityChart(); updateClock();
  }
  function chooseWeighted(items, key) {
    const total = items.reduce((sum, item) => sum + item[key], 0);
    let point = Math.random() * total;
    for (const item of items) { point -= item[key]; if (point <= 0) return item; }
    return items[items.length - 1];
  }
  function gini(values) {
    const sorted = values.map(v => Math.max(0, v)).sort((a, b) => a - b);
    const total = sorted.reduce((a, b) => a + b, 0);
    if (!total || sorted.length < 2) return 0;
    let weighted = 0;
    sorted.forEach((v, i) => weighted += (i + 1) * v);
    return (2 * weighted) / (sorted.length * total) - (sorted.length + 1) / sorted.length;
  }
  function sampleBalances() {
    state.agents.forEach(a => { a.balanceSum += a.balance; a.samples++; });
  }
  function transact() {
    const sender = chooseWeighted(state.agents, 'activity');
    const receivers = state.agents.filter(a => a.id !== sender.id);
    const receiver = receivers[Math.floor(Math.random() * receivers.length)];
    if (!sender || !receiver || sender.balance < .015) return;
    const propensity = Number(controls.spend.value) / 100;
    const amount = Math.max(.001, sender.balance * propensity * random(.45, 1.2));
    sender.balance -= amount; receiver.balance += amount;
    sender.outgoing += amount;
    state.transfers++; state.edges.push({ from: sender.id, to: receiver.id, amount, life: 1 });
    state.events.unshift({ tick: state.tick, from: sender.id, to: receiver.id, amount });
    if (state.events.length > 6) state.events.pop();
  }
  function step() {
    // Each model tick contains several transfer opportunities; changing speed only changes playback rate.
    for (let i = 0; i < 5; i++) transact();
    sampleBalances(); state.tick++;
    state.edges.forEach(e => e.life -= .08); state.edges = state.edges.filter(e => e.life > 0);
    updateMetrics(); renderEvents(); drawNetwork(); drawVelocityChart(); updateClock();
  }
  function velocityFor(agent) {
    const meanBalance = agent.samples ? agent.balanceSum / agent.samples : agent.balance;
    // Proxy: cumulative outgoing volume / (time × mean balance). This is pedagogical, not a canonical estimate.
    return state.tick > 0 && meanBalance > 0 ? agent.outgoing / (state.tick * meanBalance) : 0;
  }
  function updateMetrics() {
    const balances = state.agents.map(a => a.balance);
    const totalVelocity = state.agents.reduce((sum, a) => sum + velocityFor(a), 0);
    const avgVelocity = state.agents.length ? totalVelocity / state.agents.length : 0;
    $('#metricTransactions').textContent = String(state.transfers).padStart(3, '0');
    $('#metricGini').textContent = gini(balances).toFixed(3);
    $('#metricVelocity').textContent = avgVelocity.toFixed(3);
  }
  function updateClock() { $('#simTime').textContent = `T + ${String(state.tick).padStart(4, '0')}`; }
  function renderEvents() {
    const log = $('#eventLog');
    if (!state.events.length) return;
    log.innerHTML = state.events.map(e => `<div class="event-row"><span class="event-time">T+${String(e.tick).padStart(3, '0')}</span><span class="event-transfer">A${String(e.from).padStart(2, '0')} <strong>→</strong> A${String(e.to).padStart(2, '0')}</span><span class="event-amount">${e.amount.toFixed(3)} u</span></div>`).join('');
  }
  function drawNetwork() {
    const rect = networkCanvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const { width, height } = resizeCanvas(networkCanvas, networkCtx);
    const ctx = networkCtx;
    ctx.clearRect(0, 0, width, height);
    const maxBalance = Math.max(...state.agents.map(a => a.balance), 1);
    const positions = new Map();
    state.agents.forEach(a => positions.set(a.id, { x: a.x * width, y: a.y * height }));
    state.edges.forEach(e => {
      const a = positions.get(e.from), b = positions.get(e.to); if (!a || !b) return;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
      ctx.strokeStyle = `rgba(229,167,118,${e.life * .7})`; ctx.lineWidth = 1 + e.life * 1.2; ctx.stroke();
    });
    state.agents.forEach(a => {
      const p = positions.get(a.id); const r = 2.1 + Math.sqrt(a.balance / maxBalance) * 6;
      ctx.beginPath(); ctx.arc(p.x, p.y, r + 4, 0, Math.PI * 2); ctx.fillStyle = 'rgba(130,205,224,.045)'; ctx.fill();
      ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(130,205,224,${.4 + .55 * a.balance / maxBalance})`; ctx.fill();
      ctx.beginPath(); ctx.arc(p.x, p.y, 1.1, 0, Math.PI * 2); ctx.fillStyle = '#d9f5e8'; ctx.fill();
    });
  }
  function drawVelocityChart() {
    const rect = velocityCanvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const { width, height } = resizeCanvas(velocityCanvas, velocityCtx);
    const ctx = velocityCtx; ctx.clearRect(0, 0, width, height);
    const values = state.agents.map(velocityFor).sort((a, b) => a - b);
    if (!values.length) return;
    const max = Math.max(...values, .02) * 1.12;
    const gap = 2, barW = Math.max(1, (width - gap * (values.length - 1)) / values.length);
    const base = height - 12, usable = height - 23;
    // Subtle guide lines keep the distribution legible without turning it into dashboard clutter.
    for (let i = 1; i <= 3; i++) {
      const y = base - usable * i / 3; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y);
      ctx.strokeStyle = 'rgba(151,180,191,.10)'; ctx.lineWidth = 1; ctx.stroke();
    }
    values.forEach((v, i) => {
      const barH = Math.max(1, v / max * usable);
      ctx.fillStyle = `rgba(130,205,224,${.26 + .62 * i / Math.max(1, values.length - 1)})`;
      ctx.fillRect(i * (barW + gap), base - barH, Math.max(1, barW), barH);
    });
  }
  function setRunning(shouldRun) {
    state.running = shouldRun;
    if (state.interval) { clearInterval(state.interval); state.interval = null; }
    $('#runButton').innerHTML = shouldRun ? '<span class="play-icon">Ⅱ</span> Pause experiment' : '<span class="play-icon">▶</span> Run experiment';
    $('#runStatusText').textContent = shouldRun ? 'RUNNING' : 'PAUSED';
    $('#runStatusDot').classList.toggle('running', shouldRun);
    if (shouldRun) state.interval = setInterval(step, Math.max(35, 150 / state.speed));
  }
  function syncControls() {
    outputs.count.textContent = `${controls.count.value} agents`;
    outputs.activity.textContent = `${controls.activity.value}%`;
    outputs.spend.textContent = `${controls.spend.value}%`;
  }
  Object.values(controls).forEach(control => control.addEventListener('input', () => {
    syncControls();
    if (control === controls.count || control === controls.activity) { const wasRunning = state.running; setRunning(false); makeAgents(); if (wasRunning) setRunning(true); }
  }));
  $('#runButton').addEventListener('click', () => setRunning(!state.running));
  $('#resetButton').addEventListener('click', () => { setRunning(false); state.seed = Math.floor(Math.random() * 9000 + 1000); makeAgents(); showToast('Experiment reset with a new initial state.'); });
  document.querySelectorAll('.speed-option').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('.speed-option').forEach(b => b.classList.toggle('active', b === button));
    state.speed = Number(button.dataset.speed); if (state.running) setRunning(true);
  }));
  syncControls(); makeAgents();

  // ---------- Command palette ----------
  const overlay = $('#commandOverlay'), commandInput = $('#commandInput'), commandList = $('#commandList');
  let selectedCommand = 0;
  const commandButtons = () => [...commandList.querySelectorAll('button')];
  function openCommands() { overlay.classList.add('open'); overlay.setAttribute('aria-hidden', 'false'); commandInput.value = ''; filterCommands(); commandInput.focus(); }
  function closeCommands() { overlay.classList.remove('open'); overlay.setAttribute('aria-hidden', 'true'); $('#openCommand').focus(); }
  function filterCommands() {
    const query = commandInput.value.trim().toLowerCase(); let visible = 0;
    commandButtons().forEach(button => { const show = button.textContent.toLowerCase().includes(query); button.hidden = !show; if (show) visible++; });
    selectedCommand = 0; updateCommandSelection(); return visible;
  }
  function updateCommandSelection() {
    const visible = commandButtons().filter(b => !b.hidden);
    commandButtons().forEach(b => b.classList.remove('selected'));
    if (visible[selectedCommand]) visible[selectedCommand].classList.add('selected');
  }
  function chooseCommand(button) { if (!button || button.hidden) return; closeCommands(); document.querySelector(button.dataset.target)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' }); }
  $('#openCommand').addEventListener('click', openCommands);
  commandInput.addEventListener('input', filterCommands);
  commandList.addEventListener('click', e => { const button = e.target.closest('button[data-target]'); if (button) chooseCommand(button); });
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); overlay.classList.contains('open') ? closeCommands() : openCommands(); }
    if (!overlay.classList.contains('open')) return;
    if (e.key === 'Escape') closeCommands();
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); const visible = commandButtons().filter(b => !b.hidden); if (visible.length) { selectedCommand = (selectedCommand + (e.key === 'ArrowDown' ? 1 : -1) + visible.length) % visible.length; updateCommandSelection(); } }
    if (e.key === 'Enter') chooseCommand(commandButtons().filter(b => !b.hidden)[selectedCommand]);
  });
  overlay.addEventListener('click', e => { if (e.target === overlay) closeCommands(); });

  // ---------- Mobile nav and small polish ----------
  const menuToggle = $('#mobileMenuToggle');
  menuToggle.addEventListener('click', () => {
    const open = $('.main-nav').classList.toggle('open'); menuToggle.setAttribute('aria-expanded', String(open));
  });
  document.querySelectorAll('.main-nav a').forEach(link => link.addEventListener('click', () => { $('.main-nav').classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false'); }));
  $('#currentYear').textContent = new Date().getFullYear();
  let toastTimer;
  function showToast(message) { const toast = $('#toast'); toast.textContent = message; toast.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2200); }
})();
