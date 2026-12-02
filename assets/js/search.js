/* ==========================================================================
   B1 Study Hub — Tìm kiếm toàn cục
   ========================================================================== */
(function (A) {
  "use strict";
  const { icon, esc, normalize } = A;

  let INDEX = null;

  function buildIndex() {
    if (INDEX) return INDEX;
    const items = [];
    const add = (type, title, sub, href, ic, text, tone, external) => {
      items.push({
        type, title, sub, href, icon: ic, tone: tone || "violet", external: !!external,
        titleNorm: normalize(title),
        hay: normalize([title, sub, text].join(" "))
      });
    };

    A.W.forEach((w) => add("Viết câu", `Câu ${w.id}: ${w.prompt}`, w.topic, `#/writing/${w.id}`, "pen", `${w.prompt} ${w.hint} ${w.answers.join(" ")}`, "violet"));
    A.L.forEach((l) => add("Viết thư", l.title, l.topic, `#/letters/${l.id}`, "mail", `${l.title} ${l.task} ${l.points.join(" ")}`, "rose"));
    A.SP.forEach((s) => add("Luyện nói", s.question, s.topic, `#/speaking/${s.id}`, "mic", `${s.question} ${s.ideas.join(" ")} ${s.phrases.join(" ")}`, "rose"));
    A.V.forEach((v) => add("Từ vựng", v.word, `${v.vi} · ${v.topic}`, "#/flashcards", "cards", `${v.word} ${v.vi} ${v.ipa} ${v.example} ${v.topic}`, "amber"));
    A.R.forEach((r) => add("Bài đọc", r.title, `Reading · ${r.level}`, `#/reading/${r.id}`, "book", `${r.title} ${r.passage}`, "teal"));
    A.M.forEach((m) => add("Tài liệu", m.title, `${m.type} · ${m.tag}`, m.link, m.icon, `${m.title} ${m.desc} ${m.tag} ${m.type}`, "blue", true));

    [
      ["Tổng quan", "Trang chủ, lộ trình hôm nay", "#/dashboard", "grid"],
      ["Viết lại câu", "30 câu Writing Part 1", "#/writing", "pen"],
      ["Viết thư", "10 bài Writing Part 2", "#/letters", "mail"],
      ["Luyện nói", "10 chủ đề Speaking", "#/speaking", "mic"],
      ["Đọc – Nghe", "Reading, Listening, chấm đáp án", "#/skills", "headphones"],
      ["Flashcard", "96 từ vựng B1", "#/flashcards", "cards"],
      ["Thi thử", "Bài thi 45 phút", "#/mock", "timer"],
      ["Thư viện", "Tài liệu Google Drive", "#/library", "book"],
      ["Thống kê", "Tiến độ và lịch sử học", "#/stats", "chart"],
      ["Cài đặt", "Giao diện, mục tiêu, dữ liệu", "#/settings", "settings"]
    ].forEach(([title, sub, href, ic]) => add("Trang", title, sub, href, ic, sub, "blue"));

    INDEX = items;
    return INDEX;
  }

  function resultsFor(query) {
    const q = normalize(String(query || "").trim());
    if (!q) return [];
    const tokens = q.split(/\s+/).filter(Boolean);
    const scored = [];
    buildIndex().forEach((item) => {
      if (!tokens.every((t) => item.hay.includes(t))) return;
      let score = 10;
      if (item.titleNorm === q) score = 120;
      else if (item.titleNorm.startsWith(q)) score = 90;
      else if (item.titleNorm.includes(q)) score = 60;
      else if (tokens.every((t) => item.titleNorm.includes(t))) score = 45;
      score += Math.max(0, 12 - item.title.length / 20);
      scored.push({ item, score });
    });
    return scored.sort((a, b) => b.score - a.score).slice(0, 40).map((x) => x.item);
  }

  function resultHtml(items, query) {
    if (!query) {
      return `<div class="search-empty">
        <span class="search-empty-icon">${icon("search")}</span>
        <p>Gõ từ khoá để tìm trong 30 câu viết, 10 thư mẫu, 10 chủ đề nói, 96 từ vựng và tài liệu.</p>
        <div class="search-suggest">
          <button data-action="search-suggest" data-q="unless">unless</button>
          <button data-action="search-suggest" data-q="environment">environment</button>
          <button data-action="search-suggest" data-q="accommodation">accommodation</button>
          <button data-action="search-suggest" data-q="listening">listening</button>
          <button data-action="search-suggest" data-q="điều kiện">điều kiện</button>
        </div>
      </div>`;
    }
    if (!items.length) {
      return `<div class="search-empty"><span class="search-empty-icon">${icon("alert")}</span><p>Không tìm thấy kết quả cho “${esc(query)}”. Thử từ khoá ngắn hơn hoặc tiếng Anh.</p></div>`;
    }
    return `<div class="search-count">${items.length} kết quả cho “${esc(query)}”</div>
      <div class="search-result-list">${items.map((it) => `<a class="search-result" href="${it.href}" ${it.external ? 'target="_blank" rel="noopener"' : ""}>
        <span class="search-result-icon tone-${it.tone}">${icon(it.icon)}</span>
        <span class="search-result-body"><strong>${esc(it.title)}</strong><small>${esc(it.type)} · ${esc(it.sub)}</small></span>
        ${it.external ? icon("external") : icon("arrow-right")}
      </a>`).join("")}</div>`;
  }

  function update(query) {
    const box = A.$("#searchResults");
    if (!box) return;
    box.innerHTML = resultHtml(resultsFor(query), query);
  }

  A.actions["open-search"] = function () {
    A.openModal(`
      <div class="search-modal-head">
        ${icon("search")}
        <input id="globalSearchInput" type="search" placeholder="Tìm câu viết, từ vựng, chủ đề nói, tài liệu…" autocomplete="off" data-input="global-search" aria-label="Tìm kiếm toàn bộ nội dung" />
        <button class="icon-btn" data-action="close-modal" aria-label="Đóng">${icon("close")}</button>
      </div>
      <div class="search-results" id="searchResults"></div>
      <div class="search-foot"><span><kbd>Esc</kbd> đóng</span><span><kbd>Enter</kbd> mở kết quả đầu tiên</span></div>
    `, { label: "Tìm kiếm", wide: true });

    const input = A.$("#globalSearchInput");
    if (input) {
      input.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          const first = A.$("#searchResults .search-result");
          if (first) { e.preventDefault(); first.click(); }
        }
      });
    }
    update("");
  };

  A.inputs["global-search"] = A.debounce(function (el) {
    update(el.value);
  }, 120);

  A.actions["search-suggest"] = function (el) {
    const input = A.$("#globalSearchInput");
    if (input) { input.value = el.dataset.q || ""; update(input.value); input.focus(); }
  };
})(window.B1App);
