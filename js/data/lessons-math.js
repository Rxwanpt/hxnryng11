/* ============================================================
   TOÁN LỚP 7 — KẾT NỐI TRI THỨC VỚI CUỘC SỐNG (KNTT)
   ============================================================ */
window.Study7 = window.Study7 || {};
window.Study7.Data = window.Study7.Data || {};
window.Study7.Data.SUBJECT_CONTENT = window.Study7.Data.SUBJECT_CONTENT || {};

window.Study7.Data.SUBJECT_CONTENT.math = {
  lessons: [
    {
      id: 'math-c1',
      chapter: 'Chương I · HK1',
      title: 'Tập hợp các số hữu tỉ & Lũy thừa',
      summary: 'Số hữu tỉ là số viết được dưới dạng phân số a/b với a, b ∈ ℤ và b ≠ 0. Tập hợp số hữu tỉ kí hiệu là ℚ.',
      keyPoints: [
        'Mọi số nguyên đều là số hữu tỉ (ℤ ⊂ ℚ). Số đối của số hữu tỉ x là −x.',
        'Khi chuyển một số hạng từ vế này sang vế kia của một đẳng thức, ta phải đổi dấu số hạng đó (Quy tắc chuyển vế).',
        'Thứ tự thực hiện phép tính: Lũy thừa → Nhân, chia → Cộng, trừ; trong ngoặc trước: ( ) → [ ] → { }.'
      ],
      formulas: [
        { label: 'Nhân hai lũy thừa cùng cơ số', expr: 'xᵐ · xⁿ = xᵐ⁺ⁿ', note: 'Giữ nguyên cơ số, cộng số mũ' },
        { label: 'Chia hai lũy thừa cùng cơ số (x ≠ 0, m ≥ n)', expr: 'xᵐ : xⁿ = xᵐ⁻ⁿ', note: 'Giữ nguyên cơ số, trừ số mũ' },
        { label: 'Lũy thừa của lũy thừa', expr: '(xᵐ)ⁿ = xᵐ·ⁿ', note: 'Nhân hai số mũ với nhau' },
        { label: 'Quy ước lũy thừa bậc 0 và bậc 1', expr: 'x⁰ = 1 (x ≠ 0) ; x¹ = x', note: 'Rất hay gặp trong câu trắc nghiệm!' }
      ],
      example: {
        prompt: 'Tính giá trị biểu thức: A = (−3/4) + 5/6 − (1/2)²',
        solution: 'Ta có: (1/2)² = 1/4. Quy đồng mẫu chung là 12:\nA = (−9/12) + 10/12 − 3/12 = (−9 + 10 − 3)/12 = −2/12 = −1/6.'
      },
      tip: 'Mẹo nhớ nhanh dấu ngoặc: Trước ngoặc có dấu "−" thì khi phá ngoặc PHẢI đổi dấu TẤT CẢ các số hạng bên trong nhé!'
    },
    {
      id: 'math-c2',
      chapter: 'Chương II · HK1',
      title: 'Số vô tỉ, Căn bậc hai số học & Số thực',
      summary: 'Số thực (ℝ) gồm số hữu tỉ (ℚ) và số vô tỉ (𝕀 — số thập phân vô hạn không tuần hoàn như √2, π).',
      keyPoints: [
        'Căn bậc hai số học của số a không âm (kí hiệu √a) là số x không âm sao cho x² = a.',
        'Mọi số thực x đều biểu diễn được trên trục số thực. Trục số thực được lấp đầy bởi các số thực.',
        'Giá trị tuyệt đối |x| là khoảng cách từ điểm x đến gốc 0 trên trục số, nên |x| ≥ 0 với mọi x ∈ ℝ.'
      ],
      formulas: [
        { label: 'Định nghĩa căn bậc hai số học', expr: '√a = x ⇔ x ≥ 0 và x² = a', note: 'Ví dụ: √49 = 7 (không lấy −7!)' },
        { label: 'Giá trị tuyệt đối của số thực', expr: '|x| = x (nếu x ≥ 0) ; |x| = −x (nếu x < 0)', note: 'Ví dụ: |−3,5| = 3,5' },
        { label: 'Làm tròn số với độ chính xác d', expr: 'd = 0,05 → làm tròn đến hàng phần mười', note: 'Nếu chữ số bỏ đi ≥ 5 thì cộng 1 vào chữ số giữ lại' }
      ],
      example: {
        prompt: 'Tìm x biết: |x − 1,5| = 2,5',
        solution: 'Ta chia 2 trường hợp:\n• TH1: x − 1,5 = 2,5 ⇒ x = 4\n• TH2: x − 1,5 = −2,5 ⇒ x = −1\nVậy x ∈ {4; −1}.'
      },
      tip: 'Cảnh giác bẫy đề thi: "Căn bậc hai số học của 16" chỉ là 4 (luôn không âm), còn tìm x biết x² = 16 thì có 2 giá trị là x = 4 hoặc x = −4!'
    },
    {
      id: 'math-c3',
      chapter: 'Chương III & IV · HK1',
      title: 'Góc, Đường thẳng song song & Tam giác bằng nhau',
      summary: 'Nền tảng hình học lớp 7: dấu hiệu nhận biết hai đường thẳng song song, tiên đề Euclid và 3 trường hợp bằng nhau của tam giác.',
      keyPoints: [
        'Hai góc kề bù có tổng bằng 180°. Hai góc đối đỉnh thì bằng nhau.',
        'Nếu đường thẳng c cắt a, b tạo thành một cặp góc so le trong bằng nhau (hoặc cặp góc đồng vị bằng nhau) thì a // b.',
        'Tiên đề Euclid: Qua một điểm ở ngoài một đường thẳng, chỉ có MỘT đường thẳng song song với đường thẳng đó.',
        'Tổng ba góc trong một tam giác luôn bằng 180°. Góc ngoài tam giác bằng tổng hai góc trong không kề với nó.'
      ],
      formulas: [
        { label: 'Tổng 3 góc trong ΔABC', expr: 'Â + B̂ + Ĉ = 180°', note: 'Trong tam giác vuông: tổng hai góc nhọn = 90°' },
        { label: '3 trường hợp bằng nhau của Δ thường', expr: 'c.c.c  |  c.g.c  |  g.c.g', note: 'Chú ý góc phải xen giữa 2 cạnh (c.g.c)!' },
        { label: 'Tam giác vuông bằng nhau (mở rộng)', expr: 'Cạnh huyền – góc nhọn | Cạnh huyền – cạnh góc vuông', note: 'Rất hay dùng trong bài tự luận hình!' },
        { label: 'Tam giác cân tại A', expr: 'AB = AC ⇔ B̂ = Ĉ', note: 'Tam giác đều có 3 cạnh bằng nhau và mỗi góc = 60°' }
      ],
      example: {
        prompt: 'Cho ΔABC cân tại A có Â = 50°. Tính số đo góc B và góc C.',
        solution: 'Vì ΔABC cân tại A nên B̂ = Ĉ.\nTa có: Â + B̂ + Ĉ = 180° ⇒ 50° + 2·B̂ = 180° ⇒ 2·B̂ = 130° ⇒ B̂ = Ĉ = 65°.'
      },
      tip: 'Khi viết ΔABC = ΔMNP, nhớ viết ĐÚNG THỨ TỰ các đỉnh tương ứng để suy ra ngay các cạnh và góc tương ứng bằng nhau!'
    },
    {
      id: 'math-c6',
      chapter: 'Chương VI · HK2',
      title: 'Tỉ lệ thức & Đại lượng tỉ lệ thuận, tỉ lệ nghịch',
      summary: 'Công cụ siêu mạnh để giải bài toán chia phần, bài toán năng suất, chuyển động và rút gọn tỉ số.',
      keyPoints: [
        'Tỉ lệ thức là đẳng thức của hai tỉ số: a/b = c/d (b, d ≠ 0). Tính chất cơ bản: a·d = b·c.',
        'Đại lượng y tỉ lệ thuận với x theo hệ số tỉ lệ k (k ≠ 0) nếu y = k·x. Tỉ số y₁/x₁ = y₂/x₂ = k không đổi.',
        'Đại lượng y tỉ lệ nghịch với x theo hệ số tỉ lệ a (a ≠ 0) nếu y = a/x (hay x·y = a). Tích x₁y₁ = x₂y₂ = a không đổi.'
      ],
      formulas: [
        { label: 'Tính chất dãy tỉ số bằng nhau', expr: 'a/b = c/d = (a + c)/(b + d) = (a − c)/(b − d)', note: 'Giả thiết các mẫu đều khác 0' },
        { label: 'Đại lượng tỉ lệ thuận', expr: 'y = k · x  ⇒  y₁/y₂ = x₁/x₂', note: 'x tăng bao nhiêu lần thì y tăng bấy nhiêu lần' },
        { label: 'Đại lượng tỉ lệ nghịch', expr: 'x · y = a  ⇒  x₁/x₂ = y₂/y₁', note: 'Cùng 1 công việc: số công nhân và thời gian tỉ lệ nghịch' }
      ],
      example: {
        prompt: 'Tìm hai số x, y biết x/3 = y/5 và x + y = 24.',
        solution: 'Áp dụng tính chất dãy tỉ số bằng nhau:\nx/3 = y/5 = (x + y)/(3 + 5) = 24/8 = 3.\nSuy ra x = 3 · 3 = 9 và y = 3 · 5 = 15.'
      },
      tip: 'Gặp bài toán "chia số tiền/số cây tỉ lệ với 2, 3, 5" → đặt x/2 = y/3 = z/5 rồi dùng dãy tỉ số bằng nhau là ra gọn ơ!'
    },
    {
      id: 'math-c7',
      chapter: 'Chương VII · HK2',
      title: 'Biểu thức đại số & Đa thức một biến',
      summary: 'Học cách thu gọn, sắp xếp đa thức một biến, xác định bậc, hệ số cao nhất, hệ số tự do, tính nghiệm và cộng trừ nhân chia đa thức.',
      keyPoints: [
        'Đa thức một biến là tổng của những đơn thức cùng một biến (sau khi thu gọn).',
        'Bậc của đa thức một biến (khác đa thức không) là số mũ LỚN NHẤT của biến trong đa thức thu gọn.',
        'Hệ số của hạng tử có bậc cao nhất gọi là hệ số cao nhất; hạng tử không chứa biến là hệ số tự do.',
        'Số a là nghiệm của đa thức P(x) nếu tại x = a giá trị P(a) = 0.'
      ],
      formulas: [
        { label: 'Nhân đơn thức với đa thức', expr: 'A · (B + C) = A·B + A·C', note: 'Nhân từng hạng tử rồi cộng các tích' },
        { label: 'Nhân đa thức với đa thức', expr: '(A + B)(C + D) = AC + AD + BC + BD', note: 'Chú ý dấu âm dương khi nhân!' },
        { label: 'Kiểm tra nghiệm của đa thức', expr: 'x = a là nghiệm của P(x) ⇔ P(a) = 0', note: 'Muốn tìm nghiệm, giải phương trình P(x) = 0' }
      ],
      example: {
        prompt: 'Cho P(x) = 3x³ − 2x² + 5x − 6. Tìm bậc, hệ số cao nhất, hệ số tự do và kiểm tra x = 1 có phải nghiệm không.',
        solution: '• Bậc của P(x) là 3.\n• Hệ số cao nhất là 3; hệ số tự do là −6.\n• P(1) = 3(1)³ − 2(1)² + 5(1) − 6 = 3 − 2 + 5 − 6 = 0 ⇒ x = 1 là nghiệm của P(x).'
      },
      tip: 'Nhớ THU GỌN đa thức trước khi tìm bậc và hệ số cao nhất! Nhiều đề cho 2x³ − 2x³ bị triệt tiêu đó nhé!'
    },
    {
      id: 'math-c9',
      chapter: 'Chương VIII, IX & X · HK2',
      title: 'Xác suất, Bất đẳng thức tam giác & Hình lăng trụ đứng',
      summary: 'Xác suất của biến cố đơn giản, quan hệ giữa cạnh và góc trong tam giác, 4 đường đồng quy và diện tích – thể tích hình hộp, lăng trụ đứng.',
      keyPoints: [
        'Bất đẳng thức tam giác: Trong một tam giác, độ dài một cạnh luôn lớn hơn hiệu và nhỏ hơn tổng độ dài hai cạnh còn lại.',
        'Đường trung tuyến (giao tại Trọng tâm G cách đỉnh 2/3 độ dài trung tuyến), phân giác, trung trực, đường cao (Trực tâm).',
        'Xác suất của biến cố chắc chắn là 1, biến cố không thể là 0.'
      ],
      formulas: [
        { label: 'Bất đẳng thức tam giác ABC', expr: '|AB − AC| < BC < AB + AC', note: 'Kiểm tra nhanh 3 đoạn có lập được tam giác không' },
        { label: 'Hình hộp chữ nhật (a, b, h)', expr: 'Sxq = 2(a + b)·h  ;  V = a · b · h', note: 'Hình lập phương cạnh a: Sxq = 4a², V = a³' },
        { label: 'Hình lăng trụ đứng (chu vi đáy C, diện tích đáy Sđ)', expr: 'Sxq = Cđáy · h  ;  V = Sđáy · h', note: 'Công thức dùng chung cho lăng trụ đứng tam giác & tứ giác' }
      ],
      example: {
        prompt: 'Tính diện tích xung quanh và thể tích hình hộp chữ nhật có đáy 5 cm × 4 cm và chiều cao 3 cm.',
        solution: '• Sxq = 2 · (5 + 4) · 3 = 54 (cm²).\n• V = 5 · 4 · 3 = 60 (cm³).'
      },
      tip: 'Muốn kiểm tra 3 độ dài có tạo thành tam giác không, chỉ cần lấy TỔNG HAI CẠNH NHỎ NHẤT so sánh với cạnh lớn nhất: phải LỚN HƠN hẳn nhé!'
    }
  ],

  quiz: [
    {
      id: 'mq1', lessonId: 'math-c1', level: 'Nhận biết',
      question: 'Kết quả của phép tính (−3/4) + 5/6 là:',
      options: ['1/12', '−1/12', '2/10', '19/12'],
      answer: 0,
      explanation: 'Quy đồng mẫu chung là 12: (−3/4) + 5/6 = −9/12 + 10/12 = 1/12.'
    },
    {
      id: 'mq2', lessonId: 'math-c1', level: 'Thông hiểu',
      question: 'Viết biểu thức (2³)² · 2⁴ dưới dạng một lũy thừa của 2:',
      options: ['2⁹', '2¹⁰', '2²⁴', '2¹²'],
      answer: 1,
      explanation: '(2³)² · 2⁴ = 2^(3·2) · 2⁴ = 2⁶ · 2⁴ = 2^(6+4) = 2¹⁰.'
    },
    {
      id: 'mq3', lessonId: 'math-c1', level: 'Thông hiểu',
      question: 'Giá trị của x thỏa mãn x − 2/5 = −1/10 là:',
      options: ['−1/2', '3/10', '−3/10', '1/2'],
      answer: 1,
      explanation: 'Chuyển vế đổi dấu: x = −1/10 + 2/5 = −1/10 + 4/10 = 3/10.'
    },
    {
      id: 'mq4', lessonId: 'math-c2', level: 'Nhận biết',
      question: 'Căn bậc hai số học của 64 là:',
      options: ['8 và −8', '−8', '8', '32'],
      answer: 2,
      explanation: 'Căn bậc hai số học của một số không âm luôn là số KHÔNG ÂM. Vì 8 ≥ 0 và 8² = 64 nên √64 = 8.'
    },
    {
      id: 'mq5', lessonId: 'math-c2', level: 'Nhận biết',
      question: 'Trong các số sau, số nào là số vô tỉ?',
      options: ['−3/7', '0,25', '√9', '√5'],
      answer: 3,
      explanation: '√5 ≈ 2,2360679... là số thập phân vô hạn không tuần hoàn nên là số vô tỉ (còn √9 = 3 là số hữu tỉ).'
    },
    {
      id: 'mq6', lessonId: 'math-c2', level: 'Thông hiểu',
      question: 'Làm tròn số 12,468 đến hàng phần mười ta được:',
      options: ['12,4', '12,5', '12,47', '12'],
      answer: 1,
      explanation: 'Chữ số hàng phần mười là 4, chữ số ngay sau nó là 6 ≥ 5 nên cộng thêm 1 thành 12,5.'
    },
    {
      id: 'mq7', lessonId: 'math-c3', level: 'Nhận biết',
      question: 'Cho ΔABC có Â = 50°, B̂ = 65°. Số đo góc C là:',
      options: ['55°', '65°', '75°', '115°'],
      answer: 1,
      explanation: 'Tổng ba góc trong tam giác bằng 180° ⇒ Ĉ = 180° − (50° + 65°) = 65°.'
    },
    {
      id: 'mq8', lessonId: 'math-c3', level: 'Thông hiểu',
      question: 'Hai góc kề bù xOy và yOz có số đo góc xOy = 72°. Số đo góc yOz là:',
      options: ['18°', '72°', '108°', '118°'],
      answer: 2,
      explanation: 'Hai góc kề bù có tổng bằng 180° ⇒ yOz = 180° − 72° = 108°.'
    },
    {
      id: 'mq9', lessonId: 'math-c6', level: 'Thông hiểu',
      question: 'Biết x/4 = 9/6. Giá trị của x là:',
      options: ['4', '6', '8', '12'],
      answer: 1,
      explanation: 'Từ tỉ lệ thức x/4 = 9/6 ⇒ x = (4 · 9) / 6 = 36 / 6 = 6.'
    },
    {
      id: 'mq10', lessonId: 'math-c6', level: 'Vận dụng',
      question: 'Biết đại lượng y tỉ lệ nghịch với x theo hệ số tỉ lệ a = 24. Khi x = 8 thì y bằng:',
      options: ['192', '16', '3', '1/3'],
      answer: 2,
      explanation: 'Vì x và y tỉ lệ nghịch với hệ số a = 24 nên x · y = 24 ⇒ y = 24 / 8 = 3.'
    },
    {
      id: 'mq11', lessonId: 'math-c7', level: 'Nhận biết',
      question: 'Bậc của đa thức M(x) = 4x³ − 5x⁵ + 2x − 7 là:',
      options: ['3', '4', '5', '−5'],
      answer: 2,
      explanation: 'Đa thức đã thu gọn, số mũ lớn nhất của biến x là 5 (ở hạng tử −5x⁵) nên bậc của M(x) là 5.'
    },
    {
      id: 'mq12', lessonId: 'math-c7', level: 'Thông hiểu',
      question: 'Nghiệm của đa thức Q(x) = 2x − 6 là:',
      options: ['x = −3', 'x = 3', 'x = 4', 'x = 1/3'],
      answer: 1,
      explanation: 'Cho Q(x) = 0 ⇔ 2x − 6 = 0 ⇔ 2x = 6 ⇔ x = 3.'
    },
    {
      id: 'mq13', lessonId: 'math-c9', level: 'Thông hiểu',
      question: 'Bộ ba độ dài nào sau đây có thể là độ dài ba cạnh của một tam giác?',
      options: ['3 cm; 4 cm; 8 cm', '2 cm; 5 cm; 7 cm', '5 cm; 6 cm; 9 cm', '1 cm; 2 cm; 4 cm'],
      answer: 2,
      explanation: 'Chỉ bộ (5; 6; 9) thỏa mãn bất đẳng thức tam giác: 5 + 6 = 11 > 9.'
    },
    {
      id: 'mq14', lessonId: 'math-c9', level: 'Vận dụng',
      question: 'Gieo một con xúc xắc cân đối 6 mặt một lần. Xác suất của biến cố "Mặt xuất hiện có số chấm là số chẵn" là:',
      options: ['1/6', '1/3', '1/2', '2/3'],
      answer: 2,
      explanation: 'Các mặt chẵn là {2; 4; 6} (3 kết quả thuận lợi) trên tổng 6 mặt ⇒ Xác suất = 3/6 = 1/2.'
    },
    {
      id: 'mq15', lessonId: 'math-c9', level: 'Thông hiểu',
      question: 'Thể tích hình hộp chữ nhật có kích thước 5 cm, 4 cm và chiều cao 3 cm là:',
      options: ['12 cm³', '54 cm³', '60 cm³', '94 cm³'],
      answer: 2,
      explanation: 'Thể tích V = a · b · h = 5 · 4 · 3 = 60 cm³.'
    }
  ],

  bgdBank: {
    trueFalse: [
      {
        id: 'mtf1',
        stem: 'Cho đa thức một biến P(x) = 2x³ − 3x² + x − 6 và Q(x) = −2x³ + 3x² + 2x + 3. Xét tính Đúng/Sai của các khẳng định sau:',
        statements: [
          { text: 'Bậc của đa thức P(x) là 3 và hệ số tự do là −6.', isTrue: true, explain: 'Hạng tử bậc cao nhất là 2x³ (bậc 3), hệ số tự do là −6.' },
          { text: 'Giá trị của P(2) bằng 4.', isTrue: false, explain: 'P(2) = 2(8) − 3(4) + 2 − 6 = 16 − 12 + 2 − 6 = 0 (không phải 4).' },
          { text: 'Tổng P(x) + Q(x) = 3x − 3.', isTrue: true, explain: '(2−2)x³ + (−3+3)x² + (1+2)x + (−6+3) = 3x − 3.' },
          { text: 'x = 1 là nghiệm của đa thức tổng H(x) = P(x) + Q(x).', isTrue: true, explain: 'H(1) = 3(1) − 3 = 0 nên x = 1 là nghiệm.' }
        ]
      },
      {
        id: 'mtf2',
        stem: 'Cho ΔABC cân tại A có Â = 40°. Kẻ tia phân giác AD của góc A (D ∈ BC). Xét tính Đúng/Sai của các khẳng định sau:',
        statements: [
          { text: 'Số đo góc B bằng 70°.', isTrue: true, explain: 'B̂ = Ĉ = (180° − 40°)/2 = 70°.' },
          { text: 'ΔABD = ΔACD theo trường hợp cạnh – góc – cạnh (c.g.c).', isTrue: true, explain: 'AB = AC, góc BAD = góc CAD, AD cạnh chung.' },
          { text: 'AD không vuông góc với BC.', isTrue: false, explain: 'Vì ΔABD = ΔACD nên góc ADB = góc ADC, mà 2 góc kề bù nên mỗi góc bằng 90° ⇒ AD ⊥ BC.' },
          { text: 'D là trung điểm của đoạn thẳng BC.', isTrue: true, explain: 'Từ ΔABD = ΔACD suy ra DB = DC nên D là trung điểm BC.' }
        ]
      },
      {
        id: 'mtf3',
        stem: 'Ba lớp 7A, 7B, 7C quyên góp tổng cộng 120 quyển vở tặng học sinh vùng cao, biết số vở của ba lớp tỉ lệ với 3 : 4 : 5. Xét các khẳng định sau:',
        statements: [
          { text: 'Gọi số vở 3 lớp là x, y, z thì ta có x/3 = y/4 = z/5.', isTrue: true, explain: 'Ba đại lượng tỉ lệ thuận với 3, 4, 5.' },
          { text: 'Áp dụng dãy tỉ số bằng nhau ta tìm được giá trị chung mỗi tỉ số bằng 10.', isTrue: true, explain: '(x + y + z)/(3 + 4 + 5) = 120 / 12 = 10.' },
          { text: 'Lớp 7A quyên góp được 40 quyển vở.', isTrue: false, explain: 'Lớp 7A quyên góp x = 3 · 10 = 30 quyển (40 là của 7B).' },
          { text: 'Lớp 7C quyên góp nhiều hơn lớp 7A đúng 20 quyển vở.', isTrue: true, explain: 'z − x = 50 − 30 = 20 quyển.' }
        ]
      }
    ],
    shortAnswer: [
      {
        id: 'msa1',
        question: 'Tính giá trị biểu thức: √81 + |−4| − 2³',
        answers: ['5'],
        explanation: '√81 = 9; |−4| = 4; 2³ = 8. Vậy 9 + 4 − 8 = 5.'
      },
      {
        id: 'msa2',
        question: 'Tìm x biết x/5 = 12/15. (Chỉ điền giá trị số của x)',
        answers: ['4'],
        explanation: 'x = (5 · 12) / 15 = 60 / 15 = 4.'
      },
      {
        id: 'msa3',
        question: 'Một hình lập phương có cạnh dài 4 cm. Thể tích của hình lập phương đó bằng bao nhiêu cm³? (Chỉ điền số)',
        answers: ['64', '64 cm3', '64cm3'],
        explanation: 'Thể tích hình lập phương V = a³ = 4³ = 64 cm³.'
      },
      {
        id: 'msa4',
        question: 'Cho ΔMNP vuông tại M có N̂ = 35°. Số đo góc P bằng bao nhiêu độ? (Chỉ điền số)',
        answers: ['55', '55°'],
        explanation: 'Trong tam giác vuông, hai góc nhọn phụ nhau: P̂ = 90° − 35° = 55°.'
      },
      {
        id: 'msa5',
        question: 'Cho đa thức f(x) = 3x − 15. Nghiệm của đa thức f(x) là x bằng bao nhiêu?',
        answers: ['5'],
        explanation: 'f(x) = 0 ⇔ 3x − 15 = 0 ⇔ x = 5.'
      }
    ],
    essay: [
      {
        id: 'mes1',
        question: 'Ba đội máy cày cùng làm việc trên ba cánh đồng có diện tích như nhau. Đội I hoàn thành công việc trong 4 ngày, đội II trong 6 ngày và đội III trong 8 ngày. Biết tổng số máy của cả ba đội là 26 máy (năng suất các máy như nhau). Hỏi mỗi đội có bao nhiêu máy cày?',
        points: 1.5,
        rubric: '• Gọi số máy của 3 đội lần lượt là x, y, z (x, y, z ∈ ℕ*, x + y + z = 26). (0.25đ)\n• Vì diện tích cánh đồng và năng suất máy như nhau nên số máy và số ngày tỉ lệ nghịch: 4x = 6y = 8z ⇒ x/(1/4) = y/(1/6) = z/(1/8), hay x/6 = y/4 = z/3. (0.5đ)\n• Áp dụng tính chất dãy tỉ số bằng nhau: x/6 = y/4 = z/3 = (x+y+z)/(6+4+3) = 26/13 = 2. (0.5đ)\n• Suy ra x = 12, y = 8, z = 6. Kết luận: Đội I có 12 máy, đội II có 8 máy, đội III có 6 máy. (0.25đ)'
      },
      {
        id: 'mes2',
        question: 'Cho ΔABC vuông tại A (AB < AC). Trên cạnh BC lấy điểm E sao cho BE = BA. Tia phân giác của góc B cắt cạnh AC tại D.\na) Chứng minh ΔABD = ΔEBD.\nb) Chứng minh DE ⊥ BC.',
        points: 1.5,
        rubric: '• Vẽ hình chính xác, ghi giả thiết kết luận. (0.25đ)\n• Câu a) Xét ΔABD và ΔEBD có: BA = BE (gt); góc ABD = góc EBD (BD là tia phân giác góc B); BD là cạnh chung ⇒ ΔABD = ΔEBD (c.g.c). (0.75đ)\n• Câu b) Từ ΔABD = ΔEBD suy ra góc BED = góc BAD (hai góc tương ứng). Mà ΔABC vuông tại A nên góc BAD = 90° ⇒ góc BED = 90° ⇒ DE ⊥ BC. (0.5đ)'
      }
    ]
  }
};
