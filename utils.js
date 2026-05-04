// ═══════════════════════════════════════════════
//  PRIME OTT — GLOBAL UI UTILITIES
// ═══════════════════════════════════════════════

// ── TOAST NOTIFICATION SYSTEM (#60) ──
const Toast = (() => {
  let container;
  function getContainer() {
    if (!container) {
      container = document.createElement('div');
      container.id = 'toastContainer';
      container.style.cssText = `
        position:fixed; bottom:24px; right:24px; z-index:9999;
        display:flex; flex-direction:column-reverse; gap:10px;
        pointer-events:none;
      `;
      document.body.appendChild(container);
    }
    return container;
  }

  function show(msg, type = 'info', duration = 3000) {
    const colors = {
      success: { bg: 'rgba(0,200,100,0.15)', border: 'rgba(0,200,100,0.4)', icon: '✅' },
      error:   { bg: 'rgba(255,60,60,0.15)', border: 'rgba(255,60,60,0.4)',  icon: '❌' },
      info:    { bg: 'rgba(0,212,232,0.15)', border: 'rgba(0,212,232,0.4)',  icon: 'ℹ️' },
      warn:    { bg: 'rgba(255,165,0,0.15)', border: 'rgba(255,165,0,0.4)',  icon: '⚠️' },
    };
    const c = colors[type] || colors.info;
    const el = document.createElement('div');
    el.style.cssText = `
      background:${c.bg}; border:1px solid ${c.border};
      border-radius:12px; padding:12px 18px;
      font-family:'DM Sans',sans-serif; font-size:0.88rem;
      color:#e8edf2; display:flex; align-items:center; gap:10px;
      backdrop-filter:blur(12px); pointer-events:all;
      transform:translateX(120%); transition:transform 0.35s cubic-bezier(0.22,1,0.36,1);
      max-width:320px; box-shadow:0 8px 32px rgba(0,0,0,0.4);
    `;
    el.innerHTML = `<span>${c.icon}</span><span>${msg}</span>`;
    getContainer().appendChild(el);
    requestAnimationFrame(() => { el.style.transform = 'translateX(0)'; });
    setTimeout(() => {
      el.style.transform = 'translateX(120%)';
      setTimeout(() => el.remove(), 400);
    }, duration);
  }

  return { show, success: m => show(m,'success'), error: m => show(m,'error'), info: m => show(m,'info'), warn: m => show(m,'warn') };
})();

// ── PAGE TRANSITIONS (#55) ──
const Transition = {
  init() {
    if (!document.getElementById('pageTransitionStyle')) {
      const s = document.createElement('style');
      s.id = 'pageTransitionStyle';
      s.textContent = `
        .page-enter { animation: pageIn 0.4s cubic-bezier(0.22,1,0.36,1) both; }
        @keyframes pageIn { from { opacity:0; transform:translateY(18px); } to { opacity:1; transform:translateY(0); } }
        .page-exit  { animation: pageOut 0.25s ease both; }
        @keyframes pageOut { to { opacity:0; transform:translateY(-12px); } }
      `;
      document.head.appendChild(s);
    }
  },
  navigateTo(url) {
    const main = document.querySelector('.main') || document.body;
    main.classList.add('page-exit');
    setTimeout(() => { window.location.href = url; }, 220);
  },
  enter() {
    const main = document.querySelector('.main') || document.body;
    main.classList.add('page-enter');
  }
};

// ── SKELETON LOADER (#56) ──
const Skeleton = {
  card(count = 4) {
    return Array(count).fill(0).map(() => `
      <div style="flex-shrink:0;width:180px;border-radius:12px;overflow:hidden;background:#0e1820;">
        <div style="width:100%;aspect-ratio:2/3;background:linear-gradient(90deg,#0e1820 25%,#1a2535 50%,#0e1820 75%);background-size:200%;animation:shimmer 1.4s infinite;"></div>
        <div style="padding:10px;">
          <div style="height:12px;border-radius:6px;background:linear-gradient(90deg,#0e1820 25%,#1a2535 50%,#0e1820 75%);background-size:200%;animation:shimmer 1.4s infinite;margin-bottom:6px;width:70%;"></div>
          <div style="height:10px;border-radius:6px;background:linear-gradient(90deg,#0e1820 25%,#1a2535 50%,#0e1820 75%);background-size:200%;animation:shimmer 1.4s infinite;width:40%;"></div>
        </div>
      </div>
    `).join('');
  },
  injectStyle() {
    if (document.getElementById('skeletonStyle')) return;
    const s = document.createElement('style');
    s.id = 'skeletonStyle';
    s.textContent = `@keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }`;
    document.head.appendChild(s);
  }
};

// ── SCROLL TO TOP (#58) ──
const ScrollTop = {
  init(container) {
    const btn = document.createElement('div');
    btn.id = 'scrollTopBtn';
    btn.innerHTML = '↑';
    btn.style.cssText = `
      position:fixed; bottom:28px; left:50%; transform:translateX(-50%) translateY(80px);
      background:rgba(0,212,232,0.15); border:1px solid rgba(0,212,232,0.4);
      border-radius:50%; width:44px; height:44px; display:flex; align-items:center;
      justify-content:center; cursor:pointer; font-size:1.2rem; color:#00d4e8;
      transition:all 0.3s; z-index:500; backdrop-filter:blur(8px); opacity:0;
    `;
    btn.onclick = () => container.scrollTo({ top: 0, behavior: 'smooth' });
    document.body.appendChild(btn);
    container.addEventListener('scroll', () => {
      const show = container.scrollTop > 400;
      btn.style.opacity = show ? '1' : '0';
      btn.style.transform = `translateX(-50%) translateY(${show ? '0' : '80px'})`;
    });
  }
};

