/* ==========================================================================
   B1 Study Hub — core: dữ liệu, lưu trữ, router, UI dùng chung
   ========================================================================== */
window.B1App = (function () {
  "use strict";

  const D = window.B1 || {};
  const A = {};
  A.data = D;
  A.W = D.writing || [];
  A.L = D.letters || [];
  A.SP = D.speaking || [];
  A.V = D.vocab || [];
  A.R = D.reading || [];
  A.G = D.grammar || [];
  A.M = D.materials || [];
  A.AK = D.answerKeys || {};
  A.KEY = "b1-study-hub-v1";

  /* ------------------------------- utils -------------------------------- */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  A.$ = $; A.$$ = $$;

  const esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  A.esc = esc;

  const icon = (name, cls) => `<svg class="icon${cls ? " " + cls : ""}" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
  A.icon = icon;

  const pct = (a, b) => (b > 0 ? Math.round((a / b) * 100) : 0);
  A.pct = pct;
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
  A.clamp = clamp;

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  A.shuffle = shuffle;

  function sample(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  A.sample = sample;

  function normalize(str) {
    return String(str).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
  }
  A.normalize = normalize;

  function fmtClock(totalSeconds) {
    const s = Math.max(0, Math.floor(totalSeconds));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    const mm = String(m).padStart(2, "0");
    const ss = String(sec).padStart(2, "0");
    return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
  }
  A.fmtClock = fmtClock;

  function fmtDuration(sec) {
    if (!sec || sec < 10) return "0 phút";
    if (sec < 60) return `${Math.round(sec)} giây`;
    const m = Math.round(sec / 60);
    if (m < 60) return `${m} phút`;
    return `${Math.floor(m / 60)} giờ ${m % 60} phút`;
  }
  A.fmtDuration = fmtDuration;

  function dayKey(d) {
    const dt = d || new Date();
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
  }
  A.dayKey = dayKey;

  const dateFmt = new Intl.DateTimeFormat("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });
  const timeFmt = new Intl.DateTimeFormat("vi-VN", { hour: "2-digit", minute: "2-digit" });
  A.fmtDate = (ts) => dateFmt.format(new Date(ts));
  A.fmtTime = (ts) => timeFmt.format(new Date(ts));

  function fmtWhen(ts) {
    if (!ts) return "—";
    const d = new Date(ts);
    const today = dayKey();
    const y = new Date(); y.setDate(y.getDate() - 1);
    if (dayKey(d) === today) return `Hôm nay, ${timeFmt.format(d)}`;
    if (dayKey(d) === dayKey(y)) return `Hôm qua, ${timeFmt.format(d)}`;
    return `${dateFmt.format(d)} · ${timeFmt.format(d)}`;
  }
  A.fmtWhen = fmtWhen;

  function greeting() {
    const h = new Date().getHours();
    if (h < 11) return "Chào buổi sáng";
    if (h < 14) return "Chào buổi trưa";
    if (h < 18) return "Chào buổi chiều";
    return "Chào buổi tối";
  }
  A.greeting = greeting;

  function debounce(fn, wait) {
    let t = null;
    return function () {
      const args = arguments;
      clearTimeout(t);
      t = setTimeout(() => fn.apply(null, args), wait);
    };
  }
  A.debounce = debounce;

  function levenshtein(a, b) {
    a = String(a); b = String(b);
    if (a === b) return 0;
    if (!a.length) return b.length;
    if (!b.length) return a.length;
    let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      for (let j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = cur;
    }
    return prev[b.length];
  }
  A.levenshtein = levenshtein;

  const CONTRACTIONS = {
    "won't": "will not", "can't": "can not", "cannot": "can not", "shan't": "shall not",
    "ain't": "is not", "i'm": "i am", "i've": "i have", "i'll": "i will", "i'd": "i would",
    "you're": "you are", "you've": "you have", "you'll": "you will", "you'd": "you would",
    "he's": "he is", "he'll": "he will", "he'd": "he would", "she's": "she is",
    "she'll": "she will", "she'd": "she would", "it's": "it is", "it'll": "it will",
    "we're": "we are", "we've": "we have", "we'll": "we will", "we'd": "we would",
    "they're": "they are", "they've": "they have", "they'll": "they will", "they'd": "they would",
    "isn't": "is not", "aren't": "are not", "wasn't": "was not", "weren't": "were not",
    "don't": "do not", "doesn't": "does not", "didn't": "did not", "haven't": "have not",
    "hasn't": "has not", "hadn't": "had not", "wouldn't": "would not", "shouldn't": "should not",
    "couldn't": "could not", "mustn't": "must not", "needn't": "need not", "let's": "let us"
  };

  function normalizeSentence(str) {
    let s = String(str || "").toLowerCase().replace(/[’‘`]/g, "'").replace(/[“”]/g, '"');
    s = s.replace(/\b[a-z]+n't\b/g, (m) => CONTRACTIONS[m] || m.replace("n't", " not"));
    s = s.replace(/\b(i'm|i've|i'll|i'd|you're|you've|you'll|you'd|he's|he'll|he'd|she's|she'll|she'd|it's|it'll|we're|we've|we'll|we'd|they're|they've|they'll|they'd|let's)\b/g, (m) => CONTRACTIONS[m] || m);
    s = s.replace(/\bcannot\b/g, "can not");
    s = s.replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
    return s;
  }
  A.normalizeSentence = normalizeSentence;

  /* ------------------------------- store -------------------------------- */
  const DEFAULT_SETTINGS = {
    theme: "system", font: "md", name: "", examDate: "", dailyGoal: 30,
    sound: true, reduceMotion: false, shuffle: true
  };

  function defaults() {
    return {
      version: 1,
      settings: Object.assign({}, DEFAULT_SETTINGS),
      writing: {}, letters: {}, speaking: {}, vocab: {},
      tests: {}, readingSets: {}, mock: { history: [] },
      sessions: [], daily: {}, seenWelcome: false, createdAt: Date.now()
    };
  }

  function loadStore() {
    try {
      const raw = localStorage.getItem(A.KEY);
      if (!raw) return defaults();
      const data = JSON.parse(raw);
      return {
        version: 1,
        settings: Object.assign({}, DEFAULT_SETTINGS, data.settings || {}),
        writing: data.writing && typeof data.writing === "object" ? data.writing : {},
        letters: data.letters && typeof data.letters === "object" ? data.letters : {},
        speaking: data.speaking && typeof data.speaking === "object" ? data.speaking : {},
        vocab: data.vocab && typeof data.vocab === "object" ? data.vocab : {},
        tests: data.tests && typeof data.tests === "object" ? data.tests : {},
        readingSets: data.readingSets && typeof data.readingSets === "object" ? data.readingSets : {},
        mock: data.mock && typeof data.mock === "object" ? data.mock : { history: [] },
        sessions: Array.isArray(data.sessions) ? data.sessions.slice(0, 80) : [],
        daily: data.daily && typeof data.daily === "object" ? data.daily : {},
        seenWelcome: !!data.seenWelcome,
        createdAt: data.createdAt || Date.now()
      };
    } catch (err) {
      console.warn("Không đọc được dữ liệu đã lưu", err);
      return defaults();
    }
  }

  const store = loadStore();
  A.store = store;

  function save() {
    try { localStorage.setItem(A.KEY, JSON.stringify(store)); }
    catch (err) { console.warn("Không lưu được dữ liệu", err); }
  }
  A.save = save;

  function daily() {
    const k = dayKey();
    if (!store.daily[k]) store.daily[k] = { points: 0, a: 0, c: 0, sec: 0 };
    const d = store.daily[k];
    d.points = d.points || 0; d.a = d.a || 0; d.c = d.c || 0; d.sec = d.sec || 0;
    return d;
  }
  A.daily = daily;

  function logActivity(kind, points, correct) {
    const d = daily();
    d.a += 1;
    if (correct) d.c += 1;
    d.points += points || 1;
    d[kind] = (d[kind] || 0) + 1;
    save();
    A.updateChrome();
  }
  A.logActivity = logActivity;

  function addStudySeconds(sec) {
    if (!sec || sec < 1) return;
    daily().sec += Math.round(sec);
    save();
  }
  A.addStudySeconds = addStudySeconds;

  function calcStreak() {
    const cur = new Date();
    let k = dayKey(cur);
    if (!store.daily[k] || !store.daily[k].points) {
      cur.setDate(cur.getDate() - 1);
      k = dayKey(cur);
      if (!store.daily[k] || !store.daily[k].points) return 0;
    }
    let n = 0;
    while (store.daily[k] && store.daily[k].points > 0) {
      n += 1;
      cur.setDate(cur.getDate() - 1);
      k = dayKey(cur);
    }
    return n;
  }
  A.calcStreak = calcStreak;

  function addSession(type, title, score, total, sec) {
    store.sessions.unshift({ type, title, score: score == null ? null : score, total: total == null ? null : total, sec: sec || 0, ts: Date.now() });
    store.sessions = store.sessions.slice(0, 80);
    save();
  }
  A.addSession = addSession;

  function writingStats() {
    let done = 0, attempts = 0, correct = 0, starred = 0;
    A.W.forEach((w) => {
      const p = store.writing[w.id];
      if (!p) return;
      attempts += p.attempts || 0;
      correct += p.correct || 0;
      if ((p.correct || 0) > 0) done += 1;
      if (p.star) starred += 1;
    });
    return { done, total: A.W.length, attempts, correct, starred, pct: pct(done, A.W.length) };
  }
  A.writingStats = writingStats;

  function letterStats() {
    let done = 0;
    A.L.forEach((l) => { if (store.letters[l.id] && store.letters[l.id].completed) done += 1; });
    return { done, total: A.L.length, pct: pct(done, A.L.length) };
  }
  A.letterStats = letterStats;

  function speakingStats() {
    let done = 0, count = 0;
    A.SP.forEach((s) => {
      const p = store.speaking[s.id];
      if (p && p.practiced) done += 1;
      count += (p && p.count) || 0;
    });
    return { done, total: A.SP.length, count, pct: pct(done, A.SP.length) };
  }
  A.speakingStats = speakingStats;

  function vocabStats() {
    let mastered = 0, learning = 0, due = 0, seen = 0;
    const now = Date.now();
    A.V.forEach((v) => {
      const p = store.vocab[v.id];
      if (!p || !p.reps) return;
      seen += 1;
      if (p.box >= 4) mastered += 1; else learning += 1;
      if (p.due && p.due <= now) due += 1;
    });
    return { mastered, learning, due, seen, total: A.V.length, pct: pct(mastered, A.V.length) };
  }
  A.vocabStats = vocabStats;

  function testStats() {
    let done = 0, score = 0;
    Object.keys(store.tests).forEach((k) => {
      const t = store.tests[k];
      if (t && t.submitted) { done += 1; score += t.score || 0; }
    });
    A.R.forEach((r) => { if (store.readingSets[r.id] && store.readingSets[r.id].submitted) done += 1; });
    const total = 20 + A.R.length;
    return { done, total, pct: pct(done, total), avg: done ? Math.round((score / done) * 10) / 10 : 0 };
  }
  A.testStats = testStats;

  function overallPct() {
    const w = (writingStats().done + letterStats().done) / (A.W.length + A.L.length);
    const s = speakingStats().done / A.SP.length;
    const t = testStats().done / testStats().total;
    const v = vocabStats().mastered / A.V.length;
    return Math.round(((w + s + t + v) / 4) * 100);
  }
  A.overallPct = overallPct;

  /* ------------------------------- state -------------------------------- */
  const ui = {
    route: "dashboard", params: [],
    writingTopic: "all", writingQuery: "",
    libraryTag: "all", libraryQuery: "",
    skillsTab: "reading",
    check: null,
    readingAnswers: {},
    flash: { queue: [], index: 0, flipped: false, filter: "all", mode: "due" },
    mock: null,
    cleanup: [],
    letterTimer: null,
    speakingTimer: null,
    mediaRecorder: null,
    mediaStream: null,
    recordingUrl: null,
    studyStart: Date.now(),
    lastRoute: "dashboard",
    deferredPrompt: null
  };
  A.ui = ui;

  /* ---------------------------- settings/theme --------------------------- */
  function applySettings() {
    const st = store.settings;
    let theme = st.theme || "system";
    if (theme === "system") theme = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.font = st.font || "md";
    document.documentElement.dataset.motion = st.reduceMotion ? "reduce" : "";
    A.updateChrome();
  }
  A.applySettings = applySettings;

  A.toggleTheme = function () {
    const current = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    store.settings.theme = current === "dark" ? "light" : "dark";
    save(); applySettings();
  };

  /* ------------------------------- chrome -------------------------------- */
  const ROUTE_META = {
    dashboard: ["Không gian ôn tập", "Tổng quan"],
    writing: ["Writing · Part 1", "Viết lại câu"],
    writingDetail: ["Writing · Part 1", "Chi tiết câu"],
    letters: ["Writing · Part 2", "Viết thư"],
    letterDetail: ["Writing · Part 2", "Bài viết thư"],
    speaking: ["Speaking", "Luyện nói"],
    speakingDetail: ["Speaking", "Chủ đề nói"],
    skills: ["Reading & Listening", "Đọc – Nghe"],
    check: ["Answer checker", "Chấm đáp án"],
    readingDetail: ["Reading practice", "Bài đọc"],
    flashcards: ["Vocabulary", "Flashcard"],
    mock: ["Mock test", "Thi thử"],
    library: ["Tài liệu", "Thư viện"],
    stats: ["Tiến độ", "Thống kê"],
    settings: ["Tuỳ chỉnh", "Cài đặt"]
  };

  A.updateChrome = function () {
    const total = overallPct();
    const sideText = $("#sideProgressText");
    const sideBar = $("#sideProgressBar");
    if (sideText) sideText.textContent = total + "%";
    if (sideBar) sideBar.style.width = total + "%";
    const hint = $("#sideProgressHint");
    if (hint) {
      const w = writingStats(), v = vocabStats();
      hint.textContent = w.done === 0 ? "Bắt đầu với 1 câu viết nhé!" : (v.due > 0 ? `${v.due} thẻ từ vựng đang chờ ôn.` : "Tiếp tục giữ chuỗi ngày học!");
    }
    const streak = $("#sideStreak");
    if (streak) streak.textContent = calcStreak();
    const nw = $("#navWriting");
    if (nw) nw.textContent = `${writingStats().done}/${A.W.length}`;
    const nd = $("#navDue");
    if (nd) { const d = vocabStats().due; nd.textContent = d > 0 ? d : "✓"; nd.classList.toggle("is-zero", d === 0); }
  };

  function setActiveNav(route) {
    const map = { dashboard: "dashboard", writing: "writing", writingDetail: "writing", letters: "letters", letterDetail: "letters", speaking: "speaking", speakingDetail: "speaking", skills: "skills", check: "skills", readingDetail: "skills", flashcards: "flashcards", mock: "mock", library: "library", stats: "stats", settings: "settings" };
    const active = map[route] || "dashboard";
    $$("[data-nav]").forEach((el) => {
      const on = el.dataset.nav === active;
      el.classList.toggle("is-active", on);
      if (on) el.setAttribute("aria-current", "page"); else el.removeAttribute("aria-current");
    });
  }

  /* ------------------------------- router -------------------------------- */
  A.routes = {};
  A.register = function (name, fn) { A.routes[name] = fn; };

  A.renderHooks = [];
  A.onRender = function (fn) { A.renderHooks.push(fn); };

  A.actions = {};
  A.action = function (name, fn) { A.actions[name] = fn; };

  A.inputs = {};
  A.input = function (name, fn) { A.inputs[name] = fn; };

  A.changes = {};
  A.change = function (name, fn) { A.changes[name] = fn; };

  A.parseHash = function () {
    const raw = location.hash.replace(/^#\/?/, "");
    const parts = raw.split("/").filter(Boolean);
    return { name: parts[0] || "dashboard", params: parts.slice(1) };
  };

  A.go = function (hash) {
    if (location.hash === hash) A.render(); else location.hash = hash;
  };

  A.cleanup = function () {
    (ui.cleanup || []).forEach((fn) => { try { fn(); } catch (e) {} });
    ui.cleanup = [];
    if (ui.mediaRecorder && ui.mediaRecorder.state === "recording") {
      try { ui.mediaRecorder.stop(); } catch (e) {}
    }
    if (ui.mediaStream) { try { ui.mediaStream.getTracks().forEach((t) => t.stop()); } catch (e) {} ui.mediaStream = null; }
    if (ui.recordingUrl) { try { URL.revokeObjectURL(ui.recordingUrl); } catch (e) {} ui.recordingUrl = null; }
    ui.mediaRecorder = null;
    if (window.speechSynthesis) window.speechSynthesis.cancel();
  };

  function flushStudyTime() {
    if (document.hidden) { ui.studyStart = Date.now(); return; }
    const sec = Math.floor((Date.now() - ui.studyStart) / 1000);
    if (sec >= 5) addStudySeconds(Math.min(sec, 600));
    ui.studyStart = Date.now();
  }
  A.flushStudyTime = flushStudyTime;

  function resolveRoute(route) {
    const detail = { writing: "writingDetail", letters: "letterDetail", speaking: "speakingDetail", reading: "readingDetail" };
    if (route.params.length && detail[route.name] && A.routes[detail[route.name]]) {
      return detail[route.name];
    }
    return route.name;
  }

  A.render = function () {
    flushStudyTime();
    A.cleanup();
    const route = A.parseHash();
    ui.route = route.name;
    ui.params = route.params;
    const resolved = resolveRoute(route);
    const fn = A.routes[resolved] || A.routes.dashboard;
    const meta = ROUTE_META[resolved] || ROUTE_META.dashboard;
    const eyebrow = $("#pageEyebrow"), title = $("#pageTitle");
    if (eyebrow) eyebrow.textContent = meta[0];
    if (title) title.textContent = meta[1];
    document.title = `${meta[1]} · B1 Study Hub`;
    setActiveNav(route.name);
    document.body.classList.remove("nav-open");
    const view = $("#view");
    if (!view) return;
    view.innerHTML = fn ? fn(route.params) : "";
    A.updateChrome();
    window.scrollTo({ top: 0, behavior: "instant" in document.documentElement.style ? "instant" : "auto" });
    const resolvedRoute = { name: resolved, params: route.params };
    if (A.renderHooks) A.renderHooks.forEach((fn) => { try { fn(resolvedRoute); } catch (e) { console.warn(e); } });
    ui.studyStart = Date.now();
  };

  /* ------------------------------- toasts -------------------------------- */
  function toast(message, tone) {
    const stack = $("#toastStack");
    if (!stack) return;
    const el = document.createElement("div");
    el.className = "toast" + (tone ? " toast-" + tone : "");
    el.innerHTML = `${icon(tone === "bad" ? "alert" : tone === "info" ? "info" : "check-circle")}<span>${esc(message)}</span>`;
    stack.appendChild(el);
    setTimeout(() => { el.classList.add("is-out"); setTimeout(() => el.remove(), 260); }, 2600);
  }
  A.toast = toast;

  /* ------------------------------- modal --------------------------------- */
  function openModal(html, opts) {
    const root = $("#modalRoot");
    if (!root) return;
    root.innerHTML = `<div class="modal-backdrop" data-action="close-modal"><div class="modal ${(opts && opts.wide) ? "modal-wide" : ""}" role="dialog" aria-modal="true" aria-label="${esc((opts && opts.label) || "Hộp thoại")}">${html}</div></div>`;
    root.classList.add("is-open");
    document.body.classList.add("modal-open");
    const focus = root.querySelector("input, textarea, button, a");
    if (focus) setTimeout(() => focus.focus(), 30);
  }
  A.openModal = openModal;

  function closeModal() {
    const root = $("#modalRoot");
    if (!root) return;
    root.classList.remove("is-open");
    root.innerHTML = "";
    document.body.classList.remove("modal-open");
  }
  A.closeModal = closeModal;

  A.confirmModal = function (title, text, onYes, yesLabel) {
    openModal(`<div class="modal-head"><h3>${esc(title)}</h3><button class="icon-btn" data-action="close-modal" aria-label="Đóng">${icon("close")}</button></div>
      <p class="modal-text">${text}</p>
      <div class="modal-actions"><button class="btn btn-ghost" data-action="close-modal">Huỷ</button><button class="btn btn-danger" data-action="confirm-yes">${esc(yesLabel || "Đồng ý")}</button></div>`, { label: title });
    A.actions["confirm-yes"] = function () { closeModal(); onYes && onYes(); };
  };

  /* ---------------------------- UI fragments ----------------------------- */
  function bar(value, tone) {
    return `<div class="bar ${tone ? "bar-" + tone : ""}"><i style="width:${clamp(value, 0, 100)}%"></i></div>`;
  }
  A.bar = bar;

  function ring(value, label, sub, size) {
    const s = size || 132;
    const r = 48, c = 2 * Math.PI * r;
    const off = c * (1 - clamp(value, 0, 100) / 100);
    return `<div class="ring" style="--ring-size:${s}px">
      <svg viewBox="0 0 120 120" aria-hidden="true"><circle class="ring-track" cx="60" cy="60" r="${r}"/><circle class="ring-value" cx="60" cy="60" r="${r}" stroke-dasharray="${c}" stroke-dashoffset="${off}"/></svg>
      <div class="ring-text"><strong>${esc(label)}</strong>${sub ? `<small>${esc(sub)}</small>` : ""}</div>
    </div>`;
  }
  A.ring = ring;

  function chip(text, cls) { return `<span class="chip ${cls || ""}">${esc(text)}</span>`; }
  A.chip = chip;

  function empty(title, text, action) {
    return `<div class="empty-state"><span class="empty-icon">${icon("sparkles")}</span><h3>${esc(title)}</h3><p>${esc(text)}</p>${action || ""}</div>`;
  }
  A.empty = empty;

  function pageHead(eyebrow, title, sub, actions) {
    return `<div class="page-head"><div><p class="eyebrow">${esc(eyebrow)}</p><h2>${esc(title)}</h2>${sub ? `<p class="page-sub">${sub}</p>` : ""}</div>${actions ? `<div class="head-actions">${actions}</div>` : ""}</div>`;
  }
  A.pageHead = pageHead;

  function backLink(href, text) {
    return `<a class="back-link" href="${href}">${icon("arrow-left")}<span>${esc(text)}</span></a>`;
  }
  A.backLink = backLink;

  /* --------------------------- global handlers --------------------------- */
  document.addEventListener("click", function (e) {
    const el = e.target.closest("[data-action]");
    if (el) {
      const fn = A.actions[el.dataset.action];
      if (fn) {
        if (el.tagName === "BUTTON" || el.tagName === "A") e.preventDefault();
        fn(el, e);
        return;
      }
    }
    if (e.target.closest(".modal-backdrop") && !e.target.closest(".modal")) closeModal();
    if (e.target.closest("a[href^='#/']")) closeModal();
    if (e.target.closest("#sidebarBackdrop")) document.body.classList.remove("nav-open");
  });

  document.addEventListener("input", function (e) {
    const key = e.target.dataset.input;
    if (key && A.inputs[key]) A.inputs[key](e.target, e);
  });

  document.addEventListener("change", function (e) {
    const key = e.target.dataset.change;
    if (key && A.changes[key]) A.changes[key](e.target, e);
  });

  document.addEventListener("submit", function (e) {
    const form = e.target.closest("[data-form]");
    if (form && A.actions["submit-" + form.dataset.form]) {
      e.preventDefault();
      A.actions["submit-" + form.dataset.form](form, e);
    }
  });

  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (A.actions["open-search"]) A.actions["open-search"]();
      return;
    }
    if (e.key === "Escape") { closeModal(); document.body.classList.remove("nav-open"); }
    if (A.onKey) A.onKey(e);
  });

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) flushStudyTime(); else ui.studyStart = Date.now();
  });
  window.addEventListener("beforeunload", function () { flushStudyTime(); save(); });

  A.actions["close-modal"] = closeModal;
  A.actions["toggle-theme"] = A.toggleTheme;
  A.actions["toggle-sidebar"] = function () {
    document.body.classList.toggle("nav-open");
    const btn = $("#menuBtn");
    if (btn) btn.setAttribute("aria-expanded", document.body.classList.contains("nav-open") ? "true" : "false");
  };
  A.actions["close-sidebar"] = function () { document.body.classList.remove("nav-open"); };

  /* ------------------------------ speech --------------------------------- */
  A.speak = function (text, lang) {
    if (!window.speechSynthesis) { toast("Trình duyệt không hỗ trợ đọc văn bản.", "info"); return; }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(String(text || ""));
    u.lang = lang || "en-US";
    u.rate = 0.92;
    window.speechSynthesis.speak(u);
  };

  A.sound = function (ok) {
    if (!store.settings.sound) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.value = ok ? 660 : 220;
      g.gain.value = 0.05;
      o.connect(g); g.connect(ctx.destination);
      o.start();
      setTimeout(() => { o.stop(); ctx.close(); }, ok ? 140 : 180);
    } catch (e) {}
  };

  /* --------------------------- PWA install ------------------------------- */
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    ui.deferredPrompt = e;
    const btn = $("#installBtn");
    if (btn) btn.hidden = false;
  });
  A.installApp = async function () {
    if (!ui.deferredPrompt) { toast("Mở web bằng Chrome/Edge trên điện thoại để cài đặt.", "info"); return; }
    ui.deferredPrompt.prompt();
    const res = await ui.deferredPrompt.userChoice;
    if (res.outcome === "accepted") toast("Đã thêm B1 Study Hub vào màn hình chính!");
    ui.deferredPrompt = null;
  };

  return A;
})();
