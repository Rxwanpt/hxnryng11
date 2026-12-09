/* ============================================================
   HENRY — Multi-Layer Persistent Store
   1. Primary: Backend SQLite (data/henry_study.db) or Turso Cloud SQLite via /api/state
   2. Local Vault: IndexedDB (large media safe) + localStorage (instant boot)
   3. Portability: 1-click JSON Export / Import backup & restore
   ============================================================ */
window.Study7 = window.Study7 || {};

(function () {
  const STORAGE_KEY = 'mochi_study_lop7_v1';
  const IDB_NAME = 'HenryStudy7_DB';
  const IDB_VERSION = 1;
  const IDB_STORE = 'app_state';
  const IDB_KEY = 'main_state';
  const SCHEMA_VERSION = 2;

  function getTodayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function getYesterdayKey() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  const DEFAULT_STATE = {
    schemaVersion: SCHEMA_VERSION,
    updatedAt: '',
    profile: {
      name: 'Em Gái Lớp 7',
      avatar: 'mochi',
      schoolName: 'TRƯỜNG THCS KẾT NỐI TRI THỨC',
      className: '7A',
      dailyXpGoal: 100
    },
    theme: 'light',
    appearance: {
      accent: '#7C5CFC',
      accent2: '#EC4899',
      bgTint: 'default',
      wallpaper: '',
      wallpaperBlur: 4,
      wallpaperDim: 0.22
    },
    xp: 0,
    todayXp: 0,
    todayDate: getTodayKey(),
    streak: {
      current: 1,
      best: 1,
      activeDates: [getTodayKey()]
    },
    completedLessons: [],
    bookmarkedNotes: [],
    wrongQuestionIds: [],
    flashcardsMastered: {},
    customFlashcards: [],
    todos: [
      { id: 't-welcome-1', text: 'Đọc tóm tắt Chương I Toán 7 · Số hữu tỉ & Lũy thừa', subject: 'math', priority: 'high', done: false },
      { id: 't-welcome-2', text: 'Lật 10 thẻ Flashcard từ vựng Tiếng Anh 7', subject: 'english', priority: 'normal', done: false },
      { id: 't-welcome-3', text: 'Thử làm 1 đề kiểm tra chuẩn BGD 15 phút', subject: 'science', priority: 'normal', done: false }
    ],
    stats: {
      quizCorrect: 0,
      quizTotal: 0,
      pomodoroSessions: 0,
      studyMinutes: 0
    },
    unlockedBadges: [],
    customExams: [],
    examHistory: [],
    studyOutlines: [],
    outlineProgress: {},
    outlineSubmissions: []
  };

  function deepMerge(target, source) {
    const out = Object.assign({}, target);
    if (!source || typeof source !== 'object') return out;
    Object.keys(source).forEach((k) => {
      if (
        source[k] &&
        typeof source[k] === 'object' &&
        !Array.isArray(source[k]) &&
        target[k] &&
        typeof target[k] === 'object' &&
        !Array.isArray(target[k])
      ) {
        out[k] = deepMerge(target[k], source[k]);
      } else if (source[k] !== undefined) {
        out[k] = source[k];
      }
    });
    return out;
  }

  function normalizeState(raw) {
    const base = JSON.parse(JSON.stringify(DEFAULT_STATE));
    const merged = raw && typeof raw === 'object' ? deepMerge(base, raw) : base;
    merged.schemaVersion = SCHEMA_VERSION;

    const av = String((merged.profile && merged.profile.avatar) || '');
    const validAv =
      av === '' ||
      /^[a-z0-9-]+$/.test(av) ||
      av.startsWith('data:image/') ||
      av.startsWith('http://') ||
      av.startsWith('https://');
    if (!validAv) merged.profile.avatar = 'mochi';

    const today = getTodayKey();
    if (merged.todayDate !== today) {
      merged.todayDate = today;
      merged.todayXp = 0;
      const dates = Array.isArray(merged.streak && merged.streak.activeDates) ? merged.streak.activeDates : [];
      const lastActive = dates[dates.length - 1];
      if (lastActive !== today && lastActive !== getYesterdayKey()) {
        merged.streak.current = 0;
      }
    }
    return merged;
  }

  function canUseServerAPI() {
    return (
      typeof fetch === 'function' &&
      typeof window !== 'undefined' &&
      window.location &&
      (window.location.protocol === 'http:' || window.location.protocol === 'https:')
    );
  }

  // -------------------- IndexedDB Local Vault --------------------
  function openIDB() {
    return new Promise((resolve, reject) => {
      if (typeof indexedDB === 'undefined') {
        reject(new Error('IndexedDB unavailable'));
        return;
      }
      const req = indexedDB.open(IDB_NAME, IDB_VERSION);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = (e) => resolve(e.target.result);
      req.onerror = (e) => reject(e.target.error || new Error('IndexedDB error'));
    });
  }

  function readFromIDB() {
    return openIDB().then((db) => {
      return new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, 'readonly');
        const req = tx.objectStore(IDB_STORE).get(IDB_KEY);
        req.onsuccess = () => {
          db.close();
          resolve(req.result || null);
        };
        req.onerror = () => {
          db.close();
          reject(req.error);
        };
      });
    });
  }

  function writeToIDB(snapshot) {
    return openIDB().then((db) => {
      return new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, 'readwrite');
        const req = tx.objectStore(IDB_STORE).put(snapshot, IDB_KEY);
        req.onsuccess = () => {
          db.close();
          resolve(true);
        };
        req.onerror = () => {
          db.close();
          reject(req.error);
        };
      });
    });
  }

  // -------------------- localStorage Cache --------------------
  function readFromLocalStorage() {
    try {
      if (typeof localStorage === 'undefined') return null;
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (e) {
      return null;
    }
  }

  function writeToLocalStorage(snapshot) {
    if (typeof localStorage === 'undefined') return false;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
      return true;
    } catch (e) {
      // Quota fallback: strip heavy base64 wallpaper from localStorage only;
      // full state with HD wallpaper still persists cleanly in IndexedDB + SQLite/Turso
      try {
        const slim = JSON.parse(JSON.stringify(snapshot));
        if (slim.appearance && String(slim.appearance.wallpaper || '').startsWith('data:image/')) {
          slim.appearance.wallpaper = '';
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(slim));
        return true;
      } catch (e2) {
        return false;
      }
    }
  }

  // -------------------- Server API Sync (SQLite / Turso) --------------------
  const syncInfo = {
    status: 'local', // 'synced' | 'syncing' | 'pending' | 'local'
    storage: 'browser', // 'turso' | 'sqlite' | 'browser'
    updatedAt: '',
    lastError: ''
  };
  let serverAvailable = false;
  let pendingServerPush = false;
  let pushTimer = null;
  let retryTimer = null;
  let saveQueue = Promise.resolve();
  let stateChangeListener = null;

  function notifySyncUI() {
    if (typeof stateChangeListener === 'function') {
      try {
        stateChangeListener(getSyncInfo());
      } catch (e) {}
    }
  }

  function getSyncInfo() {
    let label = 'Lưu cục bộ trên trình duyệt';
    if (syncInfo.status === 'syncing') {
      label = syncInfo.storage === 'turso' ? 'Đang đồng bộ Turso Cloud...' : 'Đang lưu vào cơ sở dữ liệu...';
    } else if (syncInfo.status === 'pending') {
      label = 'Đã lưu tạm trên máy · Đang chờ đồng bộ lại';
    } else if (syncInfo.storage === 'turso') {
      label = 'Turso Cloud · Tự động đồng bộ mọi thiết bị';
    } else if (syncInfo.storage === 'sqlite') {
      label = 'SQLite máy · Tự động sao lưu an toàn';
    }
    return Object.assign({}, syncInfo, { label });
  }

  async function fetchServerStateOnce() {
    const res = await fetch('/api/state', { cache: 'no-store' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return res.json();
  }

  async function pushServerStateOnce(snapshot, opts) {
    const payload =
      opts && opts.preBackupPrefix
        ? Object.assign({}, snapshot, { preBackupPrefix: opts.preBackupPrefix })
        : snapshot;
    const bodyStr = JSON.stringify(payload);
    const fetchOpts = {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: bodyStr
    };
    if (opts && opts.keepalive && bodyStr.length < 60000) {
      fetchOpts.keepalive = true;
    }
    const res = await fetch('/api/state', fetchOpts);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return res.json();
  }

  function enqueueServerSync(snapshot, opts) {
    if (!canUseServerAPI()) return Promise.resolve(false);
    const run = async () => {
      syncInfo.status = 'syncing';
      notifySyncUI();
      try {
        const res = await pushServerStateOnce(snapshot, opts);
        serverAvailable = true;
        pendingServerPush = false;
        syncInfo.status = 'synced';
        syncInfo.storage = (res && res.storage) || syncInfo.storage || 'sqlite';
        syncInfo.updatedAt = (res && res.updatedAt) || snapshot.updatedAt || '';
        syncInfo.lastError = '';
        notifySyncUI();
        return true;
      } catch (err) {
        pendingServerPush = true;
        syncInfo.status = serverAvailable ? 'pending' : 'local';
        syncInfo.lastError = String((err && err.message) || err || '');
        notifySyncUI();
        scheduleRetry();
        return false;
      }
    };
    const next = saveQueue.then(run, run);
    saveQueue = next.then(
      () => {},
      () => {}
    );
    return next;
  }

  function scheduleRetry() {
    if (!canUseServerAPI() || retryTimer || typeof setTimeout !== 'function') return;
    retryTimer = setTimeout(() => {
      retryTimer = null;
      if (pendingServerPush) {
        enqueueServerSync(JSON.parse(JSON.stringify(state)), {});
      }
    }, 5000);
  }

  function loadInitialSync() {
    const lsRaw = readFromLocalStorage();
    return normalizeState(lsRaw);
  }

  let state = loadInitialSync();

  function save(opts) {
    const options = opts || {};
    state.updatedAt = new Date().toISOString();
    const snapshot = JSON.parse(JSON.stringify(state));

    writeToLocalStorage(snapshot);
    writeToIDB(snapshot).catch(() => {});

    if (canUseServerAPI()) {
      pendingServerPush = true;
      if (pushTimer && typeof clearTimeout === 'function') {
        clearTimeout(pushTimer);
        pushTimer = null;
      }
      if (options.immediate || typeof setTimeout !== 'function') {
        enqueueServerSync(snapshot, options);
      } else {
        pushTimer = setTimeout(() => {
          pushTimer = null;
          enqueueServerSync(JSON.parse(JSON.stringify(state)), options);
        }, 160);
      }
    }

    if (window.Study7.App && window.Study7.App.refreshChrome) {
      window.Study7.App.refreshChrome();
    }
    return true;
  }

  function flushNow(useKeepalive) {
    if (!canUseServerAPI()) return;
    if (pushTimer && typeof clearTimeout === 'function') {
      clearTimeout(pushTimer);
      pushTimer = null;
    }
    if (pendingServerPush) {
      enqueueServerSync(JSON.parse(JSON.stringify(state)), { keepalive: !!useKeepalive });
    }
  }

  function hasMeaningfulLocalData(s) {
    if (!s || typeof s !== 'object') return false;
    return Boolean(
      s.xp > 0 ||
        (s.studyOutlines && s.studyOutlines.length > 0) ||
        (s.customExams && s.customExams.length > 0) ||
        (s.examHistory && s.examHistory.length > 0) ||
        (s.customFlashcards && s.customFlashcards.length > 0) ||
        (s.completedLessons && s.completedLessons.length > 0) ||
        (s.profile && s.profile.name && s.profile.name !== DEFAULT_STATE.profile.name) ||
        (s.profile && String(s.profile.avatar || '').startsWith('data:image/')) ||
        (s.appearance && s.appearance.wallpaper)
    );
  }

  async function hydrate(onHydrated) {
    // Request persistent browser storage so Safari/Chrome won't auto-evict local vault
    if (typeof navigator !== 'undefined' && navigator.storage && navigator.storage.persist) {
      navigator.storage.persist().catch(() => {});
    }

    // 1. Check IndexedDB for any richer/newer local copy (e.g. full wallpaper when localStorage hit quota)
    let idbRaw = null;
    try {
      idbRaw = await readFromIDB();
    } catch (e) {
      idbRaw = null;
    }
    const lsRaw = readFromLocalStorage();
    let bestLocal = state;
    if (idbRaw && typeof idbRaw === 'object') {
      const idbNorm = normalizeState(idbRaw);
      const lsNorm = lsRaw && typeof lsRaw === 'object' ? normalizeState(lsRaw) : null;
      const useIDB = !lsNorm || String(idbNorm.updatedAt || '') >= String(lsNorm.updatedAt || '');
      if (useIDB) {
        bestLocal = idbNorm;
        state = idbNorm;
        writeToLocalStorage(idbNorm);
      }
    }

    // 2. Sync with backend SQLite / Turso API when served over HTTP(S)
    if (canUseServerAPI()) {
      let srv = null;
      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          srv = await fetchServerStateOnce();
          break;
        } catch (e) {
          if (attempt === 0) {
            await new Promise((r) => setTimeout(r, 1500));
          }
        }
      }

      if (srv && typeof srv === 'object') {
        serverAvailable = true;
        syncInfo.storage = srv.storage || 'sqlite';

        if (srv.initialized && srv.state) {
          // If local had unsaved offline edits, push them; otherwise adopt authoritative server DB state
          if (pendingServerPush) {
            await enqueueServerSync(JSON.parse(JSON.stringify(state)), {});
          } else {
            const serverNorm = normalizeState(srv.state);
            const serverChanged = JSON.stringify(serverNorm) !== JSON.stringify(state);
            state = serverNorm;
            writeToLocalStorage(serverNorm);
            writeToIDB(serverNorm).catch(() => {});
            syncInfo.status = 'synced';
            syncInfo.updatedAt = srv.updatedAt || serverNorm.updatedAt || '';
            notifySyncUI();
            if (typeof onHydrated === 'function') {
              onHydrated({ changed: serverChanged, source: syncInfo.storage });
            }
            return { state, source: syncInfo.storage };
          }
        } else {
          // First time connecting to fresh SQLite / Turso DB: migrate any existing browser data cleanly!
          const seedState = hasMeaningfulLocalData(bestLocal) ? bestLocal : state;
          seedState.updatedAt = seedState.updatedAt || new Date().toISOString();
          state = normalizeState(seedState);
          writeToLocalStorage(state);
          writeToIDB(state).catch(() => {});
          await enqueueServerSync(JSON.parse(JSON.stringify(state)), {});
          if (typeof onHydrated === 'function') {
            onHydrated({ changed: true, source: syncInfo.storage });
          }
          return { state, source: syncInfo.storage };
        }
      }
    }

    syncInfo.status = 'local';
    syncInfo.storage = 'browser';
    notifySyncUI();
    if (typeof onHydrated === 'function') {
      onHydrated({ changed: !!idbRaw, source: 'browser' });
    }
    return { state, source: 'browser' };
  }

  async function pullIfNewer(onUpdated) {
    if (!canUseServerAPI() || pendingServerPush) return false;
    try {
      const srv = await fetchServerStateOnce();
      if (!srv || !srv.initialized || !srv.state) return false;
      serverAvailable = true;
      syncInfo.storage = srv.storage || syncInfo.storage;
      syncInfo.status = 'synced';
      if (srv.updatedAt && String(srv.updatedAt) > String(state.updatedAt || '')) {
        state = normalizeState(srv.state);
        writeToLocalStorage(state);
        writeToIDB(state).catch(() => {});
        syncInfo.updatedAt = srv.updatedAt;
        notifySyncUI();
        if (typeof onUpdated === 'function') onUpdated();
        return true;
      }
      notifySyncUI();
      return false;
    } catch (e) {
      return false;
    }
  }

  function exportBackupPayload() {
    return {
      app: 'HENRY_STUDY_7',
      schemaVersion: SCHEMA_VERSION,
      exportedAt: new Date().toISOString(),
      data: JSON.parse(JSON.stringify(state))
    };
  }

  function importBackupJSON(jsonText) {
    let parsed;
    try {
      parsed = JSON.parse(jsonText);
    } catch (e) {
      throw new Error('File sao lưu không phải JSON hợp lệ.');
    }
    const rawData = parsed && parsed.data && typeof parsed.data === 'object' ? parsed.data : parsed;
    if (!rawData || typeof rawData !== 'object' || (!rawData.profile && rawData.xp === undefined && !rawData.studyOutlines)) {
      throw new Error('File này không đúng định dạng sao lưu của Henry.');
    }
    state = normalizeState(rawData);
    save({ immediate: true, preBackupPrefix: 'before_restore' });
    return {
      xp: state.xp || 0,
      outlines: (state.studyOutlines || []).length,
      exams: (state.customExams || []).length,
      history: (state.examHistory || []).length
    };
  }

  function touchStreak() {
    const today = getTodayKey();
    if (!state.streak.activeDates.includes(today)) {
      const prev = state.streak.activeDates[state.streak.activeDates.length - 1];
      if (prev === getYesterdayKey()) {
        state.streak.current += 1;
      } else {
        state.streak.current = 1;
      }
      state.streak.activeDates.push(today);
      if (state.streak.activeDates.length > 60) {
        state.streak.activeDates = state.streak.activeDates.slice(-60);
      }
      if (state.streak.current > state.streak.best) {
        state.streak.best = state.streak.current;
      }
    } else if (state.streak.current === 0) {
      state.streak.current = 1;
    }
  }

  function checkBadges() {
    const badges = (window.Study7.Data && window.Study7.Data.BADGES) || [];
    const newlyUnlocked = [];
    badges.forEach((b) => {
      if (!state.unlockedBadges.includes(b.id) && b.check(state)) {
        state.unlockedBadges.push(b.id);
        newlyUnlocked.push(b);
      }
    });
    if (newlyUnlocked.length > 0 && window.Study7.UI) {
      newlyUnlocked.forEach((b) => {
        window.Study7.UI.toast(`Mở khóa huy hiệu: ${b.title}!`, 'success');
      });
      window.Study7.UI.launchConfetti();
    }
  }

  window.Study7.Store = {
    get() {
      return state;
    },
    save,
    hydrate,
    pullIfNewer,
    flushNow,
    getSyncInfo,
    onSyncChange(fn) {
      stateChangeListener = fn;
    },
    exportBackupPayload,
    importBackupJSON,
    getTodayKey,
    getLevelInfo() {
      const xp = state.xp;
      const level = Math.floor(xp / 120) + 1;
      const currentInLevel = xp % 120;
      const needed = 120;
      const titles = [
        'Học Sinh Chăm Ngoan',
        'Chiến Binh Lớp 7',
        'Ngôi Sao Tự Học',
        'Bậc Thầy Kiến Thức',
        'Học Bá Toàn Diện'
      ];
      const title = titles[Math.min(level - 1, titles.length - 1)];
      return { level, currentInLevel, needed, pct: Math.round((currentInLevel / needed) * 100), title };
    },
    addXP(amount, reason) {
      const today = getTodayKey();
      if (state.todayDate !== today) {
        state.todayDate = today;
        state.todayXp = 0;
      }
      state.xp += amount;
      state.todayXp += amount;
      touchStreak();
      checkBadges();
      save();
      if (reason && window.Study7.UI) {
        window.Study7.UI.toast(`+${amount} XP · ${reason}`, 'success');
      }
    },
    toggleLessonComplete(lessonId) {
      const idx = state.completedLessons.indexOf(lessonId);
      if (idx === -1) {
        state.completedLessons.push(lessonId);
        this.addXP(25, 'Hoàn thành bài lý thuyết!');
        return true;
      } else {
        state.completedLessons.splice(idx, 1);
        save();
        return false;
      }
    },
    toggleBookmarkNote(noteKey, noteObj) {
      const idx = state.bookmarkedNotes.findIndex((n) => n.key === noteKey);
      if (idx === -1) {
        state.bookmarkedNotes.unshift(Object.assign({ key: noteKey }, noteObj));
        save();
        return true;
      } else {
        state.bookmarkedNotes.splice(idx, 1);
        save();
        return false;
      }
    },
    recordQuizAnswer(questionId, isCorrect) {
      state.stats.quizTotal += 1;
      if (isCorrect) {
        state.stats.quizCorrect += 1;
        state.wrongQuestionIds = state.wrongQuestionIds.filter((id) => id !== questionId);
        this.addXP(10);
      } else {
        if (!state.wrongQuestionIds.includes(questionId)) {
          state.wrongQuestionIds.push(questionId);
        }
        touchStreak();
        save();
      }
    },
    setFlashcardMastered(cardId, mastered) {
      state.flashcardsMastered[cardId] = mastered;
      if (mastered) {
        this.addXP(5);
      } else {
        save();
      }
    },
    addCustomFlashcard(card) {
      state.customFlashcards.unshift(card);
      touchStreak();
      save();
    },
    deleteCustomFlashcard(cardId) {
      state.customFlashcards = state.customFlashcards.filter((c) => c.id !== cardId);
      delete state.flashcardsMastered[cardId];
      save();
    },
    addTodo(todo) {
      state.todos.unshift(todo);
      save();
    },
    toggleTodo(todoId) {
      const item = state.todos.find((t) => t.id === todoId);
      if (!item) return;
      item.done = !item.done;
      if (item.done) {
        this.addXP(10, 'Hoàn thành mục tiêu học tập!');
      } else {
        save();
      }
    },
    deleteTodo(todoId) {
      state.todos = state.todos.filter((t) => t.id !== todoId);
      save();
    },
    recordPomodoro(minutes) {
      state.stats.pomodoroSessions += 1;
      state.stats.studyMinutes += minutes;
      this.addXP(30, `Hoàn thành phiên tập trung ${minutes} phút!`);
    },
    saveCustomExam(exam) {
      const idx = state.customExams.findIndex((e) => e.id === exam.id);
      if (idx >= 0) {
        state.customExams[idx] = exam;
      } else {
        state.customExams.unshift(exam);
      }
      touchStreak();
      checkBadges();
      save({ immediate: true });
    },
    deleteCustomExam(examId) {
      state.customExams = state.customExams.filter((e) => e.id !== examId);
      save({ immediate: true });
    },
    saveExamResult(record) {
      const idx = state.examHistory.findIndex((h) => h.attemptId === record.attemptId);
      if (idx >= 0) {
        state.examHistory[idx] = record;
      } else {
        state.examHistory.unshift(record);
        this.addXP(40, `Nộp bài thi · Đạt ${record.finalScore.toFixed(2)} điểm!`);
      }
      checkBadges();
      save({ immediate: true });
    },
    saveStudyOutline(outline) {
      const idx = state.studyOutlines.findIndex((o) => o.id === outline.id);
      if (idx >= 0) {
        state.studyOutlines[idx] = outline;
      } else {
        state.studyOutlines.unshift(outline);
      }
      touchStreak();
      save({ immediate: true });
    },
    deleteStudyOutline(outlineId) {
      state.studyOutlines = state.studyOutlines.filter((o) => o.id !== outlineId);
      save({ immediate: true });
    },
    recordOutlineSubmission(outlineId, passedIds, failedIds, summary) {
      let newlyMastered = 0;
      (passedIds || []).forEach((itemId) => {
        const key = `${outlineId}:${itemId}`;
        if (!state.outlineProgress[key]) newlyMastered++;
        state.outlineProgress[key] = true;
      });
      (failedIds || []).forEach((itemId) => {
        const key = `${outlineId}:${itemId}`;
        state.outlineProgress[key] = false;
      });
      state.outlineSubmissions.unshift(
        Object.assign(
          {
            id: 'olsub-' + Date.now(),
            outlineId,
            dateLabel: new Date().toLocaleString('vi-VN', {
              hour: '2-digit',
              minute: '2-digit',
              day: '2-digit',
              month: '2-digit'
            })
          },
          summary
        )
      );
      if (state.outlineSubmissions.length > 80) {
        state.outlineSubmissions = state.outlineSubmissions.slice(0, 80);
      }
      const xpGain = Math.max(10, newlyMastered * 8 + (summary.passedCount || 0) * 3);
      this.addXP(xpGain, `Nộp kiểm tra đề cương · Đạt ${summary.score10.toFixed(1)}/10`);
      save({ immediate: true });
    },
    updateProfile(patch) {
      state.profile = Object.assign({}, state.profile, patch);
      return save({ immediate: true });
    },
    updateAppearance(patch) {
      state.appearance = Object.assign({}, state.appearance, patch);
      const ok = save();
      if (window.Study7.App && window.Study7.App.applyAppearance) {
        window.Study7.App.applyAppearance();
      }
      return ok;
    },
    resetAppearance() {
      state.appearance = JSON.parse(JSON.stringify(DEFAULT_STATE.appearance));
      save({ immediate: true });
      if (window.Study7.App && window.Study7.App.applyAppearance) {
        window.Study7.App.applyAppearance();
      }
    },
    setTheme(theme) {
      state.theme = theme;
      document.documentElement.setAttribute('data-theme', theme);
      save({ immediate: true });
      if (window.Study7.App && window.Study7.App.applyAppearance) {
        window.Study7.App.applyAppearance();
      }
    },
    checkBadges
  };
})();