// ── KEYBOARD SHORTCUTS OVERLAY (#54) ──
const Shortcuts = {
  overlay: null,
  shortcuts: [],
  register(key, desc, fn) {
    this.shortcuts.push({ key, desc, fn });
    document.addEventListener('keydown', e => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key === key) fn(e);
    });
  },
  showHelp() {
    if (this.overlay) { this.overlay.remove(); this.overlay = null; return; }
    this.overlay = document.createElement('div');
    this.overlay.style.cssText = `
      position:fixed;inset:0;background:rgba(0,0,0,0.85);z-index:9998;
      display:flex;align-items:center;justify-content:center;
      backdrop-filter:blur(12px); animation:pageIn 0.3s both;
    `;
    this.overlay.innerHTML = `
      <div style="background:#0e1820;border:1px solid rgba(255,255,255,0.1);border-radius:20px;padding:40px;min-width:420px;max-width:90vw;">
        <h2 style="font-family:'Bebas Neue',sans-serif;font-size:2rem;letter-spacing:2px;color:#00d4e8;margin-bottom:24px;">⌨️ Keyboard Shortcuts</h2>
        ${this.shortcuts.map(s => `
          <div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.06);font-family:'DM Sans',sans-serif;">
            <span style="color:#6b7f8e;">${s.desc}</span>
            <kbd style="background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.2);border-radius:6px;padding:3px 10px;font-size:0.85rem;color:#e8edf2;">${s.key}</kbd>
          </div>
        `).join('')}
        <p style="margin-top:20px;font-size:0.8rem;color:#3a4f5c;text-align:center;font-family:'DM Sans',sans-serif;">Press ? to close</p>
      </div>
    `;
    this.overlay.onclick = e => { if (e.target === this.overlay) { this.overlay.remove(); this.overlay = null; } };
    document.body.appendChild(this.overlay);
  },
  init() {
    document.addEventListener('keydown', e => {
      if (e.target.tagName === 'INPUT') return;
      if (e.key === '?') this.showHelp();
    });
  }
};

// ── CONFETTI (#57) ──
const Confetti = {
  fire() {
    const colors = ['#00d4e8','#ffd700','#ff6b6b','#00c853','#aa00ff'];
    for (let i = 0; i < 80; i++) {
      const el = document.createElement('div');
      const size = Math.random() * 8 + 4;
      el.style.cssText = `
        position:fixed; pointer-events:none; z-index:9999;
        width:${size}px; height:${size}px; border-radius:${Math.random() > 0.5 ? '50%' : '2px'};
        background:${colors[Math.floor(Math.random() * colors.length)]};
        left:${Math.random() * 100}vw; top:-20px;
        animation: confettiFall ${1.5 + Math.random() * 2}s ${Math.random() * 0.5}s ease-in forwards;
      `;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 4000);
    }
    if (!document.getElementById('confettiStyle')) {
      const s = document.createElement('style');
      s.id = 'confettiStyle';
      s.textContent = `@keyframes confettiFall {
        to { transform: translateY(110vh) rotate(${Math.random()*720}deg); opacity:0; }
      }`;
      document.head.appendChild(s);
    }
  }
};

// ── DARK/LIGHT MODE (#49) ──
const Theme = {
  toggle() {
    const current = Store.get('primeTheme','dark');
    const next = current === 'dark' ? 'light' : 'dark';
    Store.set('primeTheme', next);
    this.apply(next);
    Toast.info(`Switched to ${next} mode`);
  },
  apply(theme) {
    if (theme === 'light') {
      document.documentElement.style.setProperty('--bg', '#f0f4f8');
      document.documentElement.style.setProperty('--card-bg', '#ffffff');
      document.documentElement.style.setProperty('--text', '#1a2535');
      document.documentElement.style.setProperty('--muted', '#8a9db0');
      document.documentElement.style.setProperty('--border', 'rgba(0,0,0,0.1)');
    } else {
      document.documentElement.style.setProperty('--bg', '#080e14');
      document.documentElement.style.setProperty('--card-bg', '#0e1820');
      document.documentElement.style.setProperty('--text', '#e8edf2');
      document.documentElement.style.setProperty('--muted', '#5a6e7e');
      document.documentElement.style.setProperty('--border', 'rgba(255,255,255,0.07)');
    }
  },
  init() { this.apply(Store.get('primeTheme','dark')); }
};

// ── PARENTAL CONTROLS (#43) ──
const Parental = {
  isLocked: () => Store.get('primeParentalEnabled', false),
  pin:      () => Store.get('primeParentalPin', '1234'),
  ratings:  ['U', 'UA', 'A'],
  allowed:  () => Store.get('primeParentalRating', 'A'),
  verify(callback) {
    if (!this.isLocked()) { callback(); return; }
    const pin = prompt('Enter Parental Control PIN:');
    if (pin === this.pin()) callback();
    else Toast.error('Incorrect PIN');
  }
};

// ── AUTO INIT ──
document.addEventListener('DOMContentLoaded', () => {
  Skeleton.injectStyle();
  Transition.init();
  Transition.enter();
  Theme.init();
  Shortcuts.init();
});
