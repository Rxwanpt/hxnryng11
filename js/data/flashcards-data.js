/* ============================================================
   MOCHI STUDY 7 — Curated Flashcards across 5 KNTT Subjects
   ============================================================ */
window.Study7 = window.Study7 || {};
window.Study7.Data = window.Study7.Data || {};

window.Study7.Data.FLASHCARDS = [
  // TOÁN 7
  { id: 'fc-m1', subject: 'math', front: 'xᵐ · xⁿ = ?', back: 'xᵐ⁺ⁿ', hint: 'Nhân hai lũy thừa cùng cơ số: giữ nguyên cơ số, cộng số mũ.' },
  { id: 'fc-m2', subject: 'math', front: '(xᵐ)ⁿ = ?', back: 'xᵐ·ⁿ', hint: 'Lũy thừa của lũy thừa: giữ nguyên cơ số, nhân hai số mũ.' },
  { id: 'fc-m3', subject: 'math', front: 'Căn bậc hai số học √a (với a ≥ 0)', back: 'Là số x ≥ 0 sao cho x² = a', hint: 'Luôn không âm! VD: √81 = 9 (không lấy −9).' },
  { id: 'fc-m4', subject: 'math', front: 'Tổng 3 góc trong một tam giác', back: 'Â + B̂ + Ĉ = 180°', hint: 'Tam giác vuông: tổng 2 góc nhọn = 90°.' },
  { id: 'fc-m5', subject: 'math', front: 'Tính chất dãy tỉ số bằng nhau', back: 'a/b = c/d = (a + c)/(b + d) = (a − c)/(b − d)', hint: 'Cực mạnh cho bài toán chia phần theo tỉ lệ!' },
  { id: 'fc-m6', subject: 'math', front: 'Đại lượng tỉ lệ nghịch y và x', back: 'x · y = a (hằng số a ≠ 0)  hay  y = a/x', hint: 'x tăng k lần thì y giảm k lần.' },
  { id: 'fc-m7', subject: 'math', front: 'Khi nào số a là nghiệm của đa thức P(x)?', back: 'Khi P(a) = 0', hint: 'Thay x = a vào P(x) tính ra 0 thì a là nghiệm!' },
  { id: 'fc-m8', subject: 'math', front: 'Bất đẳng thức tam giác ABC', back: '|AB − AC| < BC < AB + AC', hint: 'Tổng hai cạnh bất kì luôn lớn hơn cạnh còn lại.' },
  { id: 'fc-m9', subject: 'math', front: 'Thể tích & Sxq hình lăng trụ đứng', back: 'Sxq = Cđáy · h   |   V = Sđáy · h', hint: 'Áp dụng cho cả lăng trụ đứng tam giác & tứ giác.' },

  // TIẾNG ANH 7 (speakText enables browser pronunciation!)
  { id: 'fc-e1', subject: 'english', front: 'volunteer', speakText: 'volunteer', back: 'tình nguyện viên / làm tình nguyện', hint: '/ˌvɒlənˈtɪə/ · Unit 3: Community Service' },
  { id: 'fc-e2', subject: 'english', front: 'donate', speakText: 'donate', back: 'quyên góp, hiến tặng', hint: '/dəʊˈneɪt/ · donate books and clothes' },
  { id: 'fc-e3', subject: 'english', front: 'chapped lips', speakText: 'chapped lips', back: 'môi nứt nẻ', hint: '/tʃæpt lɪps/ · Unit 2: Healthy Living' },
  { id: 'fc-e4', subject: 'english', front: 'water puppetry', speakText: 'water puppetry', back: 'nghệ thuật múa rối nước', hint: 'Unit 4: Music and Arts' },
  { id: 'fc-e5', subject: 'english', front: 'ingredient', speakText: 'ingredient', back: 'nguyên liệu, thành phần món ăn', hint: '/ɪnˈɡriːdiənt/ · Unit 5: Food and Drink' },
  { id: 'fc-e6', subject: 'english', front: 'zebra crossing', speakText: 'zebra crossing', back: 'vạch kẻ đường cho người đi bộ', hint: 'Unit 7: Traffic' },
  { id: 'fc-e7', subject: 'english', front: 'gripping (adj)', speakText: 'gripping', back: 'hấp dẫn, lôi cuốn (phim, truyện)', hint: '/ˈɡrɪpɪŋ/ · Unit 8: Films' },
  { id: 'fc-e8', subject: 'english', front: 'renewable energy', speakText: 'renewable energy', back: 'năng lượng tái tạo (mặt trời, gió, nước)', hint: 'Unit 10: Energy Sources' },
  { id: 'fc-e9', subject: 'english', front: 'Phân biệt Although và However', back: 'Although + S + V, S + V  |  Clause 1. However, Clause 2.', hint: 'However luôn có dấu phẩy ngay sau nó!' },
  { id: 'fc-e10', subject: 'english', front: 'Quy tắc phát âm đuôi -ed', back: '/ɪd/: sau t, d  |  /t/: sau k, p, f, s, sh, ch  |  /d/: còn lại', hint: 'Mẹo: "Tiền Đô" → /ɪd/!' },

  // KHTN 7
  { id: 'fc-s1', subject: 'science', front: 'Cấu tạo nguyên tử trung hòa điện', back: 'Hạt nhân: Proton (+) & Neutron (0) | Vỏ: Electron (−)', hint: 'Luôn có: Số proton = Số electron.' },
  { id: 'fc-s2', subject: 'science', front: 'Quy tắc hóa trị với hợp chất AₓᵃBᵧᵇ', back: 'x · a = y · b', hint: 'Mẹo lập CTHH: Bắt chéo hóa trị rồi rút gọn tối giản!' },
  { id: 'fc-s3', subject: 'science', front: 'Đổi đơn vị tốc độ m/s ↔ km/h', back: '1 m/s = 3,6 km/h   |   km/h ÷ 3,6 = m/s', hint: 'VD: 36 km/h = 10 m/s; 54 km/h = 15 m/s.' },
  { id: 'fc-s4', subject: 'science', front: 'Tần số (Hz) vs Biên độ dao động', back: 'Tần số quyết định ĐỘ CAO · Biên độ quyết định ĐỘ TO', hint: 'Tần số càng lớn → âm càng bổng; Biên độ càng lớn → âm càng to.' },
  { id: 'fc-s5', subject: 'science', front: 'Định luật phản xạ ánh sáng', back: 'Tia phản xạ nằm trong mặt phẳng tới; Góc phản xạ i\' = Góc tới i', hint: 'Nhớ tính góc tới so với ĐƯỜNG PHÁP TUYẾN!' },
  { id: 'fc-s6', subject: 'science', front: 'Phương trình chữ của Quang hợp', back: 'Nước + CO₂ —(Ánh sáng, Diệp lục)→ Glucose + O₂', hint: 'Diễn ra ở lục lạp của lá cây khi có ánh sáng.' },
  { id: 'fc-s7', subject: 'science', front: 'Phân biệt Mạch gỗ và Mạch rây', back: 'Mạch gỗ: vận chuyển nước & muối khoáng (lên) | Mạch rây: chất hữu cơ (xuống)', hint: 'Mẹo: Gỗ Gánh nước lên — Rây Rót đường xuống!' },
  { id: 'fc-s8', subject: 'science', front: 'Cách làm tăng lực từ của nam châm điện', back: 'Tăng cường độ dòng điện hoặc tăng số vòng dây quấn', hint: 'Rút lõi sắt non ra sẽ làm lực từ giảm mạnh.' },

  // NGỮ VĂN 7
  { id: 'fc-l1', subject: 'literature', front: 'Phó từ là gì?', back: 'Từ chuyên đi kèm động từ, tính từ để bổ sung ý nghĩa (thời gian, mức độ, phủ định, cầu khiến...)', hint: 'VD: đã, đang, sẽ, rất, lắm, không, đừng, vẫn...' },
  { id: 'fc-l2', subject: 'literature', front: 'Phân biệt Số từ chỉ số lượng & chỉ thứ tự', back: 'Chỉ số lượng: đứng TRƯỚC danh từ (ba bông hoa) | Chỉ thứ tự: đứng SAU (tầng ba, thứ nhất)', hint: 'Chú ý phân biệt với danh từ chỉ đơn vị (đôi, tá, chục).' },
  { id: 'fc-l3', subject: 'literature', front: 'Biện pháp tu từ Ẩn dụ vs Nhân hóa', back: 'Ẩn dụ: so sánh ngầm 2 sự vật tương đồng | Nhân hóa: gọi/tả vật như con người', hint: 'Khi phân tích luôn nêu: Gọi tên + Từ ngữ + Tác dụng nghệ thuật & nội dung.' },
  { id: 'fc-l4', subject: 'literature', front: 'Biện pháp Nói giảm nói tránh', back: 'Cách diễn đạt tế nhị, uyển chuyển để tránh cảm giác đau buồn, nặng nề hoặc thiếu lịch sự', hint: 'VD: "Bác đã đi xa", "Bạn viết chữ chưa được cẩn thận lắm".' },
  { id: 'fc-l5', subject: 'literature', front: 'Công dụng chính của dấu chấm lửng (...)', back: 'Còn nhiều sự vật chưa liệt kê hết · Lời nói ngập ngừng/bỏ dở · Giãn nhịp điệu · Lược trích dẫn', hint: 'Chương trình Tiếng Việt HK2 lớp 7 KNTT.' },
  { id: 'fc-l6', subject: 'literature', front: 'Các phép liên kết câu trong văn bản', back: 'Phép lặp · Phép thế · Phép nối · Phép đồng nghĩa / trái nghĩa / liên tưởng', hint: 'Giúp đoạn văn mạch lạc, gắn kết chặt chẽ.' },

  // LỊCH SỬ & ĐỊA LÝ 7
  { id: 'fc-h1', subject: 'histgeo', front: 'Năm 1492 gắn liền với sự kiện nào?', back: 'C. Cô-lôm-bô tìm ra châu Mỹ', hint: 'Mở đầu kỉ nguyên Phát kiến Địa lí!' },
  { id: 'fc-h2', subject: 'histgeo', front: 'Năm 1010 trong lịch sử Đại Việt', back: 'Vua Lý Thái Tổ ban Chiếu dời đô từ Hoa Lư về Thăng Long', hint: 'Mở ra thời kì phát triển rực rỡ của nhà Lý.' },
  { id: 'fc-h3', subject: 'histgeo', front: 'Phòng tuyến sông Như Nguyệt (1077)', back: 'Lý Thường Kiệt đánh tan quân xâm lược nhà Tống', hint: 'Gắn với bài thơ thần "Nam quốc sơn hà".' },
  { id: 'fc-h4', subject: 'histgeo', front: '3 lần chiến thắng quân Mông – Nguyên', back: 'Các năm 1258, 1285 và 1288 (Triều đại Nhà Trần)', hint: 'Gắn với Hội nghị Diên Hồng, Trần Quốc Tuấn, Bạch Đằng.' },
  { id: 'fc-h5', subject: 'histgeo', front: 'Bộ luật Hồng Đức (Quốc triều hình luật)', back: 'Ban hành thời vua Lê Thánh Tông (Nhà Lê sơ, thế kỉ XV)', hint: 'Bộ luật tiến bộ bậc nhất thời phong kiến Việt Nam.' },
  { id: 'fc-h6', subject: 'histgeo', front: 'Ranh giới tự nhiên giữa Châu Âu và Châu Á', back: 'Dãy núi U-ran (Ural)', hint: 'Nằm trên lãnh thổ nước Nga, chạy theo hướng Bắc – Nam.' },
  { id: 'fc-h7', subject: 'histgeo', front: 'Kỉ lục 4 châu lục nổi bật nhất', back: 'Lớn nhất: Châu Á · Nhỏ nhất: Châu Đại Dương · Nóng khô nhất: Châu Phi · Lạnh nhất: Châu Nam Cực', hint: 'Thuộc lòng 4 kỉ lục này để làm nhanh trắc nghiệm Địa lý!' },
  { id: 'fc-h8', subject: 'histgeo', front: '"Lá phổi xanh của Trái Đất" là ở đâu?', back: 'Rừng mưa nhiệt đới A-ma-dôn (Nam Mỹ)', hint: 'Diện tích lớn nhất thế giới, giúp điều hòa khí hậu toàn cầu.' }
];
