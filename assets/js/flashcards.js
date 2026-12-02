/* ==========================================================================
   B1 Study Hub — Flashcards & sổ từ vựng
   ========================================================================== */
(function (A) {
  "use strict";
  const { icon, esc, pct, bar, pageHead, store, ui } = A;

  const TOPICS = Array.from(new Set(A.V.map((v) => v.topic))).sort();

  function newCount() {
    return A.V.filter((v) => { const p = store.vocab[v.id]; return !p || !p.reps; }).length;
  }

  function buildQueue() {
    const now = Date.now();
    let pool = A.V.slice();
    if (ui.flash.filter !== "all") pool = pool.filter((v) => v.topic === ui.flash.filter);
    if (ui.flash.mode === "new") pool = pool.filter((v) => { const p = store.vocab[v.id]; return !p || !p.reps; });
    else if (ui.flash.mode === "hard") pool = pool.filter((v) => { const p = store.vocab[v.id]; return p && p.lapses > 0; });
    else pool = pool.filter((v) => { const p = store.vocab[v.id]; return !p || !p.reps || (p.due && p.due <= now); });
    ui.flash.queue = A.shuffle(pool).slice(0, 20);
    ui.flash.index = 0;
    ui.flash.flipped = false;
    ui.flash.done = ui.flash.queue.length === 0;
  }

  function currentCard() {
    return ui.flash.queue[ui.flash.index] || null;
  }

  function rate(rating) {
    const card = currentCard();
    if (!card) return;
    const p = store.vocab[card.id] || (store.vocab[card.id] = { box: 0, reps: 0, lapses: 0 });
    const box = p.box || 0;
    const day = 86400000;
    p.reps = (p.reps || 0) + 1;
    p.last = Date.now();
    if (rating === 1) {
      p.box = 0;
      p.lapses = (p.lapses || 0) + 1;
      p.due = Date.now() + 5 * 60000;
    } else if (rating === 2) {
      p.box = Math.max(1, box);
      p.due = Date.now() + 1 * day;
    } else if (rating === 3) {
      p.box = Math.min(5, box + 1);
      const days = [1, 2, 4, 7, 15][Math.min(p.box, 4)];
      p.due = Date.now() + days * day;
    } else {
      p.box = Math.min(5, box + 2);
      const days = [3, 7, 14, 30, 60][Math.min(p.box, 4)];
      p.due = Date.now() + days * day;
    }
    A.save();
    A.logActivity("vocab", 1, rating >= 2);
    A.sound(rating >= 2);
    ui.flash.index += 1;
    ui.flash.flipped = false;
    if (ui.flash.index >= ui.flash.queue.length) ui.flash.done = true;
    A.render();
  }
  A.rateCard = rate;

  function cardHtml(card) {
    const p = store.vocab[card.id] || {};
    return `<div class="flash-stage">
      <button class="flash-card ${ui.flash.flipped ? "is-flipped" : ""}" data-action="flip-card" aria-label="Lật thẻ">
        <div class="flash-face flash-front">
          <span class="flash-topic">${esc(card.topic)}</span>
          <strong class="flash-word">${esc(card.word)}</strong>
          <span class="flash-ipa">${esc(card.ipa)} <em>${esc(card.pos)}</em></span>
          <span class="flash-hint">${icon("refresh")} Bấm hoặc nhấn Space để xem nghĩa</span>
        </div>
        <div class="flash-face flash-back">
          <span class="flash-topic">${esc(card.topic)}</span>
          <strong class="flash-vi">${esc(card.vi)}</strong>
          <p class="flash-example">${esc(card.example)}</p>
          <span class="flash-ipa">${esc(card.word)} · ${esc(card.ipa)}</span>
          <span class="flash-hint">${icon("volume")} Nghe lại</span>
        </div>
      </button>
      <button class="btn btn-sm btn-ghost flash-tts" data-action="tts-card" data-id="${card.id}">${icon("volume")} Phát âm</button>
    </div>
    <div class="rating-row ${ui.flash.flipped ? "" : "is-hidden"}">
      <button class="rate-btn rate-again" data-action="rate-card" data-rate="1"><strong>Again</strong><small>&lt; 10 phút</small></button>
      <button class="rate-btn rate-hard" data-action="rate-card" data-rate="2"><strong>Hard</strong><small>1 ngày</small></button>
      <button class="rate-btn rate-good" data-action="rate-card" data-rate="3"><strong>Good</strong><small>${Math.min(5, ((p.box || 0) + 1))} ngày</small></button>
      <button class="rate-btn rate-easy" data-action="rate-card" data-rate="4"><strong>Easy</strong><small>lâu hơn</small></button>
    </div>
    <p class="key-hint">Phím tắt: <kbd>Space</kbd> lật thẻ · <kbd>1</kbd> Again · <kbd>2</kbd> Hard · <kbd>3</kbd> Good · <kbd>4</kbd> Easy</p>`;
  }

  A.register("flashcards", function () {
    if (!ui.flash.built) { buildQueue(); ui.flash.built = true; }
    const v = A.vocabStats();
    const n = newCount();
    const card = currentCard();
    const total = ui.flash.queue.length;
    const idx = Math.min(ui.flash.index, total);
    const progress = total ? Math.round((idx / total) * 100) : 0;

    let main;
    if (ui.flash.done || !card) {
      main = `<div class="flash-done">${icon("award")}<h3>Hoàn thành lượt ôn này!</h3><p>Bạn đã đi qua ${total} thẻ. Quay lại sau để ôn tiếp theo lịch spaced repetition.</p>
        <div class="flash-done-actions">
          <button class="btn btn-primary" data-action="rebuild-flash" data-mode="due">${icon("refresh")} Ôn thẻ đến hạn</button>
          <button class="btn btn-ghost" data-action="rebuild-flash" data-mode="new">${icon("sparkles")} Học từ mới</button>
          <button class="btn btn-ghost" data-action="rebuild-flash" data-mode="hard">${icon("flame")} Ôn từ khó</button>
        </div></div>`;
    } else {
      main = `${cardHtml(card)}`;
    }

    const book = A.V.slice(0, 12).map((x) => `<button class="vocab-chip" data-action="open-vocab" data-id="${x.id}"><strong>${esc(x.word)}</strong><span>${esc(x.vi)}</span></button>`).join("");

    return `
      ${pageHead("Vocabulary", "Flashcard B1", "96 từ vựng theo 12 chủ đề, ôn theo lịch spaced repetition. Lật thẻ, tự đánh giá và hệ thống sẽ nhắc bạn ôn lại đúng lúc.", `<button class="btn btn-ghost" data-action="all-vocab">${icon("book")} Sổ từ vựng</button>`)}
      <div class="flash-stats">
        <div class="flash-stat"><span>${icon("clock")}</span><strong>${v.due}</strong><small>đến hạn ôn</small></div>
        <div class="flash-stat"><span>${icon("sparkles")}</span><strong>${n}</strong><small>từ mới</small></div>
        <div class="flash-stat"><span>${icon("award")}</span><strong>${v.mastered}</strong><small>đã thuộc</small></div>
        <div class="flash-stat"><span>${icon("layers")}</span><strong>${v.total}</strong><small>tổng số từ</small></div>
      </div>
      <div class="flash-toolbar">
        <div class="segmented">
          <button class="${ui.flash.mode === "due" ? "is-active" : ""}" data-action="flash-mode" data-mode="due">Đến hạn</button>
          <button class="${ui.flash.mode === "new" ? "is-active" : ""}" data-action="flash-mode" data-mode="new">Từ mới</button>
          <button class="${ui.flash.mode === "hard" ? "is-active" : ""}" data-action="flash-mode" data-mode="hard">Từ khó</button>
          <button class="${ui.flash.mode === "all" ? "is-active" : ""}" data-action="flash-mode" data-mode="all">Tất cả</button>
        </div>
        <select class="select" data-change="flash-topic" aria-label="Lọc theo chủ đề">
          <option value="all">Tất cả chủ đề</option>
          ${TOPICS.map((t) => `<option value="${esc(t)}" ${ui.flash.filter === t ? "selected" : ""}>${esc(t)}</option>`).join("")}
        </select>
      </div>
      <div class="flash-progress">
        <div class="flash-progress-top"><span>Tiến độ lượt này</span><strong>${idx}/${total}</strong></div>
        ${bar(progress, "amber")}
      </div>
      ${main}
      <section class="card vocab-book">
        <div class="card-head"><div><p class="eyebrow">Sổ từ vựng</p><h3>12 từ đầu tiên</h3></div><button class="text-link" data-action="all-vocab">Xem tất cả 96 từ ${icon("arrow-right")}</button></div>
        <div class="vocab-chips">${book}</div>
      </section>
    `;
  });

  A.actions["flip-card"] = function () {
    ui.flash.flipped = !ui.flash.flipped;
    A.render();
  };

  A.actions["rate-card"] = function (el) { rate(Number(el.dataset.rate)); };

  A.actions["tts-card"] = function (el) {
    const card = A.V.find((v) => v.id === Number(el.dataset.id)) || currentCard();
    if (card) A.speak(card.word);
  };

  A.actions["flash-mode"] = function (el) {
    ui.flash.mode = el.dataset.mode;
    ui.flash.built = false;
    ui.flash.done = false;
    buildQueue();
    ui.flash.built = true;
    A.render();
  };

  A.changes["flash-topic"] = function (el) {
    ui.flash.filter = el.value;
    ui.flash.built = false;
    ui.flash.done = false;
    buildQueue();
    ui.flash.built = true;
    A.render();
  };

  A.actions["rebuild-flash"] = function (el) {
    ui.flash.mode = el.dataset.mode || "due";
    ui.flash.done = false;
    ui.flash.built = false;
    buildQueue();
    ui.flash.built = true;
    A.render();
  };

  A.actions["open-vocab"] = function (el) {
    const v = A.V.find((x) => x.id === Number(el.dataset.id));
    if (!v) return;
    const p = store.vocab[v.id] || {};
    A.openModal(`<div class="modal-head"><h3>${esc(v.word)}</h3><button class="icon-btn" data-action="close-modal" aria-label="Đóng">${icon("close")}</button></div>
      <div class="vocab-modal">
        <div class="vocab-modal-top"><span class="chip">${esc(v.topic)}</span><span class="ipa">${esc(v.ipa)}</span><span class="pos">${esc(v.pos)}</span></div>
        <p class="vocab-vi">${esc(v.vi)}</p>
        <p class="vocab-example">“${esc(v.example)}”</p>
        <div class="vocab-meta"><span>Box ${p.box || 0}/5</span><span>${p.reps || 0} lần ôn</span><span>${p.due ? "Ôn lại: " + A.fmtWhen(p.due) : "Chưa học"}</span></div>
        <button class="btn btn-primary" data-action="tts-card" data-id="${v.id}">${icon("volume")} Phát âm</button>
      </div>`, { label: v.word });
  };

  A.actions["all-vocab"] = function () {
    const groups = TOPICS.map((t) => {
      const list = A.V.filter((v) => v.topic === t);
      return `<div class="vocab-group"><h4>${esc(t)} <span>${list.length}</span></h4><div class="vocab-list">${list.map((v) => `<button class="vocab-row" data-action="open-vocab" data-id="${v.id}"><strong>${esc(v.word)}</strong><span>${esc(v.vi)}</span><small>${esc(v.ipa)}</small></button>`).join("")}</div></div>`;
    }).join("");
    A.openModal(`<div class="modal-head"><h3>Sổ từ vựng B1 · ${A.V.length} từ</h3><button class="icon-btn" data-action="close-modal" aria-label="Đóng">${icon("close")}</button></div>
      <div class="vocab-modal-scroll">${groups}</div>`, { wide: true, label: "Sổ từ vựng" });
  };

  A.onKey = function (e) {
    if (ui.route !== "flashcards" || document.body.classList.contains("modal-open")) return;
    if (e.target.matches("input, textarea, select")) return;
    if (e.code === "Space") { e.preventDefault(); ui.flash.flipped = !ui.flash.flipped; A.render(); }
    else if (["1", "2", "3", "4"].includes(e.key) && ui.flash.flipped) { e.preventDefault(); rate(Number(e.key)); }
  };
})(window.B1App);
