/**
 * Orchid — Masked Luminous Organic Soft-Focus Blue-Orange Bloom Hero
 * Editable Content & Interactive Configuration
 */
const HERO_CONFIG = {
  brandName: 'Orchid',
  nav1: 'Use Cases',
  nav2: 'Enterprise',
  nav3: 'Blog',
  loginLabel: 'Login',
  accessLabel: 'Get access',
  headlineLine1: 'Meet Orchid, the',
  headlineLine2: 'executive assistant',
  headlineLine3: 'that never sleeps.',
  subcopy: 'Orchid is your EA. It keeps your inbox, calendar, and follow-ups moving, so you stay focused on the work that matters.',
  primaryCta: 'Get access',
  secondaryCta: 'See use cases',
  useCases: {
    inbox: {
      title: 'Drafts replies in your exact cadence',
      body: 'Orchid prioritizes high-signal threads from board members, customers, and candidates, preparing ready-to-send responses directly inside Gmail or Superhuman.',
      metric: 'Average 11.5 hours returned per executive weekly'
    },
    calendar: {
      title: 'Protects deep work across every timezone',
      body: 'Negotiates multi-party holds, buffers travel blocks automatically, and reshuffles lower-priority syncs the moment urgent commitments land.',
      metric: 'Zero double-bookings across 40+ weekly meetings'
    },
    followups: {
      title: 'Never lets an important thread go cold',
      body: 'Tracks every promise made in email or meeting notes and drafts polite, context-aware nudges whenever a counterparty goes quiet.',
      metric: '3.1× faster external response turnaround'
    }
  }
};

window.HERO_CONFIG = HERO_CONFIG;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function applyContentConfig() {
  document.querySelectorAll('[data-content]').forEach((el) => {
    const key = el.getAttribute('data-content');
    if (typeof HERO_CONFIG[key] === 'string') {
      el.textContent = HERO_CONFIG[key];
    }
  });
}

// Interactive Organic Bokeh Luminescence Glaze layered smoothly with the looping bloom MP4
function initOrganicBloomCanvas() {
  const canvas = document.getElementById('bloomCanvas');
  const hero = document.querySelector('.orchid-hero');
  const video = document.getElementById('bloomVideo');

  if (video) {
    if (prefersReducedMotion.matches) {
      if (typeof video.pause === 'function') video.pause();
    } else {
      if (typeof video.play === 'function') video.play().catch(() => {});
    }
    prefersReducedMotion.addEventListener('change', () => {
      if (prefersReducedMotion.matches) if (typeof video.pause === 'function') video.pause();
      else if (typeof video.play === 'function') video.play().catch(() => {});
    });
  }

  if (!canvas || !hero || prefersReducedMotion.matches) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let w = 0;
  let h = 0;
  let targetX = 0.55;
  let targetY = 0.36;
  let curX = 0.55;
  let curY = 0.36;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    w = canvas.width = Math.max(320, Math.round(rect.width * 0.6));
    h = canvas.height = Math.max(240, Math.round(rect.height * 0.6));
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  hero.addEventListener('pointermove', (e) => {
    const rect = canvas.getBoundingClientRect();
    targetX = Math.min(1, Math.max(0.15, (e.clientX - rect.left) / Math.max(1, rect.width)));
    targetY = Math.min(1, Math.max(0.1, (e.clientY - rect.top) / Math.max(1, rect.height)));
  });

  function render(now) {
    curX += (targetX - curX) * 0.04;
    curY += (targetY - curY) * 0.04;
    ctx.clearRect(0, 0, w, h);

    const t = now * 0.0012;

    // Warm coral-amber breathing bokeh orb
    const ox = w * (0.48 + 0.06 * Math.sin(t) + (curX - 0.55) * 0.16);
    const oy = h * (0.31 + 0.05 * Math.cos(t * 0.9) + (curY - 0.36) * 0.16);
    const gWarm = ctx.createRadialGradient(ox, oy, 4, ox, oy, w * 0.3);
    gWarm.addColorStop(0, 'rgba(255, 200, 110, 0.38)');
    gWarm.addColorStop(0.45, 'rgba(255, 110, 58, 0.22)');
    gWarm.addColorStop(1, 'rgba(255, 110, 58, 0)');
    ctx.fillStyle = gWarm;
    ctx.fillRect(0, 0, w, h);

    // Electric cyan-aqua specular drift beneath coral bloom
    const cx = w * (0.58 + 0.05 * Math.cos(t * 1.15));
    const cy = h * (0.47 + 0.04 * Math.sin(t * 1.1));
    const gCyan = ctx.createRadialGradient(cx, cy, 2, cx, cy, w * 0.16);
    gCyan.addColorStop(0, 'rgba(95, 242, 255, 0.30)');
    gCyan.addColorStop(1, 'rgba(40, 120, 255, 0)');
    ctx.fillStyle = gCyan;
    ctx.fillRect(0, 0, w, h);

    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);
}

