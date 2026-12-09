/* ============================================================
   MOCHI STUDY 7 — Subjects Metadata, Badges & Study Notes
   ============================================================ */
window.Study7 = window.Study7 || {};
window.Study7.Data = window.Study7.Data || {};

window.Study7.Data.SUBJECTS = [
  {
    id: 'math',
    name: 'Toán',
    fullName: 'Toán học lớp 7',
    book: 'Kết nối tri thức với cuộc sống',
    icon: 'math',
    tagClass: 'tag-math',
    color: 'var(--subj-math)',
    bg: 'var(--subj-math-bg)',
    grad: 'var(--subj-math-grad)',
    shortDesc: 'Số hữu tỉ, số thực, tam giác bằng nhau, tỉ lệ thức & đa thức'
  },
  {
    id: 'english',
    name: 'Tiếng Anh',
    fullName: 'Tiếng Anh 7 · Global Success',
    book: 'Kết nối tri thức với cuộc sống',
    icon: 'english',
    tagClass: 'tag-english',
    color: 'var(--subj-english)',
    bg: 'var(--subj-english-bg)',
    grad: 'var(--subj-english-grad)',
    shortDesc: 'Từ vựng, ngữ pháp 12 Units, phát âm -ed, quá khứ & liên từ'
  },
  {
    id: 'science',
    name: 'KHTN',
    fullName: 'Khoa học tự nhiên 7 (Lý - Hóa - Sinh)',
    book: 'Kết nối tri thức với cuộc sống',
    icon: 'science',
    tagClass: 'tag-science',
    color: 'var(--subj-science)',
    bg: 'var(--subj-science-bg)',
    grad: 'var(--subj-science-grad)',
    shortDesc: 'Nguyên tử, hóa trị, tốc độ, âm thanh, ánh sáng & sinh học'
  },
  {
    id: 'literature',
    name: 'Ngữ văn',
    fullName: 'Ngữ văn lớp 7',
    book: 'Kết nối tri thức với cuộc sống',
    icon: 'literature',
    tagClass: 'tag-literature',
    color: 'var(--subj-literature)',
    bg: 'var(--subj-literature-bg)',
    grad: 'var(--subj-literature-grad)',
    shortDesc: 'Thơ 4–5 chữ, truyện ngụ ngôn, biện pháp tu từ & tập làm văn'
  },
  {
    id: 'histgeo',
    name: 'Sử & Địa',
    fullName: 'Lịch sử & Địa lý lớp 7',
    book: 'Kết nối tri thức với cuộc sống',
    icon: 'histgeo',
    tagClass: 'tag-histgeo',
    color: 'var(--subj-histgeo)',
    bg: 'var(--subj-histgeo-bg)',
    grad: 'var(--subj-histgeo-grad)',
    shortDesc: 'Tây Âu Phục hưng, Đại Việt Lý–Trần–Lê sơ & 6 châu lục'
  }
];

window.Study7.Data.BADGES = [
  { id: 'first_lesson', icon: 'bookOpen', title: 'Khởi Đầu Chăm Chỉ', desc: 'Hoàn thành bài lý thuyết đầu tiên', check: (s) => s.completedLessons.length >= 1 },
  { id: 'five_lessons', icon: 'bookmark', title: 'Mọt Sách Hệ Pastel', desc: 'Hoàn thành 5 bài lý thuyết', check: (s) => s.completedLessons.length >= 5 },
  { id: 'ten_lessons', icon: 'graduation', title: 'Bậc Thầy Sổ Tay', desc: 'Hoàn thành 10 bài lý thuyết', check: (s) => s.completedLessons.length >= 10 },
  { id: 'first_quiz', icon: 'target', title: 'Phát Bắn Chuẩn Xác', desc: 'Làm đúng ít nhất 5 câu trắc nghiệm', check: (s) => s.stats.quizCorrect >= 5 },
  { id: 'quiz_pro', icon: 'trophy', title: 'Cao Thủ Trắc Nghiệm', desc: 'Làm đúng tích lũy 30 câu hỏi', check: (s) => s.stats.quizCorrect >= 30 },
  { id: 'flash_master', icon: 'layers', title: 'Trí Nhớ Siêu Phàm', desc: 'Thuộc ít nhất 10 thẻ Flashcard', check: (s) => Object.values(s.flashcardsMastered).filter(Boolean).length >= 10 },
  { id: 'pomo_1', icon: 'timer', title: 'Tập Trung Tuyệt Đối', desc: 'Hoàn thành phiên Pomodoro đầu tiên', check: (s) => s.stats.pomodoroSessions >= 1 },
  { id: 'pomo_5', icon: 'cloudRain', title: 'Study With Me Pro', desc: 'Hoàn thành 5 phiên Pomodoro', check: (s) => s.stats.pomodoroSessions >= 5 },
  { id: 'exam_first', icon: 'fileCheck', title: 'Chinh Phục Phòng Thi', desc: 'Nộp bài thi chuẩn BGD đầu tiên', check: (s) => s.examHistory.length >= 1 },
  { id: 'exam_high', icon: 'award', title: 'Điểm 9+ Rực Rỡ', desc: 'Đạt từ 8.5 điểm trở lên trong 1 bài thi', check: (s) => s.examHistory.some((h) => h.finalScore >= 8.5) },
  { id: 'streak_3', icon: 'flame', title: 'Chuỗi 3 Ngày Liên Tiếp', desc: 'Duy trì học tập 3 ngày liên tiếp', check: (s) => s.streak.current >= 3 },
  { id: 'custom_exam', icon: 'edit', title: 'Tác Giả Đề Thi', desc: 'Tự tạo hoặc nhập 1 đề thi cá nhân', check: (s) => s.customExams.length >= 1 }
];

window.Study7.Data.QUOTES = [
  'Mỗi ngày tiến bộ thêm 1% thôi, cuối năm em sẽ bất ngờ vì mình giỏi đến thế nào đó.',
  'Học chậm mà chắc, chỗ nào chưa hiểu thì ghim ngay vào sổ tay để ôn lại nhé.',
  'Không có bài toán nào quá khó khi mình chia nhỏ từng bước để giải quyết.',
  'Hít thở sâu, uống một ngụm nước mát, bật Pomodoro 25 phút rồi bắt đầu thôi nào.',
  'Sai một câu luyện tập hôm nay là tránh được một lỗi sai trong phòng thi ngày mai.',
  'Tập trung trọn vẹn 25 phút chất lượng hơn ngồi lướt điện thoại suốt 2 tiếng đồng hồ.'
];

window.Study7.Data.SUBJECT_CONTENT = {};
