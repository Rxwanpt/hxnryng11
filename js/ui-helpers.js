/* ============================================================
   MOCHI STUDY 7 — UI Helpers, Vector Badges, Audio & Confetti
   ============================================================ */
window.Study7 = window.Study7 || {};

(function () {
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function nl2br(str) {
    return esc(str).replace(/\n/g, '<br>');
  }

  function ic(name, size = 16, cls = '') {
    return window.Study7.Icons ? window.Study7.Icons.get(name, size, cls) : '';
  }

  function getSubject(id) {
    const list = window.Study7.Data.SUBJECTS || [];
    return list.find((s) => s.id === id) || list[0];
  }

  function subjTag(subjOrId) {
    const s = typeof subjOrId === 'string' ? getSubject(subjOrId) : subjOrId;
    if (!s) return '';
    return `<span class="tag ${s.tagClass}">${ic(s.icon, 13)} ${esc(s.name)}</span>`;
  }

  function toast(message, type = 'default') {
    const stack = document.getElementById('toast-stack');
    if (!stack) return;
    const iconName = type === 'success' ? 'checkCircle' : type === 'warning' ? 'alert' : 'sparkles';
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.innerHTML = `${ic(iconName, 16)}<span>${esc(message)}</span>`;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'all 0.22s ease';
      setTimeout(() => el.remove(), 240);
    }, 3000);
  }

  // Modern Minimalist Geometric Mochi Companion Badge (flat soft-gradient vector)
  function renderMascotSVG(mood = 'happy', size = 84) {
    const gradId = 'mg-' + Math.random().toString(36).slice(2, 7);
    const eyes = mood === 'celebrate'
      ? `<path d="M35 53 Q40 47 45 53" fill="none" stroke="#1E1B4B" stroke-width="2.6" stroke-linecap="round"/>
         <path d="M55 53 Q60 47 65 53" fill="none" stroke="#1E1B4B" stroke-width="2.6" stroke-linecap="round"/>`
      : mood === 'study'
      ? `<circle cx="40" cy="52" r="7.5" fill="rgba(255,255,255,0.35)" stroke="#1E1B4B" stroke-width="2"/>
         <circle cx="60" cy="52" r="7.5" fill="rgba(255,255,255,0.35)" stroke="#1E1B4B" stroke-width="2"/>
         <line x1="47.5" y1="52" x2="52.5" y2="52" stroke="#1E1B4B" stroke-width="2"/>
         <circle cx="40" cy="52" r="2.2" fill="#1E1B4B"/><circle cx="60" cy="52" r="2.2" fill="#1E1B4B"/>`
      : `<circle cx="40" cy="52" r="3" fill="#1E1B4B"/>
         <circle cx="60" cy="52" r="3" fill="#1E1B4B"/>`;

    return `
      <svg width="${size}" height="${size}" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="${gradId}" x1="12" y1="12" x2="88" y2="88" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#A78BFA"/>
            <stop offset="100%" stop-color="#FB7185"/>
          </linearGradient>
        </defs>
        <rect x="8" y="8" width="84" height="84" rx="26" fill="url(#${gradId})"/>
        <path d="M29 44 L25 25 L43 34 Z" fill="#FFFFFF"/>
        <path d="M71 44 L75 25 L57 34 Z" fill="#FFFFFF"/>
        <ellipse cx="50" cy="56" rx="28" ry="23" fill="#FFFFFF"/>
        <ellipse cx="33" cy="59" rx="4.2" ry="2.4" fill="#FBCFE8"/>
        <ellipse cx="67" cy="59" rx="4.2" ry="2.4" fill="#FBCFE8"/>
        ${eyes}
        <path d="M46 60 Q50 63.5 54 60" fill="none" stroke="#EC4899" stroke-width="2.2" stroke-linecap="round"/>
      </svg>
    `;
  }

  // Confetti
  function launchConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#7C5CFC', '#F43F7E', '#10B981', '#F59E0B', '#3B82F6', '#A78BFA'];
    const pieces = Array.from({ length: 70 }, () => ({
      x: Math.random() * canvas.width,
      y: -10 - Math.random() * 140,
      r: 4 + Math.random() * 4.5,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 3.5,
      vy: 2.8 + Math.random() * 3.4,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.16
    }));
    let frame = 0;
    function tick() {
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.04;
        p.rot += p.vrot;
        if (p.y < canvas.height + 20) alive = true;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.r, -p.r * 0.55, p.r * 2, p.r * 1.1);
        ctx.restore();
      });
      if (alive && frame < 150) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(tick);
  }

  // Gentle Web Audio Bell Chime
  function playChime(kind = 'done') {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = kind === 'correct' ? [523.25, 659.25] : [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        const start = ctx.currentTime + i * 0.11;
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.exponentialRampToValueAtTime(0.1, start + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.48);
      });
    } catch (e) {}
  }

  // Ambient Rain / Brown Noise for Pomodoro Focus
  let ambientCtx = null;
  let ambientSource = null;
  let ambientGain = null;
  let ambientActive = false;

  function toggleAmbientRain() {
    if (ambientActive) {
      try {
        if (ambientSource) ambientSource.stop();
        if (ambientCtx) ambientCtx.close();
      } catch (e) {}
      ambientCtx = null;
      ambientSource = null;
      ambientGain = null;
      ambientActive = false;
      return false;
    }
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      ambientCtx = new AudioCtx();
      const bufferSize = ambientCtx.sampleRate * 3;
      const buffer = ambientCtx.createBuffer(1, bufferSize, ambientCtx.sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0.0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.025 * white) / 1.025;
        lastOut = data[i];
        data[i] *= 2.8;
      }
      ambientSource = ambientCtx.createBufferSource();
      ambientSource.buffer = buffer;
      ambientSource.loop = true;
      const filter = ambientCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 650;
      ambientGain = ambientCtx.createGain();
      ambientGain.gain.value = 0.14;
      ambientSource.connect(filter);
      filter.connect(ambientGain);
      ambientGain.connect(ambientCtx.destination);
      ambientSource.start();
      ambientActive = true;
      return true;
    } catch (e) {
      return false;
    }
  }

  function isAmbientActive() {
    return ambientActive;
  }

  function speakEnglish(text) {
    if (!('speechSynthesis' in window)) {
      toast('Trình duyệt chưa hỗ trợ đọc phát âm tự động', 'warning');
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-GB';
    u.rate = 0.92;
    window.speechSynthesis.speak(u);
  }

  function openModal(title, bodyHtml, wide = false) {
    closeModal();
    const backdrop = document.createElement('div');
    backdrop.id = 'study7-modal';
    backdrop.className = 'modal-backdrop';
    backdrop.innerHTML = `
      <div class="modal-box ${wide ? 'wide' : ''}" role="dialog" aria-modal="true">
        <div class="modal-header">
          <h3 style="display:flex; align-items:center; gap:8px;">${title}</h3>
          <button class="icon-btn" id="modal-close-btn" title="Đóng">${ic('x', 16)}</button>
        </div>
        <div class="modal-body">${bodyHtml}</div>
      </div>
    `;
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal();
    });
    document.body.appendChild(backdrop);
    document.getElementById('modal-close-btn').addEventListener('click', closeModal);
    return backdrop;
  }

  function closeModal() {
    const existing = document.getElementById('study7-modal');
    if (existing) existing.remove();
  }

  window.Study7.UI = {
    esc,
    nl2br,
    ic,
    getSubject,
    subjTag,
    toast,
    renderMascotSVG,
    launchConfetti,
    playChime,
    toggleAmbientRain,
    isAmbientActive,
    speakEnglish,
    openModal,
    closeModal
  };
})();
