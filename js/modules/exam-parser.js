/* ============================================================
   MOCHI STUDY 7 — BGD Exam Generator, Smart Paste Parser & Grader
   Chuẩn cấu trúc đề kiểm tra GDPT 2018 (Công văn 7991/BGDĐT)
   ============================================================ */
window.Study7 = window.Study7 || {};
window.Study7.ExamEngine = (function () {
  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function normalizeShortAnswer(val) {
    return String(val == null ? '' : val)
      .trim()
      .toLowerCase()
      .replace(/,/g, '.')
      .replace(/\s+/g, ' ')
      .replace(/°/g, '')
      .replace(/\.$/, '');
  }

  // Distribute 10.00 points cleanly across all present parts
  function normalizeExamPoints(exam) {
    const parts = exam.parts;
    const nMcq = (parts.mcq || []).length;
    const nTf = (parts.trueFalse || []).length;
    const nSa = (parts.shortAnswer || []).length;
    const nEs = (parts.essay || []).length;

    // Check if explicit points already sum cleanly to > 0
    const existingSum =
      (parts.mcq || []).reduce((s, q) => s + (Number(q.points) || 0), 0) +
      (parts.trueFalse || []).reduce((s, q) => s + (Number(q.points) || 0), 0) +
      (parts.shortAnswer || []).reduce((s, q) => s + (Number(q.points) || 0), 0) +
      (parts.essay || []).reduce((s, q) => s + (Number(q.points) || 0), 0);

    if (existingSum > 0.5 && Math.abs(existingSum - 10) < 0.05) {
      return exam;
    }

    // Standard weights by type: MCQ=1, TF=4, SA=2, Essay=6
    const totalWeight = nMcq * 1 + nTf * 4 + nSa * 2 + nEs * 6;
    if (totalWeight === 0) return exam;

    const unit = 10 / totalWeight;
    (parts.mcq || []).forEach((q) => { q.points = +(unit * 1).toFixed(3); });
    (parts.trueFalse || []).forEach((q) => { q.points = +(unit * 4).toFixed(3); });
    (parts.shortAnswer || []).forEach((q) => { q.points = +(unit * 2).toFixed(3); });
    (parts.essay || []).forEach((q) => { q.points = +(unit * 6).toFixed(3); });

    return exam;
  }

  // Generate an authentic BGD-style exam from subject bank
  function generateBGDExam(options) {
    const {
      subject = 'math',
      preset = 'midterm', // 'quiz15' | 'midterm' | 'final' | 'custom'
      customCounts = null,
      durationMinutes = null,
      school = null,
      customTitle = ''
    } = options || {};

    const state = window.Study7.Store.get();
    const subjMeta = window.Study7.UI.getSubject(subject);
    const content = window.Study7.Data.SUBJECT_CONTENT[subject];
    if (!content) return null;

    const shortSubjNames = {
      math: 'Toán',
      english: 'Tiếng Anh',
      science: 'KHTN',
      literature: 'Ngữ văn',
      histgeo: 'Lịch sử & Địa lý'
    };
    const sName = shortSubjNames[subject] || subjMeta.name;

    const presets = {
      quiz15: {
        label: `Đề kiểm tra 15 phút môn ${sName} năm 2026-2027`,
        minutes: 15,
        mcq: 8,
        tf: 1,
        sa: 2,
        essay: 0
      },
      midterm: {
        label: `Đề thi giữa kì môn ${sName} năm 2026-2027`,
        minutes: 45,
        mcq: 12,
        tf: 2,
        sa: 3,
        essay: 1
      },
      final: {
        label: `Đề thi cuối kì môn ${sName} năm 2026-2027`,
        minutes: 60,
        mcq: 12,
        tf: 2,
        sa: 4,
        essay: 2
      }
    };

    const cfg = preset === 'custom' && customCounts
      ? {
          label: customTitle || `Đề thi tổng hợp môn ${sName} năm 2026-2027`,
          minutes: durationMinutes || 45,
          mcq: customCounts.mcq,
          tf: customCounts.tf,
          sa: customCounts.sa,
          essay: customCounts.essay
        }
      : presets[preset] || presets.midterm;

    const mcqPool = shuffle(content.quiz || []);
    const tfPool = shuffle((content.bgdBank && content.bgdBank.trueFalse) || []);
    const saPool = shuffle((content.bgdBank && content.bgdBank.shortAnswer) || []);
    const esPool = shuffle((content.bgdBank && content.bgdBank.essay) || []);

    const mcq = mcqPool.slice(0, Math.min(cfg.mcq, mcqPool.length)).map((q, i) => ({
      id: `mcq-${i + 1}`,
      question: q.question,
      options: q.options.slice(),
      answer: q.answer,
      explanation: q.explanation,
      level: q.level || 'Thông hiểu',
      points: 0
    }));

    const trueFalse = tfPool.slice(0, Math.min(cfg.tf, tfPool.length)).map((q, i) => ({
      id: `tf-${i + 1}`,
      stem: q.stem,
      statements: q.statements.map((st) => Object.assign({}, st)),
      points: 0
    }));

    const shortAnswer = saPool.slice(0, Math.min(cfg.sa, saPool.length)).map((q, i) => ({
      id: `sa-${i + 1}`,
      question: q.question,
      answers: q.answers.slice(),
      explanation: q.explanation,
      points: 0
    }));

    const essay = esPool.slice(0, Math.min(cfg.essay, esPool.length)).map((q, i) => ({
      id: `es-${i + 1}`,
      question: q.question,
      rubric: q.rubric,
      points: 0
    }));

    // Assign standard BGD points if exact full preset matches cleanly
    if (preset === 'final' && mcq.length === 12 && trueFalse.length === 2 && shortAnswer.length === 4 && essay.length === 2) {
      mcq.forEach((q) => { q.points = 0.25; });         // 3.0đ
      trueFalse.forEach((q) => { q.points = 1.0; });    // 2.0đ
      shortAnswer.forEach((q) => { q.points = 0.5; });  // 2.0đ
      essay.forEach((q) => { q.points = 1.5; });        // 3.0đ
    } else if (preset === 'midterm' && mcq.length === 12 && trueFalse.length === 2 && shortAnswer.length >= 2 && essay.length === 1) {
      mcq.forEach((q) => { q.points = 0.25; });         // 3.0đ
      trueFalse.forEach((q) => { q.points = 1.0; });    // 2.0đ
      const saTotal = 2.5;
      shortAnswer.forEach((q) => { q.points = +(saTotal / shortAnswer.length).toFixed(3); });
      essay.forEach((q) => { q.points = 2.5; });
    } else if (preset === 'quiz15' && mcq.length === 8 && trueFalse.length === 1 && shortAnswer.length === 2 && essay.length === 0) {
      mcq.forEach((q) => { q.points = 0.75; });         // 6.0đ
      trueFalse.forEach((q) => { q.points = 2.0; });    // 2.0đ
      shortAnswer.forEach((q) => { q.points = 1.0; });  // 2.0đ
    }

    const code = String(701 + Math.floor(Math.random() * 89));
    const exam = {
      id: 'bgd-' + subject + '-' + Date.now(),
      code,
      subject,
      title: customTitle || cfg.label,
      subtitle: 'NĂM HỌC 2026 – 2027 · BỘ SÁCH KẾT NỐI TRI THỨC',
      school: school || state.profile.schoolName || 'TRƯỜNG THCS KẾT NỐI TRI THỨC',
      durationMinutes: durationMinutes || cfg.minutes,
      source: 'bgd-auto',
      createdAt: new Date().toLocaleDateString('vi-VN'),
      parts: { mcq, trueFalse, shortAnswer, essay }
    };

    return normalizeExamPoints(exam);
  }

  // Official BGD 7991 Scoring Engine
  function gradeExam(exam, userAnswers, essayGrades = {}) {
    const parts = exam.parts;
    let mcqScore = 0, mcqMax = 0, mcqCorrect = 0;
    let tfScore = 0, tfMax = 0;
    let saScore = 0, saMax = 0, saCorrect = 0;
    let essayScore = 0, essayMax = 0;

    const details = { mcq: {}, trueFalse: {}, shortAnswer: {}, essay: {} };

    // Part I: Multiple Choice
    (parts.mcq || []).forEach((q) => {
      const pts = Number(q.points) || 0;
      mcqMax += pts;
      const ans = userAnswers.mcq ? userAnswers.mcq[q.id] : undefined;
      const isCorrect = q.answer !== null && q.answer !== undefined && ans === q.answer;
      const earned = isCorrect ? pts : 0;
      mcqScore += earned;
      if (isCorrect) mcqCorrect++;
      details.mcq[q.id] = { answered: ans !== undefined, isCorrect, earned, max: pts };
    });

    // Part II: True / False (4 statements) — Authentic BGD 7991 step curve!
    // 1/4 -> 10%, 2/4 -> 25%, 3/4 -> 50%, 4/4 -> 100%
    const bgdCurve = [0, 0.1, 0.25, 0.5, 1.0];
    (parts.trueFalse || []).forEach((q) => {
      const pts = Number(q.points) || 0;
      tfMax += pts;
      const ansMap = (userAnswers.trueFalse && userAnswers.trueFalse[q.id]) || {};
      let rightCount = 0;
      const stResults = q.statements.map((st, idx) => {
        const picked = ansMap[idx];
        const ok = picked === st.isTrue;
        if (ok) rightCount++;
        return { picked, expected: st.isTrue, ok };
      });
      const ratio = q.statements.length === 4
        ? bgdCurve[rightCount]
        : (q.statements.length ? rightCount / q.statements.length : 0);
      const earned = +(pts * ratio).toFixed(3);
      tfScore += earned;
      details.trueFalse[q.id] = { rightCount, total: q.statements.length, earned, max: pts, stResults };
    });

    // Part III: Short Answer
    (parts.shortAnswer || []).forEach((q) => {
      const pts = Number(q.points) || 0;
      saMax += pts;
      const raw = (userAnswers.shortAnswer && userAnswers.shortAnswer[q.id]) || '';
      const normUser = normalizeShortAnswer(raw);
      const validList = (q.answers || []).map(normalizeShortAnswer).filter(Boolean);
      const isCorrect = normUser.length > 0 && validList.includes(normUser);
      const earned = isCorrect ? pts : 0;
      saScore += earned;
      if (isCorrect) saCorrect++;
      details.shortAnswer[q.id] = { raw, isCorrect, earned, max: pts };
    });

    // Part IV: Essay (self-graded or brother-graded using rubric slider)
    (parts.essay || []).forEach((q) => {
      const pts = Number(q.points) || 0;
      essayMax += pts;
      const given = Math.max(0, Math.min(pts, Number(essayGrades[q.id]) || 0));
      essayScore += given;
      details.essay[q.id] = { earned: given, max: pts };
    });

    const autoMax = +(mcqMax + tfMax + saMax).toFixed(2);
    const autoScore = +(mcqScore + tfScore + saScore).toFixed(2);
    const totalMax = +(autoMax + essayMax).toFixed(2);
    const finalScore = Math.min(10, +(autoScore + essayScore).toFixed(2));

    return {
      mcqScore: +mcqScore.toFixed(2),
      mcqMax: +mcqMax.toFixed(2),
      mcqCorrect,
      mcqTotal: (parts.mcq || []).length,
      tfScore: +tfScore.toFixed(2),
      tfMax: +tfMax.toFixed(2),
      saScore: +saScore.toFixed(2),
      saMax: +saMax.toFixed(2),
      saCorrect,
      saTotal: (parts.shortAnswer || []).length,
      essayScore: +essayScore.toFixed(2),
      essayMax: +essayMax.toFixed(2),
      autoScore,
      autoMax,
      totalMax,
      finalScore,
      details
    };
  }

  // ============================================================
  // SMART PASTE PARSER: Converts raw Word / PDF / Text Exams
  // into a playable interactive BGD Exam!
  // ============================================================
  function parseRawExamText(rawText, meta = {}) {
    const cleaned = String(rawText || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
    if (!cleaned) {
      return { exam: null, warnings: ['Vui lòng dán nội dung đề thi vào ô trước khi phân tích!'] };
    }

    const warnings = [];
    let bodyText = cleaned;

    // 1. Extract optional trailing Answer Key section (e.g. "BẢNG ĐÁP ÁN: 1A 2B 3C...")
    const trailingKeys = {};
    const answerBlockMatch = bodyText.match(/(?:^|\n)\s*(?:BẢNG\s+ĐÁP\s+ÁN|ĐÁP\s+ÁN\s+TRẮC\s+NGHIỆM|KEY\s*:?)\s*[\n:]([\s\S]+)$/i);
    if (answerBlockMatch) {
      const keyStr = answerBlockMatch[1];
      bodyText = bodyText.slice(0, answerBlockMatch.index).trim();
      const pairRegex = /(?:Câu\s*)?(\d+)\s*[\.\-:\s]*([ABCD])\b/gi;
      let m;
      while ((m = pairRegex.exec(keyStr)) !== null) {
        trailingKeys[parseInt(m[1], 10)] = 'ABCD'.indexOf(m[2].toUpperCase());
      }
    }

    // 2. Walk lines and group into Part sections + Question blocks
    const lines = bodyText.split('\n');
    let currentPartHint = null; // 'mcq' | 'tf' | 'sa' | 'essay' | null
    const rawBlocks = [];
    let currentBlock = null;

    function detectPartHeader(line) {
      const up = line.trim().toUpperCase();
      if (/^(PHẦN|PART)\s*(I\b|1\b)/.test(up) || /TRẮC NGHIỆM NHIỀU (PHƯƠNG ÁN|LỰA CHỌN)/.test(up)) return 'mcq';
      if (/^(PHẦN|PART)\s*(II\b|2\b)/.test(up) || /TRẮC NGHIỆM ĐÚNG[\s\/\-]+SAI/.test(up)) return 'tf';
      if (/^(PHẦN|PART)\s*(III\b|3\b)/.test(up) || /TRẢ LỜI NGẮN/.test(up)) return 'sa';
      if (/^(PHẦN|PART)\s*(IV\b|4\b)/.test(up) || /^TỰ LUẬN\b/.test(up) || /PHẦN TỰ LUẬN/.test(up)) return 'essay';
      return null;
    }

    const qStartRegex = /^\s*(?:Câu|Bài|Question)\s+(\d+)\s*[:\.\)]\s*(.*)$/i;
    const numStartRegex = /^\s*(\d+)\s*[\.\)]\s+(.+)$/;

    lines.forEach((rawLine) => {
      const line = rawLine.trim();
      if (!line) {
        if (currentBlock) currentBlock.lines.push('');
        return;
      }
      const pHint = detectPartHeader(line);
      if (pHint && line.length < 130 && !qStartRegex.test(line)) {
        currentPartHint = pHint;
        return;
      }

      const qm = line.match(qStartRegex) || (!currentBlock && line.match(numStartRegex));
      if (qm) {
        if (currentBlock) rawBlocks.push(currentBlock);
        currentBlock = {
          num: parseInt(qm[1], 10),
          partHint: currentPartHint,
          lines: [qm[2].trim()]
        };
      } else {
        // Also support plain "2. ..." when previous block already started
        const nm = line.match(numStartRegex);
        if (nm && currentBlock && parseInt(nm[1], 10) === currentBlock.num + 1 && !/^[a-d]\)/i.test(line)) {
          rawBlocks.push(currentBlock);
          currentBlock = {
            num: parseInt(nm[1], 10),
            partHint: currentPartHint,
            lines: [nm[2].trim()]
          };
        } else if (currentBlock) {
          currentBlock.lines.push(line);
        }
      }
    });
    if (currentBlock) rawBlocks.push(currentBlock);

    if (rawBlocks.length === 0) {
      return {
        exam: null,
        warnings: ['Không nhận diện được câu hỏi nào. Hãy bắt đầu mỗi câu bằng "Câu 1: ...", "Câu 2: ..." nhé!']
      };
    }

    const mcq = [];
    const trueFalse = [];
    const shortAnswer = [];
    const essay = [];

    rawBlocks.forEach((blk, idx) => {
      const text = blk.lines.join('\n').trim();

      // Extract explanation / rubric line if present
      let explanation = '';
      let mainText = text;
      const expMatch = mainText.match(/(?:^|\n)\s*(?:Giải thích|Lời giải|Hướng dẫn chấm|HD|Gợi ý)\s*[:\.]\s*([\s\S]+)$/i);
      if (expMatch) {
        explanation = expMatch[1].trim();
        mainText = mainText.slice(0, expMatch.index).trim();
      }

      // Extract inline answer key line if present
      let answerLine = '';
      const ansMatch = mainText.match(/(?:^|\n)\s*(?:Đáp án|Đáp số|ĐA|Key|Answer)\s*[:\.]\s*([^\n]+)/i);
      if (ansMatch) {
        answerLine = ansMatch[1].trim();
        mainText = (mainText.slice(0, ansMatch.index) + '\n' + mainText.slice(ansMatch.index + ansMatch[0].length)).trim();
      }

      // Detect MCQ options A. B. C. D. (both multiline and inline!)
      const hasA = /(?:^|\n|\s)\*?A\*?[\.\)]\s+/m.test(mainText);
      const hasB = /(?:^|\n|\s)\*?B\*?[\.\)]\s+/m.test(mainText);
      const hasC = /(?:^|\n|\s)\*?C\*?[\.\)]\s+/m.test(mainText);

      // Detect True/False statements a) b) c) d)
      const tfMatches = mainText.match(/(?:^|\n)\s*[a-d][\.\)]\s+.+/g);

      if ((blk.partHint === 'mcq' || !blk.partHint) && hasA && hasB && hasC) {
        // Split options cleanly
        const normalizedOptText = mainText.replace(/\s+(\*?[ABCD]\*?[\.\)]\s+)/g, '\n$1');
        const optLines = normalizedOptText.split('\n');
        const qLines = [];
        const opts = ['', '', '', ''];
        let starredIdx = null;
        let activeOpt = -1;

        optLines.forEach((l) => {
          const om = l.trim().match(/^(\*?)([ABCD])(\*?)[\.\)]\s*(.*)$/);
          if (om) {
            const letterIdx = 'ABCD'.indexOf(om[2]);
            activeOpt = letterIdx;
            if (om[1] === '*' || om[3] === '*') starredIdx = letterIdx;
            opts[letterIdx] = om[4].trim();
          } else if (activeOpt >= 0) {
            opts[activeOpt] = (opts[activeOpt] + ' ' + l.trim()).trim();
          } else {
            qLines.push(l);
          }
        });

        let ansIdx = starredIdx;
        if (ansIdx === null && answerLine) {
          const am = answerLine.toUpperCase().match(/\b([ABCD])\b/);
          if (am) ansIdx = 'ABCD'.indexOf(am[1]);
        }
        if (ansIdx === null && trailingKeys[blk.num] !== undefined) {
          ansIdx = trailingKeys[blk.num];
        }
        if (ansIdx === null) {
          warnings.push(`Phần I - Câu ${mcq.length + 1} chưa có đáp án đúng (bạn có thể chọn bổ sung ngay bên dưới).`);
        }

        mcq.push({
          id: `custom-mcq-${mcq.length + 1}`,
          question: qLines.join('\n').trim(),
          options: opts.map((o, k) => o || `(Phương án ${'ABCD'[k]})`),
          answer: ansIdx,
          explanation: explanation || 'Chưa có lời giải chi tiết.',
          points: 0
        });
      } else if ((blk.partHint === 'tf' || (!blk.partHint && tfMatches && tfMatches.length >= 2)) && tfMatches && tfMatches.length >= 2) {
        // Parse True/False 4 statements
        const stemLines = [];
        const statements = [];
        let keyTokens = [];
        if (answerLine) {
          const matches = answerLine.toUpperCase().match(/[ĐDSFT]/g);
          if (matches) keyTokens = matches;
        }

        mainText.split('\n').forEach((l) => {
          const sm = l.trim().match(/^[a-d][\.\)]\s*(.+)$/i);
          if (sm) {
            let stText = sm[1].trim();
            let isTrue = null;
            const inlineFlag = stText.match(/\(\s*(Đ|Đúng|S|Sai|T|True|F|False)\s*\)\s*$/i);
            if (inlineFlag) {
              const f = inlineFlag[1].toUpperCase();
              isTrue = f === 'Đ' || f === 'ĐÚNG' || f === 'T' || f === 'TRUE';
              stText = stText.slice(0, inlineFlag.index).trim();
            } else if (keyTokens[statements.length]) {
              const tok = keyTokens[statements.length];
              isTrue = tok === 'Đ' || tok === 'D' || tok === 'T';
            }
            if (isTrue === null) isTrue = true;
            statements.push({ text: stText, isTrue, explain: '' });
          } else if (statements.length === 0) {
            stemLines.push(l);
          }
        });

        trueFalse.push({
          id: `custom-tf-${trueFalse.length + 1}`,
          stem: stemLines.join('\n').trim() || `Câu Đúng/Sai số ${trueFalse.length + 1}:`,
          statements,
          points: 0
        });
      } else if (blk.partHint === 'sa' || (!blk.partHint && answerLine)) {
        const answers = answerLine
          ? answerLine.split(/[|;]/).map((s) => s.trim()).filter(Boolean)
          : [];
        if (!answers.length) {
          warnings.push(`Phần III - Câu trả lời ngắn ${shortAnswer.length + 1} chưa có đáp số.`);
        }
        shortAnswer.push({
          id: `custom-sa-${shortAnswer.length + 1}`,
          question: mainText,
          answers: answers.length ? answers : [''],
          explanation: explanation || '',
          points: 0
        });
      } else {
        essay.push({
          id: `custom-es-${essay.length + 1}`,
          question: mainText,
          rubric: explanation || answerLine || 'Học sinh tự đối chiếu với hướng dẫn chấm của giáo viên hoặc anh/chị.',
          points: 0
        });
      }
    });

    const state = window.Study7.Store.get();
    const exam = {
      id: 'custom-' + Date.now(),
      code: String(801 + Math.floor(Math.random() * 98)),
      subject: meta.subject || 'math',
      title: meta.title || 'Đề thi tự tạo năm 2026-2027',
      subtitle: 'BÀI THI TƯƠNG TÁC TRÊN HENRY',
      school: meta.school || state.profile.schoolName || 'TRƯỜNG THCS KẾT NỐI TRI THỨC',
      durationMinutes: Number(meta.durationMinutes) || 45,
      source: 'custom-paste',
      createdAt: new Date().toLocaleDateString('vi-VN'),
      parts: { mcq, trueFalse, shortAnswer, essay }
    };

    return { exam: normalizeExamPoints(exam), warnings };
  }

  // Sample Raw Text for 1-click Demo of Smart Paste Parser
  const SAMPLE_PASTE_TEXT = `PHẦN I. TRẮC NGHIỆM NHIỀU PHƯƠNG ÁN LỰA CHỌN
Câu 1: Kết quả của phép tính 2³ · 2² là:
A. 2⁶
*B. 2⁵
C. 4⁵
D. 4⁶
Giải thích: Nhân hai lũy thừa cùng cơ số: giữ nguyên cơ số 2 và cộng số mũ 3 + 2 = 5.

Câu 2: Căn bậc hai số học của 49 là:
A. −7   B. 7 và −7   C. 7   D. 24,5
Đáp án: C
Giải thích: Căn bậc hai số học luôn không âm nên √49 = 7.

Câu 3: Tổng ba góc trong một tam giác luôn bằng bao nhiêu độ?
A. 90°
B. 180°
C. 270°
D. 360°

PHẦN II. TRẮC NGHIỆM ĐÚNG / SAI
Câu 1: Cho ΔABC cân tại A có Â = 80°. Xét các khẳng định sau:
a) Số đo góc B bằng 50°. (Đ)
b) Số đo góc C bằng 60°. (S)
c) Hai cạnh AB và AC có độ dài bằng nhau. (Đ)
d) ΔABC là tam giác vuông. (S)

PHẦN III. TRẮC NGHIỆM TRẢ LỜI NGẮN
Câu 1: Tìm x biết 3x − 12 = 0.
Đáp án: 4
Giải thích: 3x = 12 suy ra x = 4.

Câu 2: Một ô tô chạy 120 km hết 2 giờ. Tốc độ của ô tô bằng bao nhiêu km/h?
Đáp án: 60 | 60 km/h
Giải thích: v = s / t = 120 / 2 = 60 km/h.

PHẦN IV. TỰ LUẬN
Câu 1: Tìm hai số x, y biết x/2 = y/5 và x + y = 21.
Hướng dẫn chấm: Áp dụng tính chất dãy tỉ số bằng nhau: x/2 = y/5 = (x+y)/(2+5) = 21/7 = 3. Suy ra x = 6, y = 15.

BẢNG ĐÁP ÁN:
3B`;

  function pickCyclic(arr, offset, count) {
    if (!arr || !arr.length || count <= 0) return [];
    const out = [];
    const n = arr.length;
    const take = Math.min(count, n);
    for (let i = 0; i < take; i++) {
      out.push(arr[(offset + i) % n]);
    }
    return out;
  }

  // 25 Built-in Official-Style BGD Exams (5 exams per subject x 5 subjects)
  function getBuiltInSampleExams() {
    const subjects = [
      { id: 'math', label: 'Toán' },
      { id: 'english', label: 'Tiếng Anh' },
      { id: 'science', label: 'KHTN' },
      { id: 'literature', label: 'Ngữ văn' },
      { id: 'histgeo', label: 'Lịch sử & Địa lý' }
    ];

    const templates = [
      { slug: '15p',   prefix: 'Đề kiểm tra 15 phút', minutes: 15, mcq: 8,  tf: 1, sa: 2, essay: 0, offset: 0 },
      { slug: 'gk1',   prefix: 'Đề thi giữa kì 1',    minutes: 45, mcq: 10, tf: 2, sa: 3, essay: 1, offset: 2 },
      { slug: 'ck1',   prefix: 'Đề thi cuối kì 1',    minutes: 60, mcq: 12, tf: 2, sa: 4, essay: 2, offset: 5 },
      { slug: 'gk2',   prefix: 'Đề thi giữa kì 2',    minutes: 45, mcq: 10, tf: 2, sa: 3, essay: 1, offset: 8 },
      { slug: 'ck2',   prefix: 'Đề thi cuối kì 2',    minutes: 60, mcq: 12, tf: 2, sa: 4, essay: 2, offset: 11 }
    ];

    const list = [];
    let codeNum = 701;

    subjects.forEach((subj) => {
      const content = window.Study7.Data.SUBJECT_CONTENT[subj.id];
      if (!content) return;
      const quizPool = content.quiz || [];
      const tfPool = (content.bgdBank && content.bgdBank.trueFalse) || [];
      const saPool = (content.bgdBank && content.bgdBank.shortAnswer) || [];
      const esPool = (content.bgdBank && content.bgdBank.essay) || [];

      templates.forEach((tpl, tIdx) => {
        const mcq = pickCyclic(quizPool, tpl.offset, tpl.mcq).map((q, i) => ({
          id: `sm-${subj.id}-${tpl.slug}-mcq-${i + 1}`,
          question: q.question,
          options: q.options.slice(),
          answer: q.answer,
          explanation: q.explanation,
          level: q.level || 'Thông hiểu',
          points: 0
        }));
        const trueFalse = pickCyclic(tfPool, tIdx, tpl.tf).map((q, i) => ({
          id: `sm-${subj.id}-${tpl.slug}-tf-${i + 1}`,
          stem: q.stem,
          statements: q.statements.map((st) => Object.assign({}, st)),
          points: 0
        }));
        const shortAnswer = pickCyclic(saPool, tIdx * 2, tpl.sa).map((q, i) => ({
          id: `sm-${subj.id}-${tpl.slug}-sa-${i + 1}`,
          question: q.question,
          answers: q.answers.slice(),
          explanation: q.explanation,
          points: 0
        }));
        const essay = pickCyclic(esPool, tIdx, tpl.essay).map((q, i) => ({
          id: `sm-${subj.id}-${tpl.slug}-es-${i + 1}`,
          question: q.question,
          rubric: q.rubric,
          points: 0
        }));

        list.push(normalizeExamPoints({
          id: `sample-${subj.id}-${tpl.slug}`,
          code: String(codeNum++),
          subject: subj.id,
          title: `${tpl.prefix} môn ${subj.label} năm 2026-2027`,
          subtitle: 'NĂM HỌC 2026 – 2027 · BỘ SÁCH KẾT NỐI TRI THỨC',
          school: 'TRƯỜNG THCS KẾT NỐI TRI THỨC',
          durationMinutes: tpl.minutes,
          source: 'sample',
          createdAt: 'Đề chuẩn mẫu',
          parts: { mcq, trueFalse, shortAnswer, essay }
        }));
      });
    });

    return list;
  }

  return {
    generateBGDExam,
    normalizeExamPoints,
    gradeExam,
    parseRawExamText,
    SAMPLE_PASTE_TEXT,
    getBuiltInSampleExams
  };
})();
