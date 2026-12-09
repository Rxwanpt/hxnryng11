/* ============================================================
   MOCHI STUDY 7 — Góc Tự Học (Pomodoro, To-do, Streak & Badges)
   ============================================================ */
window.Study7 = window.Study7 || {};
window.Study7.Modules = window.Study7.Modules || {};

window.Study7.Modules.StudyCorner = (function () {
  const MODES = {
    study25: { label: 'Tập trung 25p', minutes: 25, isStudy: true },
    study45: { label: 'Học sâu 45p', minutes: 45, isStudy: true },
    shortBreak: { label: 'Nghỉ ngắn 5p', minutes: 5, isStudy: false },
    longBreak: { label: 'Nghỉ dài 15p', minutes: 15, isStudy: false }
  };

  let pomo = {
    mode: 'study25',
    totalSec: 25 * 60,
    leftSec: 25 * 60,
    running: false,
    interval: null
  };

  let todoFilter = 'all';

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function switchMode(modeKey) {
    pauseTimer();
    pomo.mode = modeKey;
    const mins = MODES[modeKey].minutes;
    pomo.totalSec = mins * 60;
    pomo.leftSec = mins * 60;
    updateLiveDom();
  }

  function startTimer() {
    if (pomo.running) return;
    pomo.running = true;
    pomo.interval = setInterval(() => {
      pomo.leftSec -= 1;
      updateLiveDom();
      if (pomo.leftSec <= 0) {
        pauseTimer();
        window.Study7.UI.playChime('done');
        const mInfo = MODES[pomo.mode];
        if (mInfo.isStudy) {
          window.Study7.Store.recordPomodoro(mInfo.minutes);
          window.Study7.UI.launchConfetti();
          switchMode('shortBreak');
        } else {
          window.Study7.UI.toast('Hết giờ nghỉ giải lao! Quay lại học thôi nào.', 'success');
          switchMode('study25');
        }
        const page = document.getElementById('page-content');
        if (window.Study7.App.getCurrentRoute() === 'corner' && page) render(page);
      }
    }, 1000);
    updateLiveDom();
  }

  function pauseTimer() {
    pomo.running = false;
    if (pomo.interval) {
      clearInterval(pomo.interval);
      pomo.interval = null;
    }
    updateLiveDom();
  }

  function updateLiveDom() {
    const { ic } = window.Study7.UI;
    const timeEl = document.getElementById('pomo-digits');
    const ringEl = document.getElementById('pomo-ring-circle');
    const btnEl = document.getElementById('btn-pomo-toggle');
    if (timeEl) timeEl.textContent = formatMMSS(pomo.leftSec);
    if (ringEl) {
      const circ = 2 * Math.PI * 100;
      const pct = pomo.totalSec ? (1 - pomo.leftSec / pomo.totalSec) : 0;
      ringEl.setAttribute('stroke-dashoffset', String(circ * (1 - pct)));
    }
    if (btnEl) {
      btnEl.innerHTML = pomo.running
        ? `${ic('pause', 14)} Tạm dừng`
        : `${ic('play', 14)} Bắt đầu tập trung`;
    }
    const topBadge = document.getElementById('topbar-pomo-pill');
    if (topBadge) {
      if (pomo.running) {
        topBadge.style.display = 'inline-flex';
        topBadge.innerHTML = `${ic('timer', 14)} <span class="mono">${formatMMSS(pomo.leftSec)}</span>`;
      } else {
        topBadge.style.display = 'none';
      }
    }
  }

  function render(container) {
    const state = window.Study7.Store.get();
    const { SUBJECTS, BADGES } = window.Study7.Data;
    const { esc, ic, subjTag, isAmbientActive } = window.Study7.UI;

    const circ = 2 * Math.PI * 100;
    const pct = pomo.totalSec ? (1 - pomo.leftSec / pomo.totalSec) : 0;
    const dashOffset = circ * (1 - pct);
    const rainOn = isAmbientActive();

    const todos = state.todos.filter((t) => {
      if (todoFilter === 'pending') return !t.done;
      if (todoFilter === 'done') return t.done;
      return true;
    });

    const last7 = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const dayLabels = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
      last7.push({
        label: dayLabels[d.getDay()],
        dayNum: d.getDate(),
        active: state.streak.activeDates.includes(key),
        isToday: i === 0
      });
    }

    container.innerHTML = `
      <div class="animate-in">
        <div class="grid-2" style="margin-bottom:20px; align-items:start;">
          <!-- POMODORO TIMER -->
          <div class="card card-accent" style="text-align:center;">
            <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:14px;">
              <h3 class="card-title">${ic('timer', 17)} Đồng Hồ Pomodoro</h3>
              <span class="tag tag-histgeo mono">${state.stats.pomodoroSessions} phiên · ${state.stats.studyMinutes}p</span>
            </div>

            <div class="pill-row" style="justify-content:center; margin-bottom:10px;">
              ${Object.keys(MODES).map((k) => `
                <button class="pill ${pomo.mode === k ? 'active' : ''}" data-pomo-mode="${k}" style="padding:6px 12px; font-size:12px;">
                  ${MODES[k].label}
                </button>
              `).join('')}
            </div>

            <div class="pomo-clock-wrap">
              <svg width="228" height="228" viewBox="0 0 228 228">
                <circle cx="114" cy="114" r="100" fill="none" stroke="var(--border-soft)" stroke-width="8"/>
                <circle id="pomo-ring-circle" cx="114" cy="114" r="100" fill="none"
                  stroke="${MODES[pomo.mode].isStudy ? 'var(--primary)' : 'var(--mint)'}"
                  stroke-width="8" stroke-linecap="round"
                  stroke-dasharray="${circ}" stroke-dashoffset="${dashOffset}"
                  style="transition: stroke-dashoffset 0.5s ease;"/>
              </svg>
              <div class="pomo-center">
                <div style="font-size:11.5px; font-weight:700; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.06em; margin-bottom:4px;">${MODES[pomo.mode].label}</div>
                <div class="pomo-time" id="pomo-digits">${formatMMSS(pomo.leftSec)}</div>
                <div style="font-size:11.5px; color:${pomo.running ? 'var(--mint)' : 'var(--text-muted)'}; font-weight:700; margin-top:4px;">
                  ${pomo.running ? 'Đang tập trung' : 'Sẵn sàng'}
                </div>
              </div>
            </div>

            <div class="pill-row" style="justify-content:center; margin-bottom:14px;">
              <button class="btn btn-primary" id="btn-pomo-toggle">
                ${pomo.running ? `${ic('pause', 14)} Tạm dừng` : `${ic('play', 14)} Bắt đầu tập trung`}
              </button>
              <button class="btn btn-soft" id="btn-pomo-reset">${ic('rotateCcw', 14)} Đặt lại</button>
            </div>

            <div style="display:flex; justify-content:center; gap:8px; flex-wrap:wrap; padding-top:14px; border-top:1px solid var(--border-soft);">
              <button class="btn ${rainOn ? 'btn-mint' : 'btn-soft'} btn-sm" id="btn-ambient-rain">
                ${ic('cloudRain', 15)} ${rainOn ? 'Đang bật tiếng mưa dịu (Tắt)' : 'Bật tiếng mưa Study With Me'}
              </button>
            </div>
          </div>

          <!-- TO-DO LIST -->
          <div class="card card-accent mint">
            <div class="card-header" style="margin-bottom:12px;">
              <h3 class="card-title">${ic('listChecks', 17)} Kế hoạch học tập</h3>
              <span class="tag tag-success">+10 XP / việc</span>
            </div>

            <form id="form-add-todo" style="display:flex; flex-direction:column; gap:8px; margin-bottom:14px;">
              <input type="text" class="input" id="todo-input" placeholder="Thêm việc cần học hôm nay... (VD: Làm 5 bài tỉ lệ thức)" required>
              <div style="display:flex; gap:8px; flex-wrap:wrap;">
                <select class="select" id="todo-subj" style="flex:1; min-width:140px; padding:8px 12px;">
                  ${SUBJECTS.map((s) => `<option value="${s.id}">${esc(s.name)}</option>`).join('')}
                </select>
                <button type="submit" class="btn btn-primary btn-sm">${ic('plus', 14)} Thêm</button>
              </div>
            </form>

            <div class="pill-row" style="margin-bottom:12px;">
              <button class="pill ${todoFilter === 'all' ? 'active' : ''}" data-tf="all" style="padding:5px 12px; font-size:12px;">Tất cả (${state.todos.length})</button>
              <button class="pill ${todoFilter === 'pending' ? 'active' : ''}" data-tf="pending" style="padding:5px 12px; font-size:12px;">Chưa xong (${state.todos.filter((t) => !t.done).length})</button>
              <button class="pill ${todoFilter === 'done' ? 'active' : ''}" data-tf="done" style="padding:5px 12px; font-size:12px;">Đã xong (${state.todos.filter((t) => t.done).length})</button>
            </div>

            <div style="max-height:300px; overflow-y:auto; padding-right:4px;">
              ${todos.length === 0 ? `
                <div style="text-align:center; padding:26px; color:var(--text-secondary); font-size:13.5px;">
                  Danh sách trống — thêm mục tiêu mới hoặc nghỉ ngơi một chút nhé.
                </div>
              ` : todos.map((t) => `
                <div class="todo-item ${t.done ? 'done' : ''}">
                  <button class="todo-check" data-todo-toggle="${t.id}">${t.done ? ic('check', 14) : ''}</button>
                  <div style="flex:1; min-width:0;">
                    <div class="todo-text" style="font-weight:600; font-size:13.5px; margin-bottom:4px;">${esc(t.text)}</div>
                    ${subjTag(t.subject)}
                  </div>
                  <button class="icon-btn" style="width:32px; height:32px;" data-todo-del="${t.id}" title="Xóa">${ic('trash', 14)}</button>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- STREAK CALENDAR -->
        <div class="card card-accent peach" style="margin-bottom:20px;">
          <div class="card-header">
            <div>
              <h3 class="card-title">${ic('flame', 17)} Chuỗi Ngày Học Liên Tiếp (Streak)</h3>
              <p style="font-size:13px; color:var(--text-secondary); margin-top:4px;">
                Hiện tại: <strong style="color:var(--peach);">${state.streak.current} ngày liên tiếp</strong> · Kỉ lục cao nhất: <strong>${state.streak.best} ngày</strong>
              </p>
            </div>
          </div>
          <div style="display:grid; grid-template-columns:repeat(7, 1fr); gap:10px; max-width:560px;">
            ${last7.map((d) => `
              <div style="text-align:center; padding:11px 6px; border-radius:14px; border:1px solid ${d.active ? 'var(--peach-border)' : 'var(--border-soft)'}; background:${d.active ? 'var(--peach-soft)' : 'var(--bg-surface-soft)'};">
                <div style="font-size:11px; font-weight:700; color:var(--text-muted);">${d.label}</div>
                <div style="margin:6px 0; color:${d.active ? 'var(--peach)' : 'var(--border-strong)'}; display:flex; justify-content:center;">
                  ${ic(d.active ? 'flame' : 'clock', 20)}
                </div>
                <div style="font-size:12px; font-weight:700;">${d.isToday ? 'Hôm nay' : d.dayNum}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- ACHIEVEMENT BADGES -->
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">${ic('award', 17)} Bộ Sưu Tập Huy Hiệu (${state.unlockedBadges.length} / ${BADGES.length})</h3>
          </div>
          <div class="grid-4">
            ${BADGES.map((b) => {
              const unlocked = state.unlockedBadges.includes(b.id) || b.check(state);
              return `
                <div class="badge-card ${unlocked ? 'unlocked' : 'locked'}">
                  <div class="badge-icon-tile">${ic(unlocked ? b.icon : 'lock', 21)}</div>
                  <div style="font-weight:700; font-size:13.5px; margin-bottom:4px;">${esc(b.title)}</div>
                  <div style="font-size:12px; color:var(--text-secondary); line-height:1.4;">${esc(b.desc)}</div>
                  <div style="margin-top:10px;">
                    <span class="tag ${unlocked ? 'tag-success' : 'tag-neutral'}">${unlocked ? 'Đã mở khóa' : 'Chưa mở'}</span>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll('[data-pomo-mode]').forEach((b) => {
      b.addEventListener('click', () => { switchMode(b.dataset.pomoMode); render(container); });
    });

    container.querySelector('#btn-pomo-toggle').addEventListener('click', () => {
      if (pomo.running) pauseTimer(); else startTimer();
      render(container);
    });

    container.querySelector('#btn-pomo-reset').addEventListener('click', () => {
      switchMode(pomo.mode);
      render(container);
    });

    container.querySelector('#btn-ambient-rain').addEventListener('click', () => {
      const nowOn = window.Study7.UI.toggleAmbientRain();
      window.Study7.UI.toast(nowOn ? 'Đã bật tiếng mưa nhẹ tập trung' : 'Đã tắt tiếng mưa');
      render(container);
    });

    container.querySelector('#form-add-todo').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = container.querySelector('#todo-input');
      const subj = container.querySelector('#todo-subj').value;
      const text = input.value.trim();
      if (!text) return;
      window.Study7.Store.addTodo({ id: 'todo-' + Date.now(), text, subject: subj, done: false });
      input.value = '';
      render(container);
    });

    container.querySelectorAll('[data-tf]').forEach((b) => {
      b.addEventListener('click', () => { todoFilter = b.dataset.tf; render(container); });
    });

    container.querySelectorAll('[data-todo-toggle]').forEach((b) => {
      b.addEventListener('click', () => { window.Study7.Store.toggleTodo(b.dataset.todoToggle); render(container); });
    });

    container.querySelectorAll('[data-todo-del]').forEach((b) => {
      b.addEventListener('click', () => { window.Study7.Store.deleteTodo(b.dataset.todoDel); render(container); });
    });
  }

  return { render };
})();
