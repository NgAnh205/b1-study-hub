/* ==========================================================================
   B1 Study Hub — Reading & Listening: luyện đọc, chấm đáp án 10 test
   ========================================================================== */
(function (A) {
  "use strict";
  const { icon, esc, pct, bar, chip, pageHead, backLink, store, ui } = A;

  const READING_PARTS = [
    { part: 1, from: 1, to: 5, label: "Part 1 · Trắc nghiệm ngắn", desc: "Xác định nội dung chính của câu/ thông báo ngắn.", weight: 0.2 },
    { part: 2, from: 6, to: 10, label: "Part 2 · Multiple matching", desc: "Nối mỗi câu với một đoạn văn phù hợp (A–H).", weight: 0.3 },
    { part: 3, from: 11, to: 20, label: "Part 3 · True / False", desc: "Xác định câu phát biểu đúng hay sai.", weight: 0.3 },
    { part: 4, from: 21, to: 25, label: "Part 4 · Đọc hiểu", desc: "Chọn đáp án đúng cho câu hỏi đọc hiểu.", weight: 0.3 },
    { part: 5, from: 26, to: 35, label: "Part 5 · Cloze text", desc: "Điền từ còn thiếu vào đoạn văn.", weight: 0.3 }
  ];
  const LISTENING_PARTS = [
    { part: 1, from: 1, to: 7, label: "Part 1 · Chọn hình ảnh", desc: "Nghe và chọn hình ảnh đúng.", weight: 0.4 },
    { part: 2, from: 8, to: 13, label: "Part 2 · Trắc nghiệm", desc: "Nghe và chọn 1 trong 3 phương án.", weight: 0.4 },
    { part: 3, from: 14, to: 19, label: "Part 3 · Note completion", desc: "Nghe và điền thông tin còn thiếu.", weight: 0.4 },
    { part: 4, from: 20, to: 25, label: "Part 4 · YES / NO", desc: "Nghe và xác định câu phát biểu đúng hay sai.", weight: 0.4 }
  ];

  function partsFor(skill) { return skill === "reading" ? READING_PARTS : LISTENING_PARTS; }

  function optionsFor(skill, q) {
    if (skill === "reading") {
      if (q <= 5) return ["A", "B", "C"];
      if (q <= 10) return ["A", "B", "C", "D", "E", "F", "G", "H"];
      if (q <= 20) return ["A", "B"];
      return ["A", "B", "C", "D"];
    }
    if (q <= 13) return ["A", "B", "C"];
    if (q <= 19) return null;
    return ["YES", "NO"];
  }

  function loose(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/&/g, " and ")
      .replace(/[^a-z0-9@]+/g, " ")
      .replace(/\s+/g, " ").trim();
  }

  function textVariants(expected) {
    const raw = String(expected || "");
    const list = [raw, raw.replace(/\([^)]*\)/g, " "), raw.replace(/[()]/g, " "), raw.replace(/&/g, " and ")];
    raw.split("/").forEach((x) => list.push(x));
    (raw.match(/\([^)]*\)/g) || []).forEach((x) => list.push(x.replace(/[()]/g, "")));
    return Array.from(new Set(list.map(loose).filter((x) => x.length > 1)));
  }

  function matchText(user, expected) {
    const u = loose(user);
    if (!u) return false;
    const variants = textVariants(expected);
    const compact = (x) => x.replace(/\s/g, "");
    return variants.some((v) => v === u || compact(v) === compact(u) || A.levenshtein(v, u) <= 1);
  }

  function isCorrect(skill, q, user, expected) {
    if (!user) return false;
    if (skill === "listening" && q >= 14 && q <= 19) return matchText(user, expected);
    return String(user).trim().toUpperCase() === String(expected).trim().toUpperCase();
  }

  function computeCheck(skill, test, answers) {
    const key = (A.AK[test] || {})[skill] || {};
    const parts = partsFor(skill);
    const details = [];
    let score = 0, correct = 0;
    const partStats = parts.map((p) => ({ ...p, correct: 0, score: 0, total: p.to - p.from + 1 }));
    const count = skill === "reading" ? 35 : 25;
    for (let q = 1; q <= count; q++) {
      const expected = key[q];
      const user = answers[q] || "";
      const ok = isCorrect(skill, q, user, expected);
      const part = parts.find((p) => q >= p.from && q <= p.to);
      const weight = part ? part.weight : 0;
      if (ok) {
        correct += 1;
        score += weight;
        const ps = partStats.find((p) => p.part === part.part);
        if (ps) { ps.correct += 1; ps.score += weight; }
      }
      details.push({ q, user, expected, ok, weight });
    }
    return { skill, test, score: Math.round(score * 10) / 10, correct, total: count, partStats, details };
  }
  A.computeCheck = computeCheck;

  function testKey(skill, test) { return skill + "-" + test; }

  function savedCheck(skill, test) {
    return store.tests[testKey(skill, test)] || null;
  }

  /* ------------------------------ skills hub ----------------------------- */
  A.register("skills", function () {
    const tab = ui.skillsTab || "reading";
    const isReading = tab === "reading";
    const testCards = [];
    for (let n = 1; n <= 10; n++) {
      const t = savedCheck(tab, n);
      const score = t && t.submitted ? t.result.score : null;
      testCards.push(`<a class="test-card ${score != null ? "is-done" : ""}" href="#/check/${tab}/${n}">
        <span class="test-num">Test ${n}</span>
        <strong>${score != null ? `${score}/10` : "Chấm đáp án"}</strong>
        <small>${score != null ? (score >= 5 ? "Đạt" : "Cần cố gắng") : `${isReading ? 35 : 25} câu`}</small>
      </a>`);
    }

    const readingSets = A.R.map((r) => {
      const p = store.readingSets[r.id] || {};
      return `<a class="reading-set-card" href="#/reading/${r.id}">
        <span class="reading-set-icon">${icon("book")}</span>
        <div><span class="chip chip-xs">Reading · ${esc(r.level)}</span><h3>${esc(r.title)}</h3><p>${r.questions.length} câu hỏi đọc hiểu có giải thích.</p></div>
        <span class="reading-set-score">${p.submitted ? `${p.score}/${p.total}` : "Luyện"} ${icon("arrow-right")}</span>
      </a>`;
    }).join("");

    return `
      ${pageHead("Reading & Listening", "Đọc – Nghe", "Luyện đọc hiểu, tra đáp án 10 test và xem chiến lược làm bài theo từng phần.", "")}
      <div class="tabs" role="tablist">
        <button class="tab ${isReading ? "is-active" : ""}" data-action="skills-tab" data-tab="reading" role="tab" aria-selected="${isReading}">${icon("book")} Reading</button>
        <button class="tab ${!isReading ? "is-active" : ""}" data-action="skills-tab" data-tab="listening" role="tab" aria-selected="${!isReading}">${icon("headphones")} Listening</button>
      </div>

      <div class="skills-layout">
        <section class="card">
          <div class="card-head"><div><p class="eyebrow">${isReading ? "Paper 2" : "Paper 1"}</p><h3>${isReading ? "Reading · 60 phút · 35 câu" : "Listening · 30 phút · 25 câu"}</h3></div><span class="pill pill-soft">${isReading ? "10 điểm" : "10 điểm"}</span></div>
          <div class="format-table">
            ${partsFor(tab).map((p) => `<div class="format-row"><span>Part ${p.part}</span><div><strong>${esc(p.label.split("·")[1] || p.label)}</strong><small>Câu ${p.from}–${p.to} · ${p.weight} đ/câu</small></div><em>${(p.to - p.from + 1)} câu</em></div>`).join("")}
          </div>
          ${isReading ? `
            <div class="strategy-box">${icon("sparkles")}<div><strong>Chiến lược Reading</strong><p>Đọc câu hỏi trước, gạch chân từ khoá, rồi quay lại đoạn văn tìm thông tin. Với Part 5, đọc cả câu để chọn từ đúng ngữ pháp và nghĩa.</p></div></div>
            <div class="section-sub"><h4>Bài đọc luyện thêm</h4><a class="text-link" href="#/check/reading/1">Chấm đáp án Reading ${icon("arrow-right")}</a></div>
            <div class="reading-set-list">${readingSets}</div>
          ` : `
            <div class="strategy-box">${icon("sparkles")}<div><strong>Chiến lược Listening</strong><p>Đọc trước phương án, dự đoán nội dung. Part 3 cần viết đúng chính tả và giới hạn từ. Part 4 nghe kỹ từ phủ định và số liệu.</p></div></div>
            <div class="material-links">
              <a href="${A.data.driveFile("185H7HDxyslSDlKocFlOO4F22a4uLWssJ")}" target="_blank" rel="noopener">${icon("download")} Tải Audio B1 (10 test) ${icon("external")}</a>
              <a href="${A.data.driveFile("1rziVS27qVWhUp1nlbPF-jC5t04i-9eah")}" target="_blank" rel="noopener">${icon("file")} Xem Tapescript ${icon("external")}</a>
              <a href="#/check/listening/1">${icon("check-circle")} Chấm đáp án Listening ${icon("arrow-right")}</a>
            </div>
            <div class="tip-box">${icon("info")}<p>Audio nằm trong file ZIP trên Drive. Tải về, giải nén và làm từng test. Sau khi làm xong, quay lại đây nhập đáp án để chấm tự động.</p></div>
          `}
        </section>

        <aside class="skills-side">
          <section class="card side-card">
            <div class="card-head"><h3>${icon("check-circle")} Chấm đáp án 10 test</h3></div>
            <p class="side-note">Chọn test, nhập đáp án của bạn, hệ thống chấm điểm theo đúng thang điểm của đề.</p>
            <div class="test-grid">${testCards.join("")}</div>
          </section>
          <section class="card side-card">
            <div class="card-head"><h3>${icon("info")} Thang điểm</h3></div>
            <div class="score-scale">
              <div><span>Reading</span><strong>35 câu → 10 điểm</strong><small>Part 1: 0,2 đ · Part 2–5: 0,3 đ</small></div>
              <div><span>Listening</span><strong>25 câu → 10 điểm</strong><small>Mỗi câu 0,4 điểm</small></div>
            </div>
            <p class="side-note">Điểm đạt: trung bình 4 kỹ năng ≥ 5 và không kỹ năng nào dưới 3.</p>
          </section>
        </aside>
      </div>
    `;
  });

  A.actions["skills-tab"] = function (el) {
    ui.skillsTab = el.dataset.tab;
    A.render();
  };

  /* ------------------------------ answer checker ------------------------- */
  function ensureCheck(skill, test) {
    if (ui.check && ui.check.skill === skill && ui.check.test === test) return ui.check;
    const saved = savedCheck(skill, test);
    ui.check = {
      skill, test,
      answers: saved && saved.answers ? Object.assign({}, saved.answers) : {},
      submitted: !!(saved && saved.submitted),
      result: saved && saved.result ? saved.result : null,
      reveal: false,
      justSubmitted: false
    };
    return ui.check;
  }

  function checkerInput(skill, q, answers) {
    const opts = optionsFor(skill, q);
    const val = answers[q] || "";
    if (!opts) {
      return `<input class="check-text" type="text" value="${esc(val)}" placeholder="Điền đáp án…" data-input="check-answer" data-change="check-answer" data-q="${q}" aria-label="Đáp án câu ${q}" />`;
    }
    return `<select class="check-select" data-change="check-answer" data-q="${q}" aria-label="Đáp án câu ${q}">
      <option value="">—</option>
      ${opts.map((o) => `<option value="${o}" ${String(val).toUpperCase() === o ? "selected" : ""}>${o}</option>`).join("")}
    </select>`;
  }

  function checkerPartsHtml(skill, answers, submitted, result) {
    return partsFor(skill).map((p) => {
      const rows = [];
      for (let q = p.from; q <= p.to; q++) {
        const detail = result ? result.details.find((d) => d.q === q) : null;
        const ok = detail && detail.ok;
        const cls = submitted && detail ? (ok ? "is-correct" : "is-wrong") : "";
        rows.push(`<div class="check-row ${cls}">
          <span class="check-num">${q}</span>
          ${checkerInput(skill, q, answers)}
          ${submitted && detail ? `<span class="check-mark">${ok ? icon("check") : `<em>${esc(detail.expected || "—")}</em>`}</span>` : ""}
        </div>`);
      }
      const ps = result ? result.partStats.find((x) => x.part === p.part) : null;
      return `<section class="check-part">
        <div class="check-part-head"><div><strong>${esc(p.label)}</strong><small>${esc(p.desc)} · câu ${p.from}–${p.to}</small></div>${ps ? `<span class="part-score">${Math.round(ps.score * 10) / 10}/${Math.round(ps.total * p.weight * 10) / 10}</span>` : ""}</div>
        <div class="check-rows">${rows.join("")}</div>
      </section>`;
    }).join("");
  }

  function resultHtml(skill, test, result) {
    if (!result) return "";
    const pass = result.score >= 5;
    return `<section class="card check-result" id="checkResult">
      <div class="result-score">
        <div class="big-score ${pass ? "is-pass" : "is-fail"}">${result.score}<small>/10</small></div>
        <div><p class="eyebrow">Kết quả Test ${test}</p><h3>${pass ? "Đạt ngưỡng 5.0 🎉" : "Chưa đạt ngưỡng 5.0"}</h3><p>${result.correct}/${result.total} câu đúng · ${skill === "reading" ? "Reading" : "Listening"}</p></div>
      </div>
      <div class="part-score-grid">
        ${result.partStats.map((p) => `<div><span>Part ${p.part}</span><strong>${p.correct}/${p.total}</strong>${bar(pct(p.correct, p.total), pct(p.correct, p.total) >= 50 ? "teal" : "amber")}</div>`).join("")}
      </div>
      <div class="result-actions">
        <button class="btn btn-sm btn-ghost" data-action="reveal-key">${icon("eye")} ${ui.check.reveal ? "Ẩn đáp án" : "Xem đáp án đầy đủ"}</button>
        <button class="btn btn-sm btn-ghost" data-action="clear-check">${icon("refresh")} Làm lại</button>
        <a class="btn btn-sm btn-primary" href="#/skills">Về Đọc – Nghe ${icon("arrow-right")}</a>
      </div>
      ${ui.check.reveal ? `<div class="answer-key-table">${result.details.map((d) => `<div class="${d.ok ? "ok" : "no"}"><span>${d.q}</span><strong>${esc(d.expected)}</strong><em>${esc(d.user || "—")}</em></div>`).join("")}</div>` : ""}
    </section>`;
  }

  A.register("check", function (params) {
    const skill = params[0] === "listening" ? "listening" : "reading";
    const test = A.clamp(Number(params[1]) || 1, 1, 10);
    const c = ensureCheck(skill, test);
    const key = (A.AK[test] || {})[skill] || {};
    return `
      ${backLink("#/skills", "Về Đọc – Nghe")}
      <div class="page-head compact">
        <div><p class="eyebrow">Answer checker</p><h2>Chấm đáp án ${skill === "reading" ? "Reading" : "Listening"} · Test ${test}</h2><p class="page-sub">Nhập đáp án bạn đã làm. Hệ thống chấm theo thang điểm chuẩn của đề B1.</p></div>
        <div class="head-actions">
          <select class="select" data-change="check-switch-test" aria-label="Chọn test">
            ${Array.from({ length: 10 }, (_, i) => `<option value="${i + 1}" ${i + 1 === test ? "selected" : ""}>Test ${i + 1}</option>`).join("")}
          </select>
          <div class="segmented">
            <a class="${skill === "reading" ? "is-active" : ""}" href="#/check/reading/${test}">Reading</a>
            <a class="${skill === "listening" ? "is-active" : ""}" href="#/check/listening/${test}">Listening</a>
          </div>
        </div>
      </div>
      <div class="checker-layout">
        <div class="checker-main">
          ${c.submitted ? `<div class="submitted-banner">${icon("check-circle")} Bạn đã nộp bài này. Kết quả được lưu tự động.</div>` : ""}
          <form class="card checker-form" data-form="check">
            ${checkerPartsHtml(skill, c.answers, c.submitted, c.result)}
            <div class="checker-submit">
              <span>${Object.keys(c.answers).filter((k) => c.answers[k]).length}/${skill === "reading" ? 35 : 25} câu đã trả lời</span>
              <button class="btn btn-primary" type="submit" data-action="submit-check">${icon("check-circle")} Chấm điểm</button>
            </div>
          </form>
          ${c.submitted && c.result ? resultHtml(skill, test, c.result) : ""}
        </div>
        <aside class="checker-side">
          <section class="card side-card">
            <div class="card-head"><h3>${icon("info")} Cách chấm</h3></div>
            <ul class="simple-list">
              <li>Chọn đáp án A/B/C… hoặc nhập từ cho Part 3.</li>
              <li>Part 3 chấp nhận khác biệt nhỏ về chính tả và dấu câu.</li>
              <li>Điểm Reading: Part 1 = 0,2 đ; Part 2–5 = 0,3 đ.</li>
              <li>Điểm Listening: 0,4 đ/câu.</li>
              <li>Điểm đạt: từ 5,0/10.</li>
            </ul>
          </section>
          <section class="card side-card">
            <div class="card-head"><h3>${icon("bookmark")} Đáp án nhanh</h3></div>
            <p class="side-note">Sau khi chấm, bấm “Xem đáp án đầy đủ” để đối chiếu từng câu.</p>
            <div class="quick-answer-grid">
              ${Object.keys(key).slice(0, 10).map((q) => `<span>${q}: <strong>${esc(key[q])}</strong></span>`).join("")}
            </div>
            <button class="btn btn-sm btn-ghost btn-block" data-action="reveal-key">${icon("eye")} Xem toàn bộ đáp án</button>
          </section>
          <section class="card side-card">
            <div class="card-head"><h3>${icon("external")} Tài liệu</h3></div>
            <a class="text-link" href="${A.data.driveFile("1S2dTmSCUHkO83Wf3SYa8GYGEWsrjxHtB")}" target="_blank" rel="noopener">Đáp án PDF gốc ${icon("external")}</a>
            ${skill === "listening" ? `<a class="text-link" href="${A.data.driveFile("185H7HDxyslSDlKocFlOO4F22a4uLWssJ")}" target="_blank" rel="noopener">Audio B1 (ZIP) ${icon("external")}</a>` : ""}
          </section>
        </aside>
      </div>
      ${ui.check.reveal && !c.submitted ? `<section class="card answer-key-card"><div class="card-head"><h3>Đáp án Test ${test} · ${skill === "reading" ? "Reading" : "Listening"}</h3><button class="icon-btn" data-action="reveal-key" aria-label="Ẩn đáp án">${icon("close")}</button></div><div class="answer-key-table">${Object.keys(key).map((q) => `<div><span>${q}</span><strong>${esc(key[q])}</strong></div>`).join("")}</div></section>` : ""}
    `;
  });

  function saveCheckDraft() {
    if (!ui.check) return;
    const c = ui.check;
    const key = testKey(c.skill, c.test);
    if (c.submitted) return;
    const has = Object.keys(c.answers).some((k) => c.answers[k]);
    if (!has) return;
    store.tests[key] = { skill: c.skill, test: c.test, answers: c.answers, submitted: false };
    A.save();
  }

  A.inputs["check-answer"] = function (el) {
    if (!ui.check) return;
    const q = Number(el.dataset.q);
    ui.check.answers[q] = el.value;
    saveCheckDraft();
    const submit = A.$(".checker-submit span");
    if (submit) {
      const total = ui.check.skill === "reading" ? 35 : 25;
      const done = Object.keys(ui.check.answers).filter((k) => ui.check.answers[k]).length;
      submit.textContent = `${done}/${total} câu đã trả lời`;
    }
  };
  A.changes["check-answer"] = A.inputs["check-answer"];

  A.changes["check-switch-test"] = function (el) {
    A.go(`#/check/${ui.check ? ui.check.skill : "reading"}/${el.value}`);
  };

  A.actions["submit-check"] = function () {
    if (!ui.check) return;
    const c = ui.check;
    const result = computeCheck(c.skill, c.test, c.answers);
    c.result = result;
    c.submitted = true;
    c.reveal = false;
    store.tests[testKey(c.skill, c.test)] = {
      skill: c.skill, test: c.test, answers: Object.assign({}, c.answers),
      result, submitted: true, submittedAt: Date.now()
    };
    A.save();
    A.logActivity("test", 5, result.score >= 5);
    A.addSession("test", `${c.skill === "reading" ? "Reading" : "Listening"} Test ${c.test}`, result.score, 10, 0);
    A.toast(`Đã chấm: ${result.score}/10 (${result.correct}/${result.total} câu đúng).`, result.score >= 5 ? "success" : "info");
    c.justSubmitted = true;
    A.render();
  };

  A.actions["clear-check"] = function () {
    if (!ui.check) return;
    const c = ui.check;
    delete store.tests[testKey(c.skill, c.test)];
    A.save();
    ui.check = null;
    A.render();
    A.toast("Đã xoá kết quả. Bạn có thể làm lại từ đầu.", "info");
  };

  A.actions["reveal-key"] = function () {
    if (!ui.check) return;
    ui.check.reveal = !ui.check.reveal;
    A.render();
  };

  /* ------------------------------ reading sets --------------------------- */
  function readingState(id) {
    const saved = store.readingSets[id];
    return {
      answers: ui.readingAnswers[id] || (saved && saved.answers ? Object.assign({}, saved.answers) : {}),
      submitted: !!(saved && saved.submitted),
      result: saved && saved.result ? saved.result : null
    };
  }

  A.register("readingDetail", function (params) {
    const id = Number(params[0]) || 1;
    const r = A.R.find((x) => x.id === id) || A.R[0];
    const st = readingState(r.id);
    const answers = st.answers;
    return `
      ${backLink("#/skills", "Về Đọc – Nghe")}
      <div class="page-head compact">
        <div><p class="eyebrow">Reading practice · ${esc(r.level)}</p><h2>${esc(r.title)}</h2><p class="page-sub">${r.questions.length} câu hỏi · đọc kỹ đoạn văn rồi chọn đáp án đúng.</p></div>
        <span class="pill pill-soft">${st.submitted ? `Đã làm: ${st.result.score}/${st.result.total}` : "Chưa làm"}</span>
      </div>
      <div class="reading-layout">
        <article class="card passage-card">
          <div class="passage-head">${icon("book")} <span>Đoạn văn</span></div>
          ${r.passage.split("\n\n").map((p) => `<p>${esc(p)}</p>`).join("")}
        </article>
        <section class="card reading-questions">
          <form data-form="reading">
            ${r.questions.map((q, i) => {
              const chosen = answers[i];
              const detail = st.result ? st.result.details.find((d) => d.q === i) : null;
              return `<div class="reading-q ${detail ? (detail.ok ? "is-correct" : "is-wrong") : ""}">
                <p class="reading-q-title"><span>${i + 1}</span>${esc(q.q)}</p>
                <div class="option-list">
                  ${q.options.map((o, j) => `<label class="option ${chosen === j ? "is-chosen" : ""} ${detail && q.answer === j ? "is-answer" : ""}">
                    <input type="radio" name="rq${i}" value="${j}" ${chosen === j ? "checked" : ""} data-change="reading-answer" data-id="${r.id}" data-q="${i}" />
                    <span class="option-letter">${"ABCD"[j]}</span><span>${esc(o)}</span>
                  </label>`).join("")}
                </div>
                ${detail ? `<div class="q-explain ${detail.ok ? "good" : "bad"}">${icon(detail.ok ? "check-circle" : "alert")} ${esc(q.explain)}</div>` : ""}
              </div>`;
            }).join("")}
            <div class="reading-submit">
              <span>${Object.keys(answers).filter((k) => answers[k] != null).length}/${r.questions.length} câu đã chọn</span>
              <div>
                ${st.submitted ? `<button class="btn btn-sm btn-ghost" type="button" data-action="reset-reading" data-id="${r.id}">${icon("refresh")} Làm lại</button>` : ""}
                <button class="btn btn-primary" type="submit" data-action="submit-reading" data-id="${r.id}">${icon("check-circle")} Chấm điểm</button>
              </div>
            </div>
          </form>
          ${st.submitted ? `<div class="reading-result">${icon("award")} Kết quả: <strong>${st.result.score}/${st.result.total}</strong> câu đúng — ${pct(st.result.score, st.result.total)}%</div>` : ""}
        </section>
      </div>
    `;
  });

  A.changes["reading-answer"] = function (el) {
    const id = Number(el.dataset.id);
    const q = Number(el.dataset.q);
    ui.readingAnswers[id] = ui.readingAnswers[id] || {};
    ui.readingAnswers[id][q] = Number(el.value);
    const labels = el.closest(".option-list") ? A.$$(".option", el.closest(".option-list")) : [];
    labels.forEach((l) => l.classList.toggle("is-chosen", !!l.querySelector("input:checked")));
    const counter = A.$(".reading-submit span");
    if (counter) {
      const r = A.R.find((x) => x.id === id);
      counter.textContent = `${Object.keys(ui.readingAnswers[id]).filter((k) => ui.readingAnswers[id][k] != null).length}/${r.questions.length} câu đã chọn`;
    }
  };

  A.actions["submit-reading"] = function (el) {
    const id = Number(el.dataset.id);
    const r = A.R.find((x) => x.id === id);
    const answers = ui.readingAnswers[id] || {};
    if (Object.keys(answers).length < r.questions.length) {
      A.toast(`Còn ${r.questions.length - Object.keys(answers).length} câu chưa chọn đáp án.`, "info");
      return;
    }
    const details = r.questions.map((q, i) => ({ q: i, user: answers[i], expected: q.answer, ok: answers[i] === q.answer }));
    const score = details.filter((d) => d.ok).length;
    const result = { score, total: r.questions.length, details };
    store.readingSets[id] = { answers, submitted: true, result, submittedAt: Date.now() };
    A.save();
    A.logActivity("reading", 5, score >= r.questions.length * 0.6);
    A.addSession("reading", "Reading: " + r.title, score, r.questions.length, 0);
    A.toast(`Kết quả: ${score}/${r.questions.length} câu đúng.`, score >= r.questions.length * 0.6 ? "success" : "info");
    A.render();
    const res = A.$(".reading-result");
    if (res) res.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  A.actions["reset-reading"] = function (el) {
    const id = Number(el.dataset.id);
    delete store.readingSets[id];
    delete ui.readingAnswers[id];
    A.save();
    A.render();
  };

  A.onRender(function (route) {
    if (route.name === "check" && ui.check && ui.check.justSubmitted) {
      ui.check.justSubmitted = false;
      const el = A.$("#checkResult");
      if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
    }
  });
})(window.B1App);
