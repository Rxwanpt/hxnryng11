/* ============================================================
   MOCHI STUDY 7 — Interactive Practice Quiz & Mistake Review
   ============================================================ */
window.Study7 = window.Study7 || {};
window.Study7.Modules = window.Study7.Modules || {};

window.Study7.Modules.Practice = (function () {
  let selectedSubject = 'math';
  let selectedLesson = 'all';
  let session = null;

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function getAllQuestions() {
    const content = window.Study7.Data.SUBJECT_CONTENT;
    const all = [];
    Object.keys(content).forEach((subjId) => {
      (content[subjId].quiz || []).forEach((q) => {
        all.push(Object.assign({ subjectId: subjId }, q));
      });
    });
    return all;
  }

  function startQuick(subjId, lessonId = 'all') {
    selectedSubject = subjId;
    selectedLesson = lessonId;
    const content = window.Study7.Data.SUBJECT_CONTENT[subjId];
    if (!content) return;
    let pool = (content.quiz || []).map((q) => Object.assign({ subjectId: subjId }, q));
    if (lessonId !== 'all') {
      const exact = pool.filter((q) => q.lessonId === lessonId);
      if (exact.length > 0) pool = exact;
    }
    startSession(shuffle(pool), `${window.Study7.UI.getSubject(subjId).name}`);
  }

  function startSession(questions, modeLabel) {
    if (!questions.length) {
      window.Study7.UI.toast('Không có câu hỏi phù hợp trong mục này', 'warning');
      return;
    }
    session = {
      questions,
      index: 0,
      selectedOption: null,
      answered: false,
      correctCount: 0,
      finished: false,
      modeLabel
    };
  }

  function render(container) {
    if (session) renderActiveSession(container);
    else renderSetup(container);
  }

  function renderSetup(container) {
    const { SUBJECTS, SUBJECT_CONTENT } = window.Study7.Data;
    const state = window.Study7.Store.get();
    const { esc, ic } = window.Study7.UI;

    const lessons = selectedSubject === 'all' ? [] : (SUBJECT_CONTENT[selectedSubject]?.lessons || []);
    const allQ = getAllQuestions();
    const wrongCount = state.wrongQuestionIds.filter((id) => allQ.some((q) => q.id === id)).length;

    container.innerHTML = `
      <div class="animate-in">
        <div class="grid-main-side">
          <div class="card card-accent">
            <h2 class="card-title" style="margin-bottom:16px;">${ic('target', 18)} Luyện tập trắc nghiệm</h2>

            <div class="form-group">
              <label class="form-label">1. Chọn môn học</label>
              <div class="pill-row">
                <button class="pill ${selectedSubject === 'all' ? 'active' : ''}" data-p-subj="all">${ic('grid', 14)} Tổng hợp 5 môn</button>
                ${SUBJECTS.map((s) => `
                  <button class="pill ${selectedSubject === s.id ? 'active' : ''}" data-p-subj="${s.id}">${ic(s.icon, 14)} ${esc(s.name)}</button>
                `).join('')}
              </div>
            </div>

            ${lessons.length ? `
              <div class="form-group">
                <label class="form-label">2. Chọn chuyên đề / chương</label>
                <select id="p-lesson-select" class="select">
                  <option value="all" ${selectedLesson === 'all' ? 'selected' : ''}>Tất cả các chương trong môn này</option>
                  ${lessons.map((l) => `<option value="${l.id}" ${selectedLesson === l.id ? 'selected' : ''}>${esc(l.chapter)} — ${esc(l.title)}</option>`).join('')}
                </select>
              </div>
            ` : ''}

            <div class="form-group" style="margin-bottom:0;">
              <label class="form-label">${lessons.length ? '3.' : '2.'} Số lượng câu hỏi</label>
              <div class="pill-row">
                <button class="btn btn-primary" data-start-count="5">${ic('zap', 15)} Luyện nhanh 5 câu</button>
                <button class="btn btn-secondary" data-start-count="10">${ic('sparkles', 15)} Luyện chuẩn 10 câu</button>
                <button class="btn btn-soft" data-start-count="99">${ic('layers', 15)} Làm hết ngân hàng</button>
              </div>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:16px;">
            <div class="card card-accent mint">
              <h3 class="card-title" style="margin-bottom:8px;">${ic('rotateCcw', 17)} Ôn lại câu hay sai</h3>
              <p style="font-size:13.5px; color:var(--text-secondary); margin-bottom:14px;">
                Hiện có <strong class="mono" style="color:var(--rose); font-size:15px;">${wrongCount}</strong> câu từng làm nhầm. Khi trả lời đúng lại, câu đó sẽ tự động được gỡ khỏi danh sách này.
              </p>
              <button class="btn btn-mint" id="btn-review-wrong" style="width:100%;" ${wrongCount === 0 ? 'disabled' : ''}>
                ${wrongCount === 0 ? `${ic('checkCircle', 15)} Chưa có câu sai nào` : `${ic('rotateCcw', 15)} Ôn lại ngay ${wrongCount} câu sai`}
              </button>
            </div>

            <div class="card">
              <h3 class="card-title" style="margin-bottom:12px;">${ic('barChart', 17)} Phong độ luyện tập</h3>
              <div style="display:flex; justify-content:space-between; margin-bottom:8px; font-weight:600; font-size:13.5px;">
                <span style="color:var(--text-secondary);">Tổng câu đã làm</span>
                <strong class="mono">${state.stats.quizTotal}</strong>
              </div>
              <div style="display:flex; justify-content:space-between; margin-bottom:8px; font-weight:600; font-size:13.5px;">
                <span style="color:var(--text-secondary);">Trả lời đúng</span>
                <strong class="mono" style="color:var(--mint);">${state.stats.quizCorrect}</strong>
              </div>
              <div style="display:flex; justify-content:space-between; font-weight:600; font-size:13.5px;">
                <span style="color:var(--text-secondary);">Độ chính xác</span>
                <strong class="mono" style="color:var(--primary);">${state.stats.quizTotal ? Math.round((state.stats.quizCorrect / state.stats.quizTotal) * 100) : 0}%</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll('[data-p-subj]').forEach((b) => {
      b.addEventListener('click', () => {
        selectedSubject = b.dataset.pSubj;
        selectedLesson = 'all';
        render(container);
      });
    });

    const lessonSel = container.querySelector('#p-lesson-select');
    if (lessonSel) {
      lessonSel.addEventListener('change', (e) => {
        selectedLesson = e.target.value;
      });
    }

    container.querySelectorAll('[data-start-count]').forEach((b) => {
      b.addEventListener('click', () => {
        const limit = parseInt(b.dataset.startCount, 10);
        let pool = getAllQuestions();
        if (selectedSubject !== 'all') {
          pool = pool.filter((q) => q.subjectId === selectedSubject);
          if (selectedLesson !== 'all') {
            const subPool = pool.filter((q) => q.lessonId === selectedLesson);
            if (subPool.length > 0) pool = subPool;
          }
        }
        const picked = shuffle(pool).slice(0, limit);
        const label = selectedSubject === 'all' ? 'Tổng hợp 5 môn' : window.Study7.UI.getSubject(selectedSubject).name;
        startSession(picked, label);
        render(container);
      });
    });

    const wrongBtn = container.querySelector('#btn-review-wrong');
    if (wrongBtn) {
      wrongBtn.addEventListener('click', () => {
        const wrongQs = getAllQuestions().filter((q) => state.wrongQuestionIds.includes(q.id));
        startSession(shuffle(wrongQs), 'Ôn câu hay sai');
        render(container);
      });
    }
  }

  function renderActiveSession(container) {
    const { esc, nl2br, ic, subjTag, renderMascotSVG } = window.Study7.UI;

    if (session.finished) {
      const total = session.questions.length;
      const pct = Math.round((session.correctCount / total) * 100);
      container.innerHTML = `
        <div class="card animate-in" style="max-width:600px; margin:0 auto; text-align:center; padding:36px 26px;">
          <div style="margin-bottom:14px;">${renderMascotSVG(pct >= 70 ? 'celebrate' : 'happy', 88)}</div>
          <h2 style="font-size:22px; margin-bottom:8px;">${pct >= 80 ? 'Xuất sắc quá em ơi!' : pct >= 50 ? 'Làm rất tốt rồi đó!' : 'Cố lên, mình ôn lại thêm nha!'}</h2>
          <p style="color:var(--text-secondary); font-weight:600; margin-bottom:22px;">
            Trả lời đúng <strong class="mono" style="color:var(--mint); font-size:17px;">${session.correctCount} / ${total}</strong> câu (${pct}%) · ${esc(session.modeLabel)}
          </p>
          <div class="pill-row" style="justify-content:center;">
            <button class="btn btn-primary" id="btn-quiz-again">${ic('rotateCcw', 15)} Luyện thêm lượt mới</button>
            <button class="btn btn-soft" id="btn-quiz-exit">${ic('arrowLeft', 15)} Chọn lại môn</button>
          </div>
        </div>
      `;
      container.querySelector('#btn-quiz-again').addEventListener('click', () => {
        startSession(shuffle(session.questions), session.modeLabel);
        render(container);
      });
      container.querySelector('#btn-quiz-exit').addEventListener('click', () => {
        session = null;
        render(container);
      });
      return;
    }

    const q = session.questions[session.index];
    const letters = ['A', 'B', 'C', 'D'];
    const progressPct = Math.round(((session.index + (session.answered ? 1 : 0)) / session.questions.length) * 100);

    container.innerHTML = `
      <div class="animate-in" style="max-width:740px; margin:0 auto;">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; margin-bottom:14px;">
          <button class="btn btn-soft btn-sm" id="btn-quiz-quit">${ic('arrowLeft', 14)} Chọn lại</button>
          <div class="mono" style="font-weight:700; font-size:13.5px; color:var(--text-secondary);">
            Câu ${session.index + 1} / ${session.questions.length} · Đúng: <span style="color:var(--mint);">${session.correctCount}</span>
          </div>
        </div>

        <div class="subject-progress-bar" style="height:7px; margin-bottom:18px;">
          <div class="subject-progress-fill" style="width:${progressPct}%; background:var(--primary-grad);"></div>
        </div>

        <div class="card" style="padding:26px;">
          <div class="pill-row" style="margin-bottom:12px;">
            ${subjTag(q.subjectId)}
            <span class="tag tag-neutral">${esc(q.level || 'Thông hiểu')}</span>
          </div>

          <h3 style="font-size:17.5px; line-height:1.5; margin-bottom:18px;">${nl2br(q.question)}</h3>

          <div>
            ${q.options.map((opt, idx) => {
              let cls = '';
              if (session.answered) {
                if (idx === q.answer) cls = 'correct';
                else if (idx === session.selectedOption && idx !== q.answer) cls = 'wrong';
              }
              return `
                <button class="quiz-option ${cls}" data-opt="${idx}" ${session.answered ? 'disabled' : ''}>
                  <span class="opt-letter">${letters[idx]}</span>
                  <span>${esc(opt)}</span>
                </button>
              `;
            }).join('')}
          </div>

          ${session.answered ? `
            <div class="explain-box">
              <div style="display:flex; align-items:center; gap:6px; font-weight:700; margin-bottom:6px; color:${session.selectedOption === q.answer ? 'var(--mint)' : 'var(--danger)'};">
                ${session.selectedOption === q.answer
                  ? `${ic('checkCircle', 16)} Chính xác! (+10 XP)`
                  : `${ic('xCircle', 16)} Chưa đúng. Đáp án đúng là ${letters[q.answer]}.`}
              </div>
              <div><strong>Giải thích:</strong> ${nl2br(q.explanation)}</div>
            </div>
            <div style="display:flex; justify-content:flex-end; margin-top:16px;">
              <button class="btn btn-primary" id="btn-quiz-next">
                ${session.index < session.questions.length - 1 ? `Câu tiếp theo ${ic('arrowRight', 15)}` : `${ic('award', 15)} Xem kết quả`}
              </button>
            </div>
          ` : ''}
        </div>
      </div>
    `;

    container.querySelector('#btn-quiz-quit').addEventListener('click', () => {
      session = null;
      render(container);
    });

    container.querySelectorAll('[data-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (session.answered) return;
        const chosen = parseInt(btn.dataset.opt, 10);
        session.selectedOption = chosen;
        session.answered = true;
        const isCorrect = chosen === q.answer;
        if (isCorrect) {
          session.correctCount += 1;
          window.Study7.UI.playChime('correct');
        }
        window.Study7.Store.recordQuizAnswer(q.id, isCorrect);
        render(container);
      });
    });

    const nextBtn = container.querySelector('#btn-quiz-next');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (session.index < session.questions.length - 1) {
          session.index += 1;
          session.selectedOption = null;
          session.answered = false;
        } else {
          session.finished = true;
          if (session.correctCount / session.questions.length >= 0.7) {
            window.Study7.UI.launchConfetti();
            window.Study7.UI.playChime('done');
          }
        }
        render(container);
      });
    }
  }

  return { render, startQuick };
})();
