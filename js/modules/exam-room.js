/* ============================================================
   MOCHI STUDY 7 — Phòng Thi Trực Tuyến, Sinh Đề BGD & Tự Thêm Đề
   ============================================================ */
window.Study7 = window.Study7 || {};
window.Study7.Modules = window.Study7.Modules || {};

window.Study7.Modules.ExamRoom = (function () {
  let subtab = 'library'; // 'library' | 'create' | 'history'
  let createMode = 'paste'; // 'paste' | 'builder'
  let sampleFilter = 'all';

  let genState = {
    subject: 'math',
    preset: 'midterm',
    mcq: 10,
    tf: 2,
    sa: 3,
    essay: 1,
    minutes: 45
  };

  let pasteDraft = {
    title: '',
    subject: 'math',
    durationMinutes: 45,
    rawText: '',
    parsedExam: null,
    warnings: []
  };

  let builderDraft = createEmptyBuilderDraft();

  function createEmptyBuilderDraft() {
    return {
      title: 'Đề thi giữa kì môn Toán năm 2026-2027',
      subject: 'math',
      durationMinutes: 45,
      mcq: [],
      trueFalse: [],
      shortAnswer: [],
      essay: []
    };
  }

  let runner = null;
  let timerInterval = null;

  function stopExamTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function countExamItems(exam) {
    const p = exam.parts;
    return (p.mcq?.length || 0) + (p.trueFalse?.length || 0) + (p.shortAnswer?.length || 0) + (p.essay?.length || 0);
  }

  function startExam(examObj, reviewRecord = null) {
    stopExamTimer();
    const exam = JSON.parse(JSON.stringify(examObj));
    window.Study7.ExamEngine.normalizeExamPoints(exam);

    if (reviewRecord) {
      runner = {
        exam,
        answers: JSON.parse(JSON.stringify(reviewRecord.answers || { mcq: {}, trueFalse: {}, shortAnswer: {}, essay: {} })),
        essayGrades: JSON.parse(JSON.stringify(reviewRecord.essayGrades || {})),
        flags: {},
        secondsLeft: 0,
        submitted: true,
        result: window.Study7.ExamEngine.gradeExam(exam, reviewRecord.answers || {}, reviewRecord.essayGrades || {}),
        attemptId: reviewRecord.attemptId,
        startedAt: Date.now()
      };
    } else {
      runner = {
        exam,
        answers: { mcq: {}, trueFalse: {}, shortAnswer: {}, essay: {} },
        essayGrades: {},
        flags: {},
        secondsLeft: (Number(exam.durationMinutes) || 45) * 60,
        submitted: false,
        result: null,
        attemptId: 'att-' + Date.now(),
        startedAt: Date.now()
      };
      timerInterval = setInterval(() => {
        if (!runner || runner.submitted) {
          stopExamTimer();
          return;
        }
        runner.secondsLeft -= 1;
        const el = document.getElementById('live-exam-timer');
        const box = document.getElementById('live-exam-timer-box');
        if (el) el.textContent = formatMMSS(runner.secondsLeft);
        if (box && runner.secondsLeft <= 180) box.classList.add('urgent');
        if (runner.secondsLeft <= 0) {
          stopExamTimer();
          window.Study7.UI.toast('Hết giờ làm bài! Hệ thống tự động nộp bài.', 'warning');
          submitCurrentExam(document.getElementById('page-content'));
        }
      }, 1000);
    }
  }

  function submitCurrentExam(container) {
    if (!runner || runner.submitted) return;
    stopExamTimer();
    runner.submitted = true;
    runner.result = window.Study7.ExamEngine.gradeExam(runner.exam, runner.answers, runner.essayGrades);

    const record = {
      attemptId: runner.attemptId,
      examId: runner.exam.id,
      title: runner.exam.title,
      subject: runner.exam.subject,
      dateLabel: new Date().toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' }),
      durationUsedSec: Math.max(1, Math.round((Date.now() - runner.startedAt) / 1000)),
      finalScore: runner.result.finalScore,
      autoScore: runner.result.autoScore,
      essayScore: runner.result.essayScore,
      answers: JSON.parse(JSON.stringify(runner.answers)),
      essayGrades: JSON.parse(JSON.stringify(runner.essayGrades)),
      examSnapshot: JSON.parse(JSON.stringify(runner.exam))
    };

    window.Study7.Store.saveExamResult(record);
    window.Study7.UI.playChime('done');
    if (runner.result.finalScore >= 8) window.Study7.UI.launchConfetti();
    render(container);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function render(container) {
    if (runner) {
      renderLiveRunner(container);
      return;
    }

    const state = window.Study7.Store.get();
    const { ic } = window.Study7.UI;
    container.innerHTML = `
      <div class="animate-in">
        <div class="subtabs">
          <button class="subtab ${subtab === 'library' ? 'active' : ''}" data-ex-tab="library">${ic('fileCheck', 15)} Sinh đề BGD & Kho đề</button>
          <button class="subtab ${subtab === 'create' ? 'active' : ''}" data-ex-tab="create">${ic('plus', 15)} Tự thêm / Dán đề mới</button>
          <button class="subtab ${subtab === 'history' ? 'active' : ''}" data-ex-tab="history">${ic('barChart', 15)} Lịch sử & Bảng điểm (${state.examHistory.length})</button>
        </div>

        <div id="exam-subtab-body"></div>
      </div>
    `;

    container.querySelectorAll('[data-ex-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        subtab = btn.dataset.exTab;
        render(container);
      });
    });

    const body = container.querySelector('#exam-subtab-body');
    if (subtab === 'library') renderLibraryTab(body, container);
    else if (subtab === 'create') renderCreateTab(body, container);
    else renderHistoryTab(body, container);
  }

  // ============================================================
  // SUBTAB 1: BGD AUTO GENERATOR + EXAM LIBRARY
  // ============================================================
  function renderLibraryTab(body, rootContainer) {
    const { SUBJECTS } = window.Study7.Data;
    const state = window.Study7.Store.get();
    const { esc, ic } = window.Study7.UI;
    const sampleExams = window.Study7.ExamEngine.getBuiltInSampleExams();

    body.innerHTML = `
      <div class="card card-accent" style="margin-bottom:22px;">
        <div class="card-header" style="margin-bottom:14px;">
          <h2 class="card-title">${ic('sparkles', 18)} Tạo đề thi chuẩn Bộ GD&ĐT</h2>
        </div>

        <div class="grid-3" style="margin-bottom:14px;">
          <div>
            <label class="form-label">Môn học</label>
            <select class="select" id="gen-subject">
              ${SUBJECTS.map((s) => `<option value="${s.id}" ${genState.subject === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="form-label">Loại đề</label>
            <select class="select" id="gen-preset">
              <option value="quiz15" ${genState.preset === 'quiz15' ? 'selected' : ''}>Kiểm tra 15 phút</option>
              <option value="midterm" ${genState.preset === 'midterm' ? 'selected' : ''}>Đề thi giữa kì (45 phút)</option>
              <option value="final" ${genState.preset === 'final' ? 'selected' : ''}>Đề thi cuối kì (60 phút)</option>
              <option value="custom" ${genState.preset === 'custom' ? 'selected' : ''}>Tùy chỉnh số câu</option>
            </select>
          </div>
          <div>
            <label class="form-label">Tên trường</label>
            <input type="text" class="input" id="gen-school" value="${esc(state.profile.schoolName || '')}" placeholder="VD: TRƯỜNG THCS LÊ QUÝ ĐÔN">
          </div>
        </div>

        ${genState.preset === 'custom' ? `
          <div class="grid-5" style="background:var(--bg-surface-soft); padding:14px; border-radius:14px; border:1px solid var(--border-soft); margin-bottom:14px;">
            <div>
              <label class="form-label">Phần I (ABCD)</label>
              <input type="number" min="0" max="15" class="input" id="gen-c-mcq" value="${genState.mcq}">
            </div>
            <div>
              <label class="form-label">Phần II (Đúng/Sai)</label>
              <input type="number" min="0" max="3" class="input" id="gen-c-tf" value="${genState.tf}">
            </div>
            <div>
              <label class="form-label">Phần III (TL ngắn)</label>
              <input type="number" min="0" max="5" class="input" id="gen-c-sa" value="${genState.sa}">
            </div>
            <div>
              <label class="form-label">Phần IV (Tự luận)</label>
              <input type="number" min="0" max="2" class="input" id="gen-c-es" value="${genState.essay}">
            </div>
            <div>
              <label class="form-label">Thời gian (phút)</label>
              <input type="number" min="5" max="120" class="input" id="gen-c-min" value="${genState.minutes}">
            </div>
          </div>
        ` : ''}

        <div class="pill-row">
          <button class="btn btn-primary" id="btn-gen-start">${ic('play', 14)} Tạo đề & Làm ngay</button>
          <button class="btn btn-secondary" id="btn-gen-save">${ic('bookmark', 15)} Tạo & Lưu lại</button>
          <button class="btn btn-soft" id="btn-goto-paste">${ic('plus', 15)} Tự thêm đề riêng</button>
        </div>
      </div>

      <div class="card-header" style="margin-bottom:10px;">
        <h3 class="card-title">${ic('layers', 17)} Đề của em (${state.customExams.length})</h3>
        <label class="btn btn-soft btn-sm" style="cursor:pointer;">
          ${ic('upload', 14)} Nhập file JSON
          <input type="file" id="input-import-json" accept=".json" style="display:none;">
        </label>
      </div>

      ${state.customExams.length === 0 ? `
        <div class="card" style="text-align:center; padding:24px; margin-bottom:24px; background:var(--bg-surface-soft);">
          <div style="font-weight:600; color:var(--text-secondary); margin-bottom:12px;">Chưa có đề tự thêm nào</div>
          <button class="btn btn-primary btn-sm" id="btn-empty-add-exam">${ic('plus', 14)} Thêm đề mới</button>
        </div>
      ` : `
        <div class="grid-2" style="margin-bottom:24px;">
          ${state.customExams.map((ex) => renderExamCard(ex, true, state)).join('')}
        </div>
      `}

      <div class="card-header" style="margin-bottom:12px;">
        <h3 class="card-title">${ic('bookOpen', 17)} Kho đề có sẵn (${sampleExams.length})</h3>
        <div class="pill-row">
          <button class="pill ${sampleFilter === 'all' ? 'active' : ''}" data-ex-filter="all" style="padding:5px 12px; font-size:12px;">Tất cả (${sampleExams.length})</button>
          ${SUBJECTS.map((s) => {
            const cnt = sampleExams.filter((x) => x.subject === s.id).length;
            return `<button class="pill ${sampleFilter === s.id ? 'active' : ''}" data-ex-filter="${s.id}" style="padding:5px 12px; font-size:12px;">${ic(s.icon, 13)} ${esc(s.name)} (${cnt})</button>`;
          }).join('')}
        </div>
      </div>
      <div class="grid-2">
        ${sampleExams.filter((ex) => sampleFilter === 'all' || ex.subject === sampleFilter).map((ex) => renderExamCard(ex, false, state)).join('')}
      </div>
    `;

    function readGenOptions() {
      const schoolInput = body.querySelector('#gen-school').value.trim();
      if (schoolInput && schoolInput !== state.profile.schoolName) {
        window.Study7.Store.updateProfile({ schoolName: schoolInput });
      }
      if (genState.preset === 'custom') {
        genState.mcq = Math.max(0, parseInt(body.querySelector('#gen-c-mcq').value, 10) || 0);
        genState.tf = Math.max(0, parseInt(body.querySelector('#gen-c-tf').value, 10) || 0);
        genState.sa = Math.max(0, parseInt(body.querySelector('#gen-c-sa').value, 10) || 0);
        genState.essay = Math.max(0, parseInt(body.querySelector('#gen-c-es').value, 10) || 0);
        genState.minutes = Math.max(5, parseInt(body.querySelector('#gen-c-min').value, 10) || 45);
      }
      return {
        subject: genState.subject,
        preset: genState.preset,
        school: schoolInput,
        durationMinutes: genState.preset === 'custom' ? genState.minutes : null,
        customCounts: genState.preset === 'custom'
          ? { mcq: genState.mcq, tf: genState.tf, sa: genState.sa, essay: genState.essay }
          : null
      };
    }

    body.querySelector('#gen-subject').addEventListener('change', (e) => { genState.subject = e.target.value; });
    body.querySelector('#gen-preset').addEventListener('change', (e) => {
      genState.preset = e.target.value;
      renderLibraryTab(body, rootContainer);
    });

    body.querySelector('#btn-gen-start').addEventListener('click', () => {
      const exam = window.Study7.ExamEngine.generateBGDExam(readGenOptions());
      if (!exam || countExamItems(exam) === 0) {
        window.Study7.UI.toast('Vui lòng chọn ít nhất 1 câu hỏi để sinh đề', 'warning');
        return;
      }
      startExam(exam);
      render(rootContainer);
    });

    body.querySelector('#btn-gen-save').addEventListener('click', () => {
      const exam = window.Study7.ExamEngine.generateBGDExam(readGenOptions());
      if (!exam || countExamItems(exam) === 0) {
        window.Study7.UI.toast('Vui lòng chọn ít nhất 1 câu hỏi để sinh đề', 'warning');
        return;
      }
      window.Study7.Store.saveCustomExam(exam);
      window.Study7.UI.toast(`Đã lưu "${exam.title}" (Mã ${exam.code}) vào Kho đề`, 'success');
      render(rootContainer);
    });

    body.querySelector('#btn-goto-paste').addEventListener('click', () => { subtab = 'create'; render(rootContainer); });
    const emptyAdd = body.querySelector('#btn-empty-add-exam');
    if (emptyAdd) emptyAdd.addEventListener('click', () => { subtab = 'create'; render(rootContainer); });

    const fileInput = body.querySelector('#input-import-json');
    if (fileInput) {
      fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result));
            if (!parsed || !parsed.parts) throw new Error('Invalid');
            parsed.id = 'imported-' + Date.now();
            window.Study7.ExamEngine.normalizeExamPoints(parsed);
            window.Study7.Store.saveCustomExam(parsed);
            window.Study7.UI.toast(`Đã nhập thành công đề "${parsed.title}"`, 'success');
            render(rootContainer);
          } catch (err) {
            window.Study7.UI.toast('File JSON không đúng định dạng đề thi', 'warning');
          }
        };
        reader.readAsText(file);
      });
    }

    const allLookup = {};
    state.customExams.concat(sampleExams).forEach((ex) => { allLookup[ex.id] = ex; });

    body.querySelectorAll('[data-ex-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sampleFilter = btn.dataset.exFilter;
        renderLibraryTab(body, rootContainer);
      });
    });

    body.querySelectorAll('[data-take-exam]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ex = allLookup[btn.dataset.takeExam];
        if (ex) { startExam(ex); render(rootContainer); }
      });
    });

    body.querySelectorAll('[data-export-exam]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ex = allLookup[btn.dataset.exportExam];
        if (!ex) return;
        const blob = new Blob([JSON.stringify(ex, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `de-thi-${ex.subject}-${ex.code || 'lop7'}.json`;
        a.click();
        URL.revokeObjectURL(url);
        window.Study7.UI.toast('Đã tải xuống file JSON đề thi để chia sẻ', 'success');
      });
    });

    body.querySelectorAll('[data-delete-exam]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!confirm('Xóa đề thi này khỏi kho cá nhân?')) return;
        window.Study7.Store.deleteCustomExam(btn.dataset.deleteExam);
        window.Study7.UI.toast('Đã xóa đề thi khỏi kho');
        render(rootContainer);
      });
    });
  }

  function renderExamCard(ex, isCustom, state) {
    const { esc, ic, subjTag } = window.Study7.UI;
    const totalItems = countExamItems(ex);
    const attempts = state.examHistory.filter((h) => h.examId === ex.id);
    const best = attempts.length ? Math.max(...attempts.map((a) => a.finalScore)) : null;

    return `
      <div class="card card-interactive" style="padding:18px 20px;">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:10px;">
          <div class="pill-row">
            ${subjTag(ex.subject)}
            <span class="tag tag-neutral">${ic('clock', 12)} ${ex.durationMinutes} phút</span>
            <span class="tag tag-neutral">${totalItems} câu</span>
          </div>
          ${best !== null ? `<span class="tag tag-success mono">${best.toFixed(2)} đ</span>` : ''}
        </div>

        <h4 style="font-size:15.5px; margin-bottom:14px; line-height:1.45;">${esc(ex.title)}</h4>

        <div class="pill-row">
          <button class="btn btn-primary btn-sm" data-take-exam="${ex.id}">${ic('play', 13)} Làm bài</button>
          <button class="btn btn-soft btn-sm" data-export-exam="${ex.id}" title="Tải file JSON để chia sẻ">${ic('download', 13)} Xuất JSON</button>
          ${isCustom ? `<button class="btn btn-danger-soft btn-sm" data-delete-exam="${ex.id}" title="Xóa đề">${ic('trash', 13)}</button>` : ''}
        </div>
      </div>
    `;
  }

  // ============================================================
  // SUBTAB 2: CUSTOM EXAM IMPORTER (SMART PASTE + VISUAL BUILDER)
  // ============================================================
  function renderCreateTab(body, rootContainer) {
    const { ic } = window.Study7.UI;
    body.innerHTML = `
      <div class="pill-row" style="margin-bottom:18px;">
        <button class="pill ${createMode === 'paste' ? 'active' : ''}" data-cmode="paste">${ic('clipboard', 14)} Dán nhanh từ Word / Text / PDF</button>
        <button class="pill ${createMode === 'builder' ? 'active' : ''}" data-cmode="builder">${ic('sliders', 14)} Soạn từng câu hỏi trực quan</button>
      </div>
      <div id="create-mode-body"></div>
    `;

    body.querySelectorAll('[data-cmode]').forEach((b) => {
      b.addEventListener('click', () => {
        createMode = b.dataset.cmode;
        renderCreateTab(body, rootContainer);
      });
    });

    const modeBody = body.querySelector('#create-mode-body');
    if (createMode === 'paste') renderSmartPasteUI(modeBody, rootContainer);
    else renderVisualBuilderUI(modeBody, rootContainer);
  }

  function renderSmartPasteUI(container, rootContainer) {
    const { SUBJECTS } = window.Study7.Data;
    const { esc, ic } = window.Study7.UI;
    const parsed = pasteDraft.parsedExam;

    container.innerHTML = `
      <div class="grid-main-side">
        <div class="card card-accent">
          <div class="card-header" style="margin-bottom:14px;">
            <h3 class="card-title">${ic('clipboard', 17)} Dán đề thi trực tiếp</h3>
            <button class="btn btn-secondary btn-sm" id="btn-fill-sample-paste">${ic('sparkles', 14)} Dán đề mẫu</button>
          </div>

          <div class="grid-3" style="margin-bottom:12px;">
            <div>
              <label class="form-label">Môn học</label>
              <select class="select" id="paste-subject">
                ${SUBJECTS.map((s) => `<option value="${s.id}" ${pasteDraft.subject === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="form-label">Tên bài thi</label>
              <input type="text" class="input" id="paste-title" value="${esc(pasteDraft.title)}" placeholder="VD: Đề thi giữa kì môn Toán năm 2026-2027">
            </div>
            <div>
              <label class="form-label">Thời gian (phút)</label>
              <input type="number" min="5" max="150" class="input" id="paste-minutes" value="${pasteDraft.durationMinutes}">
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Nội dung đề thi</label>
            <textarea class="textarea mono" id="paste-raw" style="min-height:280px; font-size:13.5px;" placeholder="Dán nội dung đề thi vào đây...">${esc(pasteDraft.rawText)}</textarea>
          </div>

          <div class="pill-row">
            <button class="btn btn-primary" id="btn-parse-now">${ic('search', 15)} Tạo bài thi</button>
            <button class="btn btn-soft" id="btn-clear-paste">Xóa trắng</button>
          </div>
        </div>

        <div class="card" style="background:var(--bg-surface-soft);">
          <h3 class="card-title" style="margin-bottom:12px;">${ic('lightbulb', 17)} Hướng dẫn định dạng nhanh</h3>
          <div style="font-size:13px; color:var(--text-secondary); display:flex; flex-direction:column; gap:11px;">
            <div>
              <strong style="color:var(--text-main);">1. Tự tách từng câu</strong><br>
              Bắt đầu bằng <code>Câu 1:</code>, <code>Câu 2.</code> hoặc <code>Bài 1:</code>. Có thể chia rõ <code>PHẦN I</code>, <code>PHẦN II</code>, <code>PHẦN III</code>, <code>PHẦN IV</code>.
            </div>
            <div>
              <strong style="color:var(--text-main);">2. Đánh dấu đáp án Phần I (ABCD)</strong><br>
              • Thêm dấu sao trước phương án đúng: <code>*B. 12</code><br>
              • Hoặc ghi dòng <code>Đáp án: B</code> ngay dưới câu hỏi<br>
              • Hoặc dán cuối đề mục <code>BẢNG ĐÁP ÁN: 1A 2C 3B...</code>
            </div>
            <div>
              <strong style="color:var(--text-main);">3. Dạng Đúng / Sai 4 ý (Phần II)</strong><br>
              Ghi <code>a) ... (Đ)</code>, <code>b) ... (S)</code> hoặc ghi <code>Đáp án: Đ - S - Đ - S</code>.
            </div>
            <div>
              <strong style="color:var(--text-main);">4. Trả lời ngắn & Tự luận</strong><br>
              • Trả lời ngắn: thêm <code>Đáp án: 5</code> (nhiều đáp án ngăn bởi <code>|</code>).<br>
              • Tự luận: thêm <code>Hướng dẫn chấm: ...</code> để chấm sau khi nộp bài.
            </div>
          </div>
        </div>
      </div>

      ${parsed ? renderParsedPreview(parsed, pasteDraft.warnings) : ''}
    `;

    container.querySelector('#btn-fill-sample-paste').addEventListener('click', () => {
      pasteDraft.rawText = window.Study7.ExamEngine.SAMPLE_PASTE_TEXT;
      pasteDraft.title = 'Đề thi giữa kì môn Toán năm 2026-2027';
      pasteDraft.subject = 'math';
      pasteDraft.durationMinutes = 30;
      const res = window.Study7.ExamEngine.parseRawExamText(pasteDraft.rawText, {
        title: pasteDraft.title,
        subject: pasteDraft.subject,
        durationMinutes: pasteDraft.durationMinutes
      });
      pasteDraft.parsedExam = res.exam;
      pasteDraft.warnings = res.warnings;
      window.Study7.UI.toast('Đã dán và phân tích thử đề mẫu đủ 4 phần BGD', 'success');
      renderSmartPasteUI(container, rootContainer);
    });

    container.querySelector('#btn-clear-paste').addEventListener('click', () => {
      pasteDraft.rawText = '';
      pasteDraft.parsedExam = null;
      pasteDraft.warnings = [];
      renderSmartPasteUI(container, rootContainer);
    });

    container.querySelector('#btn-parse-now').addEventListener('click', () => {
      pasteDraft.subject = container.querySelector('#paste-subject').value;
      pasteDraft.title = container.querySelector('#paste-title').value.trim() || `Đề tự thêm · ${window.Study7.UI.getSubject(pasteDraft.subject).name}`;
      pasteDraft.durationMinutes = Math.max(5, parseInt(container.querySelector('#paste-minutes').value, 10) || 45);
      pasteDraft.rawText = container.querySelector('#paste-raw').value;

      const res = window.Study7.ExamEngine.parseRawExamText(pasteDraft.rawText, {
        title: pasteDraft.title,
        subject: pasteDraft.subject,
        durationMinutes: pasteDraft.durationMinutes
      });
      pasteDraft.parsedExam = res.exam;
      pasteDraft.warnings = res.warnings;
      if (!res.exam) {
        window.Study7.UI.toast(res.warnings[0] || 'Không thể phân tích đề', 'warning');
      } else {
        window.Study7.UI.toast(`Đã nhận diện ${countExamItems(res.exam)} câu hỏi`, 'success');
      }
      renderSmartPasteUI(container, rootContainer);
    });

    if (parsed) {
      container.querySelectorAll('[data-fix-mcq]').forEach((sel) => {
        sel.addEventListener('change', (e) => {
          const idx = parseInt(sel.dataset.fixMcq, 10);
          parsed.parts.mcq[idx].answer = e.target.value === '' ? null : parseInt(e.target.value, 10);
          renderSmartPasteUI(container, rootContainer);
        });
      });

      container.querySelectorAll('[data-fix-sa]').forEach((inp) => {
        inp.addEventListener('input', (e) => {
          const idx = parseInt(inp.dataset.fixSa, 10);
          parsed.parts.shortAnswer[idx].answers = e.target.value.split('|').map((s) => s.trim()).filter(Boolean);
        });
      });

      container.querySelector('#btn-save-parsed-only').addEventListener('click', () => {
        window.Study7.ExamEngine.normalizeExamPoints(parsed);
        window.Study7.Store.saveCustomExam(JSON.parse(JSON.stringify(parsed)));
        window.Study7.UI.toast('Đã lưu đề vào Kho đề cá nhân', 'success');
        subtab = 'library';
        render(rootContainer);
      });

      container.querySelector('#btn-launch-parsed').addEventListener('click', () => {
        window.Study7.ExamEngine.normalizeExamPoints(parsed);
        const copy = JSON.parse(JSON.stringify(parsed));
        window.Study7.Store.saveCustomExam(copy);
        startExam(copy);
        render(rootContainer);
      });
    }
  }

  function renderParsedPreview(exam, warnings) {
    const { esc, nl2br, ic } = window.Study7.UI;
    const p = exam.parts;
    const letters = ['A', 'B', 'C', 'D'];
    return `
      <div class="card animate-in" style="margin-top:18px; border-color:var(--mint-border);">
        <div class="card-header">
          <div>
            <h3 class="card-title">${ic('checkCircle', 18)} Xem Trước Đề Đã Phân Tích: ${esc(exam.title)}</h3>
            <div style="font-size:12.5px; color:var(--text-secondary); margin-top:4px; font-weight:600;">
              Tổng ${countExamItems(exam)} câu · Phần I: ${p.mcq.length} · Phần II: ${p.trueFalse.length} · Phần III: ${p.shortAnswer.length} · Phần IV: ${p.essay.length} · Tự chia chuẩn 10.00 điểm
            </div>
          </div>
          <div class="pill-row">
            <button class="btn btn-secondary btn-sm" id="btn-save-parsed-only">${ic('bookmark', 14)} Chỉ lưu vào kho</button>
            <button class="btn btn-primary" id="btn-launch-parsed">${ic('play', 14)} Lưu & Làm bài ngay</button>
          </div>
        </div>

        ${warnings.length ? `
          <div style="background:var(--warning-soft); border:1px solid var(--peach-border); padding:12px 14px; border-radius:12px; margin-bottom:14px; font-size:13px;">
            <strong>Lưu ý:</strong> ${warnings.map((w) => `<div>• ${esc(w)}</div>`).join('')}
          </div>
        ` : ''}

        ${p.mcq.map((q, i) => `
          <div class="parser-preview-item ${q.answer === null || q.answer === undefined ? 'missing-key' : ''}">
            <div style="display:flex; justify-content:space-between; gap:10px; align-items:center; margin-bottom:6px; flex-wrap:wrap;">
              <span class="tag tag-math">Phần I · Câu ${i + 1} (${q.points.toFixed(2)}đ)</span>
              <label style="font-size:12.5px; font-weight:700; display:inline-flex; align-items:center; gap:6px;">
                Đáp án đúng:
                <select class="select" style="width:auto; padding:4px 10px; font-size:13px;" data-fix-mcq="${i}">
                  <option value="" ${q.answer === null ? 'selected' : ''}>-- Chọn --</option>
                  ${letters.map((L, k) => `<option value="${k}" ${q.answer === k ? 'selected' : ''}>${L}</option>`).join('')}
                </select>
              </label>
            </div>
            <div style="font-weight:600; margin-bottom:6px;">${nl2br(q.question)}</div>
            <div style="display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:6px; font-size:13px;">
              ${q.options.map((o, k) => `<div style="${q.answer === k ? 'color:var(--mint);font-weight:700;' : ''}">${letters[k]}. ${esc(o)}</div>`).join('')}
            </div>
          </div>
        `).join('')}

        ${p.trueFalse.map((q, i) => `
          <div class="parser-preview-item">
            <span class="tag tag-histgeo" style="margin-bottom:6px;">Phần II (Đúng/Sai) · Câu ${i + 1} (${q.points.toFixed(2)}đ)</span>
            <div style="font-weight:600; margin-bottom:6px;">${nl2br(q.stem)}</div>
            ${q.statements.map((st, k) => `
              <div style="font-size:13px; margin-bottom:4px;">
                <strong>${'abcd'[k]})</strong> ${esc(st.text)} — <span class="tag ${st.isTrue ? 'tag-success' : 'tag-danger'}">${st.isTrue ? 'Đúng' : 'Sai'}</span>
              </div>
            `).join('')}
          </div>
        `).join('')}

        ${p.shortAnswer.map((q, i) => `
          <div class="parser-preview-item ${!q.answers[0] ? 'missing-key' : ''}">
            <span class="tag tag-science" style="margin-bottom:6px;">Phần III (Trả lời ngắn) · Câu ${i + 1} (${q.points.toFixed(2)}đ)</span>
            <div style="font-weight:600; margin-bottom:8px;">${nl2br(q.question)}</div>
            <div style="display:flex; align-items:center; gap:8px;">
              <span style="font-size:13px; font-weight:700;">Đáp án chấp nhận:</span>
              <input type="text" class="input" style="max-width:260px; padding:6px 10px; font-size:13px;" data-fix-sa="${i}" value="${esc(q.answers.join(' | '))}" placeholder="VD: 5 | 5 cm">
            </div>
          </div>
        `).join('')}

        ${p.essay.map((q, i) => `
          <div class="parser-preview-item">
            <span class="tag tag-literature" style="margin-bottom:6px;">Phần IV (Tự luận) · Câu ${i + 1} (${q.points.toFixed(2)}đ)</span>
            <div style="font-weight:600; margin-bottom:6px;">${nl2br(q.question)}</div>
            <div style="font-size:13px; color:var(--text-secondary);"><strong>Hướng dẫn chấm:</strong> ${nl2br(q.rubric)}</div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderVisualBuilderUI(container, rootContainer) {
    const { SUBJECTS } = window.Study7.Data;
    const { esc, ic } = window.Study7.UI;
    const d = builderDraft;

    container.innerHTML = `
      <div class="card card-accent mint">
        <div class="card-header">
          <h3 class="card-title">${ic('sliders', 17)} Trình Soạn Đề Thi Chuẩn 4 Phần BGD</h3>
          <div class="pill-row">
            <button class="btn btn-soft btn-sm" id="btn-b-reset">Làm mới</button>
            <button class="btn btn-primary btn-sm" id="btn-b-launch">${ic('play', 13)} Lưu & Vào phòng thi</button>
          </div>
        </div>

        <div class="grid-3" style="margin-bottom:16px;">
          <div>
            <label class="form-label">Môn học</label>
            <select class="select" id="b-subject">
              ${SUBJECTS.map((s) => `<option value="${s.id}" ${d.subject === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="form-label">Tên đề thi</label>
            <input type="text" class="input" id="b-title" value="${esc(d.title)}">
          </div>
          <div>
            <label class="form-label">Thời gian làm bài (phút)</label>
            <input type="number" min="5" max="150" class="input" id="b-minutes" value="${d.durationMinutes}">
          </div>
        </div>

        <div class="pill-row" style="margin-bottom:18px; padding:12px 14px; background:var(--bg-surface-soft); border-radius:14px; border:1px solid var(--border-soft);">
          <strong style="font-size:12.5px; color:var(--text-secondary);">Thêm câu hỏi:</strong>
          <button class="btn btn-secondary btn-sm" id="btn-add-mcq">${ic('plus', 13)} Phần I: Trắc nghiệm ABCD</button>
          <button class="btn btn-secondary btn-sm" id="btn-add-tf">${ic('plus', 13)} Phần II: Đúng / Sai</button>
          <button class="btn btn-secondary btn-sm" id="btn-add-sa">${ic('plus', 13)} Phần III: Trả lời ngắn</button>
          <button class="btn btn-secondary btn-sm" id="btn-add-es">${ic('plus', 13)} Phần IV: Tự luận</button>
        </div>

        ${d.mcq.length + d.trueFalse.length + d.shortAnswer.length + d.essay.length === 0 ? `
          <div style="text-align:center; padding:28px; color:var(--text-secondary);">
            Chọn các nút <strong>"+ Phần I / II / III / IV"</strong> ở trên để thêm câu hỏi vào đề thi.
          </div>
        ` : ''}

        ${d.mcq.map((q, idx) => `
          <div class="parser-preview-item">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
              <span class="tag tag-math">Phần I · Câu trắc nghiệm ${idx + 1}</span>
              <button class="btn btn-danger-soft btn-sm" data-b-del="mcq:${idx}">${ic('trash', 13)} Xóa</button>
            </div>
            <input type="text" class="input" style="margin-bottom:8px;" placeholder="Nhập nội dung câu hỏi..." value="${esc(q.question)}" data-b-mcq-q="${idx}">
            <div class="grid-2" style="gap:8px; margin-bottom:8px;">
              ${['A', 'B', 'C', 'D'].map((L, k) => `
                <div style="display:flex; align-items:center; gap:6px;">
                  <input type="radio" name="b-mcq-ans-${idx}" value="${k}" ${q.answer === k ? 'checked' : ''} data-b-mcq-ans="${idx}:${k}" title="Chọn làm đáp án đúng">
                  <strong style="font-size:13px;">${L}.</strong>
                  <input type="text" class="input" style="padding:7px 10px;" placeholder="Phương án ${L}" value="${esc(q.options[k])}" data-b-mcq-opt="${idx}:${k}">
                </div>
              `).join('')}
            </div>
            <input type="text" class="input" style="padding:7px 10px; font-size:13px;" placeholder="Giải thích đáp án (không bắt buộc)..." value="${esc(q.explanation)}" data-b-mcq-exp="${idx}">
          </div>
        `).join('')}

        ${d.trueFalse.map((q, idx) => `
          <div class="parser-preview-item">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
              <span class="tag tag-histgeo">Phần II · Câu Đúng/Sai ${idx + 1} (4 ý)</span>
              <button class="btn btn-danger-soft btn-sm" data-b-del="tf:${idx}">${ic('trash', 13)} Xóa</button>
            </div>
            <textarea class="textarea" style="min-height:66px; margin-bottom:8px;" placeholder="Nhập đề dẫn chung cho 4 ý a, b, c, d..." data-b-tf-stem="${idx}">${esc(q.stem)}</textarea>
            ${q.statements.map((st, k) => `
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <strong>${'abcd'[k]})</strong>
                <input type="text" class="input" style="padding:7px 10px;" placeholder="Nội dung ý ${'abcd'[k]}..." value="${esc(st.text)}" data-b-tf-txt="${idx}:${k}">
                <select class="select" style="width:110px; padding:7px;" data-b-tf-val="${idx}:${k}">
                  <option value="true" ${st.isTrue ? 'selected' : ''}>Đúng</option>
                  <option value="false" ${!st.isTrue ? 'selected' : ''}>Sai</option>
                </select>
              </div>
            `).join('')}
          </div>
        `).join('')}

        ${d.shortAnswer.map((q, idx) => `
          <div class="parser-preview-item">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
              <span class="tag tag-science">Phần III · Trả lời ngắn ${idx + 1}</span>
              <button class="btn btn-danger-soft btn-sm" data-b-del="sa:${idx}">${ic('trash', 13)} Xóa</button>
            </div>
            <input type="text" class="input" style="margin-bottom:8px;" placeholder="Nhập câu hỏi trả lời ngắn..." value="${esc(q.question)}" data-b-sa-q="${idx}">
            <div class="grid-2" style="gap:8px;">
              <input type="text" class="input" style="padding:7px 10px;" placeholder="Đáp số đúng (nhiều cách ghi cách nhau bằng |)" value="${esc(q.answers.join(' | '))}" data-b-sa-ans="${idx}">
              <input type="text" class="input" style="padding:7px 10px;" placeholder="Giải thích ngắn..." value="${esc(q.explanation)}" data-b-sa-exp="${idx}">
            </div>
          </div>
        `).join('')}

        ${d.essay.map((q, idx) => `
          <div class="parser-preview-item">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
              <span class="tag tag-literature">Phần IV · Tự luận ${idx + 1}</span>
              <button class="btn btn-danger-soft btn-sm" data-b-del="es:${idx}">${ic('trash', 13)} Xóa</button>
            </div>
            <textarea class="textarea" style="min-height:70px; margin-bottom:8px;" placeholder="Nhập đề bài tự luận..." data-b-es-q="${idx}">${esc(q.question)}</textarea>
            <textarea class="textarea" style="min-height:70px;" placeholder="Đáp án & Hướng dẫn chấm chi tiết..." data-b-es-rub="${idx}">${esc(q.rubric)}</textarea>
          </div>
        `).join('')}
      </div>
    `;

    container.querySelector('#b-subject').addEventListener('change', (e) => { d.subject = e.target.value; });
    container.querySelector('#b-title').addEventListener('input', (e) => { d.title = e.target.value; });
    container.querySelector('#b-minutes').addEventListener('input', (e) => { d.durationMinutes = parseInt(e.target.value, 10) || 45; });

    container.querySelector('#btn-add-mcq').addEventListener('click', () => {
      d.mcq.push({ id: 'bm-' + Date.now(), question: '', options: ['', '', '', ''], answer: 0, explanation: '', points: 0 });
      renderVisualBuilderUI(container, rootContainer);
    });
    container.querySelector('#btn-add-tf').addEventListener('click', () => {
      d.trueFalse.push({
        id: 'btf-' + Date.now(),
        stem: '',
        statements: [
          { text: '', isTrue: true, explain: '' },
          { text: '', isTrue: false, explain: '' },
          { text: '', isTrue: true, explain: '' },
          { text: '', isTrue: false, explain: '' }
        ],
        points: 0
      });
      renderVisualBuilderUI(container, rootContainer);
    });
    container.querySelector('#btn-add-sa').addEventListener('click', () => {
      d.shortAnswer.push({ id: 'bsa-' + Date.now(), question: '', answers: [''], explanation: '', points: 0 });
      renderVisualBuilderUI(container, rootContainer);
    });
    container.querySelector('#btn-add-es').addEventListener('click', () => {
      d.essay.push({ id: 'bes-' + Date.now(), question: '', rubric: '', points: 0 });
      renderVisualBuilderUI(container, rootContainer);
    });

    container.querySelectorAll('[data-b-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [kind, iStr] = btn.dataset.bDel.split(':');
        const idx = parseInt(iStr, 10);
        if (kind === 'mcq') d.mcq.splice(idx, 1);
        else if (kind === 'tf') d.trueFalse.splice(idx, 1);
        else if (kind === 'sa') d.shortAnswer.splice(idx, 1);
        else if (kind === 'es') d.essay.splice(idx, 1);
        renderVisualBuilderUI(container, rootContainer);
      });
    });

    container.querySelectorAll('[data-b-mcq-q]').forEach((el) => el.addEventListener('input', () => { d.mcq[el.dataset.bMcqQ].question = el.value; }));
    container.querySelectorAll('[data-b-mcq-exp]').forEach((el) => el.addEventListener('input', () => { d.mcq[el.dataset.bMcqExp].explanation = el.value; }));
    container.querySelectorAll('[data-b-mcq-opt]').forEach((el) => el.addEventListener('input', () => {
      const [i, k] = el.dataset.bMcqOpt.split(':').map(Number);
      d.mcq[i].options[k] = el.value;
    }));
    container.querySelectorAll('[data-b-mcq-ans]').forEach((el) => el.addEventListener('change', () => {
      const [i, k] = el.dataset.bMcqAns.split(':').map(Number);
      d.mcq[i].answer = k;
    }));

    container.querySelectorAll('[data-b-tf-stem]').forEach((el) => el.addEventListener('input', () => { d.trueFalse[el.dataset.bTfStem].stem = el.value; }));
    container.querySelectorAll('[data-b-tf-txt]').forEach((el) => el.addEventListener('input', () => {
      const [i, k] = el.dataset.bTfTxt.split(':').map(Number);
      d.trueFalse[i].statements[k].text = el.value;
    }));
    container.querySelectorAll('[data-b-tf-val]').forEach((el) => el.addEventListener('change', () => {
      const [i, k] = el.dataset.bTfVal.split(':').map(Number);
      d.trueFalse[i].statements[k].isTrue = el.value === 'true';
    }));

    container.querySelectorAll('[data-b-sa-q]').forEach((el) => el.addEventListener('input', () => { d.shortAnswer[el.dataset.bSaQ].question = el.value; }));
    container.querySelectorAll('[data-b-sa-ans]').forEach((el) => el.addEventListener('input', () => {
      d.shortAnswer[el.dataset.bSaAns].answers = el.value.split('|').map((s) => s.trim()).filter(Boolean);
    }));
    container.querySelectorAll('[data-b-sa-exp]').forEach((el) => el.addEventListener('input', () => { d.shortAnswer[el.dataset.bSaExp].explanation = el.value; }));

    container.querySelectorAll('[data-b-es-q]').forEach((el) => el.addEventListener('input', () => { d.essay[el.dataset.bEsQ].question = el.value; }));
    container.querySelectorAll('[data-b-es-rub]').forEach((el) => el.addEventListener('input', () => { d.essay[el.dataset.bEsRub].rubric = el.value; }));

    container.querySelector('#btn-b-reset').addEventListener('click', () => {
      builderDraft = createEmptyBuilderDraft();
      renderVisualBuilderUI(container, rootContainer);
    });

    container.querySelector('#btn-b-launch').addEventListener('click', () => {
      const total = d.mcq.length + d.trueFalse.length + d.shortAnswer.length + d.essay.length;
      if (total === 0) {
        window.Study7.UI.toast('Hãy thêm ít nhất 1 câu hỏi trước khi lưu', 'warning');
        return;
      }
      const state = window.Study7.Store.get();
      const exam = window.Study7.ExamEngine.normalizeExamPoints({
        id: 'builder-' + Date.now(),
        code: String(901 + Math.floor(Math.random() * 98)),
        subject: d.subject,
        title: d.title.trim() || 'Đề thi tự soạn năm 2026-2027',
        subtitle: 'ĐỀ THI TỰ SOẠN TRÊN HENRY',
        school: state.profile.schoolName || 'TRƯỜNG THCS KẾT NỐI TRI THỨC',
        durationMinutes: Math.max(5, Number(d.durationMinutes) || 45),
        source: 'custom-builder',
        createdAt: new Date().toLocaleDateString('vi-VN'),
        parts: {
          mcq: JSON.parse(JSON.stringify(d.mcq)),
          trueFalse: JSON.parse(JSON.stringify(d.trueFalse)),
          shortAnswer: JSON.parse(JSON.stringify(d.shortAnswer)),
          essay: JSON.parse(JSON.stringify(d.essay))
        }
      });
      window.Study7.Store.saveCustomExam(exam);
      window.Study7.UI.toast('Đã lưu đề tự soạn & mở phòng thi', 'success');
      startExam(exam);
      render(rootContainer);
    });
  }

  // ============================================================
  // SUBTAB 3: EXAM HISTORY & SCOREBOARD
  // ============================================================
  function renderHistoryTab(body, rootContainer) {
    const state = window.Study7.Store.get();
    const { esc, ic, subjTag } = window.Study7.UI;
    const hist = state.examHistory;

    if (hist.length === 0) {
      body.innerHTML = `
        <div class="card" style="text-align:center; padding:42px 24px;">
          <div style="color:var(--text-muted); margin-bottom:10px;">${ic('fileCheck', 38)}</div>
          <h3 style="margin-bottom:6px;">Chưa có lịch sử bài thi nào</h3>
          <p style="color:var(--text-secondary); margin-bottom:16px;">Hãy vào mục "Sinh đề BGD & Kho đề" để thử sức đề đầu tiên nhé.</p>
          <button class="btn btn-primary" id="btn-hist-go">${ic('fileCheck', 15)} Đến Kho Đề Thi</button>
        </div>
      `;
      body.querySelector('#btn-hist-go').addEventListener('click', () => {
        subtab = 'library';
        render(rootContainer);
      });
      return;
    }

    const avg = (hist.reduce((s, h) => s + h.finalScore, 0) / hist.length).toFixed(2);
    const best = Math.max(...hist.map((h) => h.finalScore)).toFixed(2);

    body.innerHTML = `
      <div class="grid-3" style="margin-bottom:20px;">
        <div class="stat-tile">
          <div class="stat-tile-top">
            <span style="font-size:12px; font-weight:700; color:var(--text-muted);">Tổng bài đã thi</span>
            <span class="stat-tile-icon" style="background:var(--lavender-soft); color:var(--lavender);">${ic('fileCheck', 17)}</span>
          </div>
          <div class="stat-tile-val mono">${hist.length}</div>
        </div>
        <div class="stat-tile">
          <div class="stat-tile-top">
            <span style="font-size:12px; font-weight:700; color:var(--text-muted);">Điểm trung bình</span>
            <span class="stat-tile-icon" style="background:var(--rose-soft); color:var(--rose);">${ic('barChart', 17)}</span>
          </div>
          <div class="stat-tile-val mono">${avg}<span style="font-size:14px; color:var(--text-muted);"> / 10</span></div>
        </div>
        <div class="stat-tile">
          <div class="stat-tile-top">
            <span style="font-size:12px; font-weight:700; color:var(--text-muted);">Điểm cao nhất</span>
            <span class="stat-tile-icon" style="background:var(--mint-soft); color:var(--mint);">${ic('trophy', 17)}</span>
          </div>
          <div class="stat-tile-val mono" style="color:var(--mint);">${best}<span style="font-size:14px; color:var(--text-muted);"> / 10</span></div>
        </div>
      </div>

      <div class="card">
        <h3 class="card-title" style="margin-bottom:14px;">${ic('clock', 17)} Danh sách các bài thi đã nộp</h3>
        ${hist.map((h, idx) => `
          <div style="display:flex; align-items:center; justify-content:space-between; gap:14px; flex-wrap:wrap; padding:13px 0; border-bottom:1px solid var(--border-soft);">
            <div style="min-width:0; flex:1;">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:4px; flex-wrap:wrap;">
                ${subjTag(h.subject)}
                <strong style="font-size:14px;">${esc(h.title)}</strong>
              </div>
              <div style="font-size:12px; color:var(--text-muted); font-weight:600;">
                ${esc(h.dateLabel)} · Thời gian làm: ${formatMMSS(h.durationUsedSec || 0)}
              </div>
            </div>
            <div class="pill-row">
              <span class="tag mono ${h.finalScore >= 8 ? 'tag-success' : h.finalScore >= 5 ? 'tag-warning' : 'tag-danger'}" style="font-size:13.5px; padding:5px 12px;">
                ${h.finalScore.toFixed(2)} đ
              </span>
              ${h.examSnapshot ? `
                <button class="btn btn-soft btn-sm" data-review-hist="${idx}">${ic('eye', 14)} Xem lại</button>
                <button class="btn btn-secondary btn-sm" data-retake-hist="${idx}">${ic('rotateCcw', 14)} Làm lại</button>
              ` : ''}
            </div>
          </div>
        `).join('')}
      </div>
    `;

    body.querySelectorAll('[data-review-hist]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rec = hist[parseInt(btn.dataset.reviewHist, 10)];
        if (rec && rec.examSnapshot) { startExam(rec.examSnapshot, rec); render(rootContainer); }
      });
    });

    body.querySelectorAll('[data-retake-hist]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rec = hist[parseInt(btn.dataset.retakeHist, 10)];
        if (rec && rec.examSnapshot) { startExam(rec.examSnapshot, null); render(rootContainer); }
      });
    });
  }

  // ============================================================
  // LIVE BGD EXAM RUNNER & GRADED REVIEW
  // ============================================================
  function renderLiveRunner(container) {
    const { esc, nl2br, ic, getSubject, renderMascotSVG } = window.Study7.UI;
    const { exam, answers, essayGrades, flags, submitted, result } = runner;
    const p = exam.parts;
    const subj = getSubject(exam.subject);
    const letters = ['A', 'B', 'C', 'D'];
    const profile = window.Study7.Store.get().profile;

    const totalQ = countExamItems(exam);
    let answeredCount = 0;
    (p.mcq || []).forEach((q) => { if (answers.mcq[q.id] !== undefined) answeredCount++; });
    (p.trueFalse || []).forEach((q) => { if (Object.keys(answers.trueFalse[q.id] || {}).length > 0) answeredCount++; });
    (p.shortAnswer || []).forEach((q) => { if ((answers.shortAnswer[q.id] || '').trim()) answeredCount++; });
    (p.essay || []).forEach((q) => { if ((answers.essay[q.id] || '').trim()) answeredCount++; });

    container.innerHTML = `
      <div class="animate-in">
        <div class="no-print" style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; margin-bottom:16px;">
          <button class="btn btn-soft btn-sm" id="btn-exit-exam">${ic('arrowLeft', 14)} Thoát phòng thi</button>
          <div class="pill-row">
            <button class="btn btn-soft btn-sm" id="btn-print-exam">${ic('printer', 14)} In đề / Xuất PDF (A4)</button>
            ${submitted ? `<button class="btn btn-secondary btn-sm" id="btn-retake-now">${ic('rotateCcw', 14)} Làm lại đề này</button>` : ''}
          </div>
        </div>

        ${submitted && result ? `
          <div class="score-hero-card no-print">
            <div style="display:flex; align-items:center; gap:18px; flex-wrap:wrap;">
              <div class="score-big-badge">
                <div class="score-big-num mono" id="score-hero-final">${result.finalScore.toFixed(2)}</div>
                <div style="font-size:11px; font-weight:700; color:var(--text-muted);">/ 10 điểm</div>
              </div>
              <div>
                <h2 style="font-size:20px; margin-bottom:6px;">
                  ${result.finalScore >= 8.5 ? 'Xuất sắc quá em ơi!' : result.finalScore >= 6.5 ? 'Kết quả rất tốt!' : 'Cùng xem kĩ phần giải thích bên dưới nhé!'}
                </h2>
                <div style="font-size:13px; font-weight:600; color:var(--text-secondary); display:flex; flex-wrap:wrap; gap:12px;">
                  ${result.mcqMax ? `<span>Phần I (ABCD): <strong>${result.mcqScore}/${result.mcqMax}đ</strong> (${result.mcqCorrect}/${result.mcqTotal} câu)</span>` : ''}
                  ${result.tfMax ? `<span>Phần II (Đ/S): <strong>${result.tfScore}/${result.tfMax}đ</strong></span>` : ''}
                  ${result.saMax ? `<span>Phần III (TL ngắn): <strong>${result.saScore}/${result.saMax}đ</strong> (${result.saCorrect}/${result.saTotal} câu)</span>` : ''}
                  ${result.essayMax ? `<span>Phần IV (Tự luận): <strong id="score-hero-essay">${result.essayScore}/${result.essayMax}đ</strong></span>` : ''}
                </div>
                ${result.essayMax ? `<div style="font-size:12.5px; color:var(--primary); font-weight:700; margin-top:6px;">Cuộn xuống Phần IV để đối chiếu Hướng dẫn chấm và kéo thanh tự chấm điểm Tự luận.</div>` : ''}
              </div>
            </div>
            <div>${renderMascotSVG(result.finalScore >= 8 ? 'celebrate' : 'happy', 76)}</div>
          </div>
        ` : ''}

        <div class="exam-runner-grid">
          <div class="exam-paper">
            <header class="bgd-header">
              <div class="bgd-header-left">
                <h4>PHÒNG GIÁO DỤC VÀ ĐÀO TẠO</h4>
                <h4 style="margin-top:2px;">${esc(exam.school || profile.schoolName || 'TRƯỜNG THCS')}</h4>
                <div class="bgd-header-sub">ĐỀ CHÍNH THỨC · LỚP 7</div>
                <div class="bgd-header-sub" style="margin-top:6px;">Họ tên HS: ${esc(profile.name)} · Lớp: ${esc(profile.className || '7A')}</div>
              </div>
              <div class="bgd-header-right">
                <h4>${esc(exam.title)}</h4>
                <div class="bgd-header-sub">${esc(exam.subtitle || 'NĂM HỌC 2026 – 2027')}</div>
                <div class="bgd-header-sub">Môn: ${esc(subj.fullName)} · Thời gian làm bài: ${exam.durationMinutes} phút</div>
                <div class="bgd-code-badge">MÃ ĐỀ: ${esc(exam.code || '701')}</div>
              </div>
            </header>

            ${p.mcq && p.mcq.length ? `
              <div class="exam-part-banner">
                <h3>PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn (${p.mcq.reduce((s, q) => s + q.points, 0).toFixed(2)} điểm)</h3>
                <p>Thí sinh trả lời từ câu 1 đến câu ${p.mcq.length}. Mỗi câu hỏi thí sinh chỉ chọn một phương án đúng nhất.</p>
              </div>
              ${p.mcq.map((q, idx) => {
                const chosen = answers.mcq[q.id];
                const flagged = !!flags[q.id];
                const det = submitted && result ? result.details.mcq[q.id] : null;
                return `
                  <div class="exam-q-card ${flagged ? 'flagged' : ''}" id="qcard-${q.id}">
                    <div class="exam-q-head">
                      <div><span class="exam-q-num">Câu ${idx + 1}:</span> ${nl2br(q.question)}</div>
                      <button class="flag-btn ${flagged ? 'active' : ''}" data-flag="${q.id}">${ic('flag', 12)} <span>${flagged ? 'Phân vân' : 'Đánh dấu'}</span></button>
                    </div>
                    <div>
                      ${q.options.map((opt, k) => {
                        let cls = '';
                        if (submitted) {
                          if (k === q.answer) cls = 'correct';
                          else if (k === chosen && k !== q.answer) cls = 'wrong';
                        } else if (chosen === k) {
                          cls = 'selected';
                        }
                        return `
                          <button class="quiz-option ${cls}" data-ans-mcq="${q.id}:${k}" ${submitted ? 'disabled' : ''}>
                            <span class="opt-letter">${letters[k]}</span>
                            <span>${esc(opt)}</span>
                          </button>
                        `;
                      }).join('')}
                    </div>
                    ${submitted ? `
                      <div class="explain-box no-print">
                        <strong style="display:inline-flex; align-items:center; gap:6px; color:${det && det.isCorrect ? 'var(--mint)' : 'var(--danger)'};">
                          ${det && det.isCorrect
                            ? `${ic('checkCircle', 15)} Chính xác (+${det.earned.toFixed(2)}đ)`
                            : `${ic('xCircle', 15)} Đáp án đúng: ${q.answer !== null && q.answer !== undefined ? letters[q.answer] : '(Chưa gán)'}`}
                        </strong>
                        ${q.explanation ? `<div style="margin-top:4px;">${nl2br(q.explanation)}</div>` : ''}
                      </div>
                    ` : ''}
                  </div>
                `;
              }).join('')}
            ` : ''}

            ${p.trueFalse && p.trueFalse.length ? `
              <div class="exam-part-banner">
                <h3>PHẦN II. Câu trắc nghiệm đúng sai (${p.trueFalse.reduce((s, q) => s + q.points, 0).toFixed(2)} điểm)</h3>
                <p>Trong mỗi ý a), b), c), d) ở mỗi câu, thí sinh chọn Đúng hoặc Sai (chấm chuẩn BGD: đúng 1/2/3/4 ý đạt 10%/25%/50%/100% điểm câu).</p>
              </div>
              ${p.trueFalse.map((q, idx) => {
                const map = answers.trueFalse[q.id] || {};
                const flagged = !!flags[q.id];
                const det = submitted && result ? result.details.trueFalse[q.id] : null;
                return `
                  <div class="exam-q-card ${flagged ? 'flagged' : ''}" id="qcard-${q.id}">
                    <div class="exam-q-head">
                      <div><span class="exam-q-num">Câu ${idx + 1}:</span> ${nl2br(q.stem)}</div>
                      <button class="flag-btn ${flagged ? 'active' : ''}" data-flag="${q.id}">${ic('flag', 12)} <span>${flagged ? 'Phân vân' : 'Đánh dấu'}</span></button>
                    </div>
                    <table class="tf-table">
                      <thead>
                        <tr>
                          <th>Nội dung khẳng định</th>
                          <th style="width:72px;">Đúng</th>
                          <th style="width:72px;">Sai</th>
                        </tr>
                      </thead>
                      <tbody>
                        ${q.statements.map((st, k) => {
                          const val = map[k];
                          const ok = submitted && val === st.isTrue;
                          return `
                            <tr>
                              <td>
                                <strong>${'abcd'[k]})</strong> ${esc(st.text)}
                                ${submitted ? `
                                  <div class="no-print" style="font-size:12px; margin-top:4px; color:${ok ? 'var(--mint)' : 'var(--danger)'}; font-weight:700;">
                                    ${ok ? 'Đúng' : `Đáp án chuẩn: ${st.isTrue ? 'Đúng' : 'Sai'}`} ${st.explain ? `— ${esc(st.explain)}` : ''}
                                  </div>
                                ` : ''}
                              </td>
                              <td style="text-align:center;">
                                <button class="tf-radio-btn ${val === true ? 'active-true' : ''} ${submitted && st.isTrue ? 'review-correct' : ''}"
                                  data-ans-tf="${q.id}:${k}:true" ${submitted ? 'disabled' : ''}>Đ</button>
                              </td>
                              <td style="text-align:center;">
                                <button class="tf-radio-btn ${val === false ? 'active-false' : ''} ${submitted && !st.isTrue ? 'review-correct' : ''}"
                                  data-ans-tf="${q.id}:${k}:false" ${submitted ? 'disabled' : ''}>S</button>
                              </td>
                            </tr>
                          `;
                        }).join('')}
                      </tbody>
                    </table>
                    ${submitted && det ? `
                      <div class="no-print" style="margin-top:8px; font-size:12.5px; font-weight:700; color:var(--primary);">
                        Kết quả câu này: Đúng ${det.rightCount}/${det.total} ý → Đạt ${det.earned.toFixed(2)} / ${det.max.toFixed(2)} điểm.
                      </div>
                    ` : ''}
                  </div>
                `;
              }).join('')}
            ` : ''}

            ${p.shortAnswer && p.shortAnswer.length ? `
              <div class="exam-part-banner">
                <h3>PHẦN III. Câu trắc nghiệm trả lời ngắn (${p.shortAnswer.reduce((s, q) => s + q.points, 0).toFixed(2)} điểm)</h3>
                <p>Thí sinh điền kết quả ngắn gọn (số hoặc cụm từ chính xác) vào ô trả lời cho mỗi câu.</p>
              </div>
              ${p.shortAnswer.map((q, idx) => {
                const val = answers.shortAnswer[q.id] || '';
                const flagged = !!flags[q.id];
                const det = submitted && result ? result.details.shortAnswer[q.id] : null;
                return `
                  <div class="exam-q-card ${flagged ? 'flagged' : ''}" id="qcard-${q.id}">
                    <div class="exam-q-head">
                      <div><span class="exam-q-num">Câu ${idx + 1}:</span> ${nl2br(q.question)}</div>
                      <button class="flag-btn ${flagged ? 'active' : ''}" data-flag="${q.id}">${ic('flag', 12)} <span>${flagged ? 'Phân vân' : 'Đánh dấu'}</span></button>
                    </div>
                    <input type="text" class="input" style="max-width:340px;" data-ans-sa="${q.id}" value="${esc(val)}" placeholder="Nhập đáp số..." ${submitted ? 'disabled' : ''}>
                    ${submitted && det ? `
                      <div class="explain-box no-print">
                        <strong style="display:inline-flex; align-items:center; gap:6px; color:${det.isCorrect ? 'var(--mint)' : 'var(--danger)'};">
                          ${det.isCorrect
                            ? `${ic('checkCircle', 15)} Chính xác (+${det.earned.toFixed(2)}đ)`
                            : `${ic('xCircle', 15)} Đáp án chuẩn: ${esc(q.answers[0] || '')}`}
                        </strong>
                        ${q.explanation ? `<div style="margin-top:4px;">${nl2br(q.explanation)}</div>` : ''}
                      </div>
                    ` : ''}
                  </div>
                `;
              }).join('')}
            ` : ''}

            ${p.essay && p.essay.length ? `
              <div class="exam-part-banner">
                <h3>PHẦN IV. Tự luận (${p.essay.reduce((s, q) => s + q.points, 0).toFixed(2)} điểm)</h3>
                <p>Trình bày lời giải chi tiết vào khung bên dưới hoặc làm ra giấy rồi đối chiếu hướng dẫn chấm sau khi nộp bài.</p>
              </div>
              ${p.essay.map((q, idx) => {
                const val = answers.essay[q.id] || '';
                const flagged = !!flags[q.id];
                const curGrade = Number(essayGrades[q.id]) || 0;
                return `
                  <div class="exam-q-card ${flagged ? 'flagged' : ''}" id="qcard-${q.id}">
                    <div class="exam-q-head">
                      <div><span class="exam-q-num">Bài ${idx + 1} (${q.points.toFixed(2)} điểm):</span> ${nl2br(q.question)}</div>
                      <button class="flag-btn ${flagged ? 'active' : ''}" data-flag="${q.id}">${ic('flag', 12)} <span>${flagged ? 'Phân vân' : 'Đánh dấu'}</span></button>
                    </div>
                    <textarea class="textarea" style="min-height:130px;" data-ans-es="${q.id}" placeholder="Gõ lời giải tự luận vào đây..." ${submitted ? 'disabled' : ''}>${esc(val)}</textarea>
                    ${submitted ? `
                      <div class="explain-box no-print">
                        <div style="font-weight:700; color:var(--primary); margin-bottom:6px;">Đáp án & Hướng dẫn chấm chi tiết:</div>
                        <div style="margin-bottom:12px;">${nl2br(q.rubric)}</div>
                        <div style="padding:10px 14px; border-radius:12px; background:var(--bg-surface); border:1px solid var(--lavender-border); display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
                          <label style="font-weight:700; font-size:13px;">Tự chấm / Anh chị chấm câu này:</label>
                          <div style="display:flex; align-items:center; gap:10px;">
                            <input type="range" min="0" max="${q.points}" step="0.25" value="${curGrade}" data-grade-es="${q.id}" data-max-pts="${q.points}" style="width:150px; accent-color:var(--primary);">
                            <strong class="mono" id="grade-lbl-${q.id}" style="font-size:14px; color:var(--primary); min-width:88px;">${curGrade.toFixed(2)} / ${q.points.toFixed(2)}đ</strong>
                          </div>
                        </div>
                      </div>
                    ` : ''}
                  </div>
                `;
              }).join('')}
            ` : ''}

            <div style="text-align:center; margin-top:26px; font-weight:700; font-size:13px; color:var(--text-muted);">
              ——— HẾT ———
            </div>
          </div>

          <aside class="omr-sidebar no-print">
            <div class="exam-timer-box ${!submitted && runner.secondsLeft <= 180 ? 'urgent' : ''}" id="live-exam-timer-box">
              <div style="font-size:11px; font-weight:700; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.06em;">
                ${submitted ? 'Kết quả bài thi' : 'Thời gian còn lại'}
              </div>
              <div class="exam-timer-digits" id="live-exam-timer">
                ${submitted ? `${result.finalScore.toFixed(2)} đ` : formatMMSS(runner.secondsLeft)}
              </div>
              <div style="font-size:12px; font-weight:600; color:var(--text-secondary);">
                Đã trả lời: <strong class="mono" id="live-answered-count">${answeredCount} / ${totalQ}</strong> câu
              </div>
            </div>

            <div style="font-size:12px; font-weight:700; color:var(--text-secondary); margin-bottom:4px;">Phiếu bài làm (nhấn để nhảy nhanh)</div>

            ${renderOMRGroup('Phần I · ABCD', p.mcq, (q) => answers.mcq[q.id] !== undefined, (q) => {
              if (!submitted) return '';
              return result.details.mcq[q.id]?.isCorrect ? 'graded-ok' : 'graded-bad';
            })}

            ${renderOMRGroup('Phần II · Đúng/Sai', p.trueFalse, (q) => Object.keys(answers.trueFalse[q.id] || {}).length > 0, (q) => {
              if (!submitted) return '';
              const d = result.details.trueFalse[q.id];
              if (!d) return '';
              return d.rightCount === d.total ? 'graded-ok' : d.rightCount > 0 ? 'graded-partial' : 'graded-bad';
            })}

            ${renderOMRGroup('Phần III · TL ngắn', p.shortAnswer, (q) => !!(answers.shortAnswer[q.id] || '').trim(), (q) => {
              if (!submitted) return '';
              return result.details.shortAnswer[q.id]?.isCorrect ? 'graded-ok' : 'graded-bad';
            })}

            ${renderOMRGroup('Phần IV · Tự luận', p.essay, (q) => !!(answers.essay[q.id] || '').trim(), (q) => {
              if (!submitted) return '';
              const d = result.details.essay[q.id];
              return d && d.earned > 0 ? 'graded-ok' : 'graded-partial';
            })}

            <div style="margin-top:16px; display:flex; flex-direction:column; gap:8px;">
              ${!submitted ? `
                <button class="btn btn-primary" id="btn-submit-exam" style="width:100%;">${ic('checkCircle', 15)} Nộp bài & Chấm điểm</button>
              ` : `
                <button class="btn btn-secondary" id="btn-save-regrade" style="width:100%;">${ic('check', 15)} Lưu điểm tổng mới nhất</button>
              `}
              <button class="btn btn-soft btn-sm" id="btn-print-side" style="width:100%;">${ic('printer', 14)} In đề / Lưu PDF A4</button>
            </div>
          </aside>
        </div>
      </div>
    `;

    function renderOMRGroup(title, list, isAnsFn, gradeClassFn) {
      if (!list || !list.length) return '';
      return `
        <div style="margin-top:10px;">
          <div style="font-size:11px; font-weight:700; color:var(--text-muted);">${title}</div>
          <div class="omr-grid">
            ${list.map((q, i) => {
              const cls = [
                'omr-dot',
                !submitted && isAnsFn(q) ? 'answered' : '',
                gradeClassFn(q),
                flags[q.id] ? 'flagged' : ''
              ].filter(Boolean).join(' ');
              return `<button class="${cls}" data-jump="${q.id}">${i + 1}</button>`;
            }).join('')}
          </div>
        </div>
      `;
    }

    container.querySelector('#btn-exit-exam').addEventListener('click', () => {
      if (!runner.submitted && !confirm('Em đang làm bài thi, chắc chắn muốn thoát ra ngoài không?')) return;
      stopExamTimer();
      runner = null;
      render(container);
    });

    const printFn = () => window.print();
    container.querySelector('#btn-print-exam').addEventListener('click', printFn);
    container.querySelector('#btn-print-side').addEventListener('click', printFn);

    const retakeBtn = container.querySelector('#btn-retake-now');
    if (retakeBtn) {
      retakeBtn.addEventListener('click', () => { startExam(runner.exam, null); render(container); });
    }

    container.querySelectorAll('[data-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = document.getElementById('qcard-' + btn.dataset.jump);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    function computeAnsweredCount() {
      let c = 0;
      (p.mcq || []).forEach((q) => { if (answers.mcq[q.id] !== undefined) c++; });
      (p.trueFalse || []).forEach((q) => { if (Object.keys(answers.trueFalse[q.id] || {}).length > 0) c++; });
      (p.shortAnswer || []).forEach((q) => { if ((answers.shortAnswer[q.id] || '').trim()) c++; });
      (p.essay || []).forEach((q) => { if ((answers.essay[q.id] || '').trim()) c++; });
      const lbl = container.querySelector('#live-answered-count');
      if (lbl) lbl.textContent = `${c} / ${totalQ}`;
      return c;
    }

    container.querySelectorAll('[data-flag]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = btn.dataset.flag;
        flags[qid] = !flags[qid];
        btn.classList.toggle('active', flags[qid]);
        const span = btn.querySelector('span');
        if (span) span.textContent = flags[qid] ? 'Phân vân' : 'Đánh dấu';
        const card = document.getElementById('qcard-' + qid);
        if (card) card.classList.toggle('flagged', flags[qid]);
        const dot = container.querySelector(`[data-jump="${qid}"]`);
        if (dot) dot.classList.toggle('flagged', flags[qid]);
      });
    });

    container.querySelectorAll('[data-ans-mcq]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (runner.submitted) return;
        const [qid, kStr] = btn.dataset.ansMcq.split(':');
        answers.mcq[qid] = parseInt(kStr, 10);
        const card = document.getElementById('qcard-' + qid);
        if (card) card.querySelectorAll('[data-ans-mcq]').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        const dot = container.querySelector(`[data-jump="${qid}"]`);
        if (dot) dot.classList.add('answered');
        computeAnsweredCount();
      });
    });

    container.querySelectorAll('[data-ans-tf]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (runner.submitted) return;
        const [qid, kStr, valStr] = btn.dataset.ansTf.split(':');
        const k = parseInt(kStr, 10);
        const boolVal = valStr === 'true';
        if (!answers.trueFalse[qid]) answers.trueFalse[qid] = {};
        answers.trueFalse[qid][k] = boolVal;
        const row = btn.closest('tr');
        if (row) row.querySelectorAll('.tf-radio-btn').forEach((b) => b.classList.remove('active-true', 'active-false'));
        btn.classList.add(boolVal ? 'active-true' : 'active-false');
        const dot = container.querySelector(`[data-jump="${qid}"]`);
        if (dot) dot.classList.add('answered');
        computeAnsweredCount();
      });
    });

    container.querySelectorAll('[data-ans-sa]').forEach((inp) => {
      inp.addEventListener('input', () => {
        answers.shortAnswer[inp.dataset.ansSa] = inp.value;
        const dot = container.querySelector(`[data-jump="${inp.dataset.ansSa}"]`);
        if (dot) dot.classList.toggle('answered', inp.value.trim().length > 0);
        computeAnsweredCount();
      });
    });

    container.querySelectorAll('[data-ans-es]').forEach((ta) => {
      ta.addEventListener('input', () => {
        answers.essay[ta.dataset.ansEs] = ta.value;
        const dot = container.querySelector(`[data-jump="${ta.dataset.ansEs}"]`);
        if (dot) dot.classList.toggle('answered', ta.value.trim().length > 0);
        computeAnsweredCount();
      });
    });

    const subBtn = container.querySelector('#btn-submit-exam');
    if (subBtn) {
      subBtn.addEventListener('click', () => {
        const curAnswered = computeAnsweredCount();
        if (curAnswered < totalQ) {
          if (!confirm(`Em mới làm ${curAnswered}/${totalQ} câu. Chắc chắn muốn nộp bài luôn không?`)) return;
        }
        submitCurrentExam(container);
      });
    }

    container.querySelectorAll('[data-grade-es]').forEach((slider) => {
      slider.addEventListener('input', () => {
        const qid = slider.dataset.gradeEs;
        const val = parseFloat(slider.value) || 0;
        const maxPts = parseFloat(slider.dataset.maxPts) || 0;
        essayGrades[qid] = val;
        runner.result = window.Study7.ExamEngine.gradeExam(runner.exam, runner.answers, runner.essayGrades);
        const lbl = document.getElementById('grade-lbl-' + qid);
        if (lbl) lbl.textContent = `${val.toFixed(2)} / ${maxPts.toFixed(2)}đ`;
        const heroFinal = document.getElementById('score-hero-final');
        if (heroFinal) heroFinal.textContent = runner.result.finalScore.toFixed(2);
        const heroEssay = document.getElementById('score-hero-essay');
        if (heroEssay) heroEssay.textContent = `${runner.result.essayScore}/${runner.result.essayMax}đ`;
        const sideScore = document.getElementById('live-exam-timer');
        if (sideScore) sideScore.textContent = `${runner.result.finalScore.toFixed(2)} đ`;
      });
    });

    const saveRegrade = container.querySelector('#btn-save-regrade');
    if (saveRegrade) {
      saveRegrade.addEventListener('click', () => {
        runner.result = window.Study7.ExamEngine.gradeExam(runner.exam, runner.answers, runner.essayGrades);
        window.Study7.Store.saveExamResult({
          attemptId: runner.attemptId,
          examId: runner.exam.id,
          title: runner.exam.title,
          subject: runner.exam.subject,
          dateLabel: new Date().toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' }),
          durationUsedSec: Math.max(1, Math.round((Date.now() - runner.startedAt) / 1000)),
          finalScore: runner.result.finalScore,
          autoScore: runner.result.autoScore,
          essayScore: runner.result.essayScore,
          answers: JSON.parse(JSON.stringify(runner.answers)),
          essayGrades: JSON.parse(JSON.stringify(runner.essayGrades)),
          examSnapshot: JSON.parse(JSON.stringify(runner.exam))
        });
        window.Study7.UI.toast(`Đã cập nhật điểm cuối cùng: ${runner.result.finalScore.toFixed(2)} / 10`, 'success');
      });
    }
  }

  return { render, stopExamTimer };
})();
