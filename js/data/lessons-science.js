/* ============================================================
   KHOA HỌC TỰ NHIÊN 7 (HÓA - LÝ - SINH) — KẾT NỐI TRI THỨC
   ============================================================ */
window.Study7 = window.Study7 || {};
window.Study7.Data = window.Study7.Data || {};
window.Study7.Data.SUBJECT_CONTENT = window.Study7.Data.SUBJECT_CONTENT || {};

window.Study7.Data.SUBJECT_CONTENT.science = {
  lessons: [
    {
      id: 'sci-chem1',
      chapter: 'Phần Hóa học · Chương I & II',
      title: 'Nguyên tử, Bảng tuần hoàn & Công thức hóa học',
      summary: 'Cấu tạo nguyên tử (p, n, e), tên nguyên tố theo chuẩn IUPAC mới, phân tử, liên kết hóa học và quy tắc hóa trị.',
      keyPoints: [
        'Nguyên tử trung hòa về điện gồm: Hạt nhân (proton mang điện +, neutron không mang điện) và Vỏ (electron mang điện −). Luôn có: Số p = Số e.',
        'Trong bảng tuần hoàn: Số hiệu nguyên tử = Số proton = Số electron; Số thứ tự chu kì = Số lớp electron; Số thứ tự nhóm A = Số electron lớp ngoài cùng.',
        'Liên kết ion hình thành giữa kim loại và phi kim (nhường/nhận electron, vd NaCl); Liên kết cộng hóa trị hình thành bằng dùng chung electron (vd H₂O, CO₂).',
        'Quy tắc hóa trị: Trong công thức AₓBᵧ (với hóa trị a, b), tích chỉ số và hóa trị nguyên tố này bằng tích chỉ số và hóa trị nguyên tố kia: x · a = y · b.'
      ],
      formulas: [
        { label: 'Quy tắc hóa trị', expr: 'x · a = y · b   (Aₓᵃ Bᵧᵇ)', note: 'Ví dụ: Al(III) và O(II) → 2·III = 3·II → Al₂O₃' },
        { label: 'Phần trăm khối lượng nguyên tố A', expr: '%m(A) = (x · KLNT(A) / KLPT hợp chất) × 100%', note: 'Tổng % các nguyên tố trong 1 phân tử luôn bằng 100%' },
        { label: 'Khối lượng nguyên tử hay dùng (amu)', expr: 'H=1 · C=12 · N=14 · O=16 · Na=23 · Al=27 · S=32 · Ca=40 · Fe=56', note: 'Nhớ nhanh để tính khối lượng phân tử siêu tốc!' }
      ],
      vocabTable: [
        { term: 'Hydrogen (H) · 1 amu', meaning: 'Hóa trị I', note: 'Phi kim · Chu kì 1' },
        { term: 'Oxygen (O) · 16 amu', meaning: 'Hóa trị II', note: 'Phi kim · Rất hay dùng làm chuẩn' },
        { term: 'Sodium (Na) · 23 amu', meaning: 'Hóa trị I', note: 'Kim loại (tên cũ: Natri)' },
        { term: 'Aluminium (Al) · 27 amu', meaning: 'Hóa trị III', note: 'Kim loại (Nhôm)' },
        { term: 'Iron (Fe) · 56 amu', meaning: 'Hóa trị II, III', note: 'Kim loại (Sắt)' },
        { term: 'Copper (Cu) · 64 amu', meaning: 'Hóa trị I, II', note: 'Kim loại (Đồng)' }
      ],
      example: {
        prompt: 'Tính khối lượng phân tử của Carbon dioxide (CO₂) và phần trăm khối lượng của nguyên tố Carbon trong CO₂.',
        solution: '• KLPT(CO₂) = 12 + 2 × 16 = 44 (amu).\n• %m(C) = (12 / 44) × 100% ≈ 27,27%.\n• %m(O) = 100% − 27,27% = 72,73%.'
      },
      tip: 'Cách lập nhanh CTHH theo hóa trị: "Bắt chéo hóa trị rồi rút gọn tối giản"! Ví dụ S(VI) và O(II) → bắt chéo S₂O₆ → rút gọn thành SO₃!'
    },
    {
      id: 'sci-phys1',
      chapter: 'Phần Vật lý · Chương III & IV',
      title: 'Tốc độ & Âm thanh (Sóng âm, Độ cao, Độ to)',
      summary: 'Công thức tính tốc độ, đổi đơn vị km/h ↔ m/s, đọc đồ thị quãng đường – thời gian và các đặc trưng của sóng âm.',
      keyPoints: [
        'Tốc độ cho biết mức độ nhanh hay chậm của chuyển động, xác định bằng quãng đường đi được trong một đơn vị thời gian.',
        'Đồ thị quãng đường – thời gian của chuyển động đều là một đường thẳng nằm nghiêng đi qua gốc tọa độ; đoạn nằm ngang chứng tỏ vật ĐANG DỪNG YÊN.',
        'Âm thanh truyền được trong chất rắn, lỏng, khí (v_rắn > v_lỏng > v_khí) và KHÔNG truyền được trong chân không.',
        'Tần số (đơn vị Hz) quyết định ĐỘ CAO (tần số lớn → âm cao/bổng). Biên độ dao động quyết định ĐỘ TO (đơn vị dB).'
      ],
      formulas: [
        { label: 'Công thức tốc độ', expr: 'v = s / t   ⇒   s = v · t   ;   t = s / v', note: 'v: tốc độ, s: quãng đường, t: thời gian' },
        { label: 'Đổi đơn vị tốc độ', expr: '1 m/s = 3,6 km/h   |   km/h ÷ 3,6 = m/s', note: 'Ví dụ: 36 km/h = 10 m/s ; 54 km/h = 15 m/s' },
        { label: 'Tần số dao động', expr: 'f = Số dao động / Thời gian (giây)  [Hz]', note: 'Tai người nghe được âm từ 20 Hz đến 20 000 Hz' }
      ],
      example: {
        prompt: 'Một bạn học sinh đạp xe đi quãng đường 4,5 km hết 15 phút. Tính tốc độ của bạn theo đơn vị km/h và m/s.',
        solution: 'Đổi t = 15 phút = 0,25 giờ.\n• Tốc độ theo km/h: v = 4,5 / 0,25 = 18 (km/h).\n• Đổi sang m/s: v = 18 / 3,6 = 5 (m/s).'
      },
      tip: 'Mẹo không bao giờ nhầm Độ cao vs Độ to: "Tần số → Cao/Thấp (tầng nhà cao thấp)" — "Biên độ → To/Nhỏ (biển lớn sóng to)"!'
    },
    {
      id: 'sci-phys2',
      chapter: 'Phần Vật lý · Chương V & VI',
      title: 'Ánh sáng, Gương phẳng & Từ trường',
      summary: 'Định luật phản xạ ánh sáng, tính chất ảnh qua gương phẳng, nam châm vĩnh cửu, từ trường Trái Đất và nam châm điện.',
      keyPoints: [
        'Định luật phản xạ ánh sáng: Tia phản xạ nằm trong mặt phẳng tới; Góc phản xạ bằng góc tới (i\' = i).',
        'Ảnh của một vật tạo bởi gương phẳng là ẢNH ẢO (không hứng được trên màn chắn), lớn BẰNG VẬT và ĐỐI XỨNG với vật qua gương.',
        'Nam châm có 2 cực: Bắc (N - đỏ) và Nam (S - xanh). Các cực cùng tên ĐẨY nhau, khác tên HÚT nhau.',
        'Nam châm điện gồm ống dây dẫn quấn quanh lõi sắt non có dòng điện chạy qua. Tăng dòng điện hoặc số vòng dây sẽ làm nam châm điện mạnh hơn.'
      ],
      formulas: [
        { label: 'Định luật phản xạ ánh sáng', expr: 'Góc phản xạ i\' = Góc tới i', note: 'Góc tới là góc hợp bởi tia tới và ĐƯỜNG PHÁP TUYẾN (vuông góc gương)!' },
        { label: 'Khoảng cách ảnh tới gương phẳng', expr: 'd(ảnh → gương) = d(vật → gương)', note: 'Khoảng cách từ vật đến ảnh = 2 × khoảng cách từ vật đến gương' }
      ],
      example: {
        prompt: 'Chiếu một tia sáng hợp với mặt gương phẳng một góc 30°. Tính góc tới và góc hợp bởi tia tới với tia phản xạ.',
        solution: '• Pháp tuyến vuông góc mặt gương (90°) nên góc tới i = 90° − 30° = 60°.\n• Theo định luật phản xạ ánh sáng: i\' = i = 60°.\n• Góc giữa tia tới và tia phản xạ = i + i\' = 60° + 60° = 120°.'
      },
      tip: 'Cẩn thận cái bẫy kinh điển lớp 7: Đề cho góc hợp bởi tia tới và MẶT GƯƠNG (30°) thì KHÔNG PHẢI góc tới nhé — phải lấy 90° trừ đi trước!'
    },
    {
      id: 'sci-bio1',
      chapter: 'Phần Sinh học · Chương VII',
      title: 'Trao đổi chất, Quang hợp & Hô hấp tế bào',
      summary: 'Cơ chế quang hợp ở thực vật, hô hấp tế bào, trao đổi khí qua khí khổng và vận chuyển nước – chất dinh dưỡng.',
      keyPoints: [
        'Quang hợp diễn ra ở lục lạp (chứa chất diệp lục) trong tế bào lá cây nhờ năng lượng ánh sáng mặt trời để tổng hợp chất hữu cơ (glucose) và giải phóng khí oxygen.',
        'Hô hấp tế bào diễn ra ở ti thể của mọi tế bào sống: phân giải chất hữu cơ (glucose) với oxygen tạo năng lượng (ATP), giải phóng CO₂ và nước.',
        'Ở thực vật: Mạch gỗ vận chuyển nước và muối khoáng từ rễ lên lá; Mạch rây vận chuyển chất hữu cơ từ lá đến các cơ quan khác.',
        'Khí khổng (chủ yếu ở mặt dưới lá) thực hiện trao đổi khí (CO₂, O₂) và thoát hơi nước.'
      ],
      formulas: [
        { label: 'Phương trình chữ của Quang hợp', expr: 'Nước + Carbon dioxide —(Ánh sáng / Diệp lục)→ Glucose + Oxygen', note: 'Tích lũy năng lượng ánh sáng thành hóa năng' },
        { label: 'Phương trình chữ của Hô hấp tế bào', expr: 'Glucose + Oxygen → Carbon dioxide + Nước + Năng lượng (ATP)', note: 'Diễn ra cả ngày lẫn đêm ở ti thể!' }
      ],
      example: {
        prompt: 'Vì sao ban đêm không nên để quá nhiều chậu cây xanh trong phòng ngủ đóng kín cửa?',
        solution: 'Ban đêm không có ánh sáng nên cây ngừng quang hợp (không tạo O₂) nhưng vẫn tiếp tục HÔ HẤP TẾ BÀO, lấy khí O₂ và thải ra khí CO₂, dễ làm thiếu dưỡng khí trong phòng kín.'
      },
      tip: 'Nhớ cặp đôi vận chuyển trong cây: "Mạch GỖ chở nước (Gỗ - Gánh nước lên), Mạch RÂY chở đường/chất hữu cơ (Rây - Rót xuống nuôi cây)"!'
    },
    {
      id: 'sci-bio2',
      chapter: 'Phần Sinh học · Chương VIII, IX & X',
      title: 'Cảm ứng, Sinh trưởng – Phát triển & Sinh sản ở sinh vật',
      summary: 'Các hình thức cảm ứng ở thực vật (hướng sáng, hướng nước, hướng trọng lực), tập tính động vật và sinh sản vô tính / hữu tính.',
      keyPoints: [
        'Cảm ứng là khả năng tiếp nhận và phản ứng lại với các kích thích từ môi trường (ví dụ: cây hướng sáng, cây trinh nữ khép lá, rễ hướng nước và hướng trọng lực dương).',
        'Tập tính bẩm sinh (sinh ra đã có, vd nhện giăng tơ) vs Tập tính học được (hình thành qua học tập, vd chó làm xiếc, dừng xe khi đèn đỏ).',
        'Sinh sản vô tính (không có sự kết hợp giao tử đực – cái, con giống hệt mẹ: giâm cành, chiết cành, ghép cành, phân đôi ở trùng roi) vs Sinh sản hữu tính (thụ tinh tạo hợp tử, con mang đặc điểm cả bố và mẹ).'
      ],
      formulas: [
        { label: 'Vòng đời & Sinh trưởng – Phát triển', expr: 'Sinh trưởng (tăng kích thước, khối lượng) + Phát triển (biến đổi hình thái, chức năng)', note: 'Ở thực vật có mô phân sinh đỉnh & mô phân sinh bên' },
        { label: 'Thụ phấn & Thụ tinh ở thực vật có hoa', expr: 'Giao tử đực (hạt phấn) + Giao tử cái (noãn) → Hợp tử → Phôi → Hạt', note: 'Bầu nhụy phát triển thành Quả, noãn phát triển thành Hạt' }
      ],
      example: {
        prompt: 'Phân biệt nhanh sinh sản vô tính và sinh sản hữu tính qua 2 ví dụ quen thuộc.',
        solution: '• Vô tính: Giâm cành hoa hồng, củ khoai tây mọc mầm (chỉ cần 1 cơ thể mẹ, cây con giữ nguyên đặc tính mẹ).\n• Hữu tính: Cây lúa, gà, mèo (có thụ tinh giữa giao tử đực và cái, thế hệ con đa dạng di truyền hơn).'
      },
      tip: 'Mẹo phân biệt tập tính: Cứ cái gì con vật KHÔNG CẦN AI DẠY cũng tự biết làm ngay từ bé là Bẩm sinh; phải tập luyện/rút kinh nghiệm mới biết là Học được!'
    }
  ],

  quiz: [
    {
      id: 'sq1', lessonId: 'sci-chem1', level: 'Nhận biết',
      question: 'Hạt mang điện tích dương nằm trong hạt nhân nguyên tử là:',
      options: ['Electron', 'Proton', 'Neutron', 'Phân tử'],
      answer: 1,
      explanation: 'Hạt nhân gồm proton (mang điện tích dương +) và neutron (không mang điện); vỏ gồm electron (mang điện âm −).'
    },
    {
      id: 'sq2', lessonId: 'sci-chem1', level: 'Thông hiểu',
      question: 'Khối lượng phân tử của nước (H₂O) là bao nhiêu amu? (Biết H = 1, O = 16)',
      options: ['17 amu', '18 amu', '33 amu', '34 amu'],
      answer: 1,
      explanation: 'KLPT(H₂O) = 2 × 1 + 16 = 18 amu.'
    },
    {
      id: 'sq3', lessonId: 'sci-chem1', level: 'Vận dụng',
      question: 'Công thức hóa học đúng của hợp chất tạo bởi Aluminium (Al, hóa trị III) và Oxygen (O, hóa trị II) là:',
      options: ['AlO', 'Al₃O₂', 'Al₂O₃', 'AlO₃'],
      answer: 2,
      explanation: 'Theo quy tắc hóa trị x·III = y·II ⇒ x/y = 2/3 ⇒ Al₂O₃.'
    },
    {
      id: 'sq4', lessonId: 'sci-chem1', level: 'Nhận biết',
      question: 'Kí hiệu hóa học của nguyên tố Sodium (Natri) là:',
      options: ['S', 'So', 'Na', 'N'],
      answer: 2,
      explanation: 'Sodium có kí hiệu hóa học là Na (từ tiếng Latinh Natrium).'
    },
    {
      id: 'sq5', lessonId: 'sci-phys1', level: 'Thông hiểu',
      question: 'Tốc độ 54 km/h tương ứng với bao nhiêu m/s?',
      options: ['10 m/s', '15 m/s', '20 m/s', '194,4 m/s'],
      answer: 1,
      explanation: 'Đổi km/h sang m/s ta chia cho 3,6: 54 : 3,6 = 15 m/s.'
    },
    {
      id: 'sq6', lessonId: 'sci-phys1', level: 'Nhận biết',
      question: 'Sóng âm KHÔNG thể truyền được qua môi trường nào sau đây?',
      options: ['Chất rắn (thanh thép)', 'Chất lỏng (nước biển)', 'Chất khí (không khí)', 'Chân không'],
      answer: 3,
      explanation: 'Sóng âm cần có các hạt vật chất dao động để lan truyền nên không thể truyền qua môi trường chân không.'
    },
    {
      id: 'sq7', lessonId: 'sci-phys1', level: 'Thông hiểu',
      question: 'Một vật thực hiện được 600 dao động trong 2 giây. Tần số dao động của vật là:',
      options: ['1200 Hz', '600 Hz', '300 Hz', '150 Hz'],
      answer: 2,
      explanation: 'Tần số f = số dao động / thời gian (s) = 600 / 2 = 300 Hz.'
    },
    {
      id: 'sq8', lessonId: 'sci-phys2', level: 'Thông hiểu',
      question: 'Chiếu một tia sáng tới gương phẳng với góc tới i = 35°. Góc phản xạ i\' bằng:',
      options: ['35°', '55°', '70°', '90°'],
      answer: 0,
      explanation: 'Theo định luật phản xạ ánh sáng, góc phản xạ luôn bằng góc tới: i\' = i = 35°.'
    },
    {
      id: 'sq9', lessonId: 'sci-phys2', level: 'Nhận biết',
      question: 'Tính chất nào sau đây ĐÚNG về ảnh của một vật tạo bởi gương phẳng?',
      options: ['Ảnh thật, lớn hơn vật', 'Ảnh ảo, nhỏ hơn vật', 'Ảnh ảo, lớn bằng vật', 'Ảnh thật, bằng vật'],
      answer: 2,
      explanation: 'Ảnh tạo bởi gương phẳng là ảnh ảo, có kích thước bằng vật và đối xứng với vật qua mặt gương.'
    },
    {
      id: 'sq10', lessonId: 'sci-phys2', level: 'Nhận biết',
      question: 'Để tăng lực từ của một nam châm điện, ta có thể:',
      options: ['Giảm cường độ dòng điện', 'Rút bỏ lõi sắt non ra ngoài', 'Tăng số vòng dây quấn và tăng cường độ dòng điện', 'Ngắt nguồn điện'],
      answer: 2,
      explanation: 'Lực từ của nam châm điện tỉ lệ thuận với cường độ dòng điện và số vòng dây quấn.'
    },
    {
      id: 'sq11', lessonId: 'sci-bio1', level: 'Nhận biết',
      question: 'Bào quan thực hiện chức năng quang hợp ở tế bào thực vật là:',
      options: ['Ti thể', 'Lục lạp', 'Không bào', 'Nhân tế bào'],
      answer: 1,
      explanation: 'Lục lạp chứa sắc tố diệp lục hấp thụ năng lượng ánh sáng để thực hiện quang hợp.'
    },
    {
      id: 'sq12', lessonId: 'sci-bio1', level: 'Thông hiểu',
      question: 'Bộ phận nào trong thân cây làm nhiệm vụ vận chuyển nước và muối khoáng từ rễ lên lá?',
      options: ['Mạch rây', 'Mạch gỗ', 'Biểu bì', 'Khí khổng'],
      answer: 1,
      explanation: 'Mạch gỗ vận chuyển nước và muối khoáng từ rễ lên thân và lá; mạch rây vận chuyển chất hữu cơ từ lá xuống các cơ quan khác.'
    },
    {
      id: 'sq13', lessonId: 'sci-bio2', level: 'Thông hiểu',
      question: 'Hiện tượng ngọn cây trồng gần cửa sổ luôn vươn cong về phía có ánh sáng là biểu hiện của:',
      options: ['Tính hướng nước', 'Tính hướng sáng dương', 'Tính hướng trọng lực dương', 'Tập tính học được'],
      answer: 1,
      explanation: 'Thân và ngọn cây luôn sinh trưởng hướng về phía nguồn ánh sáng gọi là tính hướng sáng dương.'
    }
  ],

  bgdBank: {
    trueFalse: [
      {
        id: 'stf1',
        stem: 'Xét phân tử Calcium carbonate (CaCO₃ — thành phần chính của đá vôi, biết Ca = 40, C = 12, O = 16). Xác định tính Đúng/Sai của các phát biểu sau:',
        statements: [
          { text: 'Phân tử CaCO₃ gồm 3 nguyên tố hóa học là Calcium, Carbon và Oxygen.', isTrue: true, explain: 'Công thức chứa 3 kí hiệu nguyên tố: Ca, C, O.' },
          { text: 'Trong 1 phân tử CaCO₃ có tổng cộng 4 nguyên tử.', isTrue: false, explain: 'Có 1 nguyên tử Ca + 1 nguyên tử C + 3 nguyên tử O = 5 nguyên tử.' },
          { text: 'Khối lượng phân tử của CaCO₃ bằng 100 amu.', isTrue: true, explain: '40 + 12 + 3 × 16 = 100 amu.' },
          { text: 'Phần trăm khối lượng của nguyên tố Calcium trong CaCO₃ là 40%.', isTrue: true, explain: '(40 / 100) × 100% = 40%.' }
        ]
      },
      {
        id: 'stf2',
        stem: 'Một bạn học sinh đứng cách một gương phẳng 1,2 m. Xét các nhận định sau về ảnh của bạn đó qua gương phẳng:',
        statements: [
          { text: 'Ảnh của bạn đó trong gương là ảnh ảo, không hứng được trên màn chắn.', isTrue: true, explain: 'Ảnh tạo bởi gương phẳng luôn là ảnh ảo.' },
          { text: 'Khoảng cách từ ảnh đến gương phẳng bằng 1,2 m.', isTrue: true, explain: 'Ảnh và vật đối xứng nhau qua gương phẳng.' },
          { text: 'Khoảng cách từ bạn học sinh đến ảnh của mình là 1,2 m.', isTrue: false, explain: 'Khoảng cách từ vật đến ảnh bằng 2 × 1,2 = 2,4 m.' },
          { text: 'Nếu bạn bước lại gần gương thêm 0,4 m thì ảnh cũng tiến lại gần gương và kích thước ảnh lớn hơn vật.', isTrue: false, explain: 'Ảnh tiến lại gần gương đúng, NHƯNG kích thước ảnh luôn BẰNG kích thước vật (không lớn hơn).' }
        ]
      },
      {
        id: 'stf3',
        stem: 'Xét quá trình Quang hợp và Hô hấp tế bào ở thực vật. Đánh giá Đúng/Sai cho từng nhận định:',
        statements: [
          { text: 'Quang hợp sử dụng khí CO₂ và nước để tổng hợp glucose và giải phóng khí O₂.', isTrue: true, explain: 'Đúng với phương trình quang hợp.' },
          { text: 'Hô hấp tế bào chỉ diễn ra vào ban đêm khi không có ánh sáng.', isTrue: false, explain: 'Hô hấp tế bào diễn ra liên tục CẢ NGÀY LẪN ĐÊM để cung cấp năng lượng cho tế bào.' },
          { text: 'Khí khổng ở lá giúp cây trao đổi khí và thoát hơi nước.', isTrue: true, explain: 'Khí khổng đóng mở giúp trao đổi O₂, CO₂ và hơi nước.' },
          { text: 'Bào quan diễn ra quá trình hô hấp tế bào là ti thể.', isTrue: true, explain: 'Ti thể là "nhà máy năng lượng" thực hiện hô hấp tế bào.' }
        ]
      }
    ],
    shortAnswer: [
      {
        id: 'ssa1',
        question: 'Tính khối lượng phân tử của khí Carbon dioxide (CO₂) theo đơn vị amu (Biết C = 12, O = 16). Chỉ điền số:',
        answers: ['44', '44 amu'],
        explanation: 'KLPT(CO₂) = 12 + 2 × 16 = 44 amu.'
      },
      {
        id: 'ssa2',
        question: 'Một ô tô chạy quãng đường 90 km trong 1,5 giờ. Tốc độ của ô tô bằng bao nhiêu km/h? (Chỉ điền số)',
        answers: ['60', '60 km/h'],
        explanation: 'v = s / t = 90 / 1,5 = 60 km/h.'
      },
      {
        id: 'ssa3',
        question: 'Chiếu một tia sáng hợp với mặt gương phẳng một góc 40°. Góc phản xạ bằng bao nhiêu độ? (Chỉ điền số)',
        answers: ['50', '50°'],
        explanation: 'Góc tới i = 90° − 40° = 50° ⇒ góc phản xạ i\' = i = 50°.'
      },
      {
        id: 'ssa4',
        question: 'Một nguyên tử Oxygen có 8 proton trong hạt nhân. Hỏi lớp vỏ của nguyên tử Oxygen đó có bao nhiêu electron?',
        answers: ['8'],
        explanation: 'Vì nguyên tử trung hòa về điện nên số electron luôn bằng số proton = 8.'
      }
    ],
    essay: [
      {
        id: 'ses1',
        question: 'Một bạn học sinh đi bộ từ nhà đến trường với quãng đường dài 1,8 km hết 20 phút.\na) Tính tốc độ đi bộ của bạn theo đơn vị km/h và m/s.\nb) Nếu bạn đạp xe với tốc độ 10,8 km/h trên cùng quãng đường đó thì mất bao nhiêu phút?',
        points: 1.5,
        rubric: '• Câu a (1.0đ): Đổi t = 20 phút = 1/3 giờ (0.25đ). v = s/t = 1,8 : (1/3) = 5,4 km/h (0.5đ). Đổi m/s: 5,4 / 3,6 = 1,5 m/s (0.25đ).\n• Câu b (0.5đ): t₂ = s / v₂ = 1,8 / 10,8 = 1/6 giờ = 10 phút.'
      },
      {
        id: 'ses2',
        question: 'Hãy giải thích vì sao trong nông nghiệp, người ta thường phải xới đất tơi xốp quanh gốc cây trồng và tránh để ruộng vườn bị ngập úng lâu ngày?',
        points: 1.5,
        rubric: '• Nêu được vai trò hô hấp tế bào ở rễ cây: rễ cần khí oxygen (O₂) có trong khe hở đất để hô hấp tạo năng lượng hút nước và muối khoáng (0.75đ).\n• Giải thích: Xới đất tơi xốp giúp không khí (O₂) thấm xuống đất nhiều hơn; còn đất bị ngập úng lâu ngày làm nước đẩy hết không khí ra ngoài, rễ thiếu O₂ không hô hấp được dẫn đến thối rễ, chết cây (0.75đ).'
      }
    ]
  }
};
