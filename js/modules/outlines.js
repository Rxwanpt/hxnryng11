/* ============================================================
   HENRY — Đề Cương Học Thuộc (Trắc Nghiệm + Tự Luận · Trả Lời & Nộp Bài)
   ============================================================ */
window.Study7 = window.Study7 || {};
window.Study7.Modules = window.Study7.Modules || {};

window.Study7.Modules.Outlines = (function () {
  let subtab = 'list'; // 'list' | 'add'
  let addMode = 'paste'; // 'paste' | 'manual'
  let subjectFilter = 'all';

  // Active Outline Session
  let activeOutline = null;
  let sessionTab = 'test'; // 'test' | 'review' | 'logs'
  let qaTestMode = 'cloze'; // 'cloze' | 'write'
  let clozeLevel = 0.45; // 0.35 (Vừa) | 0.65 (Khó)
  let showFirstLetterHint = false;
  let reviewHideAnswers = false;

  // Live Test Attempt State
  let testState = null;
  // { itemIds, mcqAns: {}, clozeAns: { [itemId]: { [blankIdx]: '' } }, writeAns: { [itemId]: '' }, clozeMeta: {}, submitted: false, grading: null }

  // Drafts for Add / Edit
  let pasteDraft = {
    title: '',
    subject: 'histgeo',
    rawText: '',
    parsedItems: []
  };

  let manualDraft = createEmptyManualDraft();

  function createEmptyManualDraft() {
    return {
      editingId: null,
      title: '',
      subject: 'histgeo',
      items: [
        { id: 'mi-1', type: 'mcq', q: '', options: ['', '', '', ''], answer: 0, explain: '' },
        { id: 'mi-2', type: 'qa', q: '', a: '' }
      ]
    };
  }

  const SAMPLE_PASTE_OUTLINE = `PHẦN I. TRẮC NGHIỆM
Câu 1: Vua Lý Thái Tổ ban Chiếu dời đô từ Hoa Lư về Thăng Long vào năm nào?
A. 1009
*B. 1010
C. 1054
D. 1076
Giải thích: Mùa thu năm 1010, vua Lý Thái Tổ dời đô về thành Đại La và đổi tên thành Thăng Long.

Câu 2: Ranh giới tự nhiên ngăn cách giữa châu Âu và châu Á là dãy núi nào?
A. Dãy An-pơ   B. Dãy Hi-ma-lay-a   C. Dãy U-ran   D. Dãy An-đét

PHẦN II. TỰ LUẬN HỌC THUỘC
Câu 3: Nêu nguyên nhân thắng lợi của 3 lần kháng chiến chống quân Mông – Nguyên (1258, 1285, 1288)?
Đáp án:
- Tinh thần yêu nước nồng nàn và khối đại đoàn kết toàn dân (Hội nghị Diên Hồng).
- Sự lãnh đạo tài tình của các vua Trần và danh tướng Trần Quốc Tuấn.
- Chiến thuật đánh giặc sáng tạo: vườn không nhà trống, trận địa cọc Bạch Đằng.

Câu 4: Vì sao châu Phi là châu lục nóng và khô bậc nhất thế giới?
Đáp án:
- Phần lớn lãnh thổ nằm giữa hai chí tuyến, đường Xích đạo chạy gần chính giữa.
- Địa hình dạng khối rộng lớn, đường bờ biển ít bị cắt xẻ và có hoang mạc Xa-ha-ra rộng lớn nhất thế giới.

BẢNG ĐÁP ÁN:
2C`;

  const BUILTIN_OUTLINES = [
    {
      id: 'builtin-ol-histgeo',
      title: 'Đề cương Sử & Địa giữa kì 1 năm 2026-2027',
      subject: 'histgeo',
      isBuiltIn: true,
      items: [
        {
          id: 'hm1', type: 'mcq',
          q: 'Nhà thám hiểm nào đã tìm ra châu Mỹ vào năm 1492?',
          options: ['B. Đi-a-xơ', 'C. Cô-lôm-bô', 'Va-xcô đơ Ga-ma', 'Ph. Ma-gien-lăng'],
          answer: 1,
          explain: 'Năm 1492, C. Cô-lôm-bô vượt Đại Tây Dương và tìm ra châu Mỹ.'
        },
        {
          id: 'hm2', type: 'mcq',
          q: 'Trường đại học đầu tiên của nước ta (Quốc Tử Giám) được thành lập năm 1076 dưới triều đại nào?',
          options: ['Nhà Ngô', 'Nhà Lý', 'Nhà Trần', 'Nhà Lê sơ'],
          answer: 1,
          explain: 'Quốc Tử Giám được thành lập năm 1076 dưới thời vua Lý Nhân Tông (nhà Lý).'
        },
        {
          id: 'hm3', type: 'mcq',
          q: 'Ranh giới tự nhiên ngăn cách giữa châu Âu và châu Á là dãy núi nào?',
          options: ['Dãy An-pơ', 'Dãy Hi-ma-lay-a', 'Dãy U-ran', 'Dãy An-đét'],
          answer: 2,
          explain: 'Dãy núi U-ran chạy theo hướng Bắc – Nam ngăn cách châu Âu và châu Á.'
        },
        {
          id: 'h1', type: 'qa',
          q: 'Xã hội phong kiến Tây Âu có những giai cấp cơ bản nào và kinh tế lãnh địa có đặc điểm gì?',
          a: '- Gồm 2 giai cấp cơ bản: Lãnh chúa phong kiến và Nông nô.\n- Kinh tế lãnh địa mang tính tự cấp, tự túc, đóng kín; nông nghiệp là chủ yếu.'
        },
        {
          id: 'h2', type: 'qa',
          q: 'Nêu các mốc quan trọng của nhà Lý (1009 – 1225)?',
          a: '- Năm 1010: Lý Thái Tổ dời đô từ Hoa Lư về Thăng Long.\n- Năm 1054: Đổi quốc hiệu thành Đại Việt.\n- Năm 1077: Lý Thường Kiệt đánh tan quân Tống trên phòng tuyến sông Như Nguyệt.'
        },
        {
          id: 'h3', type: 'qa',
          q: 'Nêu 2 kiểu khí hậu phổ biến nhất của châu Á?',
          a: '- Khí hậu gió mùa phân bố ở Đông Á, Đông Nam Á và Nam Á.\n- Khí hậu lục địa phân bố ở vùng nội địa sâu và Tây Nam Á.'
        }
      ]
    },
    {
      id: 'builtin-ol-science',
      title: 'Đề cương KHTN học kì 1 năm 2026-2027',
      subject: 'science',
      isBuiltIn: true,
      items: [
        {
          id: 'sm1', type: 'mcq',
          q: 'Hạt mang điện tích dương trong hạt nhân nguyên tử là:',
          options: ['Electron', 'Proton', 'Neutron', 'Phân tử'],
          answer: 1,
          explain: 'Hạt nhân gồm proton (+) và neutron (không mang điện); vỏ gồm electron (−).'
        },
        {
          id: 'sm2', type: 'mcq',
          q: 'Đổi tốc độ 54 km/h sang đơn vị m/s ta được:',
          options: ['10 m/s', '15 m/s', '20 m/s', '25 m/s'],
          answer: 1,
          explain: '54 : 3,6 = 15 m/s.'
        },
        {
          id: 'sm3', type: 'mcq',
          q: 'Sóng âm KHÔNG truyền được trong môi trường nào sau đây?',
          options: ['Chất rắn', 'Chất lỏng', 'Chất khí', 'Chân không'],
          answer: 3,
          explain: 'Chân không không có các hạt vật chất dao động nên không truyền được âm.'
        },
        {
          id: 's1', type: 'qa',
          q: 'Trình bày cấu tạo nguyên tử và vì sao nguyên tử trung hòa về điện?',
          a: '- Nguyên tử gồm hạt nhân (chứa proton mang điện dương và neutron không mang điện) và lớp vỏ gồm các electron mang điện âm.\n- Nguyên tử trung hòa về điện vì số proton luôn bằng số electron.'
        },
        {
          id: 's2', type: 'qa',
          q: 'Phân biệt độ cao và độ to của âm thanh?',
          a: '- Độ cao phụ thuộc vào tần số dao động (đơn vị Hz): tần số càng lớn, âm phát ra càng cao.\n- Độ to phụ thuộc vào biên độ dao động (đơn vị dB): biên độ càng lớn, âm phát ra càng to.'
        },
        {
          id: 's3', type: 'qa',
          q: 'Phát biểu định luật phản xạ ánh sáng và tính chất ảnh qua gương phẳng?',
          a: '- Tia phản xạ nằm trong mặt phẳng tới và góc phản xạ bằng góc tới.\n- Ảnh tạo bởi gương phẳng là ảnh ảo, lớn bằng vật và đối xứng với vật qua gương.'
        }
      ]
    },
    {
      id: 'builtin-ol-literature',
      title: 'Đề cương Ngữ văn giữa kì 1 năm 2026-2027',
      subject: 'literature',
      isBuiltIn: true,
      items: [
        {
          id: 'lm1', type: 'mcq',
          q: 'Bài thơ "Đồng dao mùa xuân" của Nguyễn Khoa Điềm được viết theo thể thơ nào?',
          options: ['Thơ lục bát', 'Thơ bốn chữ', 'Thơ năm chữ', 'Thơ tự do'],
          answer: 1,
          explain: 'Bài thơ được viết theo thể thơ bốn chữ.'
        },
        {
          id: 'lm2', type: 'mcq',
          q: 'Từ "đã" trong câu "Mùa xuân đã về trên khắp nẻo đường" thuộc từ loại nào?',
          options: ['Số từ', 'Danh từ', 'Phó từ', 'Tính từ'],
          answer: 2,
          explain: '"đã" là phó từ chỉ thời gian quá khứ đi kèm động từ "về".'
        },
        {
          id: 'l1', type: 'qa',
          q: 'Nêu 3 bước làm câu hỏi phân tích tác dụng biện pháp tu từ?',
          a: '- Bước 1: Gọi đúng tên biện pháp tu từ và chỉ rõ từ ngữ chứa biện pháp đó.\n- Bước 2: Nêu tác dụng nghệ thuật như gợi hình, gợi cảm, sinh động và tạo nhịp điệu.\n- Bước 3: Nêu tác dụng nội dung, nhấn mạnh đặc điểm và tình cảm của tác giả.'
        },
        {
          id: 'l2', type: 'qa',
          q: 'Phân biệt số từ và phó từ trong Tiếng Việt lớp 7?',
          a: '- Số từ chỉ số lượng (đứng trước danh từ) hoặc chỉ thứ tự (đứng sau danh từ).\n- Phó từ chuyên đi kèm động từ, tính từ để bổ sung ý nghĩa thời gian, mức độ, phủ định hoặc cầu khiến.'
        }
      ]
    }
  ];

  // ============================================================
  // TEXT NORMALIZATION, KEYWORD EXTRACTION & AUTO-GRADING ENGINE
  // ============================================================
  const STOP_WORDS = new Set([
    'la', 'va', 'cua', 'co', 'cac', 'nhung', 'mot', 'trong', 'voi', 'cho', 'duoc', 'khi',
    'tu', 'den', 've', 'nen', 'vi', 'do', 'hay', 'hoac', 'nhung', 'ma', 'o', 'tai', 'bang',
    'theo', 'tren', 'duoi', 'giua', 'sau', 'truoc', 'buoc', 'cau', 'y', 'cung', 'nhu', 'de',
    'nay', 'kia', 'do', 'se', 'dang', 'da', 'rat', 'nhieu', 'it', 'vao', 'ra', 'len', 'xuong',
    'gom', 'mang', 'tinh', 'viec', 'cach', 'diem', 'phan', 'khong', 'phai', 'cang', 'hon'
  ]);

  function stripDiacritics(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D');
  }

  function normCompare(str) {
    return stripDiacritics(str)
      .toLowerCase()
      .replace(/,/g, '.')
      .replace(/[^a-z0-9.\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function hashStr(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0) / 4294967295;
  }

  // Extract interactive fill-in-the-blank segments from an answer
  // Guarantees at least 2 blanks (up to 6 blanks) on meaningful words/numbers
  function buildClozeModel(answerText, ratio, seedKey) {
    const lines = String(answerText || '').split('\n');
    const candidates = [];
    const parsedLines = lines.map((line, li) => {
      const tokens = line.split(/(\s+)/);
      return tokens.map((tok, ti) => {
        if (/^\s+$/.test(tok)) return { type: 'text', raw: tok };
        const m = tok.match(/^([\(\["“'«\-+•]*)([^\s\(\["“'«\)\]"”'».,;:!?]+)([\)\]"”'».,;:!?]*)$/);
        if (!m) return { type: 'text', raw: tok };
        const lead = m[1];
        const core = m[2];
        const trail = m[3];
        const norm = normCompare(core);
        const isNum = /\d/.test(core);
        const isCap = /^[A-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚÝĐ]/.test(core) && ti > 2;
        const eligible = core.length >= 2 && (isNum || (norm.length >= 3 && !STOP_WORDS.has(norm)));
        const score = (isNum ? 2.0 : isCap ? 1.4 : 0.8) + hashStr(`${seedKey}-${li}-${ti}-${core}`);
        const node = { type: 'text', raw: tok, lead, core, trail, eligible, score };
        if (eligible) candidates.push(node);
        return node;
      });
    });

    // Pick top N blanks cleanly spread out (min 2, max 6 depending on ratio & text length)
    const desired = Math.min(
      candidates.length,
      Math.max(Math.min(2, candidates.length), Math.min(6, Math.round(candidates.length * (ratio * 0.55))))
    );
    const chosen = new Set(
      candidates
        .slice()
        .sort((a, b) => b.score - a.score)
        .slice(0, desired)
    );

    const blanks = [];
    parsedLines.forEach((tokens) => {
      tokens.forEach((node) => {
        if (chosen.has(node)) {
          node.type = 'blank';
          node.blankIdx = blanks.length;
          blanks.push({ idx: node.blankIdx, expected: node.core });
        }
      });
    });

    return { parsedLines, blanks };
  }

  // Extract 4..10 key concepts/terms for automatic free-text grading
  function extractKeyTerms(answerText) {
    const raw = String(answerText || '');
    const seenNorm = new Set();
    const terms = [];

    // 1. Extract numbers / years / units first (super high value!)
    const nums = raw.match(/\b\d+(?:[.,]\d+)?(?:\s*(?:km\/h|m\/s|cm|Hz|dB|°|%))?\b/g) || [];
    nums.forEach((n) => {
      const k = normCompare(n);
      if (k && !seenNorm.has(k)) {
        seenNorm.add(k);
        terms.push({ label: n.trim(), norm: k, priority: 3 });
      }
    });

    // 2. Extract capitalized proper phrases (e.g. "Thăng Long", "Lý Thường Kiệt", "Xa-ha-ra")
    const properRe = /\b[A-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚÝĐ][a-zàáâãèéêìíòóôõùúýđ\-]+(?:\s+[A-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚÝĐ][a-zàáâãèéêìíòóôõùúýđ\-]+){0,2}\b/g;
    const propers = raw.match(properRe) || [];
    propers.forEach((p) => {
      const k = normCompare(p);
      if (k.length >= 3 && !STOP_WORDS.has(k) && !seenNorm.has(k) && !/^(nam|buoc|cau|khi|tinh|giai|kinh|su|do|tia|anh|so|pho)$/.test(k)) {
        seenNorm.add(k);
        terms.push({ label: p.trim(), norm: k, priority: 2 });
      }
    });

    // 3. Extract meaningful content words
    const words = raw.split(/[\s,.;:!?()\[\]"“”'\/\-–—]+/).filter(Boolean);
    words.forEach((w) => {
      const k = normCompare(w);
      if (k.length >= 3 && !STOP_WORDS.has(k) && !seenNorm.has(k)) {
        seenNorm.add(k);
        terms.push({ label: w.toLowerCase(), norm: k, priority: 1 });
      }
    });

    return terms.sort((a, b) => b.priority - a.priority).slice(0, 9);
  }

  function gradeFreeTextAnswer(userText, expectedAnswer) {
    const normUser = normCompare(userText);
    const terms = extractKeyTerms(expectedAnswer);
    if (!terms.length) {
      const ok = normUser.length >= 4;
      return { ratio: ok ? 1 : 0, passed: ok, matched: [], missed: [] };
    }
    if (!normUser) {
      return { ratio: 0, passed: false, matched: [], missed: terms.map((t) => t.label) };
    }
    const matched = [];
    const missed = [];
    terms.forEach((t) => {
      if (normUser.includes(t.norm)) matched.push(t.label);
      else missed.push(t.label);
    });
    const ratio = matched.length / terms.length;
    return { ratio, passed: ratio >= 0.6, matched, missed };
  }

  // ============================================================
  // SMART MIXED OUTLINE PARSER (Trắc nghiệm ABCD + Tự luận Q&A)
  // ============================================================
  function parseOutlineText(rawText) {
    const cleaned = String(rawText || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
    if (!cleaned) return [];

    let bodyText = cleaned;
    // Extract optional trailing BẢNG ĐÁP ÁN for MCQ items
    const trailingKeys = {};
    const ansBlockMatch = bodyText.match(/(?:^|\n)\s*(?:BẢNG\s+ĐÁP\s+ÁN|ĐÁP\s+ÁN\s+TRẮC\s+NGHIỆM|KEY\s*:?)\s*[\n:]([\s\S]+)$/i);
    if (ansBlockMatch) {
      const keyStr = ansBlockMatch[1];
      bodyText = bodyText.slice(0, ansBlockMatch.index).trim();
      const pairRe = /(?:Câu\s*)?(\d+)\s*[\.\-:\s]*([ABCD])\b/gi;
      let m;
      while ((m = pairRe.exec(keyStr)) !== null) {
        trailingKeys[parseInt(m[1], 10)] = 'ABCD'.indexOf(m[2].toUpperCase());
      }
    }

    const lines = bodyText.split('\n');
    const qStartRe = /^\s*(?:Câu|Bài|Mục|Ý|Question|Q)\s*(\d+)\s*[:\.\)]\s*(.+)$/i;
    const numStartRe = /^\s*(\d+)\s*[\.\)]\s+(.+)$/;
    const partHeaderRe = /^\s*(?:PHẦN|PART)\s*(?:I|II|III|IV|\d)\b/i;

    const hasNumbered = lines.some((l) => qStartRe.test(l) || numStartRe.test(l));
    const items = [];

    if (hasNumbered) {
      const blocks = [];
      let cur = null;
      lines.forEach((rawLine) => {
        const t = rawLine.trim();
        if (!t) {
          if (cur) cur.lines.push('');
          return;
        }
        if (partHeaderRe.test(t) && t.length < 110 && !qStartRe.test(t)) return;
        const qm = t.match(qStartRe) || t.match(numStartRe);
        if (qm && !/^[-+•]/.test(t)) {
          if (cur) blocks.push(cur);
          cur = { num: parseInt(qm[1], 10), lines: [qm[2].trim()] };
        } else if (cur) {
          cur.lines.push(t);
        }
      });
      if (cur) blocks.push(cur);

      blocks.forEach((blk, idx) => {
        const fullText = blk.lines.join('\n').trim();
        const hasA = /(?:^|\n|\s)\*?A\*?[\.\)]\s+/m.test(fullText);
        const hasB = /(?:^|\n|\s)\*?B\*?[\.\)]\s+/m.test(fullText);
        const hasC = /(?:^|\n|\s)\*?C\*?[\.\)]\s+/m.test(fullText);

        if (hasA && hasB && hasC) {
          // Parse as Trắc nghiệm (MCQ)
          let mainText = fullText;
          let explain = '';
          const expMatch = mainText.match(/(?:^|\n)\s*(?:Giải thích|Lời giải|HD)\s*[:\.]\s*([\s\S]+)$/i);
          if (expMatch) {
            explain = expMatch[1].trim();
            mainText = mainText.slice(0, expMatch.index).trim();
          }
          let ansLine = '';
          const ansMatch = mainText.match(/(?:^|\n)\s*(?:Đáp án|ĐA|Key)\s*[:\.]\s*([^\n]+)/i);
          if (ansMatch) {
            ansLine = ansMatch[1].trim();
            mainText = (mainText.slice(0, ansMatch.index) + '\n' + mainText.slice(ansMatch.index + ansMatch[0].length)).trim();
          }
          const splitOpts = mainText.replace(/\s+(\*?[ABCD]\*?[\.\)]\s+)/g, '\n$1').split('\n');
          const qLines = [];
          const opts = ['', '', '', ''];
          let starred = null;
          let activeOpt = -1;
          splitOpts.forEach((l) => {
            const om = l.trim().match(/^(\*?)([ABCD])(\*?)[\.\)]\s*(.*)$/);
            if (om) {
              const li = 'ABCD'.indexOf(om[2]);
              activeOpt = li;
              if (om[1] === '*' || om[3] === '*') starred = li;
              opts[li] = om[4].trim();
            } else if (activeOpt >= 0) {
              opts[activeOpt] = (opts[activeOpt] + ' ' + l.trim()).trim();
            } else if (l.trim()) {
              qLines.push(l.trim());
            }
          });
          let ansIdx = starred;
          if (ansIdx === null && ansLine) {
            const am = ansLine.toUpperCase().match(/\b([ABCD])\b/);
            if (am) ansIdx = 'ABCD'.indexOf(am[1]);
          }
          if (ansIdx === null && trailingKeys[blk.num] !== undefined) {
            ansIdx = trailingKeys[blk.num];
          }
          items.push({
            id: `ol-mcq-${idx + 1}-${Math.random().toString(36).slice(2, 6)}`,
            type: 'mcq',
            q: qLines.join('\n').trim(),
            options: opts.map((o, k) => o || `(Phương án ${'ABCD'[k]})`),
            answer: ansIdx !== null ? ansIdx : 0,
            missingKey: ansIdx === null,
            explain
          });
        } else {
          // Parse as Tự luận / Hỏi - Đáp (QA)
          const ansLabelRe = /^\s*(?:Đáp án|Trả lời|Gợi ý|Lời giải|ĐA|TL|Answer|A)\s*[:\.\-]\s*(.*)$/i;
          const qLines = [];
          const aLines = [];
          let inAns = false;
          blk.lines.forEach((l, li) => {
            const t = l.trim();
            if (!t) {
              if (inAns && aLines.length) aLines.push('');
              return;
            }
            if (li === 0) {
              const inline = t.match(/^(.+?)\s*(?:=>|->|Đáp án\s*:|Trả lời\s*:)\s*(.+)$/i);
              if (inline) {
                qLines.push(inline[1].trim());
                aLines.push(inline[2].trim());
                inAns = true;
              } else {
                qLines.push(t);
              }
              return;
            }
            const am = t.match(ansLabelRe);
            if (am) {
              inAns = true;
              if (am[1].trim()) aLines.push(am[1].trim());
              return;
            }
            const prevQ = qLines[qLines.length - 1] || '';
            if (!inAns && (/^[-+•*]/.test(t) || /[?:]$/.test(prevQ))) {
              inAns = true;
            }
            if (inAns) aLines.push(t);
            else qLines.push(t);
          });
          const qStr = qLines.join('\n').trim();
          const aStr = aLines.join('\n').trim();
          if (qStr) {
            items.push({
              id: `ol-qa-${idx + 1}-${Math.random().toString(36).slice(2, 6)}`,
              type: 'qa',
              q: qStr,
              a: aStr || ''
            });
          }
        }
      });

      if (items.length) return items;
    }

    // Fallback: single-line pairs ("1010 -> Dời đô về Thăng Long")
    lines.map((l) => l.trim()).filter(Boolean).forEach((line, idx) => {
      const m = line.match(/^(.+?)\s*(?:=>|->|\t|\s-\s|:\s)\s*(.+)$/);
      if (m) {
        items.push({
          id: `ol-qa-${idx + 1}-${Math.random().toString(36).slice(2, 6)}`,
          type: 'qa',
          q: m[1].trim(),
          a: m[2].trim()
        });
      }
    });

    return items;
  }

  function normalizeItem(it) {
    return Object.assign({ type: it.options ? 'mcq' : 'qa' }, it);
  }

  function getProgressForOutline(outline) {
    const state = window.Study7.Store.get();
    const total = (outline.items || []).length;
    const done = (outline.items || []).filter((it) => state.outlineProgress[`${outline.id}:${it.id}`]).length;
    const subs = (state.outlineSubmissions || []).filter((s) => s.outlineId === outline.id);
    const latest = subs[0] || null;
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0, latest, subs };
  }

  function initTestAttempt(outline, subsetIds = null) {
    const items = (outline.items || []).map(normalizeItem);
    const targetItems = subsetIds ? items.filter((it) => subsetIds.includes(it.id)) : items;
    const clozeMeta = {};
    targetItems.forEach((it) => {
      if (it.type === 'qa') {
        clozeMeta[it.id] = buildClozeModel(it.a, clozeLevel, `${outline.id}-${it.id}-${clozeLevel}`);
      }
    });
    testState = {
      itemIds: targetItems.map((it) => it.id),
      mcqAns: {},
      clozeAns: {},
      writeAns: {},
      clozeMeta,
      submitted: false,
      grading: null
    };
  }

  function openStudySession(outline) {
    activeOutline = outline;
    sessionTab = 'test';
    reviewHideAnswers = false;
    initTestAttempt(outline, null);
  }

  function gradeCurrentTest(outline) {
    const items = (outline.items || []).map(normalizeItem).filter((it) => testState.itemIds.includes(it.id));
    const perItem = {};
    const passedIds = [];
    const failedIds = [];
    let totalRatioSum = 0;

    items.forEach((it) => {
      if (it.type === 'mcq') {
        const chosen = testState.mcqAns[it.id];
        const ok = chosen !== undefined && chosen === it.answer;
        perItem[it.id] = { type: 'mcq', passed: ok, chosen, expected: it.answer, ratio: ok ? 1 : 0 };
        totalRatioSum += ok ? 1 : 0;
        if (ok) passedIds.push(it.id); else failedIds.push(it.id);
      } else if (qaTestMode === 'cloze') {
        const model = testState.clozeMeta[it.id] || buildClozeModel(it.a, clozeLevel, `${outline.id}-${it.id}-${clozeLevel}`);
        const userMap = testState.clozeAns[it.id] || {};
        let right = 0;
        const blankResults = model.blanks.map((b) => {
          const val = userMap[b.idx] || '';
          const ok = normCompare(val) !== '' && normCompare(val) === normCompare(b.expected);
          if (ok) right++;
          return { idx: b.idx, userVal: val, expected: b.expected, ok };
        });
        const ratio = model.blanks.length ? right / model.blanks.length : 1;
        const passed = ratio >= 0.75;
        perItem[it.id] = { type: 'cloze', passed, right, totalBlanks: model.blanks.length, ratio, blankResults };
        totalRatioSum += ratio;
        if (passed) passedIds.push(it.id); else failedIds.push(it.id);
      } else {
        const rawUser = testState.writeAns[it.id] || '';
        const res = gradeFreeTextAnswer(rawUser, it.a);
        perItem[it.id] = { type: 'write', passed: res.passed, ratio: res.ratio, matched: res.matched, missed: res.missed, userText: rawUser };
        totalRatioSum += res.ratio;
        if (res.passed) passedIds.push(it.id); else failedIds.push(it.id);
      }
    });

    const total = items.length;
    const score10 = total ? +(totalRatioSum / total * 10).toFixed(1) : 0;
    return {
      total,
      passedCount: passedIds.length,
      failedCount: failedIds.length,
      passedIds,
      failedIds,
      score10,
      modeLabel: qaTestMode === 'cloze' ? 'Điền từ khóa & Trắc nghiệm' : 'Tự gõ đáp án & Trắc nghiệm',
      perItem
    };
  }

  function render(container) {
    if (activeOutline) {
      renderStudySession(container);
      return;
    }

    const state = window.Study7.Store.get();
    const { ic } = window.Study7.UI;
    container.innerHTML = `
      <div class="animate-in">
        <div class="subtabs">
          <button class="subtab ${subtab === 'list' ? 'active' : ''}" data-ol-tab="list">${ic('bookmark', 15)} Kho đề cương (${state.studyOutlines.length + BUILTIN_OUTLINES.length})</button>
          <button class="subtab ${subtab === 'add' ? 'active' : ''}" data-ol-tab="add">${ic('plus', 15)} Thêm / Tạo đề cương</button>
        </div>
        <div id="outlines-body"></div>
      </div>
    `;

    container.querySelectorAll('[data-ol-tab]').forEach((b) => {
      b.addEventListener('click', () => {
        subtab = b.dataset.olTab;
        if (subtab === 'add' && manualDraft.editingId) {
          manualDraft = createEmptyManualDraft();
        }
        render(container);
      });
    });

    const body = container.querySelector('#outlines-body');
    if (subtab === 'list') renderListTab(body, container);
    else renderAddTab(body, container);
  }

  // ============================================================
  // TAB 1: OUTLINES LIBRARY
  // ============================================================
  function renderListTab(body, rootContainer) {
    const { SUBJECTS } = window.Study7.Data;
    const state = window.Study7.Store.get();
    const { esc, ic, subjTag } = window.Study7.UI;

    const myOutlines = state.studyOutlines || [];
    const filteredBuiltIn = BUILTIN_OUTLINES.filter((o) => subjectFilter === 'all' || o.subject === subjectFilter);
    const filteredMine = myOutlines.filter((o) => subjectFilter === 'all' || o.subject === subjectFilter);

    body.innerHTML = `
      <div class="card-header" style="margin-bottom:16px;">
        <div class="pill-row">
          <button class="pill ${subjectFilter === 'all' ? 'active' : ''}" data-ol-filter="all">Tất cả</button>
          ${SUBJECTS.map((s) => `
            <button class="pill ${subjectFilter === s.id ? 'active' : ''}" data-ol-filter="${s.id}">${ic(s.icon, 14)} ${esc(s.name)}</button>
          `).join('')}
        </div>
        <div class="pill-row">
          <label class="btn btn-soft btn-sm" style="cursor:pointer;">
            ${ic('upload', 14)} Nhập từ file
            <input type="file" id="input-ol-import" accept=".json" style="display:none;">
          </label>
          <button class="btn btn-primary btn-sm" id="btn-ol-new">${ic('plus', 14)} Thêm đề cương</button>
        </div>
      </div>

      <div class="card-header" style="margin-bottom:10px;">
        <h3 class="card-title">${ic('layers', 17)} Đề cương của em (${filteredMine.length})</h3>
      </div>

      ${filteredMine.length === 0 ? `
        <div class="card" style="text-align:center; padding:24px; margin-bottom:24px; background:var(--bg-surface-soft);">
          <div style="font-weight:600; color:var(--text-secondary); margin-bottom:12px;">Chưa có đề cương tự thêm nào</div>
          <button class="btn btn-primary btn-sm" id="btn-ol-empty-add">${ic('plus', 14)} Dán hoặc tạo đề cương mới</button>
        </div>
      ` : `
        <div class="grid-2" style="margin-bottom:24px;">
          ${filteredMine.map((o) => renderOutlineCard(o, true)).join('')}
        </div>
      `}

      <div class="card-header" style="margin-bottom:10px;">
        <h3 class="card-title">${ic('bookOpen', 17)} Đề cương mẫu lớp 7 (${filteredBuiltIn.length})</h3>
      </div>
      ${filteredBuiltIn.length === 0 ? `
        <div class="card" style="text-align:center; padding:22px; color:var(--text-secondary);">Chưa có đề cương mẫu ở môn này.</div>
      ` : `
        <div class="grid-2">
          ${filteredBuiltIn.map((o) => renderOutlineCard(o, false)).join('')}
        </div>
      `}
    `;

    function renderOutlineCard(o, isCustom) {
      const prog = getProgressForOutline(o);
      const items = (o.items || []).map(normalizeItem);
      const mcqCount = items.filter((i) => i.type === 'mcq').length;
      const qaCount = items.filter((i) => i.type === 'qa').length;
      return `
        <div class="card card-interactive" style="padding:18px 20px;">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:10px;">
            <div class="pill-row">
              ${subjTag(o.subject)}
              ${mcqCount ? `<span class="tag tag-neutral">${mcqCount} TN</span>` : ''}
              ${qaCount ? `<span class="tag tag-neutral">${qaCount} Tự luận</span>` : ''}
            </div>
            <span class="tag mono ${prog.pct === 100 ? 'tag-success' : 'tag-neutral'}">Đạt ${prog.done}/${prog.total}</span>
          </div>

          <h4 style="font-size:15.5px; margin-bottom:8px; line-height:1.45;">${esc(o.title)}</h4>

          ${prog.latest ? `
            <div style="font-size:12px; color:var(--text-muted); font-weight:600; margin-bottom:10px;">
              Nộp gần nhất: <strong class="mono" style="color:var(--primary);">${prog.latest.score10.toFixed(1)}/10</strong> · ${esc(prog.latest.dateLabel)}
            </div>
          ` : ''}

          <div class="subject-progress-bar" style="margin-bottom:14px;">
            <div class="subject-progress-fill" style="width:${prog.pct}%; background:${prog.pct === 100 ? 'var(--mint)' : 'var(--primary)'};"></div>
          </div>

          <div class="pill-row">
            <button class="btn btn-primary btn-sm" data-ol-study="${o.id}">${ic('play', 13)} Vào kiểm tra</button>
            ${isCustom ? `<button class="btn btn-soft btn-sm" data-ol-edit="${o.id}">${ic('edit', 13)} Sửa</button>` : ''}
            <button class="btn btn-soft btn-sm" data-ol-export="${o.id}" title="Tải file đề cương">${ic('download', 13)}</button>
            ${isCustom ? `<button class="btn btn-danger-soft btn-sm" data-ol-del="${o.id}" title="Xóa">${ic('trash', 13)}</button>` : ''}
          </div>
        </div>
      `;
    }

    const allMap = {};
    myOutlines.concat(BUILTIN_OUTLINES).forEach((o) => { allMap[o.id] = o; });

    body.querySelectorAll('[data-ol-filter]').forEach((b) => {
      b.addEventListener('click', () => { subjectFilter = b.dataset.olFilter; renderListTab(body, rootContainer); });
    });

    const goAdd = () => {
      subtab = 'add';
      manualDraft = createEmptyManualDraft();
      render(rootContainer);
    };
    body.querySelector('#btn-ol-new').addEventListener('click', goAdd);
    const emptyBtn = body.querySelector('#btn-ol-empty-add');
    if (emptyBtn) emptyBtn.addEventListener('click', goAdd);

    body.querySelectorAll('[data-ol-study]').forEach((b) => {
      b.addEventListener('click', () => {
        const o = allMap[b.dataset.olStudy];
        if (o) { openStudySession(o); render(rootContainer); }
      });
    });

    body.querySelectorAll('[data-ol-edit]').forEach((b) => {
      b.addEventListener('click', () => {
        const o = allMap[b.dataset.olEdit];
        if (!o) return;
        manualDraft = {
          editingId: o.id,
          title: o.title,
          subject: o.subject,
          items: o.items.map((it) => JSON.parse(JSON.stringify(normalizeItem(it))))
        };
        addMode = 'manual';
        subtab = 'add';
        render(rootContainer);
      });
    });

    body.querySelectorAll('[data-ol-export]').forEach((b) => {
      b.addEventListener('click', () => {
        const o = allMap[b.dataset.olExport];
        if (!o) return;
        const blob = new Blob([JSON.stringify(o, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `de-cuong-${o.subject}.json`;
        a.click();
        URL.revokeObjectURL(url);
        window.Study7.UI.toast('Đã tải file đề cương', 'success');
      });
    });

    body.querySelectorAll('[data-ol-del]').forEach((b) => {
      b.addEventListener('click', () => {
        if (!confirm('Xóa bộ đề cương này?')) return;
        window.Study7.Store.deleteStudyOutline(b.dataset.olDel);
        window.Study7.UI.toast('Đã xóa đề cương');
        render(rootContainer);
      });
    });

    const importInp = body.querySelector('#input-ol-import');
    if (importInp) {
      importInp.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result));
            if (!parsed || !Array.isArray(parsed.items)) throw new Error('Invalid');
            parsed.id = 'ol-' + Date.now();
            parsed.isBuiltIn = false;
            window.Study7.Store.saveStudyOutline(parsed);
            window.Study7.UI.toast(`Đã nhập đề cương "${parsed.title}"`, 'success');
            render(rootContainer);
          } catch (err) {
            window.Study7.UI.toast('File không đúng định dạng đề cương', 'warning');
          }
        };
        reader.readAsText(file);
      });
    }
  }

  // ============================================================
  // TAB 2: ADD / EDIT OUTLINE (MIXED MCQ + QA)
  // ============================================================
  function renderAddTab(body, rootContainer) {
    const { ic } = window.Study7.UI;
    body.innerHTML = `
      <div class="pill-row" style="margin-bottom:18px;">
        <button class="pill ${addMode === 'paste' ? 'active' : ''}" data-omode="paste">${ic('clipboard', 14)} Dán đề cương có đáp án</button>
        <button class="pill ${addMode === 'manual' ? 'active' : ''}" data-omode="manual">${ic('edit', 14)} ${manualDraft.editingId ? 'Chỉnh sửa đề cương' : 'Tự soạn từng câu'}</button>
      </div>
      <div id="ol-add-mode-body"></div>
    `;

    body.querySelectorAll('[data-omode]').forEach((b) => {
      b.addEventListener('click', () => {
        addMode = b.dataset.omode;
        renderAddTab(body, rootContainer);
      });
    });

    const wrap = body.querySelector('#ol-add-mode-body');
    if (addMode === 'paste') renderPasteOutlineUI(wrap, rootContainer);
    else renderManualOutlineUI(wrap, rootContainer);
  }

  function renderPasteOutlineUI(container, rootContainer) {
    const { SUBJECTS } = window.Study7.Data;
    const { esc, ic } = window.Study7.UI;
    const letters = ['A', 'B', 'C', 'D'];

    container.innerHTML = `
      <div class="grid-main-side">
        <div class="card card-accent">
          <div class="card-header" style="margin-bottom:14px;">
            <h3 class="card-title">${ic('clipboard', 17)} Dán đề cương (Trắc nghiệm & Tự luận)</h3>
            <button class="btn btn-secondary btn-sm" id="btn-ol-sample-paste">${ic('sparkles', 14)} Dán đề cương mẫu</button>
          </div>

          <div class="grid-2" style="margin-bottom:12px;">
            <div>
              <label class="form-label">Môn học</label>
              <select class="select" id="ol-p-subj">
                ${SUBJECTS.map((s) => `<option value="${s.id}" ${pasteDraft.subject === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="form-label">Tên đề cương</label>
              <input type="text" class="input" id="ol-p-title" value="${esc(pasteDraft.title)}" placeholder="VD: Đề cương Sử giữa kì 1 năm 2026-2027">
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Nội dung đề cương & đáp án</label>
            <textarea class="textarea" id="ol-p-raw" style="min-height:260px; font-size:14px;" placeholder="Dán cả câu Trắc nghiệm (A, B, C, D) lẫn câu Tự luận kèm đáp án vào đây...">${esc(pasteDraft.rawText)}</textarea>
          </div>

          <div class="pill-row">
            <button class="btn btn-primary" id="btn-ol-parse">${ic('search', 15)} Tách đề cương</button>
            <button class="btn btn-soft" id="btn-ol-clear">Xóa trắng</button>
          </div>
        </div>

        <div class="card" style="background:var(--bg-surface-soft);">
          <h3 class="card-title" style="margin-bottom:12px;">${ic('lightbulb', 17)} Hỗ trợ cả 2 dạng câu</h3>
          <div style="font-size:13.5px; color:var(--text-secondary); display:flex; flex-direction:column; gap:10px;">
            <div><strong style="color:var(--text-main);">Trắc nghiệm (A, B, C, D)</strong><br>Đánh dấu <code>*B.</code>, ghi <code>Đáp án: B</code>, hoặc dán cuối bài <code>BẢNG ĐÁP ÁN: 1A 2C...</code></div>
            <div><strong style="color:var(--text-main);">Tự luận / Hỏi – Đáp</strong><br><code>Câu 1: ...</code> rồi <code>Đáp án: ...</code> hoặc gạch đầu dòng <code>- ...</code> ngay bên dưới.</div>
            <div><strong style="color:var(--text-main);">Mốc năm / Từ vựng 1 dòng</strong><br><code>1010 -&gt; Lý Thái Tổ dời đô về Thăng Long</code></div>
          </div>
        </div>
      </div>

      ${pasteDraft.parsedItems.length ? `
        <div class="card animate-in" style="margin-top:18px; border-color:var(--mint-border);">
          <div class="card-header">
            <h3 class="card-title">${ic('checkCircle', 17)} Đã tách ${pasteDraft.parsedItems.length} câu (${pasteDraft.parsedItems.filter((i) => i.type === 'mcq').length} Trắc nghiệm · ${pasteDraft.parsedItems.filter((i) => i.type === 'qa').length} Tự luận)</h3>
            <div class="pill-row">
              <button class="btn btn-secondary btn-sm" id="btn-ol-save-only">${ic('bookmark', 14)} Lưu lại</button>
              <button class="btn btn-primary" id="btn-ol-save-study">${ic('play', 14)} Lưu & Kiểm tra ngay</button>
            </div>
          </div>

          ${pasteDraft.parsedItems.map((it, idx) => it.type === 'mcq' ? `
            <div class="parser-preview-item ${it.missingKey ? 'missing-key' : ''}">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px; flex-wrap:wrap;">
                <span class="tag tag-math">Câu ${idx + 1} · Trắc nghiệm</span>
                <div class="pill-row">
                  <label style="font-size:12.5px; font-weight:700; display:inline-flex; align-items:center; gap:6px;">
                    Đáp án đúng:
                    <select class="select" style="width:auto; padding:4px 10px; font-size:13px;" data-ol-pmcq-ans="${idx}">
                      ${letters.map((L, k) => `<option value="${k}" ${it.answer === k ? 'selected' : ''}>${L}</option>`).join('')}
                    </select>
                  </label>
                  <button class="btn btn-danger-soft btn-sm" data-ol-pdel="${idx}">${ic('trash', 13)}</button>
                </div>
              </div>
              <input type="text" class="input" style="margin-bottom:8px; font-weight:600;" value="${esc(it.q)}" data-ol-pq="${idx}">
              <div class="grid-2" style="gap:6px;">
                ${letters.map((L, k) => `
                  <div style="display:flex; align-items:center; gap:6px;">
                    <strong style="font-size:13px; color:${it.answer === k ? 'var(--mint)' : 'var(--text-muted)'};">${L}.</strong>
                    <input type="text" class="input" style="padding:6px 10px; font-size:13px;" value="${esc(it.options[k] || '')}" data-ol-popt="${idx}:${k}">
                  </div>
                `).join('')}
              </div>
            </div>
          ` : `
            <div class="parser-preview-item">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                <span class="tag tag-histgeo">Câu ${idx + 1} · Tự luận</span>
                <button class="btn btn-danger-soft btn-sm" data-ol-pdel="${idx}">${ic('trash', 13)}</button>
              </div>
              <input type="text" class="input" style="margin-bottom:8px; font-weight:600;" value="${esc(it.q)}" data-ol-pq="${idx}">
              <textarea class="textarea" style="min-height:74px;" data-ol-pa="${idx}">${esc(it.a)}</textarea>
            </div>
          `).join('')}
        </div>
      ` : ''}
    `;

    container.querySelector('#btn-ol-sample-paste').addEventListener('click', () => {
      pasteDraft.rawText = SAMPLE_PASTE_OUTLINE;
      pasteDraft.title = 'Đề cương Sử & Địa ôn tập năm 2026-2027';
      pasteDraft.subject = 'histgeo';
      pasteDraft.parsedItems = parseOutlineText(pasteDraft.rawText);
      window.Study7.UI.toast(`Đã tách ${pasteDraft.parsedItems.length} câu từ đề cương mẫu`, 'success');
      renderPasteOutlineUI(container, rootContainer);
    });

    container.querySelector('#btn-ol-clear').addEventListener('click', () => {
      pasteDraft.rawText = '';
      pasteDraft.parsedItems = [];
      renderPasteOutlineUI(container, rootContainer);
    });

    container.querySelector('#btn-ol-parse').addEventListener('click', () => {
      pasteDraft.subject = container.querySelector('#ol-p-subj').value;
      pasteDraft.title = container.querySelector('#ol-p-title').value.trim();
      pasteDraft.rawText = container.querySelector('#ol-p-raw').value;
      pasteDraft.parsedItems = parseOutlineText(pasteDraft.rawText);
      if (!pasteDraft.parsedItems.length) {
        window.Study7.UI.toast('Không tách được câu nào — hãy đánh số "Câu 1:" hoặc "1."', 'warning');
      } else {
        window.Study7.UI.toast(`Đã tách thành công ${pasteDraft.parsedItems.length} câu`, 'success');
      }
      renderPasteOutlineUI(container, rootContainer);
    });

    container.querySelectorAll('[data-ol-pq]').forEach((el) => el.addEventListener('input', () => { pasteDraft.parsedItems[el.dataset.olPq].q = el.value; }));
    container.querySelectorAll('[data-ol-pa]').forEach((el) => el.addEventListener('input', () => { pasteDraft.parsedItems[el.dataset.olPa].a = el.value; }));
    container.querySelectorAll('[data-ol-popt]').forEach((el) => el.addEventListener('input', () => {
      const [i, k] = el.dataset.olPopt.split(':').map(Number);
      pasteDraft.parsedItems[i].options[k] = el.value;
    }));
    container.querySelectorAll('[data-ol-pmcq-ans]').forEach((sel) => sel.addEventListener('change', (e) => {
      const idx = parseInt(sel.dataset.olPmcqAns, 10);
      pasteDraft.parsedItems[idx].answer = parseInt(e.target.value, 10);
      pasteDraft.parsedItems[idx].missingKey = false;
      renderPasteOutlineUI(container, rootContainer);
    }));
    container.querySelectorAll('[data-ol-pdel]').forEach((btn) => {
      btn.addEventListener('click', () => {
        pasteDraft.parsedItems.splice(parseInt(btn.dataset.olPdel, 10), 1);
        renderPasteOutlineUI(container, rootContainer);
      });
    });

    function buildAndSaveFromPaste() {
      const subj = container.querySelector('#ol-p-subj').value;
      const title = container.querySelector('#ol-p-title').value.trim() || `Đề cương môn ${window.Study7.UI.getSubject(subj).name} năm 2026-2027`;
      const validItems = pasteDraft.parsedItems.filter((it) => it.q.trim() && (it.type === 'mcq' || it.a.trim()));
      if (!validItems.length) {
        window.Study7.UI.toast('Cần ít nhất 1 câu đầy đủ nội dung và đáp án', 'warning');
        return null;
      }
      const outline = {
        id: 'ol-' + Date.now(),
        title,
        subject: subj,
        isBuiltIn: false,
        createdAt: new Date().toLocaleDateString('vi-VN'),
        items: JSON.parse(JSON.stringify(validItems))
      };
      window.Study7.Store.saveStudyOutline(outline);
      pasteDraft = { title: '', subject: subj, rawText: '', parsedItems: [] };
      return outline;
    }

    const saveOnly = container.querySelector('#btn-ol-save-only');
    if (saveOnly) saveOnly.addEventListener('click', () => {
      const o = buildAndSaveFromPaste();
      if (o) { window.Study7.UI.toast('Đã lưu đề cương', 'success'); subtab = 'list'; render(rootContainer); }
    });
    const saveStudy = container.querySelector('#btn-ol-save-study');
    if (saveStudy) saveStudy.addEventListener('click', () => {
      const o = buildAndSaveFromPaste();
      if (o) { openStudySession(o); render(rootContainer); }
    });
  }

  function renderManualOutlineUI(container, rootContainer) {
    const { SUBJECTS } = window.Study7.Data;
    const { esc, ic } = window.Study7.UI;
    const d = manualDraft;
    const letters = ['A', 'B', 'C', 'D'];

    container.innerHTML = `
      <div class="card card-accent mint">
        <div class="card-header">
          <h3 class="card-title">${ic('edit', 17)} ${d.editingId ? 'Chỉnh sửa đề cương' : 'Tự soạn đề cương'}</h3>
          <div class="pill-row">
            <button class="btn btn-secondary btn-sm" id="btn-olm-add-mcq">${ic('plus', 14)} Câu Trắc nghiệm</button>
            <button class="btn btn-secondary btn-sm" id="btn-olm-add-qa">${ic('plus', 14)} Câu Tự luận</button>
            <button class="btn btn-primary btn-sm" id="btn-olm-save">${ic('check', 14)} Lưu & Kiểm tra</button>
          </div>
        </div>

        <div class="grid-2" style="margin-bottom:16px;">
          <div>
            <label class="form-label">Môn học</label>
            <select class="select" id="olm-subj">
              ${SUBJECTS.map((s) => `<option value="${s.id}" ${d.subject === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="form-label">Tên đề cương</label>
            <input type="text" class="input" id="olm-title" value="${esc(d.title)}" placeholder="VD: Đề cương Địa lý giữa kì 1 năm 2026-2027">
          </div>
        </div>

        ${d.items.map((it, idx) => it.type === 'mcq' ? `
          <div class="parser-preview-item">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
              <span class="tag tag-math">Câu ${idx + 1} · Trắc nghiệm</span>
              ${d.items.length > 1 ? `<button class="btn btn-danger-soft btn-sm" data-olm-del="${idx}">${ic('trash', 13)}</button>` : ''}
            </div>
            <input type="text" class="input" style="margin-bottom:8px;" placeholder="Nhập câu hỏi trắc nghiệm..." value="${esc(it.q)}" data-olm-q="${idx}">
            <div class="grid-2" style="gap:8px; margin-bottom:8px;">
              ${letters.map((L, k) => `
                <div style="display:flex; align-items:center; gap:6px;">
                  <input type="radio" name="olm-ans-${idx}" value="${k}" ${it.answer === k ? 'checked' : ''} data-olm-mans="${idx}:${k}" title="Đáp án đúng">
                  <strong>${L}.</strong>
                  <input type="text" class="input" style="padding:6px 10px;" placeholder="Phương án ${L}" value="${esc((it.options || [])[k] || '')}" data-olm-opt="${idx}:${k}">
                </div>
              `).join('')}
            </div>
            <input type="text" class="input" style="padding:6px 10px; font-size:13px;" placeholder="Giải thích (không bắt buộc)..." value="${esc(it.explain || '')}" data-olm-exp="${idx}">
          </div>
        ` : `
          <div class="parser-preview-item">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
              <span class="tag tag-science">Câu ${idx + 1} · Tự luận</span>
              ${d.items.length > 1 ? `<button class="btn btn-danger-soft btn-sm" data-olm-del="${idx}">${ic('trash', 13)}</button>` : ''}
            </div>
            <input type="text" class="input" style="margin-bottom:8px;" placeholder="Nhập câu hỏi cần học thuộc..." value="${esc(it.q)}" data-olm-q="${idx}">
            <textarea class="textarea" style="min-height:80px;" placeholder="Nhập đáp án chuẩn..." data-olm-a="${idx}">${esc(it.a || '')}</textarea>
          </div>
        `).join('')}
      </div>
    `;

    container.querySelector('#olm-subj').addEventListener('change', (e) => { d.subject = e.target.value; });
    container.querySelector('#olm-title').addEventListener('input', (e) => { d.title = e.target.value; });

    container.querySelector('#btn-olm-add-mcq').addEventListener('click', () => {
      d.items.push({ id: 'mi-m-' + Date.now(), type: 'mcq', q: '', options: ['', '', '', ''], answer: 0, explain: '' });
      renderManualOutlineUI(container, rootContainer);
    });
    container.querySelector('#btn-olm-add-qa').addEventListener('click', () => {
      d.items.push({ id: 'mi-q-' + Date.now(), type: 'qa', q: '', a: '' });
      renderManualOutlineUI(container, rootContainer);
    });

    container.querySelectorAll('[data-olm-q]').forEach((el) => el.addEventListener('input', () => { d.items[el.dataset.olmQ].q = el.value; }));
    container.querySelectorAll('[data-olm-a]').forEach((el) => el.addEventListener('input', () => { d.items[el.dataset.olmA].a = el.value; }));
    container.querySelectorAll('[data-olm-exp]').forEach((el) => el.addEventListener('input', () => { d.items[el.dataset.olmExp].explain = el.value; }));
    container.querySelectorAll('[data-olm-opt]').forEach((el) => el.addEventListener('input', () => {
      const [i, k] = el.dataset.olmOpt.split(':').map(Number);
      d.items[i].options[k] = el.value;
    }));
    container.querySelectorAll('[data-olm-mans]').forEach((el) => el.addEventListener('change', () => {
      const [i, k] = el.dataset.olmMans.split(':').map(Number);
      d.items[i].answer = k;
    }));
    container.querySelectorAll('[data-olm-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        d.items.splice(parseInt(btn.dataset.olmDel, 10), 1);
        renderManualOutlineUI(container, rootContainer);
      });
    });

    container.querySelector('#btn-olm-save').addEventListener('click', () => {
      const valid = d.items.filter((it) => it.q.trim() && (it.type === 'mcq' || (it.a || '').trim()));
      if (!valid.length) {
        window.Study7.UI.toast('Hãy nhập ít nhất 1 câu đầy đủ nội dung và đáp án', 'warning');
        return;
      }
      const outline = {
        id: d.editingId || ('ol-' + Date.now()),
        title: d.title.trim() || `Đề cương môn ${window.Study7.UI.getSubject(d.subject).name} năm 2026-2027`,
        subject: d.subject,
        isBuiltIn: false,
        createdAt: new Date().toLocaleDateString('vi-VN'),
        items: JSON.parse(JSON.stringify(valid))
      };
      window.Study7.Store.saveStudyOutline(outline);
      manualDraft = createEmptyManualDraft();
      window.Study7.UI.toast('Đã lưu đề cương', 'success');
      openStudySession(outline);
      render(rootContainer);
    });
  }

  // ============================================================
  // ACTIVE OUTLINE STUDIO: REAL ANSWER & SUBMIT GRADING
  // ============================================================
  function renderStudySession(container) {
    const { esc, nl2br, ic, subjTag } = window.Study7.UI;
    const o = activeOutline;
    const prog = getProgressForOutline(o);
    const allItems = (o.items || []).map(normalizeItem);
    const hasQa = allItems.some((it) => it.type === 'qa');

    container.innerHTML = `
      <div class="animate-in">
        <!-- Header Card -->
        <div class="card" style="margin-bottom:18px; padding:18px 22px;">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap; margin-bottom:12px;">
            <div class="pill-row">
              <button class="btn btn-soft btn-sm" id="btn-ol-back">${ic('arrowLeft', 14)} Kho đề cương</button>
              ${subjTag(o.subject)}
            </div>
            <button class="btn btn-soft btn-sm" id="btn-ol-to-fc">${ic('layers', 14)} Đưa sang Flashcard 3D</button>
          </div>

          <h2 style="font-size:20px; margin-bottom:10px;">${esc(o.title)}</h2>

          <div style="display:flex; align-items:center; gap:14px; flex-wrap:wrap; margin-bottom:14px;">
            <div class="subject-progress-bar" style="flex:1; min-width:180px; height:8px;">
              <div class="subject-progress-fill" style="width:${prog.pct}%; background:${prog.pct === 100 ? 'var(--mint)' : 'var(--primary-grad)'};"></div>
            </div>
            <span class="mono" style="font-size:13px; font-weight:700; color:${prog.pct === 100 ? 'var(--mint)' : 'var(--text-secondary)'};">
              Kiểm tra đạt ${prog.done}/${prog.total} câu (${prog.pct}%)
            </span>
          </div>

          <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
            <div class="subtabs" style="margin-bottom:0;">
              <button class="subtab ${sessionTab === 'test' ? 'active' : ''}" data-stab="test">${ic('fileCheck', 14)} Kiểm tra thuộc bài</button>
              <button class="subtab ${sessionTab === 'review' ? 'active' : ''}" data-stab="review">${ic('bookOpen', 14)} Đọc ôn đề cương</button>
              <button class="subtab ${sessionTab === 'logs' ? 'active' : ''}" data-stab="logs">${ic('clock', 14)} Lịch sử nộp (${prog.subs.length})</button>
            </div>

            ${sessionTab === 'test' && hasQa && !testState.submitted ? `
              <div class="pill-row">
                <button class="pill ${qaTestMode === 'cloze' ? 'active' : ''}" data-qamode="cloze" style="padding:5px 12px; font-size:12.5px;">Điền từ khóa</button>
                <button class="pill ${qaTestMode === 'write' ? 'active' : ''}" data-qamode="write" style="padding:5px 12px; font-size:12.5px;">Tự gõ toàn bài</button>
                ${qaTestMode === 'cloze' ? `
                  <button class="pill ${clozeLevel === 0.45 ? 'active' : ''}" data-clv="0.45" style="padding:5px 10px; font-size:12px;">Vừa</button>
                  <button class="pill ${clozeLevel === 0.72 ? 'active' : ''}" data-clv="0.72" style="padding:5px 10px; font-size:12px;">Khó</button>
                  <label style="display:inline-flex; align-items:center; gap:5px; font-size:12px; font-weight:600; color:var(--text-secondary); cursor:pointer;">
                    <input type="checkbox" id="chk-first-hint" ${showFirstLetterHint ? 'checked' : ''} style="accent-color:var(--primary);">
                    Gợi ý chữ đầu
                  </label>
                ` : ''}
              </div>
            ` : ''}

            ${sessionTab === 'review' ? `
              <button class="btn btn-soft btn-sm" id="btn-rev-toggle">
                ${reviewHideAnswers ? `${ic('eye', 14)} Hiện đáp án` : `${ic('eyeOff', 14)} Che tạm đáp án`}
              </button>
            ` : ''}
          </div>
        </div>

        <div id="ol-session-content"></div>
      </div>
    `;

    // Header events
    container.querySelector('#btn-ol-back').addEventListener('click', () => {
      activeOutline = null;
      testState = null;
      render(container);
    });

    container.querySelector('#btn-ol-to-fc').addEventListener('click', () => {
      let added = 0;
      const existingFronts = new Set((window.Study7.Store.get().customFlashcards || []).map((c) => c.front));
      allItems.forEach((it, idx) => {
        if (!existingFronts.has(it.q)) {
          const backText = it.type === 'mcq'
            ? `${'ABCD'[it.answer]}. ${it.options[it.answer] || ''}${it.explain ? `\n${it.explain}` : ''}`
            : it.a;
          window.Study7.Store.addCustomFlashcard({
            id: `fc-ol-${Date.now()}-${idx}`,
            subject: o.subject,
            front: it.q,
            back: backText,
            hint: o.title,
            speakText: o.subject === 'english' ? it.q : '',
            isCustom: true
          });
          added++;
        }
      });
      window.Study7.UI.toast(added ? `Đã thêm ${added} thẻ vào Flashcard 3D` : 'Các câu này đã có trong Flashcard 3D', 'success');
    });

    container.querySelectorAll('[data-stab]').forEach((b) => {
      b.addEventListener('click', () => { sessionTab = b.dataset.stab; renderStudySession(container); });
    });

    container.querySelectorAll('[data-qamode]').forEach((b) => {
      b.addEventListener('click', () => {
        qaTestMode = b.dataset.qamode;
        initTestAttempt(o, testState.itemIds);
        renderStudySession(container);
      });
    });

    container.querySelectorAll('[data-clv]').forEach((b) => {
      b.addEventListener('click', () => {
        clozeLevel = parseFloat(b.dataset.clv) || 0.45;
        initTestAttempt(o, testState.itemIds);
        renderStudySession(container);
      });
    });

    const hintChk = container.querySelector('#chk-first-hint');
    if (hintChk) {
      hintChk.addEventListener('change', (e) => {
        showFirstLetterHint = e.target.checked;
        renderStudySession(container);
      });
    }

    const revToggle = container.querySelector('#btn-rev-toggle');
    if (revToggle) {
      revToggle.addEventListener('click', () => {
        reviewHideAnswers = !reviewHideAnswers;
        renderStudySession(container);
      });
    }

    const contentEl = container.querySelector('#ol-session-content');
    if (sessionTab === 'test') renderTestModeView(contentEl, container, o, allItems);
    else if (sessionTab === 'review') renderReadReviewView(contentEl, container, allItems);
    else renderLogsView(contentEl, prog.subs);
  }

  function renderTestModeView(target, rootContainer, outline, allItems) {
    const { esc, nl2br, ic } = window.Study7.UI;
    const letters = ['A', 'B', 'C', 'D'];
    const items = allItems.filter((it) => testState.itemIds.includes(it.id));
    const submitted = testState.submitted;
    const grading = testState.grading;

    target.innerHTML = `
      ${submitted && grading ? `
        <div class="score-hero-card">
          <div style="display:flex; align-items:center; gap:18px; flex-wrap:wrap;">
            <div class="score-big-badge">
              <div class="score-big-num mono">${grading.score10.toFixed(1)}</div>
              <div style="font-size:11px; font-weight:700; color:var(--text-muted);">/ 10 điểm</div>
            </div>
            <div>
              <h3 style="font-size:19px; margin-bottom:4px;">
                ${grading.failedCount === 0 ? 'Xuất sắc! Em đã vượt qua tất cả câu hỏi!' : `Đạt ${grading.passedCount} / ${grading.total} câu · Còn ${grading.failedCount} câu chưa đạt`}
              </h3>
              <div style="font-size:13.5px; color:var(--text-secondary); font-weight:600; margin-bottom:12px;">
                Các câu đạt đã tự động ghi nhận thuộc bài và lưu vào lịch sử nộp.
              </div>
              <div class="pill-row">
                ${grading.failedCount > 0 ? `<button class="btn btn-primary btn-sm" id="btn-retry-failed">${ic('rotateCcw', 14)} Làm lại ${grading.failedCount} câu chưa đạt</button>` : ''}
                <button class="btn btn-soft btn-sm" id="btn-retry-all">${ic('refresh', 14)} Làm lại toàn bộ</button>
              </div>
            </div>
          </div>
        </div>
      ` : ''}

      ${items.map((it, idx) => {
        const res = submitted && grading ? grading.perItem[it.id] : null;
        if (it.type === 'mcq') {
          const chosen = testState.mcqAns[it.id];
          return `
            <div class="outline-item-card ${res ? (res.passed ? 'memorized' : '') : ''}">
              <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; margin-bottom:10px;">
                <div class="outline-q" style="margin-bottom:0;">
                  <span style="color:var(--primary); margin-right:6px;">Câu ${idx + 1}:</span>${nl2br(it.q)}
                </div>
                <span class="tag ${res ? (res.passed ? 'tag-success' : 'tag-danger') : 'tag-math'}">
                  ${res ? (res.passed ? 'Đạt' : 'Sai') : 'Trắc nghiệm'}
                </span>
              </div>
              <div>
                ${(it.options || []).map((opt, k) => {
                  let cls = '';
                  if (submitted) {
                    if (k === it.answer) cls = 'correct';
                    else if (k === chosen && k !== it.answer) cls = 'wrong';
                  } else if (chosen === k) {
                    cls = 'selected';
                  }
                  return `
                    <button type="button" class="quiz-option ${cls}" data-ol-mcq="${it.id}:${k}" ${submitted ? 'disabled' : ''}>
                      <span class="opt-letter">${letters[k]}</span>
                      <span>${esc(opt)}</span>
                    </button>
                  `;
                }).join('')}
              </div>
              ${submitted && it.explain ? `
                <div class="explain-box"><strong>Giải thích:</strong> ${nl2br(it.explain)}</div>
              ` : ''}
            </div>
          `;
        }

        // Tự luận — Mode A: Cloze Fill-in-the-blank Inputs
        if (qaTestMode === 'cloze') {
          const model = testState.clozeMeta[it.id];
          const userMap = testState.clozeAns[it.id] || {};
          const blankResMap = {};
          if (res && res.blankResults) res.blankResults.forEach((br) => { blankResMap[br.idx] = br; });

          const htmlBody = model.parsedLines.map((tokens) => tokens.map((node) => {
            if (node.type !== 'blank') return esc(node.raw);
            const val = userMap[node.blankIdx] || '';
            const br = blankResMap[node.blankIdx];
            const widthPx = Math.min(200, Math.max(76, node.core.length * 10 + 26));
            const placeholder = showFirstLetterHint ? `${node.core[0]}...` : '...';
            const cls = submitted && br ? (br.ok ? 'ok' : 'bad') : '';
            const fix = submitted && br && !br.ok ? `<span class="cloze-fix-hint">(${esc(node.core)})</span>` : '';
            return `${esc(node.lead)}<input type="text" class="cloze-input ${cls}" style="width:${widthPx}px;" data-ol-cloze="${it.id}:${node.blankIdx}" value="${esc(val)}" placeholder="${esc(placeholder)}" ${submitted ? 'disabled' : ''}>${fix}${esc(node.trail)}`;
          }).join('')).join('<br>');

          return `
            <div class="outline-item-card ${res ? (res.passed ? 'memorized' : '') : ''}">
              <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; margin-bottom:10px;">
                <div class="outline-q" style="margin-bottom:0;">
                  <span style="color:var(--primary); margin-right:6px;">Câu ${idx + 1}:</span>${nl2br(it.q)}
                </div>
                <span class="tag ${res ? (res.passed ? 'tag-success' : 'tag-danger') : 'tag-histgeo'}">
                  ${res ? `Đúng ${res.right}/${res.totalBlanks} ô · ${res.passed ? 'Đạt' : 'Chưa đạt'}` : 'Điền từ khóa'}
                </span>
              </div>
              <div class="outline-ans-box" style="cursor:default;">${htmlBody}</div>
            </div>
          `;
        }

        // Tự luận — Mode B: Free-text Recall + Automatic Keyword Grading
        const userTxt = testState.writeAns[it.id] || '';
        return `
          <div class="outline-item-card ${res ? (res.passed ? 'memorized' : '') : ''}">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; margin-bottom:10px;">
              <div class="outline-q" style="margin-bottom:0;">
                <span style="color:var(--primary); margin-right:6px;">Câu ${idx + 1}:</span>${nl2br(it.q)}
              </div>
              <span class="tag ${res ? (res.passed ? 'tag-success' : 'tag-danger') : 'tag-science'}">
                ${res ? `Khớp ${Math.round(res.ratio * 100)}% ý · ${res.passed ? 'Đạt' : 'Chưa đạt'}` : 'Tự gõ đáp án'}
              </span>
            </div>
            <textarea class="textarea" style="min-height:98px;" data-ol-write="${it.id}" placeholder="Tự gõ lại các ý chính của câu trả lời bằng trí nhớ của em..." ${submitted ? 'disabled' : ''}>${esc(userTxt)}</textarea>
            ${submitted && res ? `
              <div class="explain-box">
                <div style="font-weight:700; margin-bottom:6px;">Đáp án chuẩn:</div>
                <div style="margin-bottom:10px;">${nl2br(it.a)}</div>
                ${res.matched.length ? `
                  <div style="font-size:12px; font-weight:700; color:var(--mint);">Từ khóa đã nhớ đúng:</div>
                  <div class="kw-chip-row" style="margin-bottom:8px;">
                    ${res.matched.map((w) => `<span class="kw-chip hit">${esc(w)}</span>`).join('')}
                  </div>
                ` : ''}
                ${res.missed.length ? `
                  <div style="font-size:12px; font-weight:700; color:var(--danger);">Ý / từ khóa còn thiếu:</div>
                  <div class="kw-chip-row">
                    ${res.missed.map((w) => `<span class="kw-chip miss">${esc(w)}</span>`).join('')}
                  </div>
                ` : ''}
              </div>
            ` : ''}
          </div>
        `;
      }).join('')}

      ${!submitted ? `
        <div style="display:flex; justify-content:flex-end; margin-top:18px;">
          <button class="btn btn-primary" id="btn-ol-submit" style="padding:12px 24px; font-size:15px;">
            ${ic('checkCircle', 17)} Nộp bài & Chấm điểm
          </button>
        </div>
      ` : ''}
    `;

    // Bind in-place answers (zero flicker!)
    target.querySelectorAll('[data-ol-mcq]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (testState.submitted) return;
        const [id, kStr] = btn.dataset.olMcq.split(':');
        testState.mcqAns[id] = parseInt(kStr, 10);
        const card = btn.closest('.outline-item-card');
        if (card) card.querySelectorAll('[data-ol-mcq]').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
      });
    });

    target.querySelectorAll('[data-ol-cloze]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const [id, bStr] = inp.dataset.olCloze.split(':');
        if (!testState.clozeAns[id]) testState.clozeAns[id] = {};
        testState.clozeAns[id][parseInt(bStr, 10)] = inp.value;
      });
    });

    target.querySelectorAll('[data-ol-write]').forEach((ta) => {
      ta.addEventListener('input', () => {
        testState.writeAns[ta.dataset.olWrite] = ta.value;
      });
    });

    const submitBtn = target.querySelector('#btn-ol-submit');
    if (submitBtn) {
      submitBtn.addEventListener('click', () => {
        const g = gradeCurrentTest(outline);
        testState.submitted = true;
        testState.grading = g;
        window.Study7.Store.recordOutlineSubmission(outline.id, g.passedIds, g.failedIds, {
          title: outline.title,
          score10: g.score10,
          passedCount: g.passedCount,
          total: g.total,
          modeLabel: g.modeLabel
        });
        window.Study7.UI.playChime(g.failedCount === 0 ? 'done' : 'correct');
        if (g.score10 >= 8.5) window.Study7.UI.launchConfetti();
        renderStudySession(rootContainer);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    const retryFailed = target.querySelector('#btn-retry-failed');
    if (retryFailed && grading) {
      retryFailed.addEventListener('click', () => {
        initTestAttempt(outline, grading.failedIds);
        renderStudySession(rootContainer);
      });
    }

    const retryAll = target.querySelector('#btn-retry-all');
    if (retryAll) {
      retryAll.addEventListener('click', () => {
        initTestAttempt(outline, null);
        renderStudySession(rootContainer);
      });
    }
  }

  function renderReadReviewView(target, rootContainer, allItems) {
    const { esc, nl2br, ic } = window.Study7.UI;
    const letters = ['A', 'B', 'C', 'D'];
    target.innerHTML = `
      ${allItems.map((it, idx) => `
        <div class="outline-item-card">
          <div style="display:flex; justify-content:space-between; gap:10px; margin-bottom:10px;">
            <div class="outline-q" style="margin-bottom:0;">
              <span style="color:var(--primary); margin-right:6px;">Câu ${idx + 1}:</span>${nl2br(it.q)}
            </div>
            <span class="tag ${it.type === 'mcq' ? 'tag-math' : 'tag-histgeo'}">${it.type === 'mcq' ? 'Trắc nghiệm' : 'Tự luận'}</span>
          </div>
          ${it.type === 'mcq' ? `
            <div style="display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px; margin-bottom:${it.explain ? '10px' : '0'};">
              ${(it.options || []).map((opt, k) => {
                const isKey = !reviewHideAnswers && k === it.answer;
                return `<div style="padding:9px 12px; border-radius:11px; border:1px solid ${isKey ? 'var(--mint)' : 'var(--border-soft)'}; background:${isKey ? 'var(--mint-soft)' : 'var(--bg-surface-soft)'}; font-weight:${isKey ? '700' : '500'}; font-size:14px;">${letters[k]}. ${esc(opt)}</div>`;
              }).join('')}
            </div>
            ${!reviewHideAnswers && it.explain ? `<div style="font-size:13.5px; color:var(--text-secondary);"><strong>Giải thích:</strong> ${nl2br(it.explain)}</div>` : ''}
          ` : `
            <div class="outline-ans-box ${reviewHideAnswers ? 'hidden-ans' : ''}" data-rev-peek="1">
              <div class="outline-ans-text">${nl2br(it.a)}</div>
              ${reviewHideAnswers ? `<div class="outline-ans-veil">${ic('eye', 15)} Nhấn để xem tạm</div>` : ''}
            </div>
          `}
        </div>
      `).join('')}

      <div style="display:flex; justify-content:center; margin-top:18px;">
        <button class="btn btn-primary" id="btn-go-test-now">${ic('fileCheck', 16)} Sẵn sàng — Vào kiểm tra thuộc bài</button>
      </div>
    `;

    target.querySelectorAll('[data-rev-peek]').forEach((el) => {
      el.addEventListener('click', () => {
        el.classList.toggle('hidden-ans');
        const veil = el.querySelector('.outline-ans-veil');
        if (veil) veil.style.display = el.classList.contains('hidden-ans') ? 'flex' : 'none';
      });
    });

    target.querySelector('#btn-go-test-now').addEventListener('click', () => {
      sessionTab = 'test';
      renderStudySession(rootContainer);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function renderLogsView(target, subs) {
    const { esc, ic } = window.Study7.UI;
    if (!subs.length) {
      target.innerHTML = `
        <div class="card" style="text-align:center; padding:32px; color:var(--text-secondary);">
          <div style="margin-bottom:8px;">${ic('clock', 30)}</div>
          Chưa có lượt nộp bài nào cho bộ đề cương này.
        </div>
      `;
      return;
    }
    target.innerHTML = `
      <div class="card">
        <h3 class="card-title" style="margin-bottom:12px;">${ic('clock', 17)} Các lần đã nộp kiểm tra</h3>
        ${subs.map((s) => `
          <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; padding:12px 0; border-bottom:1px solid var(--border-soft); flex-wrap:wrap;">
            <div>
              <div style="font-weight:700; font-size:14px;">Đạt ${s.passedCount} / ${s.total} câu · ${esc(s.modeLabel)}</div>
              <div style="font-size:12px; color:var(--text-muted);">${esc(s.dateLabel)}</div>
            </div>
            <span class="tag mono ${s.score10 >= 8 ? 'tag-success' : s.score10 >= 5 ? 'tag-warning' : 'tag-danger'}" style="font-size:13.5px; padding:5px 12px;">
              ${s.score10.toFixed(1)} / 10
            </span>
          </div>
        `).join('')}
      </div>
    `;
  }

  return { render, parseOutlineText, gradeFreeTextAnswer, buildClozeModel };
})();
