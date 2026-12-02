/* ==========================================================================
   B1 Study Hub — Writing Part 1 & Part 2
   ========================================================================== */
(function (A) {
  "use strict";
  const { icon, esc, pct, bar, chip, pageHead, backLink, store, ui, normalizeSentence } = A;

  /* ----------------------------- timer dùng chung ------------------------ */
  A.createTimer = function (opts) {
    let remaining = opts.seconds;
    let handle = null;
    let running = false;
    const api = {
      get remaining() { return remaining; },
      get running() { return running; },
      start() {
        if (running || remaining <= 0) return;
        running = true;
        handle = setInterval(() => {
          remaining -= 1;
          if (opts.onTick) opts.onTick(remaining);
          if (remaining <= 0) {
            api.pause();
            if (opts.onDone) opts.onDone();
          }
        }, 1000);
        if (opts.onTick) opts.onTick(remaining);
      },
      pause() {
        running = false;
        if (handle) clearInterval(handle);
        handle = null;
      },
      reset(sec) {
        api.pause();
        remaining = sec == null ? opts.seconds : sec;
        if (opts.onTick) opts.onTick(remaining);
      },
      destroy() { api.pause(); }
    };
    ui.cleanup.push(api.destroy);
    if (opts.onTick) opts.onTick(remaining);
    return api;
  };

  /* --------------------------- chấm câu viết ----------------------------- */
  function evaluate(item, input) {
    const raw = String(input || "").trim();
    if (!raw) return { status: "empty" };
    const user = normalizeSentence(raw);
    const startRaw = String(item.start || "").trim();
    const candidates = [];
    item.answers.forEach((a) => {
      candidates.push({ raw: a, norm: normalizeSentence(a) });
      if (startRaw && a.toLowerCase().startsWith(startRaw.toLowerCase())) {
        const rest = a.slice(startRaw.length).trim();
        if (rest) candidates.push({ raw: a, norm: normalizeSentence(rest), remainder: true });
      }
    });
    const exact = candidates.find((c) => c.norm === user);
    if (exact) return { status: "correct", expected: exact.raw, distance: 0 };
    let best = { distance: 9999, candidate: candidates[0] };
    candidates.forEach((c) => {
      const d = A.levenshtein(user, c.norm);
      if (d < best.distance) best = { distance: d, candidate: c };
    });
    const ratio = 1 - best.distance / Math.max(user.length, best.candidate.norm.length, 1);
    if (best.distance <= 2 || ratio >= 0.94) {
      return { status: "almost", expected: best.candidate.raw, distance: best.distance, ratio };
    }
    return { status: "wrong", expected: candidates[0].raw, distance: best.distance, ratio };
  }
  A.evaluateWriting = evaluate;

  function writingStatus(id) {
    const p = store.writing[id];
    if (!p || !p.attempts) return "new";
    if (p.last === true) return "done";
    return "review";
  }

  function resultHtml(item, p) {
    if (!p || !p.lastAnswer) return `<div class="result-placeholder">${icon("edit")}<p>Viết câu trả lời của bạn rồi bấm <strong>Kiểm tra</strong> để xem đáp án và giải thích.</p></div>`;
    const r = evaluate(item, p.lastAnswer);
    const cls = r.status === "correct" ? "good" : r.status === "almost" ? "warn" : "bad";
    const title = r.status === "correct" ? "Chính xác! 🎉" : r.status === "almost" ? "Gần đúng — kiểm tra lại một chút" : "Chưa đúng — xem đáp án nhé";
    const other = item.answers.slice(1);
    return `<div class="result-box result-${cls}">
      <div class="result-head"><span class="result-badge">${icon(r.status === "correct" ? "check-circle" : r.status === "almost" ? "alert" : "alert")}</span><div><strong>${title}</strong><small>${r.status === "correct" ? "Bạn đã dùng đúng cấu trúc." : "So sánh với đáp án mẫu bên dưới."}</small></div></div>
      <div class="answer-block">
        <span class="answer-label">Đáp án mẫu</span>
        <p class="answer-text">${esc(r.expected)}</p>
        ${other.length ? `<details class="answer-more"><summary>Các cách viết khác được chấp nhận</summary><ul>${other.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></details>` : ""}
      </div>
      <div class="explain-block"><span class="answer-label">Vì sao?</span><p>${esc(item.explain)}</p><code>${esc(item.pattern)}</code></div>
      <div class="result-actions">
        ${r.status === "almost" ? `<button class="btn btn-sm btn-ghost" data-action="force-correct" data-id="${item.id}">${icon("check")} Tính là đúng</button>` : ""}
        <button class="btn btn-sm btn-ghost" data-action="try-writing" data-id="${item.id}">${icon("refresh")} Thử lại</button>
        <a class="btn btn-sm btn-primary" href="#/writing/${item.id < A.W.length ? item.id + 1 : 1}">Câu tiếp ${icon("arrow-right")}</a>
      </div>
    </div>`;
  }

  function topicOptions() {
    return Array.from(new Set(A.W.map((w) => w.topic))).sort((a, b) => a.localeCompare(b, "vi"));
  }

  /* ----------------------------- danh sách câu --------------------------- */
  A.register("writing", function () {
    const stats = A.writingStats();
    const topics = topicOptions();
    let list = A.W.slice();
    if (ui.writingTopic !== "all") list = list.filter((w) => w.topic === ui.writingTopic);
    if (ui.writingQuery) {
      const q = A.normalize(ui.writingQuery);
      list = list.filter((w) => A.normalize(w.prompt + " " + w.topic + " " + w.answers.join(" ")).includes(q));
    }
    const cards = list.map((w) => {
      const st = writingStatus(w.id);
      const p = store.writing[w.id] || {};
      return `<a class="writing-card status-${st}" href="#/writing/${w.id}">
        <div class="writing-card-top">
          <span class="writing-number">${String(w.id).padStart(2, "0")}</span>
          <span class="status-dot" title="${st === "done" ? "Đã làm đúng" : st === "review" ? "Cần ôn lại" : "Chưa làm"}"></span>
          ${p.star ? `<span class="star-on">${icon("star")}</span>` : ""}
        </div>
        <p class="writing-prompt">${esc(w.prompt)}</p>
        <div class="writing-card-foot"><span class="chip chip-xs">${esc(w.topic)}</span><span>${st === "done" ? "Đã đúng" : st === "review" ? "Cần ôn" : "Chưa làm"}</span></div>
      </a>`;
    }).join("");

    return `
      ${pageHead("Writing · Part 1", "30 câu viết lại câu", "Gõ câu trả lời, hệ thống chấm tự động và giải thích cấu trúc. Mỗi câu có nhiều cách viết được chấp nhận.", `<button class="btn btn-primary" data-action="random-writing">${icon("shuffle")} Luyện ngẫu nhiên</button>`)}
      <div class="overview-strip">
        <div><strong>${stats.done}/${stats.total}</strong><span>câu đã đúng</span></div>
        <div><strong>${pct(stats.correct, stats.attempts)}%</strong><span>độ chính xác</span></div>
        <div><strong>${stats.starred}</strong><span>câu đánh dấu</span></div>
        <div class="overview-progress">${bar(stats.pct, "violet")}</div>
      </div>
      <div class="toolbar">
        <label class="search-field">${icon("search")}<input type="search" placeholder="Tìm câu, chủ đề, cấu trúc…" value="${esc(ui.writingQuery)}" data-input="writing-search" /></label>
        <div class="chips scroll-x">
          <button class="chip-btn ${ui.writingTopic === "all" ? "is-active" : ""}" data-action="writing-topic" data-topic="all">Tất cả</button>
          ${topics.map((t) => `<button class="chip-btn ${ui.writingTopic === t ? "is-active" : ""}" data-action="writing-topic" data-topic="${esc(t)}">${esc(t)}</button>`).join("")}
        </div>
      </div>
      ${list.length ? `<div class="writing-grid">${cards}</div>` : A.empty("Không tìm thấy câu phù hợp", "Thử từ khoá khác hoặc chọn chủ đề khác.", `<button class="btn btn-ghost" data-action="writing-topic" data-topic="all">Xoá bộ lọc</button>`)}
    `;
  });

  /* ------------------------------ chi tiết câu --------------------------- */
  A.register("writingDetail", function (params) {
    const id = Number(params[0]) || 1;
    const item = A.W.find((w) => w.id === id) || A.W[0];
    const p = store.writing[item.id] || {};
    const st = writingStatus(item.id);
    const draft = p.draft != null ? p.draft : (p.lastAnswer || "");
    const prev = item.id > 1 ? item.id - 1 : A.W.length;
    const next = item.id < A.W.length ? item.id + 1 : 1;

    return `
      ${backLink("#/writing", "Danh sách 30 câu")}
      <div class="detail-layout">
        <section class="card study-card">
          <div class="card-head">
            <div class="detail-title"><span class="writing-number big">${String(item.id).padStart(2, "0")}</span><div><p class="eyebrow">${esc(item.topic)}</p><h2>Câu ${item.id} / ${A.W.length}</h2></div></div>
            <button class="icon-btn star-btn ${p.star ? "is-on" : ""}" data-action="star-writing" data-id="${item.id}" aria-label="Đánh dấu câu khó" title="Đánh dấu câu khó">${icon("star")}</button>
          </div>

          <div class="prompt-block">
            <span class="answer-label">Đề bài</span>
            <p class="prompt-text">${esc(item.prompt)}</p>
          </div>

          <label class="answer-label" for="writingAnswer">Câu trả lời của bạn</label>
          <div class="answer-input-wrap">
            <span class="answer-start">${esc(item.start)}</span>
            <textarea id="writingAnswer" rows="3" spellcheck="true" placeholder="Viết phần còn lại của câu…" data-input="writing-answer" data-id="${item.id}">${esc(draft)}</textarea>
          </div>
          <div class="input-hint-row"><span>${icon("info")} Không cần gõ dấu câu cuối câu. Hệ thống bỏ qua khác biệt nhỏ.</span><button class="text-link" data-action="toggle-hint">${icon("eye")} Gợi ý</button></div>
          <div class="hint-box" id="writingHint" hidden><strong>Gợi ý:</strong> ${esc(item.hint)}</div>

          <div class="study-actions">
            <button class="btn btn-primary" data-action="check-writing" data-id="${item.id}">${icon("check")} Kiểm tra</button>
            <button class="btn btn-ghost" data-action="try-writing" data-id="${item.id}">${icon("refresh")} Làm lại</button>
            <a class="btn btn-ghost" href="#/writing/${next}">Câu tiếp ${icon("arrow-right")}</a>
          </div>

          <div id="writingResult">${resultHtml(item, p)}</div>
        </section>

        <aside class="detail-side">
          <section class="card side-card">
            <div class="card-head"><h3>${icon("target")} Cấu trúc cần nhớ</h3></div>
            <code class="pattern-box">${esc(item.pattern)}</code>
            <p class="side-note">${esc(item.explain)}</p>
            <button class="btn btn-sm btn-ghost btn-block" data-action="speak-writing" data-id="${item.id}">${icon("volume")} Nghe đề bài</button>
          </section>
          <section class="card side-card">
            <div class="card-head"><h3>${icon("chart")} Tiến độ câu này</h3></div>
            <div class="mini-stats">
              <div><strong>${p.attempts || 0}</strong><span>lần thử</span></div>
              <div><strong>${p.correct || 0}</strong><span>lần đúng</span></div>
              <div><strong>${p.last === true ? "✓" : p.last === false ? "↻" : "—"}</strong><span>gần nhất</span></div>
            </div>
            <div class="status-line status-${st}"><span class="status-dot"></span>${st === "done" ? "Bạn đã làm đúng câu này" : st === "review" ? "Cần ôn lại câu này" : "Chưa làm câu này"}</div>
          </section>
          <section class="card side-card">
            <div class="card-head"><h3>${icon("layers")} Điều hướng</h3></div>
            <div class="nav-pair">
              <a class="btn btn-sm btn-ghost" href="#/writing/${prev}">${icon("arrow-left")} Câu ${prev}</a>
              <a class="btn btn-sm btn-ghost" href="#/writing/${next}">Câu ${next} ${icon("arrow-right")}</a>
            </div>
            <a class="text-link" href="#/writing">Xem tất cả 30 câu ${icon("arrow-right")}</a>
          </section>
        </aside>
      </div>
    `;
  });

  /* ----------------------------- hành động câu --------------------------- */
  A.actions["writing-topic"] = function (el) {
    ui.writingTopic = el.dataset.topic || "all";
    A.render();
  };

  A.inputs["writing-search"] = A.debounce(function (el) {
    ui.writingQuery = el.value;
    const pos = el.selectionStart;
    A.render();
    const next = document.querySelector('[data-input="writing-search"]');
    if (next) { next.focus(); try { next.setSelectionRange(pos, pos); } catch (e) {} }
  }, 240);

  A.inputs["writing-answer"] = function (el) {
    const id = Number(el.dataset.id);
    const p = store.writing[id] || (store.writing[id] = { attempts: 0, correct: 0 });
    p.draft = el.value;
    A.save();
  };

  A.actions["toggle-hint"] = function () {
    const box = A.$("#writingHint");
    if (box) box.hidden = !box.hidden;
  };

  A.actions["check-writing"] = function (el) {
    const id = Number(el.dataset.id);
    const item = A.W.find((w) => w.id === id);
    const input = A.$("#writingAnswer");
    if (!item || !input) return;
    const value = input.value.trim();
    if (!value) { A.toast("Hãy viết câu trả lời trước nhé!", "info"); input.focus(); return; }
    const r = evaluate(item, value);
    const p = store.writing[id] || (store.writing[id] = { attempts: 0, correct: 0 });
    p.attempts = (p.attempts || 0) + 1;
    p.lastAnswer = value;
    p.draft = value;
    p.updated = Date.now();
    if (r.status === "correct") {
      p.correct = (p.correct || 0) + 1;
      p.last = true;
      A.logActivity("writing", 2, true);
      A.sound(true);
      A.toast("Chính xác! +2 điểm hôm nay.");
    } else {
      p.last = false;
      A.logActivity("writing", 1, false);
      A.sound(false);
      A.toast(r.status === "almost" ? "Gần đúng rồi — xem lại đáp án." : "Chưa đúng — đọc giải thích bên dưới.", "info");
    }
    A.save();
    const result = A.$("#writingResult");
    if (result) result.innerHTML = resultHtml(item, p);
    const mini = A.$$(".side-card .mini-stats strong");
    if (mini.length >= 3) {
      mini[0].textContent = p.attempts || 0;
      mini[1].textContent = p.correct || 0;
      mini[2].textContent = p.last === true ? "✓" : p.last === false ? "↻" : "—";
    }
    A.updateChrome();
  };

  A.actions["force-correct"] = function (el) {
    const id = Number(el.dataset.id);
    const p = store.writing[id];
    if (!p) return;
    p.correct = (p.correct || 0) + 1;
    p.last = true;
    A.save();
    const item = A.W.find((w) => w.id === id);
    const result = A.$("#writingResult");
    if (result && item) result.innerHTML = resultHtml(item, p);
    A.toast("Đã ghi nhận câu trả lời của bạn.");
    A.updateChrome();
  };

  A.actions["try-writing"] = function (el) {
    const id = Number(el.dataset.id);
    const p = store.writing[id];
    if (p) { p.draft = ""; p.lastAnswer = ""; p.last = null; A.save(); }
    const input = A.$("#writingAnswer");
    if (input) { input.value = ""; input.focus(); }
    const result = A.$("#writingResult");
    const item = A.W.find((w) => w.id === id);
    if (result && item) result.innerHTML = resultHtml(item, null);
  };

  A.actions["star-writing"] = function (el) {
    const id = Number(el.dataset.id);
    const p = store.writing[id] || (store.writing[id] = { attempts: 0, correct: 0 });
    p.star = !p.star;
    A.save();
    el.classList.toggle("is-on", !!p.star);
    A.toast(p.star ? "Đã đánh dấu câu khó." : "Đã bỏ đánh dấu.");
    A.updateChrome();
  };

  A.actions["random-writing"] = function () {
    const pool = ui.writingTopic === "all" ? A.W : A.W.filter((w) => w.topic === ui.writingTopic);
    const item = A.sample(pool.length ? pool : A.W);
    A.go(`#/writing/${item.id}`);
  };

  A.actions["speak-writing"] = function (el) {
    const item = A.W.find((w) => w.id === Number(el.dataset.id));
    if (item) A.speak(item.prompt + ". " + item.answers[0]);
  };

  /* ----------------------------- danh sách thư --------------------------- */
  A.register("letters", function () {
    const stats = A.letterStats();
    return `
      ${pageHead("Writing · Part 2", "10 bài viết thư mẫu", "Mỗi bài có đề luyện, dàn ý, cụm từ hữu ích và bài mẫu 120–150 từ. Tự viết trước, sau đó so sánh.", `<a class="btn btn-ghost" href="#/writing">${icon("pen")} Luyện viết câu</a>`)}
      <div class="overview-strip">
        <div><strong>${stats.done}/${stats.total}</strong><span>bài đã hoàn thành</span></div>
        <div><strong>120–150</strong><span>từ mỗi bài</span></div>
        <div><strong>30′</strong><span>thời gian gợi ý</span></div>
        <div class="overview-progress">${bar(stats.pct, "rose")}</div>
      </div>
      <div class="letter-grid">
        ${A.L.map((l) => {
          const p = store.letters[l.id] || {};
          return `<a class="letter-card ${p.completed ? "is-complete" : ""}" href="#/letters/${l.id}">
            <div class="letter-thumb"><img src="${A.data.letterImage(l.imageId)}" alt="Minh hoạ bài viết: ${esc(l.title)}" loading="lazy" /></div>
            <div class="letter-body">
              <div class="letter-top"><span class="chip chip-xs">${esc(l.topic)}</span>${p.completed ? `<span class="done-tag">${icon("check")} Đã xong</span>` : ""}</div>
              <h3>${esc(l.title)}</h3>
              <p>${esc(l.task)}</p>
              <span class="text-link">Xem đề & viết bài ${icon("arrow-right")}</span>
            </div>
          </a>`;
        }).join("")}
      </div>
    `;
  });

  /* ------------------------------ chi tiết thư --------------------------- */
  A.register("letterDetail", function (params) {
    const id = Number(params[0]) || 1;
    const l = A.L.find((x) => x.id === id) || A.L[0];
    const p = store.letters[l.id] || {};
    const draft = p.draft || "";
    const words = (draft.trim() ? draft.trim().split(/\s+/).length : 0);
    const self = p.self || {};

    return `
      ${backLink("#/letters", "Danh sách bài viết thư")}
      <div class="detail-layout letter-layout">
        <section class="card study-card">
          <div class="card-head">
            <div class="detail-title"><span class="writing-number big">${String(l.id).padStart(2, "0")}</span><div><p class="eyebrow">${esc(l.topic)}</p><h2>${esc(l.title)}</h2></div></div>
            <div class="timer-pill" id="letterClock">${icon("clock")} 30:00</div>
          </div>
          <div class="prompt-block">
            <span class="answer-label">Đề bài</span>
            <p class="prompt-text">${esc(l.task)}</p>
            <ul class="points-list">${l.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          </div>
          <div class="prompt-image">
            <img src="${A.data.letterImage(l.imageId)}" alt="Ảnh đề bài gốc: ${esc(l.title)}" loading="lazy" />
            <a class="text-link" href="${A.data.driveFile(l.imageId)}" target="_blank" rel="noopener">Mở ảnh gốc trên Drive ${icon("external")}</a>
          </div>

          <div class="editor-head">
            <label class="answer-label" for="letterDraft">Bài viết của bạn</label>
            <span class="word-count ${words >= 120 && words <= 150 ? "is-good" : ""}" id="letterWordCount">${words} / 120–150 từ</span>
          </div>
          <textarea id="letterDraft" class="letter-editor" rows="12" spellcheck="true" placeholder="Dear ...,&#10;&#10;I hope you are doing well…" data-input="letter-draft" data-id="${l.id}">${esc(draft)}</textarea>
          <div class="editor-tools">
            <button class="btn btn-sm btn-ghost" data-action="letter-timer-toggle">${icon("play")} <span id="letterTimerLabel">Bắt đầu hẹn giờ</span></button>
            <button class="btn btn-sm btn-ghost" data-action="letter-timer-reset">${icon("refresh")} Đặt lại</button>
            <button class="btn btn-sm btn-ghost" data-action="save-letter" data-id="${l.id}">${icon("download")} Lưu nháp</button>
            <button class="btn btn-sm btn-ghost" data-action="speak-letter" data-id="${l.id}">${icon("volume")} Nghe bài mẫu</button>
            <button class="btn btn-sm btn-primary" data-action="complete-letter" data-id="${l.id}">${icon("check")} Đánh dấu hoàn thành</button>
          </div>
          ${p.savedAt ? `<p class="save-note">${icon("check-circle")} Đã lưu nháp lúc ${A.fmtWhen(p.savedAt)}</p>` : ""}
        </section>

        <aside class="detail-side">
          <section class="card side-card">
            <div class="card-head"><h3>${icon("list")} Dàn ý gợi ý</h3></div>
            <ol class="outline-list">${l.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>
            <div class="phrase-box">
              <span class="answer-label">Cụm từ hữu ích</span>
              <ul>${l.phrases.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
            </div>
          </section>

          <section class="card side-card">
            <div class="card-head"><h3>${icon("award")} Tự chấm theo rubric</h3></div>
            <p class="side-note">Chọn mức 0–10 cho 4 tiêu chí. Điểm trung bình giúp bạn biết bài viết đang ở đâu.</p>
            <div class="rubric-grid">
              ${[
                ["content", "Content", "Nội dung đủ ý, đúng đề"],
                ["achievement", "Communicative", "Truyền đạt rõ ràng"],
                ["organization", "Organization", "Liên kết, bố cục"],
                ["language", "Language", "Từ vựng, ngữ pháp"]
              ].map(([key, label, desc]) => `<label class="rubric-row"><span><strong>${label}</strong><small>${desc}</small></span>
                <select data-change="letter-self" data-id="${l.id}" data-key="${key}">
                  ${[0, 2, 4, 6, 8, 10].map((n) => `<option value="${n}" ${Number(self[key]) === n ? "selected" : ""}>${n}</option>`).join("")}
                </select></label>`).join("")}
            </div>
            <div class="rubric-total" id="rubricTotal">${rubricTotal(self)}</div>
          </section>

          <section class="card side-card">
            <details class="sample-details">
              <summary>${icon("book")} Xem bài mẫu 120–150 từ</summary>
              <div class="sample-text">${esc(l.sample).split("\n").map((x) => `<p>${x || "&nbsp;"}</p>`).join("")}</div>
            </details>
            <a class="text-link" href="${A.data.driveFile(l.imageId)}" target="_blank" rel="noopener">Mở ảnh bài mẫu gốc ${icon("external")}</a>
          </section>
        </aside>
      </div>
    `;
  });

  function rubricTotal(self) {
    const vals = ["content", "achievement", "organization", "language"].map((k) => Number(self[k]) || 0);
    const avg = vals.reduce((a, b) => a + b, 0) / 4;
    const band = avg >= 9 ? "Xuất sắc" : avg >= 7 ? "Tốt" : avg >= 5 ? "Đạt" : avg > 0 ? "Cần cải thiện" : "Chưa chấm";
    return `<div><span>Điểm trung bình</span><strong>${avg.toFixed(1)}/10</strong><em>${band}</em></div>${bar(avg * 10, avg >= 7 ? "teal" : "amber")}`;
  }

  /* ----------------------------- hành động thư --------------------------- */
  function updateLetterWords(id) {
    const ta = A.$("#letterDraft");
    const count = A.$("#letterWordCount");
    if (!ta || !count) return;
    const words = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0;
    count.textContent = `${words} / 120–150 từ`;
    count.classList.toggle("is-good", words >= 120 && words <= 150);
    count.classList.toggle("is-over", words > 150);
    const p = store.letters[id] || (store.letters[id] = {});
    p.draft = ta.value;
    p.words = words;
    A.save();
  }

  A.inputs["letter-draft"] = A.debounce(function (el) {
    updateLetterWords(Number(el.dataset.id));
  }, 250);

  A.actions["save-letter"] = function (el) {
    const id = Number(el.dataset.id);
    const ta = A.$("#letterDraft");
    if (!ta) return;
    const p = store.letters[id] || (store.letters[id] = {});
    p.draft = ta.value;
    p.words = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0;
    p.savedAt = Date.now();
    A.save();
    A.toast("Đã lưu nháp trên thiết bị này.");
    A.render();
  };

  A.actions["complete-letter"] = function (el) {
    const id = Number(el.dataset.id);
    const p = store.letters[id] || (store.letters[id] = {});
    const ta = A.$("#letterDraft");
    if (ta) { p.draft = ta.value; p.words = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0; }
    p.completed = true;
    p.completedAt = Date.now();
    A.save();
    A.logActivity("letter", 3, true);
    A.addSession("letter", "Hoàn thành bài viết thư: " + (A.L.find((x) => x.id === id) || {}).title, null, null, 0);
    A.toast("Đã đánh dấu hoàn thành! +3 điểm hôm nay.");
    A.render();
  };

  A.changes["letter-self"] = function (el) {
    const id = Number(el.dataset.id);
    const p = store.letters[id] || (store.letters[id] = {});
    p.self = p.self || {};
    p.self[el.dataset.key] = Number(el.value);
    A.save();
    const total = A.$("#rubricTotal");
    if (total) total.innerHTML = rubricTotal(p.self);
  };

  A.actions["speak-letter"] = function (el) {
    const l = A.L.find((x) => x.id === Number(el.dataset.id));
    if (l) A.speak(l.sample);
  };

  A.actions["letter-timer-toggle"] = function () {
    const t = ui.letterTimer;
    if (!t) return;
    if (t.running) t.pause(); else t.start();
    const label = A.$("#letterTimerLabel");
    if (label) label.textContent = t.running ? "Tạm dừng" : "Tiếp tục";
  };

  A.actions["letter-timer-reset"] = function () {
    const t = ui.letterTimer;
    if (!t) return;
    t.reset(30 * 60);
    const label = A.$("#letterTimerLabel");
    if (label) label.textContent = "Bắt đầu hẹn giờ";
  };

  A.onRender(function (route) {
    if (route.name !== "letterDetail") { ui.letterTimer = null; return; }
    const clock = A.$("#letterClock");
    if (!clock) return;
    ui.letterTimer = A.createTimer({
      seconds: 30 * 60,
      onTick(remaining) {
        const el = A.$("#letterClock");
        if (!el) return;
        el.innerHTML = `${icon("clock")} ${A.fmtClock(remaining)}`;
        el.classList.toggle("is-warning", remaining <= 300);
      },
      onDone() {
        const el = A.$("#letterClock");
        if (el) { el.innerHTML = `${icon("alert")} Hết giờ`; el.classList.add("is-danger"); }
        A.toast("Hết 30 phút! Hãy dừng viết và tự kiểm tra lại bài.", "info");
      }
    });
    updateLetterWords(Number(route.params[0]));
  });
})(window.B1App);