// Dropdown, Use-Case Tabs, and Get Access Modal
function initInteractions() {
  const trigger = document.getElementById('useCasesTrigger');
  const popover = document.getElementById('useCasesPopover');

  function setPopover(open) {
    if (!trigger || !popover) return;
    trigger.setAttribute('aria-expanded', String(open));
    popover.hidden = !open;
  }

  trigger?.addEventListener('click', (e) => {
    e.stopPropagation();
    setPopover(popover?.hidden ?? true);
  });

  document.addEventListener('click', () => setPopover(false));

  // Workflow Tabs
  const caseTitle = document.getElementById('caseTitle');
  const caseBody = document.getElementById('caseBody');
  const caseMetric = document.getElementById('caseMetric');

  function selectCase(key) {
    const item = HERO_CONFIG.useCases[key];
    if (!item) return;
    document.querySelectorAll('.case-tab').forEach((btn) => {
      const active = btn.getAttribute('data-tab') === key;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    if (caseTitle) caseTitle.textContent = item.title;
    if (caseBody) caseBody.textContent = item.body;
    if (caseMetric) caseMetric.textContent = item.metric;
  }

  document.querySelectorAll('.case-tab').forEach((tab) => {
    tab.addEventListener('click', () => selectCase(tab.getAttribute('data-tab')));
  });

  document.querySelectorAll('[data-case]').forEach((link) => {
    link.addEventListener('click', () => {
      setPopover(false);
      selectCase(link.getAttribute('data-case'));
    });
  });

  // Get Access & Login Modal
  const modal = document.getElementById('accessModal');
  const closeBtn = document.getElementById('accessClose');
  const loginBtn = document.getElementById('loginBtn');
  const kicker = document.getElementById('accessKicker');
  const modalTitle = document.getElementById('accessModalTitle');
  const form = document.getElementById('accessForm');
  const feedback = document.getElementById('accessFeedback');

  function openModal(isLogin = false) {
    if (!modal) return;
    if (kicker) kicker.textContent = isLogin ? 'EXECUTIVE SIGN IN' : 'PRIVATE ONBOARDING';
    if (modalTitle) modalTitle.textContent = isLogin ? 'Sign in to Orchid' : 'Get early access to Orchid';
    if (feedback) feedback.textContent = '';
    modal.hidden = false;
  }

  function closeModal() {
    if (modal) modal.hidden = true;
  }

  document.querySelectorAll('[data-open-access]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(false));
  });
  loginBtn?.addEventListener('click', () => openModal(true));
  closeBtn?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setPopover(false);
      closeModal();
    }
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = new FormData(form).get('email');
    if (feedback) {
      feedback.textContent = `Invitation reserved for ${email}. Check your inbox for calibration times.`;
    }
    form.reset();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  applyContentConfig();
  initOrganicBloomCanvas();
  initInteractions();
});
