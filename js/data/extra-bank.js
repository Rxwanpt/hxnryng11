/* ============================================================
   HENRY — Expanded Question Banks across 5 Grade 7 KNTT Subjects
   Bổ sung câu hỏi để sinh và lưu sẵn 20 đề thi phong phú
   ============================================================ */
(function () {
  const C = window.Study7 && window.Study7.Data && window.Study7.Data.SUBJECT_CONTENT;
  if (!C) return;

  function extend(subjId, extra) {
    if (!C[subjId]) return;
    C[subjId].quiz = C[subjId].quiz.concat(extra.quiz || []);
    C[subjId].bgdBank.trueFalse = C[subjId].bgdBank.trueFalse.concat(extra.trueFalse || []);
    C[subjId].bgdBank.shortAnswer = C[subjId].bgdBank.shortAnswer.concat(extra.shortAnswer || []);
    C[subjId].bgdBank.essay = C[subjId].bgdBank.essay.concat(extra.essay || []);
  }

  // -------------------- TOÁN 7 EXTRA --------------------
  extend('math', {
    quiz: [
      {
        id: 'mq16', lessonId: 'math-c1', level: 'Nhận biết',
        question: 'Kết quả của phép tính (−2/3)² là:',
        options: ['−4/9', '4/9', '−4/6', '4/6'],
        answer: 1,
        explanation: '(−2/3)² = (−2)² / 3² = 4/9.'
      },
      {
        id: 'mq17', lessonId: 'math-c1', level: 'Nhận biết',
        question: 'Giá trị của biểu thức 3⁵ : 3² là:',
        options: ['3', '9', '27', '81'],
        answer: 2,
        explanation: '3⁵ : 3² = 3^(5−2) = 3³ = 27.'
      },
      {
        id: 'mq18', lessonId: 'math-c2', level: 'Thông hiểu',
        question: 'Tất cả các giá trị thực của x thỏa mãn |x| = 4,5 là:',
        options: ['x = 4,5', 'x = −4,5', 'x = 4,5 hoặc x = −4,5', 'Không có giá trị nào'],
        answer: 2,
        explanation: 'Hai số đối nhau 4,5 và −4,5 đều có giá trị tuyệt đối bằng 4,5.'
      },
      {
        id: 'mq19', lessonId: 'math-c3', level: 'Nhận biết',
        question: 'Hai góc đối đỉnh có một góc bằng 48°. Số đo góc đối đỉnh với nó là:',
        options: ['42°', '48°', '132°', '96°'],
        answer: 1,
        explanation: 'Hai góc đối đỉnh luôn có số đo bằng nhau nên bằng 48°.'
      },
      {
        id: 'mq20', lessonId: 'math-c3', level: 'Nhận biết',
        question: 'Trong tam giác đều, số đo mỗi góc bằng:',
        options: ['45°', '60°', '90°', '120°'],
        answer: 1,
        explanation: 'Ba góc tam giác đều bằng nhau và có tổng 180° ⇒ mỗi góc = 180° : 3 = 60°.'
      },
      {
        id: 'mq21', lessonId: 'math-c6', level: 'Thông hiểu',
        question: 'Đại lượng y tỉ lệ thuận với x theo hệ số tỉ lệ k = 3. Khi x = −4 thì y bằng:',
        options: ['−12', '12', '−7', '−4/3'],
        answer: 0,
        explanation: 'y = k · x = 3 · (−4) = −12.'
      },
      {
        id: 'mq22', lessonId: 'math-c7', level: 'Thông hiểu',
        question: 'Giá trị của đa thức A(x) = 2x² − 5x + 3 tại x = 1 là:',
        options: ['0', '1', '10', '−4'],
        answer: 0,
        explanation: 'A(1) = 2(1)² − 5(1) + 3 = 2 − 5 + 3 = 0.'
      },
      {
        id: 'mq23', lessonId: 'math-c9', level: 'Nhận biết',
        question: 'Trọng tâm của một tam giác là giao điểm của ba đường nào sau đây?',
        options: ['Ba đường cao', 'Ba đường phân giác', 'Ba đường trung trực', 'Ba đường trung tuyến'],
        answer: 3,
        explanation: 'Ba đường trung tuyến của một tam giác đồng quy tại một điểm gọi là trọng tâm.'
      },
      {
        id: 'mq24', lessonId: 'math-c9', level: 'Vận dụng',
        question: 'Một hình lăng trụ đứng tam giác có đáy là tam giác vuông với hai cạnh góc vuông 3 cm, 4 cm và chiều cao 10 cm. Thể tích hình lăng trụ là:',
        options: ['120 cm³', '60 cm³', '70 cm³', '30 cm³'],
        answer: 1,
        explanation: 'Diện tích đáy Sđ = (3 · 4)/2 = 6 cm². Thể tích V = Sđ · h = 6 · 10 = 60 cm³.'
      }
    ],
    trueFalse: [
      {
        id: 'mtf4',
        stem: 'Cho hai đường thẳng song song a // b bị cắt bởi đường thẳng c tại A và B. Biết một góc tạo thành tại A bằng 60°. Xét các khẳng định sau:',
        statements: [
          { text: 'Góc đối đỉnh với góc 60° tại A cũng có số đo bằng 60°.', isTrue: true, explain: 'Hai góc đối đỉnh luôn bằng nhau.' },
          { text: 'Góc kề bù với góc 60° tại A có số đo bằng 120°.', isTrue: true, explain: '180° − 60° = 120°.' },
          { text: 'Góc so le trong với góc 60° tại đỉnh B có số đo bằng 120°.', isTrue: false, explain: 'Vì a // b nên hai góc so le trong bằng nhau (bằng 60°).' },
          { text: 'Qua điểm B chỉ có duy nhất một đường thẳng song song với đường thẳng a.', isTrue: true, explain: 'Đúng theo Tiên đề Euclid.' }
        ]
      }
    ],
    shortAnswer: [
      {
        id: 'msa6',
        question: 'Tính giá trị biểu thức: √144 − 5',
        answers: ['7'],
        explanation: '√144 = 12 ⇒ 12 − 5 = 7.'
      },
      {
        id: 'msa7',
        question: 'Một hình hộp chữ nhật có đáy 6 cm × 4 cm và chiều cao 5 cm. Diện tích xung quanh của hình hộp chữ nhật bằng bao nhiêu cm²? (Chỉ điền số)',
        answers: ['100', '100 cm2'],
        explanation: 'Sxq = 2 · (6 + 4) · 5 = 100 cm².'
      },
      {
        id: 'msa8',
        question: 'Tìm x biết x/2 = y/3 và x + y = 35. (Chỉ điền giá trị x)',
        answers: ['14'],
        explanation: 'x/2 = y/3 = (x+y)/(2+3) = 35/5 = 7 ⇒ x = 2 · 7 = 14.'
      }
    ],
    essay: [
      {
        id: 'mes3',
        question: 'Cho hai đa thức: A(x) = 3x³ − 2x² + 4x − 5 và B(x) = −3x³ + 2x² − x + 2.\na) Tính tổng H(x) = A(x) + B(x).\nb) Tìm nghiệm của đa thức H(x).',
        points: 1.5,
        rubric: '• Câu a (0.75đ): H(x) = (3−3)x³ + (−2+2)x² + (4−1)x + (−5+2) = 3x − 3.\n• Câu b (0.75đ): Cho H(x) = 0 ⇔ 3x − 3 = 0 ⇔ 3x = 3 ⇔ x = 1. Vậy nghiệm của H(x) là x = 1.'
      }
    ]
  });

  // -------------------- TIẾNG ANH 7 EXTRA --------------------
  extend('english', {
    quiz: [
      {
        id: 'eq14', lessonId: 'eng-u12', level: 'Nhận biết',
        question: 'Mai ______ to her judo club twice a week.',
        options: ['go', 'goes', 'going', 'went'],
        answer: 1,
        explanation: 'Thói quen lặp lại ("twice a week") với chủ ngữ ngôi 3 số ít "Mai" → goes.'
      },
      {
        id: 'eq15', lessonId: 'eng-u34', level: 'Nhận biết',
        question: 'Did you ______ the charity concert on TV last night?',
        options: ['watch', 'watched', 'watching', 'watches'],
        answer: 0,
        explanation: 'Trong câu hỏi Quá khứ đơn đã có trợ động từ "Did" nên động từ chính ở dạng nguyên mẫu: watch.'
      },
      {
        id: 'eq16', lessonId: 'eng-u34', level: 'Thông hiểu',
        question: 'This sculpture is not ______ old as the one in the national museum.',
        options: ['more', 'so/as (chọn as)', 'than', 'from'],
        answer: 1,
        explanation: 'Cấu trúc so sánh không bằng: not as + adj + as.'
      },
      {
        id: 'eq17', lessonId: 'eng-u56', level: 'Thông hiểu',
        question: 'There isn\'t ______ orange juice left in the fridge.',
        options: ['some', 'a', 'any', 'many'],
        answer: 2,
        explanation: 'Câu phủ định với danh từ không đếm được ("orange juice") → dùng "any".'
      },
      {
        id: 'eq18', lessonId: 'eng-u78', level: 'Nhận biết',
        question: 'Pedestrians should cross the street at the ______.',
        options: ['traffic jam', 'zebra crossing', 'speed limit', 'driving licence'],
        answer: 1,
        explanation: '"zebra crossing" là vạch kẻ đường dành cho người đi bộ.'
      },
      {
        id: 'eq19', lessonId: 'eng-u78', level: 'Thông hiểu',
        question: '______ he practised very hard, he didn\'t win first prize.',
        options: ['However', 'Because', 'Although', 'So'],
        answer: 2,
        explanation: 'Nối 2 mệnh đề tương phản đứng đầu câu không có dấu phẩy ngay sau → Although.'
      },
      {
        id: 'eq20', lessonId: 'eng-u912', level: 'Nhận biết',
        question: 'Solar energy and wind energy are ______ energy sources.',
        options: ['non-renewable', 'renewable', 'polluting', 'limited'],
        answer: 1,
        explanation: 'Năng lượng mặt trời và gió là nguồn năng lượng tái tạo (renewable).'
      },
      {
        id: 'eq21', lessonId: 'eng-u912', level: 'Thông hiểu',
        question: 'Their classroom is on the first floor, and ______ is on the second floor.',
        options: ['we', 'us', 'our', 'ours'],
        answer: 3,
        explanation: 'Đại từ sở hữu thay cho "our classroom" là "ours".'
      }
    ],
    trueFalse: [
      {
        id: 'etf4',
        stem: 'Read the notice about the School Music Festival and choose True (Đúng) or False (Sai):\n"Our annual School Music Festival will take place on Sunday, November 15th at 8:00 a.m. in the school hall. Students from Grade 6 to Grade 9 can perform folk songs, pop music, or play musical instruments like the guitar and piano. Admission is free for all students and parents."',
        statements: [
          { text: 'The festival is held once a year.', isTrue: true, explain: '"annual" nghĩa là hằng năm.' },
          { text: 'The event starts at 8:00 p.m. on Sunday.', isTrue: false, explain: 'Bắt đầu lúc 8:00 a.m. (buổi sáng), không phải 8:00 p.m.' },
          { text: 'Grade 7 students are allowed to perform at the festival.', isTrue: true, explain: 'Dành cho học sinh từ lớp 6 đến lớp 9.' },
          { text: 'Parents have to buy expensive tickets to attend.', isTrue: false, explain: '"Admission is free for all students and parents" (miễn phí).' }
        ]
      }
    ],
    shortAnswer: [
      {
        id: 'esa5',
        question: 'Write the past simple form of "buy": My mum ______ two kilos of apples yesterday.',
        answers: ['bought'],
        explanation: 'Quá khứ đơn bất quy tắc của "buy" là "bought".'
      },
      {
        id: 'esa6',
        question: 'Fill in ONE article (a / an / the): It takes me half ______ hour to walk to the park.',
        answers: ['an'],
        explanation: '"hour" có âm /h/ câm, đọc là /ˈaʊə/ nên dùng mạo từ "an".'
      },
      {
        id: 'esa7',
        question: 'Complete with "many" or "much": How ______ eggs do you need for the omelette?',
        answers: ['many'],
        explanation: '"eggs" là danh từ đếm được số nhiều nên dùng "many".'
      }
    ],
    essay: [
      {
        id: 'ees3',
        question: 'Write a short paragraph (60–80 words) suggesting 3 simple ways your family can save energy at home.',
        points: 1.5,
        rubric: '• Nội dung (0.75đ): Nêu được ít nhất 3 cách tiết kiệm năng lượng (tắt đèn/quạt khi ra khỏi phòng, dùng bóng LED, tận dụng ánh sáng tự nhiên, đi xe đạp/đi bộ quãng ngắn).\n• Ngữ pháp & Từ vựng (0.5đ): Dùng chính xác should/shouldn\'t, động từ mệnh lệnh và từ vựng Unit 10.\n• Trình bày (0.25đ): Mạch lạc, đúng độ dài yêu cầu.'
      }
    ]
  });

  // -------------------- KHTN 7 EXTRA --------------------
  extend('science', {
    quiz: [
      {
        id: 'sq14', lessonId: 'sci-chem1', level: 'Nhận biết',
        question: 'Trong bảng tuần hoàn các nguyên tố hóa học, số thứ tự chu kì bằng:',
        options: ['Số neutron trong hạt nhân', 'Số lớp electron của nguyên tử', 'Khối lượng nguyên tử', 'Hóa trị cao nhất'],
        answer: 1,
        explanation: 'Số thứ tự chu kì đúng bằng số lớp electron trong vỏ nguyên tử.'
      },
      {
        id: 'sq15', lessonId: 'sci-chem1', level: 'Thông hiểu',
        question: 'Liên kết trong phân tử muối ăn (NaCl) là loại liên kết nào?',
        options: ['Liên kết cộng hóa trị', 'Liên kết ion', 'Liên kết kim loại', 'Không có liên kết'],
        answer: 1,
        explanation: 'NaCl tạo bởi kim loại điển hình (Na nhường 1e) và phi kim điển hình (Cl nhận 1e) → liên kết ion.'
      },
      {
        id: 'sq16', lessonId: 'sci-phys1', level: 'Thông hiểu',
        question: 'Đổi tốc độ 72 km/h sang đơn vị m/s ta được:',
        options: ['15 m/s', '20 m/s', '25 m/s', '36 m/s'],
        answer: 1,
        explanation: '72 : 3,6 = 20 m/s.'
      },
      {
        id: 'sq17', lessonId: 'sci-phys1', level: 'Nhận biết',
        question: 'Đơn vị đo độ to của âm thanh là:',
        options: ['Hertz (Hz)', 'Đê-xi-ben (dB)', 'Mét trên giây (m/s)', 'Niu-tơn (N)'],
        answer: 1,
        explanation: 'Độ to của âm được đo bằng đơn vị đê-xi-ben (dB), còn tần số đo bằng Hz.'
      },
      {
        id: 'sq18', lessonId: 'sci-phys2', level: 'Nhận biết',
        question: 'Khi đặt hai cực Bắc (N) của hai thanh nam châm lại gần nhau thì chúng sẽ:',
        options: ['Hút nhau', 'Đẩy nhau', 'Không tương tác', 'Mất từ tính'],
        answer: 1,
        explanation: 'Hai cực cùng tên của nam châm luôn đẩy nhau; khác tên thì hút nhau.'
      },
      {
        id: 'sq19', lessonId: 'sci-bio1', level: 'Nhận biết',
        question: 'Cơ quan thực hiện trao đổi khí chủ yếu ở cá là:',
        options: ['Phổi', 'Da', 'Mang', 'Hệ thống ống khí'],
        answer: 2,
        explanation: 'Cá sống dưới nước trao đổi khí O₂ hòa tan và CO₂ chủ yếu qua mang.'
      },
      {
        id: 'sq20', lessonId: 'sci-bio2', level: 'Thông hiểu',
        question: 'Phương pháp giâm cành hoa hồng là hình thức sinh sản nào?',
        options: ['Sinh sản hữu tính', 'Sinh sản vô tính', 'Thụ phấn chéo', 'Biến thái hoàn toàn'],
        answer: 1,
        explanation: 'Giâm cành tạo cây con từ cơ quan sinh dưỡng của 1 cây mẹ mà không qua thụ tinh → sinh sản vô tính.'
      }
    ],
    trueFalse: [
      {
        id: 'stf4',
        stem: 'Xét đồ thị quãng đường – thời gian của một người đi xe đạp: trong 1 giờ đầu đi được 15 km, sau đó dừng nghỉ 0,5 giờ, rồi đi tiếp 15 km trong 1 giờ tiếp theo. Đánh giá Đúng/Sai:',
        statements: [
          { text: 'Tốc độ của người đi xe đạp trong giờ đầu tiên là 15 km/h.', isTrue: true, explain: 'v = 15 / 1 = 15 km/h.' },
          { text: 'Trong 0,5 giờ dừng nghỉ, đường biểu diễn trên đồ thị là một đoạn thẳng nằm ngang.', isTrue: true, explain: 'Quãng đường không đổi khi thời gian tăng → đoạn nằm ngang.' },
          { text: 'Tổng quãng đường người đó đã đi được là 45 km.', isTrue: false, explain: 'Tổng quãng đường = 15 + 0 + 15 = 30 km.' },
          { text: 'Tổng thời gian kể cả lúc nghỉ là 2,5 giờ.', isTrue: true, explain: '1 + 0,5 + 1 = 2,5 giờ.' }
        ]
      }
    ],
    shortAnswer: [
      {
        id: 'ssa5',
        question: 'Tính khối lượng phân tử muối ăn NaCl theo amu (Biết Na = 23, Cl = 35,5). Chỉ điền số:',
        answers: ['58.5', '58,5'],
        explanation: '23 + 35,5 = 58,5 amu.'
      },
      {
        id: 'ssa6',
        question: 'Đổi tốc độ 36 km/h sang đơn vị m/s. (Chỉ điền số)',
        answers: ['10', '10 m/s'],
        explanation: '36 : 3,6 = 10 m/s.'
      },
      {
        id: 'ssa7',
        question: 'Chiếu một tia sáng tới gương phẳng với góc tới i = 25°. Góc hợp bởi tia tới và tia phản xạ bằng bao nhiêu độ? (Chỉ điền số)',
        answers: ['50', '50°'],
        explanation: 'Góc phản xạ i\' = i = 25° ⇒ góc giữa tia tới và tia phản xạ = 25° + 25° = 50°.'
      }
    ],
    essay: [
      {
        id: 'ses3',
        question: 'Lập công thức hóa học của hợp chất tạo bởi Iron (Fe, hóa trị III) và Oxygen (O, hóa trị II), sau đó tính khối lượng phân tử của hợp chất này (biết Fe = 56, O = 16).',
        points: 1.5,
        rubric: '• Đặt công thức FeₓOᵧ. Áp dụng quy tắc hóa trị: x · III = y · II ⇒ x/y = 2/3 ⇒ CTHH: Fe₂O₃ (0.75đ).\n• Khối lượng phân tử Fe₂O₃ = 2 × 56 + 3 × 16 = 112 + 48 = 160 amu (0.75đ).'
      }
    ]
  });

  // -------------------- NGỮ VĂN 7 EXTRA --------------------
  extend('literature', {
    quiz: [
      {
        id: 'lq13', lessonId: 'lit-b12', level: 'Nhận biết',
        question: 'Bài thơ "Gặp lá cơm nếp" của nhà thơ Thanh Thảo được viết theo thể thơ nào?',
        options: ['Thơ bốn chữ', 'Thơ năm chữ', 'Thơ lục bát', 'Thơ bảy chữ'],
        answer: 1,
        explanation: '"Gặp lá cơm nếp" là bài thơ năm chữ giàu cảm xúc về mẹ và quê hương.'
      },
      {
        id: 'lq14', lessonId: 'lit-b34', level: 'Nhận biết',
        question: 'Tác phẩm "Vừa nhắm mắt vừa mở cửa sổ" trong Ngữ văn 7 KNTT là của tác giả nào?',
        options: ['Nguyễn Nhật Ánh', 'Nguyễn Ngọc Thuần', 'Nguyễn Quang Thiều', 'Vũ Bằng'],
        answer: 1,
        explanation: 'Nhà văn Nguyễn Ngọc Thuần là tác giả của "Vừa nhắm mắt vừa mở cửa sổ".'
      },
      {
        id: 'lq15', lessonId: 'lit-b34', level: 'Thông hiểu',
        question: 'Trong câu "Hãy giữ gìn vệ sinh trường lớp thật sạch đẹp!", từ "Hãy" là:',
        options: ['Số từ', 'Phó từ bổ sung ý nghĩa cầu khiến', 'Đại từ', 'Tính từ'],
        answer: 1,
        explanation: '"Hãy" đứng trước động từ "giữ gìn" bổ sung ý nghĩa cầu khiến.'
      },
      {
        id: 'lq16', lessonId: 'lit-b67', level: 'Thông hiểu',
        question: 'Câu tục ngữ "Một cây làm chẳng nên non / Ba cây chụm lại nên hòn núi cao" ca ngợi phẩm chất nào?',
        options: ['Lòng trung thực', 'Tinh thần đoàn kết', 'Tính tiết kiệm', 'Lòng dũng cảm'],
        answer: 1,
        explanation: 'Đề cao sức mạnh của tinh thần đoàn kết, hợp sức chung lòng.'
      },
      {
        id: 'lq17', lessonId: 'lit-b12', level: 'Thông hiểu',
        question: 'Tác dụng chính của việc mở rộng thành phần chính hoặc trạng ngữ trong câu bằng cụm từ là:',
        options: ['Làm câu dài nhưng khó hiểu hơn', 'Giúp câu văn cụ thể, rõ nghĩa và sinh động hơn', 'Thay đổi loại câu trần thuật thành câu hỏi', 'Bỏ bớt chủ ngữ của câu'],
        answer: 1,
        explanation: 'Mở rộng thành phần câu bằng cụm danh từ/động từ/tính từ giúp miêu tả cụ thể, giàu sắc thái hơn.'
      },
      {
        id: 'lq18', lessonId: 'lit-b34', level: 'Nhận biết',
        question: 'Tác phẩm "Người thầy đầu tiên" (Ngữ văn 7 KNTT) là sáng tác của nhà văn nước ngoài nào?',
        options: ['Giuyn Véc-nơ', 'Trin-ghi-dơ Ai-ma-tốp', 'An-đéc-xen', 'Ê-dốp'],
        answer: 1,
        explanation: 'Nhà văn Cư-rơ-gư-xtan Ai-ma-tốp viết tác phẩm nổi tiếng "Người thầy đầu tiên".'
      }
    ],
    trueFalse: [
      {
        id: 'ltf3',
        stem: 'Đọc câu văn: "Mùa xuân đã nhẹ nhàng gõ cửa từng mái nhà, đánh thức những mầm xanh đang say ngủ dưới làn sương sớm." Xét các nhận định sau:',
        statements: [
          { text: 'Câu văn sử dụng biện pháp tu từ nhân hóa ("gõ cửa", "đánh thức", "say ngủ").', isTrue: true, explain: 'Dùng hành động của con người để tả mùa xuân và mầm xanh.' },
          { text: 'Từ "đã" và "đang" trong câu đều là phó từ chỉ thời gian.', isTrue: true, explain: '"đã" chỉ quá khứ, "đang" chỉ tiếp diễn hiện tại.' },
          { text: 'Câu văn có sử dụng dấu chấm lửng.', isTrue: false, explain: 'Câu văn chỉ dùng dấu phẩy và kết thúc bằng dấu chấm.' },
          { text: 'Cách miêu tả giúp cảnh mùa xuân trở nên sinh động, gần gũi và tràn đầy sức sống.', isTrue: true, explain: 'Đây là tác dụng nghệ thuật nổi bật của biện pháp nhân hóa.' }
        ]
      }
    ],
    shortAnswer: [
      {
        id: 'lsa5',
        question: 'Điền từ còn thiếu vào câu tục ngữ: "Đi một ngày đàng, học một sàng ______."',
        answers: ['khôn'],
        explanation: 'Tục ngữ: "Đi một ngày đàng, học một sàng khôn".'
      },
      {
        id: 'lsa6',
        question: 'Biện pháp tu từ phóng đại mức độ, quy mô của sự vật, hiện tượng nhằm nhấn mạnh gây ấn tượng gọi là gì? (Ghi 2 chữ)',
        answers: ['nói quá', 'noi qua'],
        explanation: 'Biện pháp nói quá (còn gọi là khoa trương, phóng đại).'
      }
    ],
    essay: [
      {
        id: 'les3',
        question: 'Viết một đoạn văn (khoảng 7–10 câu) ghi lại cảm xúc của em về một kỉ niệm đẹp bên gia đình hoặc thầy cô.',
        points: 1.5,
        rubric: '• Hình thức (0.25đ): Đúng 1 đoạn văn lùi đầu dòng, đủ số câu, diễn đạt trong sáng.\n• Nội dung (1.0đ): Kể gọn kỉ niệm đáng nhớ, bộc lộ rõ cảm xúc trân trọng, biết ơn, yêu thương.\n• Nghệ thuật (0.25đ): Có sử dụng ít nhất 1 biện pháp tu từ (so sánh/nhân hóa/điệp ngữ) hoặc phó từ phù hợp.'
      }
    ]
  });

  // -------------------- LỊCH SỬ & ĐỊA LÝ 7 EXTRA --------------------
  extend('histgeo', {
    quiz: [
      {
        id: 'hq13', lessonId: 'hg-hist1', level: 'Nhận biết',
        question: 'Hai giai cấp cơ bản trong xã hội phong kiến Tây Âu thời trung đại là:',
        options: ['Chủ nô và nô lệ', 'Lãnh chúa phong kiến và nông nô', 'Tư sản và vô sản', 'Địa chủ và thợ thủ công'],
        answer: 1,
        explanation: 'Xã hội phong kiến Tây Âu gồm hai giai cấp cơ bản là lãnh chúa phong kiến và nông nô.'
      },
      {
        id: 'hq14', lessonId: 'hg-hist2', level: 'Nhận biết',
        question: 'Năm 1054, dưới thời vua Lý Thánh Tông, nước ta được đặt quốc hiệu là:',
        options: ['Đại Cồ Việt', 'Đại Việt', 'Đại Ngu', 'Vạn Xuân'],
        answer: 1,
        explanation: 'Năm 1054, vua Lý Thánh Tông đổi quốc hiệu từ Đại Cồ Việt sang Đại Việt.'
      },
      {
        id: 'hq15', lessonId: 'hg-hist2', level: 'Nhận biết',
        question: 'Tác phẩm "Bình Ngô đại cáo" tuyên bố chiến thắng hoàn toàn quân Minh (1428) do ai soạn thảo?',
        options: ['Lý Thường Kiệt', 'Trần Quốc Tuấn', 'Nguyễn Trãi', 'Lê Thánh Tông'],
        answer: 2,
        explanation: 'Nguyễn Trãi thay lời Lê Lợi viết "Bình Ngô đại cáo" — bản tuyên ngôn độc lập bất hủ.'
      },
      {
        id: 'hq16', lessonId: 'hg-geo1', level: 'Nhận biết',
        question: 'Đỉnh núi cao nhất thế giới nằm trên dãy Hi-ma-lay-a ở châu Á có tên là:',
        options: ['Đỉnh Phú Sĩ', 'Đỉnh Everest (Ê-vơ-rét)', 'Đỉnh Mông Blăng', 'Đỉnh Ki-li-man-gia-rô'],
        answer: 1,
        explanation: 'Đỉnh Everest cao 8848,86 m thuộc dãy Hi-ma-lay-a là đỉnh núi cao nhất thế giới.'
      },
      {
        id: 'hq17', lessonId: 'hg-geo2', level: 'Nhận biết',
        question: 'Con sông dài nhất châu Phi (và thuộc hàng dài nhất thế giới) đổ ra Địa Trung Hải là:',
        options: ['Sông Công-gô', 'Sông Nin', 'Sông A-ma-dôn', 'Sông Mê Công'],
        answer: 1,
        explanation: 'Sông Nin dài khoảng 6650 km chảy qua Bắc Phi đổ ra Địa Trung Hải.'
      },
      {
        id: 'hq18', lessonId: 'hg-geo2', level: 'Nhận biết',
        question: 'Dãy núi trẻ cao và đồ sộ chạy dọc phía tây khu vực Nam Mỹ là:',
        options: ['Dãy An-pơ', 'Dãy U-ran', 'Dãy An-đét', 'Dãy Hi-ma-lay-a'],
        answer: 2,
        explanation: 'Dãy An-đét chạy dọc suốt phía tây lục địa Nam Mỹ.'
      }
    ],
    trueFalse: [
      {
        id: 'htf3',
        stem: 'Xét đặc điểm của các cuộc phát kiến địa lí thế kỉ XV – XVI và châu Á. Đánh giá Đúng/Sai:',
        statements: [
          { text: 'Cuộc hành trình của Ma-gien-lăng (1519–1522) đã chứng minh thực tế Trái Đất hình cầu.', isTrue: true, explain: 'Đoàn tàu đi về hướng Tây và quay trở về điểm xuất phát từ hướng Đông.' },
          { text: 'Châu Á nằm hoàn toàn ở bán cầu Tây.', isTrue: false, explain: 'Châu Á chủ yếu nằm ở bán cầu Đông và bán cầu Bắc.' },
          { text: 'Dãy núi U-ran là ranh giới tự nhiên ngăn cách châu Âu và châu Á.', isTrue: true, explain: 'Đúng ranh giới tự nhiên chuẩn.' },
          { text: 'Việt Nam nằm ở khu vực Đông Nam Á và có khí hậu nhiệt đới gió mùa.', isTrue: true, explain: 'Chính xác về vị trí và khí hậu.' }
        ]
      }
    ],
    shortAnswer: [
      {
        id: 'hsa5',
        question: 'Quốc hiệu nước ta được vua Lý Thánh Tông đặt vào năm 1054 là gì? (Ghi 2 chữ)',
        answers: ['đại việt', 'dai viet'],
        explanation: 'Năm 1054, vua Lý Thánh Tông đổi quốc hiệu thành Đại Việt.'
      },
      {
        id: 'hsa6',
        question: 'Tên viết tắt tiếng Anh gồm 2 chữ cái của Liên minh châu Âu là gì?',
        answers: ['eu'],
        explanation: 'EU (European Union) là tên viết tắt của Liên minh châu Âu.'
      }
    ],
    essay: [
      {
        id: 'hes3',
        question: 'Trình bày ý nghĩa lịch sử của việc vua Lý Thái Tổ dời đô từ Hoa Lư về Thăng Long năm 1010.',
        points: 1.5,
        rubric: '• Khẳng định tầm nhìn sáng suốt của Lý Thái Tổ khi chọn vùng đất trung tâm đồng bằng rộng lớn, giao thông thuận lợi, đất đai màu mỡ (0.75đ).\n• Mở ra thời kì phát triển thịnh vượng lâu dài về kinh tế, văn hóa, giáo dục của đất nước Đại Việt; khẳng định ý chí độc lập tự chủ của dân tộc (0.75đ).'
      }
    ]
  });
})();
