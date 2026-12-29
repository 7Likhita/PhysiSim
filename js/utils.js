/* ===== UTILITY FUNCTIONS ===== */

function $(selector, parent = document) {
  return parent.querySelector(selector);
}

function $$(selector, parent = document) {
  return [...parent.querySelectorAll(selector)];
}

function createEl(tag, attrs = {}, children = []) {
  const el = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === 'className') el.className = v;
    else if (k === 'innerHTML') el.innerHTML = v;
    else if (k === 'textContent') el.textContent = v;
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else el.setAttribute(k, v);
  });
  children.forEach(c => {
    if (typeof c === 'string') el.appendChild(document.createTextNode(c));
    else if (c) el.appendChild(c);
  });
  return el;
}

function showToast(message, type = 'info', duration = 3000) {
  const container = $('#toast-container');
  const toast = createEl('div', { className: `toast ${type}` });
  const icons = { success: '✓', error: '✕', info: 'ℹ' };
  toast.innerHTML = `<span>${icons[type] || 'ℹ'}</span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('hiding');
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

function typeWriter(element, text, speed = 28, callback) {
  element.innerHTML = '';
  let i = 0;
  const cursor = createEl('span', { className: 'cursor' });
  element.appendChild(document.createTextNode(''));
  element.appendChild(cursor);

  function type() {
    if (i < text.length) {
      const node = element.childNodes[0];
      node.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    } else {
      cursor.remove();
      if (callback) callback();
    }
  }
  type();
}

function createParticles() {
  const container = $('#particles');
  if (!container) return;
  container.innerHTML = '';
  const symbols = ['⚡', '🔬', '⚛️', '💡', '📐', '🔺', '∫', '∇', 'λ', 'Ω', 'φ', '≈'];
  for (let i = 0; i < 18; i++) {
    const p = createEl('div', { className: 'particle' });
    p.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    p.style.left = Math.random() * 100 + '%';
    p.style.fontSize = (0.9 + Math.random() * 1.2) + 'rem';
    p.style.animationDuration = (10 + Math.random() * 20) + 's';
    p.style.animationDelay = (Math.random() * 12) + 's';
    container.appendChild(p);
  }
}

function getProgressStorageKey() {
    const user = getCurrentUser();

    if (user && user.email) {
        return `physisim_progress_${user.email.toLowerCase()}`;
    }

    return 'physisim_progress_guest';
}

function getProgress() {
    try {
        const storageKey = getProgressStorageKey();
        const stored = localStorage.getItem(storageKey);

        if (stored) {
            return JSON.parse(stored);
        }
    } catch (e) {
        console.error("Error loading progress:", e);
    }

    return JSON.parse(JSON.stringify(DEFAULT_PROGRESS));
}

function saveProgress(progress) {
    try {
        const storageKey = getProgressStorageKey();
        localStorage.setItem(storageKey, JSON.stringify(progress));
    } catch (e) {
        console.error("Error saving progress:", e);
    }
}

function getAchievements(progress) {
  const completed = progress.completed || [];
  const circuitCount = completed.filter(id => id >= 1 && id <= 3).length;
  const opticsCount = completed.filter(id => id >= 4 && id <= 7).length;

  return ACHIEVEMENTS.map(achievement => {
    let unlocked = false;

    if (achievement.id === 'first') unlocked = completed.length >= 1;
    if (achievement.id === 'circuit') unlocked = circuitCount >= 2;
    if (achievement.id === 'optics') unlocked = opticsCount >= 2;
    if (achievement.id === 'champion') unlocked = completed.length >= 7;

    return { ...achievement, unlocked };
  });
}

function getOverallProgress(progress) {
  const values = Object.values(progress.progress);
  if (!values.length) return 0;
  return Math.round(values.reduce((a, b) => a + b, 0) / values.length);
}

function formatTime(minutes) {
  const mins = Number(minutes) || 0;
  if (mins <= 0) return '0 min';
  if (mins < 1) return `${Math.round(mins * 60)} sec`;
  const rounded = Math.round(mins * 10) / 10;
  if (rounded < 60) return `${rounded} min`;
  const h = Math.floor(rounded / 60);
  const m = Math.round(rounded % 60);
  return m ? `${h}h ${m}m` : `${h}h`;
}

// ===== ACTIVE STUDY & EXPERIMENT TIME TRACKER =====
let __physisimSessionTick = null;
let __physisimSecondAccumulator = 0;

function addStudyMinutes(minutesToAdd) {
  if (!Number.isFinite(minutesToAdd) || minutesToAdd <= 0) return;
  const progress = getProgress();
  const current = Number(progress.totalTimeMinutes) || 0;
  progress.totalTimeMinutes = Number((current + minutesToAdd).toFixed(2));
  saveProgress(progress);
}

function startStudyTimer() {
  if (__physisimSessionTick) return;
  __physisimSessionTick = setInterval(() => {
    if (document.hidden) return;
    __physisimSecondAccumulator += 5;
    if (__physisimSecondAccumulator >= 60) {
      const mins = Math.floor(__physisimSecondAccumulator / 60);
      __physisimSecondAccumulator %= 60;
      addStudyMinutes(mins);
    }
  }, 5000);
}

window.addEventListener('beforeunload', () => {
  if (__physisimSecondAccumulator > 0) {
    addStudyMinutes(__physisimSecondAccumulator / 60);
    __physisimSecondAccumulator = 0;
  }
});

// SVG icons as strings for reuse
const ICONS = {
  dashboard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>`,
  lab: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 3h6v4l4 8a3 3 0 01-2.6 4.5H7.6A3 3 0 015 15l4-8V3z"/><path d="M8 14h8"/></svg>`,
  progress: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`,
  ai: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a4 4 0 014 4v2a4 4 0 01-8 0V6a4 4 0 014-4z"/><path d="M16 10v1a4 4 0 01-8 0v-1"/><circle cx="12" cy="16" r="1"/><path d="M8 20h8"/><path d="M9 18h6"/></svg>`,
  resources: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>`,
  profile: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  logout: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
  menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
  back: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>`,
  send: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
  clear: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>`,
  flask: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 3h6v4l4 8a3 3 0 01-2.6 4.5H7.6A3 3 0 015 15l4-8V3z"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  trophy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9H4.5a2.5 2.5 0 010-5H6"/><path d="M18 9h1.5a2.5 2.5 0 000-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20 17 22"/><path d="M18 2H6v7a6 6 0 0012 0V2z"/></svg>`,
  bot: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="8" width="14" height="12" rx="3"/><circle cx="9" cy="13" r="1.5" fill="currentColor"/><circle cx="15" cy="13" r="1.5" fill="currentColor"/><path d="M9 17h6"/><path d="M12 2v3"/><path d="M8 5h8"/><path d="M5 12H3"/><path d="M21 12h-2"/></svg>`
};