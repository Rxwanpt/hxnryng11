/* ============================================================
   MOCHI STUDY 7 — Lessons & Formula / Vocabulary Handbook
   ============================================================ */
window.Study7 = window.Study7 || {};
window.Study7.Modules = window.Study7.Modules || {};

window.Study7.Modules.Lessons = (function () {
  let subtab = 'theory';
  let activeSubject = 'math';
  let activeLessonId = null;
  let searchQuery = '';
  let handbookFilter = 'all';
  let noteLookup = {};

  function setActiveSubject(subjId) {
    activeSubject = subjId;
    activeLessonId = null;
    subtab = 'theory';
  }

  function render(container) {
    const { SUBJECTS, SUBJECT_CONTENT } = window.Study7.Data;
    const state = window.Study7.Store.get();
    const { ic, getSubject } = window.Study7.UI;

    const subjData = SUBJECT_CONTENT[activeSubject] || { lessons: [] };
    const lessons = subjData.lessons || [];
    if (!activeLessonId || !lessons.some((l) => l.id === activeLessonId)) {
      activeLessonId = lessons[0] ? lessons[0].id : null;
    }
    const currentLesson = lessons.find((l) => l.id === activeLessonId);
    const subjMeta = getSubject(activeSubject);

    container.innerHTML = `
      <div class="animate-in">
        <div class="subtabs">
          <button class="subtab ${subtab === 'theory' ? 'active' : ''}" data-subtab="theory">${ic('bookOpen', 15)} Tóm tắt lý thuyết KNTT</button>
          <button class="subtab ${subtab === 'handbook' ? 'active' : ''}" data-subtab="handbook">${ic('bookmark', 15)} Sổ tay công thức & từ vựng (${state.bookmarkedNotes.length})</button>
        </div>

        ${subtab === 'theory' ? renderTheoryView(SUBJECTS, lessons, currentLesson, subjMeta, state) : renderHandbookView(SUBJECTS, SUBJECT_CONTENT, state)}
      </div>
    `;

    container.querySelectorAll('[data-subtab]').forEach((b) => {
      b.addEventListener('click', () => {
        subtab = b.dataset.subtab;
        render(container);
      });
    });

    if (subtab === 'theory') {
      container.querySelectorAll('[data-subj]').forEach((b) => {
        b.addEventListener('click', () => {
          activeSubject = b.dataset.subj;
          activeLessonId = null;
          render(container);
        });
      });
      container.querySelectorAll('[data-lesson]').forEach((b) => {
        b.addEventListener('click', () => {
          activeLessonId = b.dataset.lesson;
          render(container);
        });
      });
      const completeBtn = container.querySelector('#btn-toggle-lesson');
      if (completeBtn && currentLesson) {
        completeBtn.addEventListener('click', () => {
          const isNowDone = window.Study7.Store.toggleLessonComplete(currentLesson.id);
          if (isNowDone) window.Study7.UI.playChime('correct');
          render(container);
        });
      }
      const goQuizBtn = container.querySelector('#btn-lesson-quiz');
      if (goQuizBtn && currentLesson) {
        goQuizBtn.addEventListener('click', () => {
          window.Study7.Modules.Practice.startQuick(activeSubject, currentLesson.id);
          window.Study7.App.navigate('practice');
        });
      }
      container.querySelectorAll('[data-bookmark]').forEach((b) => {
        b.addEventListener('click', () => {
          const payload = noteLookup[b.dataset.bookmark];
          if (!payload) return;
          const added = window.Study7.Store.toggleBookmarkNote(payload.key, payload);
          window.Study7.UI.toast(added ? 'Đã ghim vào Sổ tay cá nhân' : 'Đã bỏ ghim khỏi Sổ tay', added ? 'success' : 'default');
          render(container);
        });
      });
      container.querySelectorAll('[data-speak]').forEach((b) => {
        b.addEventListener('click', () => window.Study7.UI.speakEnglish(b.dataset.speak));
      });
    } else {
      const searchInput = container.querySelector('#handbook-search');
      if (searchInput) {
        searchInput.addEventListener('input', (e) => {
          searchQuery = e.target.value;
          const listWrap = container.querySelector('#handbook-list-wrap');
          if (listWrap) listWrap.innerHTML = buildHandbookItems(SUBJECT_CONTENT, window.Study7.Store.get());
          bindHandbookItemEvents(container);
        });
      }
      container.querySelectorAll('[data-hb-filter]').forEach((b) => {
        b.addEventListener('click', () => {
          handbookFilter = b.dataset.hbFilter;
          render(container);
        });
      });
      bindHandbookItemEvents(container);
    }

    function bindHandbookItemEvents(root) {
      root.querySelectorAll('[data-bookmark]').forEach((b) => {
        b.addEventListener('click', () => {
          const payload = noteLookup[b.dataset.bookmark];
          if (!payload) return;
          window.Study7.Store.toggleBookmarkNote(payload.key, payload);
          render(container);
        });
      });
      root.querySelectorAll('[data-speak]').forEach((b) => {
        b.addEventListener('click', () => window.Study7.UI.speakEnglish(b.dataset.speak));
      });
    }
  }

  function renderTheoryView(SUBJECTS, lessons, currentLesson, subjMeta, state) {
    const { esc, nl2br, ic, subjTag } = window.Study7.UI;
    const isDone = currentLesson && state.completedLessons.includes(currentLesson.id);

    return `
      <div class="pill-row" style="margin-bottom:18px;">
        ${SUBJECTS.map((s) => `
          <button class="pill ${s.id === activeSubject ? 'active' : ''}" data-subj="${s.id}">
            ${ic(s.icon, 14)} ${esc(s.name)}
          </button>
        `).join('')}
      </div>

      <div class="lesson-layout">
        <aside class="lesson-list-panel">
          ${lessons.map((l) => {
            const done = state.completedLessons.includes(l.id);
            return `
              <button class="lesson-nav-item ${l.id === activeLessonId ? 'active' : ''}" data-lesson="${l.id}">
                <span class="chapter-lbl">
                  <span>${esc(l.chapter)}</span>
                  <span style="display:inline-flex; align-items:center; gap:4px; color:${done ? 'var(--mint)' : 'var(--text-muted)'};">
                    ${done ? `${ic('checkCircle', 13)} Đã học` : 'Chưa học'}
                  </span>
                </span>
                <span class="lesson-title-sm">${esc(l.title)}</span>
              </button>
            `;
          }).join('')}
        </aside>

        ${currentLesson ? `
          <article class="notebook-sheet">
            <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:14px; flex-wrap:wrap; margin-bottom:18px;">
              <div>
                <div class="pill-row" style="margin-bottom:8px;">
                  ${subjTag(subjMeta)}
                  <span class="tag tag-neutral">${esc(currentLesson.chapter)}</span>
                </div>
                <h2 style="font-size:22px;">${esc(currentLesson.title)}</h2>
              </div>
              <div class="pill-row">
                <button class="btn ${isDone ? 'btn-mint' : 'btn-primary'} btn-sm" id="btn-toggle-lesson">
                  ${isDone ? `${ic('check', 15)} Đã học xong` : `${ic('checkCircle', 15)} Đánh dấu đã học`}
                </button>
                <button class="btn btn-secondary btn-sm" id="btn-lesson-quiz">${ic('target', 15)} Luyện bài này</button>
              </div>
            </div>

            <div style="display:flex; gap:12px; align-items:flex-start; font-size:15px; background:var(--lavender-soft); border:1px solid var(--lavender-border); padding:15px 18px; border-radius:14px; font-weight:500; line-height:1.7;">
              <span style="color:var(--primary); margin-top:3px;">${ic('lightbulb', 18)}</span>
              <span>${esc(currentLesson.summary)}</span>
            </div>

            <div class="lesson-section">
              <h3 class="lesson-section-title">${ic('listChecks', 17)} Kiến thức cần nhớ</h3>
              <ol class="keypoint-list">
                ${currentLesson.keyPoints.map((kp, idx) => `
                  <li>
                    <span class="keypoint-num">${idx + 1}</span>
                    <span>${esc(kp)}</span>
                  </li>
                `).join('')}
              </ol>
            </div>

            ${currentLesson.formulas && currentLesson.formulas.length ? `
              <div class="lesson-section">
                <h3 class="lesson-section-title">${ic('bookmark', 17)} Công thức & Quy tắc</h3>
                <div class="formula-box">
                  ${currentLesson.formulas.map((f, idx) => {
                    const key = `${currentLesson.id}-f-${idx}`;
                    const starred = state.bookmarkedNotes.some((n) => n.key === key);
                    noteLookup[key] = {
                      key,
                      subject: activeSubject,
                      title: f.label,
                      expr: f.expr,
                      note: f.note
                    };
                    return `
                      <div class="formula-item">
                        <div style="flex:1; min-width:0;">
                          <div style="font-size:14.5px; font-weight:700;">${esc(f.label)}</div>
                          <div class="formula-code">${nl2br(f.expr)}</div>
                          ${f.note ? `<div style="font-size:13.5px; color:var(--text-secondary); margin-top:6px;">${esc(f.note)}</div>` : ''}
                        </div>
                        <button class="icon-btn" style="${starred ? 'color:var(--warning); border-color:var(--lemon-border); background:var(--lemon-soft);' : ''}" data-bookmark="${esc(key)}" title="${starred ? 'Bỏ ghim' : 'Ghim vào Sổ tay'}">
                          ${ic(starred ? 'starFilled' : 'star', 16)}
                        </button>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            ` : ''}

            ${currentLesson.vocabTable && currentLesson.vocabTable.length ? `
              <div class="lesson-section">
                <h3 class="lesson-section-title">${ic('bookOpen', 17)} Từ vựng & Khái niệm</h3>
                <table class="vocab-table">
                  <thead>
                    <tr>
                      <th>Thuật ngữ / Từ mới</th>
                      <th>Ý nghĩa / Đặc điểm</th>
                      <th>Ghi chú</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${currentLesson.vocabTable.map((row) => {
                      const cleanSpeak = activeSubject === 'english' ? row.term.split('/')[0].trim() : '';
                      return `
                        <tr>
                          <td style="font-weight:700;">
                            ${esc(row.term)}
                            ${cleanSpeak ? `<button class="btn btn-soft btn-sm" style="padding:3px 7px; margin-left:6px;" data-speak="${esc(cleanSpeak)}" title="Nghe phát âm">${ic('volume', 13)}</button>` : ''}
                          </td>
                          <td>${esc(row.meaning)}</td>
                          <td style="color:var(--text-secondary); font-size:13.5px;">${esc(row.note)}</td>
                        </tr>
                      `;
                    }).join('')}
                  </tbody>
                </table>
              </div>
            ` : ''}

            ${currentLesson.example ? `
              <div class="lesson-section">
                <div class="example-callout">
                  <div style="display:flex; align-items:center; gap:7px; font-weight:700; color:var(--peach); margin-bottom:8px;">
                    ${ic('edit', 16)} Ví dụ minh họa
                  </div>
                  <div style="font-weight:600; margin-bottom:8px;">${nl2br(currentLesson.example.prompt)}</div>
                  <div style="color:var(--text-secondary); line-height:1.75;"><strong>Lời giải:</strong><br>${nl2br(currentLesson.example.solution)}</div>
                </div>
              </div>
            ` : ''}

            ${currentLesson.tip ? `
              <div class="tip-callout" style="margin-top:18px;">
                <span style="color:var(--mint); margin-top:3px;">${ic('sparkles', 17)}</span>
                <div><strong style="color:var(--mint);">Mẹo nhớ nhanh:</strong> ${esc(currentLesson.tip)}</div>
              </div>
            ` : ''}
          </article>
        ` : ''}
      </div>
    `;
  }

  function renderHandbookView(SUBJECTS, SUBJECT_CONTENT, state) {
    const { esc, ic } = window.Study7.UI;
    return `
      <div class="card" style="margin-bottom:18px;">
        <div style="display:flex; gap:12px; flex-wrap:wrap; align-items:center; margin-bottom:16px;">
          <div style="position:relative; flex:1; min-width:240px; max-width:380px;">
            <span style="position:absolute; left:12px; top:50%; transform:translateY(-50%); color:var(--text-muted); pointer-events:none;">${ic('search', 16)}</span>
            <input type="text" id="handbook-search" class="input" style="padding-left:36px;" value="${esc(searchQuery)}" placeholder="Tìm nhanh công thức, từ vựng, hóa trị, lịch sử...">
          </div>
          <div class="pill-row">
            <button class="pill ${handbookFilter === 'all' ? 'active' : ''}" data-hb-filter="all">Tất cả</button>
            <button class="pill ${handbookFilter === 'bookmarked' ? 'active' : ''}" data-hb-filter="bookmarked">${ic('star', 14)} Đã ghim (${state.bookmarkedNotes.length})</button>
            ${SUBJECTS.map((s) => `
              <button class="pill ${handbookFilter === s.id ? 'active' : ''}" data-hb-filter="${s.id}">${ic(s.icon, 14)} ${esc(s.name)}</button>
            `).join('')}
          </div>
        </div>
        <div id="handbook-list-wrap">${buildHandbookItems(SUBJECT_CONTENT, state)}</div>
      </div>
    `;
  }

  function buildHandbookItems(SUBJECT_CONTENT, state) {
    const { esc, nl2br, ic, subjTag } = window.Study7.UI;
    const q = searchQuery.trim().toLowerCase();
    const items = [];

    if (handbookFilter === 'bookmarked') {
      state.bookmarkedNotes.forEach((n) => items.push(n));
    } else {
      Object.keys(SUBJECT_CONTENT).forEach((subjId) => {
        if (handbookFilter !== 'all' && handbookFilter !== subjId) return;
        const lessons = SUBJECT_CONTENT[subjId].lessons || [];
        lessons.forEach((l) => {
          (l.formulas || []).forEach((f, idx) => {
            items.push({
              key: `${l.id}-f-${idx}`,
              subject: subjId,
              title: f.label,
              expr: f.expr,
              note: `${l.chapter} · ${f.note || ''}`
            });
          });
          (l.vocabTable || []).forEach((v, idx) => {
            items.push({
              key: `${l.id}-v-${idx}`,
              subject: subjId,
              title: v.term,
              expr: v.meaning,
              note: `${l.chapter} · ${v.note || ''}`,
              speak: subjId === 'english' ? v.term.split('/')[0].trim() : ''
            });
          });
        });
      });
    }

    const filtered = items.filter((it) => {
      if (!q) return true;
      return `${it.title} ${it.expr} ${it.note}`.toLowerCase().includes(q);
    });

    if (filtered.length === 0) {
      return `
        <div style="text-align:center; padding:36px 14px; color:var(--text-secondary);">
          <div style="color:var(--text-muted); margin-bottom:8px;">${ic('bookmark', 32)}</div>
          <div style="font-weight:700;">${handbookFilter === 'bookmarked' ? 'Em chưa ghim mục nào. Hãy bấm biểu tượng ngôi sao ở phần Lý thuyết để lưu lại các công thức hay quên nhé.' : 'Không tìm thấy mục nào khớp từ khóa này.'}</div>
        </div>
      `;
    }

    return `
      <div class="grid-2">
        ${filtered.map((it) => {
          const starred = state.bookmarkedNotes.some((n) => n.key === it.key);
          noteLookup[it.key] = { key: it.key, subject: it.subject, title: it.title, expr: it.expr, note: it.note };
          return `
            <div style="padding:15px 16px; border-radius:16px; background:var(--bg-surface-soft); border:1px solid var(--border-soft); display:flex; flex-direction:column; gap:6px;">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
                ${subjTag(it.subject)}
                <div style="display:flex; gap:6px;">
                  ${it.speak ? `<button class="icon-btn" style="width:32px;height:32px;" data-speak="${esc(it.speak)}" title="Nghe phát âm">${ic('volume', 14)}</button>` : ''}
                  <button class="icon-btn" style="width:32px;height:32px; ${starred ? 'color:var(--warning); border-color:var(--lemon-border); background:var(--lemon-soft);' : ''}" data-bookmark="${esc(it.key)}" title="Ghim / Bỏ ghim">${ic(starred ? 'starFilled' : 'star', 14)}</button>
                </div>
              </div>
              <div style="font-weight:700; font-size:14px;">${esc(it.title)}</div>
              <div class="formula-code" style="align-self:flex-start;">${nl2br(it.expr)}</div>
              <div style="font-size:12px; color:var(--text-muted); font-weight:600;">${esc(it.note)}</div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  return { render, setActiveSubject };
})();
