/* ============================================================
   MOCHI STUDY 7 — Modern Bento Dashboard
   ============================================================ */
window.Study7 = window.Study7 || {};
window.Study7.Modules = window.Study7.Modules || {};

window.Study7.Modules.Dashboard = (function () {
  function render(container) {
    const state = window.Study7.Store.get();
    const { SUBJECTS, SUBJECT_CONTENT, QUOTES } = window.Study7.Data;
    const { esc, ic, subjTag } = window.Study7.UI;

    const hour = new Date().getHours();
    const greeting = hour < 12 ? 'Chào buổi sáng' : hour < 18 ? 'Chào buổi chiều' : 'Chào buổi tối';
    const quote = QUOTES[new Date().getDate() % QUOTES.length];

    const goal = state.profile.dailyXpGoal || 100;
    const pct = Math.min(100, Math.round((state.todayXp / goal) * 100));
    const dashArray = 2 * Math.PI * 27;
    const dashOffset = dashArray * (1 - pct / 100);

    const pendingTodos = state.todos.filter((t) => !t.done).slice(0, 4);
    const recentExams = state.examHistory.slice(0, 3);
    const masteredCount = Object.values(state.flashcardsMastered).filter(Boolean).length;
    const totalLessons = SUBJECTS.reduce((acc, s) => acc + ((SUBJECT_CONTENT[s.id]?.lessons || []).length), 0);

    container.innerHTML = `
      <div class="animate-in">
        <!-- Hero Bento Banner -->
        <section class="hero-banner">
          <div class="hero-text">
            <div class="hero-kicker">${ic('graduation', 14)} Lớp 7 · Kết nối tri thức</div>
            <h1 class="hero-title">${greeting}, ${esc(state.profile.name)}</h1>
            <p class="hero-sub">Hôm nay em muốn học bài mới, ôn flashcard hay làm đề thi thử?</p>
            <div class="pill-row">
              <button class="btn btn-primary" data-goto="lessons">${ic('bookOpen', 16)} Vào học</button>
              <button class="btn btn-secondary" data-goto="outlines">${ic('brain', 16)} Đề cương học thuộc</button>
              <button class="btn btn-soft" data-goto="exam">${ic('fileCheck', 16)} Làm đề thi</button>
            </div>
          </div>

          <div class="hero-right">
            <div class="goal-ring-box">
              <div class="ring-wrap">
                <svg width="66" height="66" viewBox="0 0 66 66">
                  <circle cx="33" cy="33" r="27" fill="none" stroke="var(--border-soft)" stroke-width="5.5"/>
                  <circle cx="33" cy="33" r="27" fill="none" stroke="var(--primary)" stroke-width="5.5"
                    stroke-linecap="round" stroke-dasharray="${dashArray}" stroke-dashoffset="${dashOffset}"/>
                </svg>
                <div class="ring-center mono">${pct}%</div>
              </div>
              <div>
                <div style="font-weight:700; font-size:13px;">Mục tiêu hôm nay</div>
                <div class="mono" style="font-size:12.5px; color:var(--text-secondary); font-weight:600; margin-top:2px;">${state.todayXp} / ${goal} XP</div>
                <div style="font-size:11.5px; color:${pct >= 100 ? 'var(--mint)' : 'var(--primary)'}; font-weight:700; margin-top:3px;">
                  ${pct >= 100 ? 'Đã hoàn thành mục tiêu' : `Còn ${Math.max(0, goal - state.todayXp)} XP nữa`}
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Bento KPI Stats Row -->
        <div class="grid-4" style="margin-bottom:22px;">
          <div class="stat-tile">
            <div class="stat-tile-top">
              <span style="font-size:12px; font-weight:700; color:var(--text-muted);">Lý thuyết đã học</span>
              <span class="stat-tile-icon" style="background:var(--sky-soft); color:var(--sky);">${ic('bookOpen', 17)}</span>
            </div>
            <div class="stat-tile-val mono">${state.completedLessons.length}<span style="font-size:14px; color:var(--text-muted); font-weight:600;"> / ${totalLessons}</span></div>
            <div style="font-size:12px; color:var(--text-secondary);">5 môn chuẩn KNTT</div>
          </div>

          <div class="stat-tile">
            <div class="stat-tile-top">
              <span style="font-size:12px; font-weight:700; color:var(--text-muted);">Trắc nghiệm đúng</span>
              <span class="stat-tile-icon" style="background:var(--mint-soft); color:var(--mint);">${ic('target', 17)}</span>
            </div>
            <div class="stat-tile-val mono">${state.stats.quizCorrect}</div>
            <div style="font-size:12px; color:var(--text-secondary);">${state.wrongQuestionIds.length} câu cần ôn lại</div>
          </div>

          <div class="stat-tile">
            <div class="stat-tile-top">
              <span style="font-size:12px; font-weight:700; color:var(--text-muted);">Flashcard đã thuộc</span>
              <span class="stat-tile-icon" style="background:var(--rose-soft); color:var(--rose);">${ic('layers', 17)}</span>
            </div>
            <div class="stat-tile-val mono">${masteredCount}</div>
            <div style="font-size:12px; color:var(--text-secondary);">Hỗ trợ tạo thẻ cá nhân</div>
          </div>

          <div class="stat-tile">
            <div class="stat-tile-top">
              <span style="font-size:12px; font-weight:700; color:var(--text-muted);">Bài thi đã nộp</span>
              <span class="stat-tile-icon" style="background:var(--lavender-soft); color:var(--lavender);">${ic('fileCheck', 17)}</span>
            </div>
            <div class="stat-tile-val mono">${state.examHistory.length}</div>
            <div style="font-size:12px; color:var(--text-secondary);">${state.customExams.length} đề tự tạo / nhập</div>
          </div>
        </div>

        <!-- 5 Modern Subject Squircle Cards -->
        <div class="card-header" style="margin-bottom:12px;">
          <h2 class="card-title">${ic('grid', 17)} 5 Môn Học Lớp 7</h2>
          <button class="btn btn-soft btn-sm" data-goto="lessons">Mở sổ tay công thức ${ic('arrowRight', 14)}</button>
        </div>
        <div class="grid-5" style="margin-bottom:24px;">
          ${SUBJECTS.map((s) => {
            const lessons = SUBJECT_CONTENT[s.id]?.lessons || [];
            const done = lessons.filter((l) => state.completedLessons.includes(l.id)).length;
            const p = lessons.length ? Math.round((done / lessons.length) * 100) : 0;
            return `
              <button class="subject-card" style="--subj-accent:${s.color}; --subj-bg:${s.bg};" data-open-subject="${s.id}">
                <div class="subject-icon-bubble">${ic(s.icon, 21)}</div>
                <div style="font-weight:700; font-size:15px;">${esc(s.name)}</div>
                <div style="font-size:12px; color:var(--text-secondary); line-height:1.45; flex:1;">${esc(s.shortDesc)}</div>
                <div>
                  <div style="display:flex; justify-content:space-between; font-size:11.5px; font-weight:700; color:var(--text-muted); margin-bottom:5px;">
                    <span>${done}/${lessons.length} chuyên đề</span>
                    <span class="mono">${p}%</span>
                  </div>
                  <div class="subject-progress-bar">
                    <div class="subject-progress-fill" style="width:${p}%;"></div>
                  </div>
                </div>
              </button>
            `;
          }).join('')}
        </div>

        <!-- Lower Bento Row -->
        <div class="grid-main-side">
          <!-- Today's Study Plan -->
          <div class="card">
            <div class="card-header">
              <h3 class="card-title">${ic('listChecks', 17)} Kế hoạch học hôm nay</h3>
              <button class="btn btn-soft btn-sm" data-goto="corner">Quản lý ${ic('chevronRight', 14)}</button>
            </div>
            ${pendingTodos.length === 0
              ? `<div style="text-align:center; padding:26px 12px; color:var(--text-secondary);">
                   <div style="color:var(--mint); margin-bottom:8px;">${ic('checkCircle', 32)}</div>
                   <div style="font-weight:700;">Tuyệt vời! Em đã hoàn thành hết kế hoạch hôm nay rồi.</div>
                 </div>`
              : pendingTodos.map((t) => `
                  <div class="todo-item">
                    <button class="todo-check" data-dash-todo="${t.id}" title="Đánh dấu hoàn thành"></button>
                    <div style="flex:1; min-width:0;">
                      <div class="todo-text" style="font-weight:600; font-size:13.5px; margin-bottom:4px;">${esc(t.text)}</div>
                      ${subjTag(t.subject)}
                    </div>
                  </div>
                `).join('')
            }
          </div>

          <!-- Right Column: Study Note + Recent Scores -->
          <div style="display:flex; flex-direction:column; gap:16px;">
            <div class="quote-card">
              <div style="display:flex; align-items:center; gap:6px; font-size:11.5px; font-weight:700; color:var(--primary); text-transform:uppercase; letter-spacing:0.06em; margin-bottom:8px;">
                ${ic('sparkles', 14)} Nhắc nhỏ mỗi ngày
              </div>
              <div class="quote-text">“${esc(quote)}”</div>
              <div style="display:flex; align-items:center; gap:6px; font-size:12px; color:var(--text-secondary); font-weight:600;">
                <span style="color:var(--peach); display:inline-flex;">${ic('flame', 14)}</span>
                Chuỗi học tập hiện tại: <strong>${state.streak.current} ngày</strong>
              </div>
            </div>

            <div class="card">
              <div class="card-header" style="margin-bottom:10px;">
                <h3 class="card-title">${ic('barChart', 17)} Điểm thi gần đây</h3>
                <button class="btn btn-soft btn-sm" data-goto="exam">Thi thử</button>
              </div>
              ${recentExams.length === 0
                ? `<div style="font-size:13.5px; color:var(--text-secondary); padding:6px 0;">
                     Chưa có bài thi nào.
                   </div>`
                : recentExams.map((h) => `
                    <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:10px 0; border-bottom:1px solid var(--border-soft);">
                      <div style="min-width:0;">
                        <div style="font-weight:700; font-size:13.5px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(h.title)}</div>
                        <div style="font-size:11.5px; color:var(--text-muted); margin-top:2px;">${esc(window.Study7.UI.getSubject(h.subject).name)} · ${esc(h.dateLabel)}</div>
                      </div>
                      <span class="tag mono ${h.finalScore >= 8 ? 'tag-success' : h.finalScore >= 5 ? 'tag-warning' : 'tag-danger'}" style="font-size:12.5px;">${h.finalScore.toFixed(2)} đ</span>
                    </div>
                  `).join('')
              }
            </div>
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll('[data-goto]').forEach((btn) => {
      btn.addEventListener('click', () => window.Study7.App.navigate(btn.dataset.goto));
    });
    container.querySelectorAll('[data-open-subject]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.Study7.Modules.Lessons.setActiveSubject(btn.dataset.openSubject);
        window.Study7.App.navigate('lessons');
      });
    });
    container.querySelectorAll('[data-dash-todo]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.Study7.Store.toggleTodo(btn.dataset.dashTodo);
        render(container);
      });
    });
  }

  return { render };
})();
