/* ==========================================================================
   B1 Study Hub — Mock test 45 phút
   ========================================================================== */
(function (A) {
  "use strict";
  const { icon, esc, pct, bar, pageHead, store, ui } = A;

  function startMock() {
    ui.mock = {
      writing: A.shuffle(A.W).slice(0, 5),
      grammar: A.shuffle(A.G).slice(0, 15),
      answers: {},
      startedAt: Date.now(),
      endsAt: Date.now() + 45 * 60 * 1000,
      submitted: false,
      result: null,
      auto: false
    };
    A.render();
  }

  function submitMock(auto) {
    const m = ui.mock;
    if (!m || m.submitted) return;
    const wDetails = m.writing.map((item) => {
      const user = m.answers["w-" + item.id] || "";
      const r = A.evaluateWriting(item, user);
      const points = r.status === "correct" ? 2 : r.status === "almost" ? 1 : 0;
      return { item, user, status: r.status, expected: item.answers[0], explain: item.explain, points };
    });
    const gDetails = m.grammar.map((q) => {
      const user = m.answers["g-" + q.id];
      const ok = user === q.answer;
      return { q, user, ok, points: ok ? 1 : 0 };
    });
    const score = wDetails.reduce((s, d) => s + d.points, 0) + gDetails.reduce((s, d) => s + d.points, 0);
    m.result = { score, total: 25, wDetails, gDetails, percent: Math.round((score / 25) * 100), auto: !!auto };
    m.submitted = true;
    store.mock.history = store.mock.history || [];
    store.mock.history.unshift({ score, total: 25, ts: Date.now(), percent: m.result.percent });
    store.mock.history = store.mock.history.slice(0, 20);
    A.save();
    A.logActivity("mock", 10, score >= 15);
    A.addSession("mock", "Thi thử 45 phút", score, 25, 45 * 60);
    A.toast(auto ? "Hết giờ — bài đã được nộp tự động." : `Đã nộp bài: ${score}/25 điểm.`, score >= 15 ? "success" : "info");
    A.render();
    const el = A.$("#mockResult");
    if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
  }

  A.register("mock", function () {
    const m = ui.mock;
    if (!m) {
      const history = (store.mock.history || []).slice(0, 5);
      return `
        ${pageHead("Mock test", "Thi thử 45 phút", "Mô phỏng phần Viết + trắc nghiệm ngữ pháp trong điều kiện có áp lực thời gian. Reading & Listening đầy đủ có thể chấm ở mục Đọc – Nghe.", "")}
        <section class="mock-intro">
          <div class="mock-intro-main">
            <span class="pill"><i></i> 25 điểm · 45 phút</span>
            <h2>Sẵn sàng bấm giờ?</h2>
            <p>Bài thi gồm 5 câu viết lại (2 điểm/câu) và 15 câu trắc nghiệm ngữ pháp (1 điểm/câu). Hệ thống tự chấm ngay khi nộp.</p>
            <div class="mock-rules">
              <div>${icon("pen")}<strong>5 câu viết</strong><span>10 điểm</span></div>
              <div>${icon("check-circle")}<strong>15 câu MCQ</strong><span>15 điểm</span></div>
              <div>${icon("clock")}<strong>45 phút</strong><span>Tự nộp khi hết giờ</span></div>
            </div>
            <div class="hero-actions">
              <button class="btn btn-primary btn-lg" data-action="mock-start">${icon("play")} Bắt đầu thi thử</button>
              <a class="btn btn-ghost" href="#/skills">${icon("headphones")} Chấm Reading – Listening</a>
            </div>
            <p class="side-note">${icon("info")} Không chuyển tab quá lâu. Bài làm chỉ được lưu sau khi nộp.</p>
          </div>
          <aside class="card mock-history">
            <div class="card-head"><h3>${icon("chart")} Lịch sử thi thử</h3></div>
            ${history.length ? `<ul class="history-list">${history.map((h) => `<li><span>${A.fmtWhen(h.ts)}</span><strong>${h.score}/${h.total}</strong><em>${h.percent}%</em></li>`).join("")}</ul>` : `<p class="side-note">Chưa có lần thi thử nào. Bắt đầu lần đầu để xem tiến bộ nhé!</p>`}
            <div class="tip-box">${icon("sparkles")}<p><strong>Mẹo:</strong> làm bài trong im lặng, không tra cứu, giống điều kiện thi thật.</p></div>
          </aside>
        </section>`;
    }

    if (m.submitted && m.result) {
      const r = m.result;
      const pass = r.score >= 15;
      return `
        ${pageHead("Mock test", "Kết quả thi thử", "Xem lại từng câu, đặc biệt các câu viết chưa đúng cấu trúc.", `<button class="btn btn-ghost" data-action="mock-reset">${icon("refresh")} Thi lại</button>`)}
        <section class="card mock-result-card" id="mockResult">
          <div class="result-score">
            <div class="big-score ${pass ? "is-pass" : "is-fail"}">${r.score}<small>/25</small></div>
            <div><p class="eyebrow">${r.auto ? "Tự động nộp khi hết giờ" : "Đã nộp bài"}</p><h3>${pass ? "Đạt ngưỡng 60% 🎉" : "Chưa đạt ngưỡng 60%"}</h3><p>${r.percent}% · Viết ${r.wDetails.reduce((s, d) => s + d.points, 0)}/10 · Trắc nghiệm ${r.gDetails.filter((d) => d.ok).length}/15</p></div>
          </div>
          <div class="result-actions"><button class="btn btn-sm btn-ghost" data-action="mock-reset">${icon("refresh")} Thi lại</button><a class="btn btn-sm btn-primary" href="#/writing">Luyện thêm viết câu ${icon("arrow-right")}</a></div>
        </section>

        <section class="card review-section">
          <div class="card-head"><div><p class="eyebrow">Writing Part 1</p><h3>5 câu viết lại</h3></div><span class="pill pill-soft">${r.wDetails.reduce((s, d) => s + d.points, 0)}/10</span></div>
          ${r.wDetails.map((d, i) => `<div class="review-item ${d.points === 2 ? "good" : d.points === 1 ? "warn" : "bad"}">
            <div class="review-head"><strong>Câu ${i + 1}</strong><span>${d.points}/2 điểm</span></div>
            <p class="review-q">${esc(d.item.prompt)}</p>
            <div class="review-answer"><span>Bạn viết:</span><p>${esc(d.user || "(bỏ trống)")}</p></div>
            <div class="review-answer is-correct"><span>Đáp án:</span><p>${esc(d.expected)}</p></div>
            <p class="review-explain">${esc(d.explain)}</p>
          </div>`).join("")}
        </section>

        <section class="card review-section">
          <div class="card-head"><div><p class="eyebrow">Grammar & Vocabulary</p><h3>15 câu trắc nghiệm</h3></div><span class="pill pill-soft">${r.gDetails.filter((d) => d.ok).length}/15</span></div>
          ${r.gDetails.map((d, i) => `<div class="review-item ${d.ok ? "good" : "bad"}">
            <div class="review-head"><strong>Câu ${i + 1}</strong><span>${d.ok ? "Đúng" : "Sai"}</span></div>
            <p class="review-q">${esc(d.q.q)}</p>
            <div class="review-options">${d.q.options.map((o, j) => `<span class="${j === d.q.answer ? "is-answer" : ""} ${j === d.user ? "is-user" : ""}">${"ABCD"[j]}. ${esc(o)}</span>`).join("")}</div>
            <p class="review-explain">${esc(d.q.explain)}</p>
          </div>`).join("")}
        </section>
      `;
    }

    const answered = Object.keys(m.answers).filter((k) => m.answers[k] !== undefined && m.answers[k] !== "").length;
    return `
      <div class="exam-topbar">
        <div><p class="eyebrow">Mock test · 25 điểm</p><h2>Bài thi thử của bạn</h2></div>
        <div class="exam-clock" id="mockClock">${icon("clock")} 45:00</div>
        <button class="btn btn-primary" data-action="submit-mock">${icon("check-circle")} Nộp bài</button>
      </div>
      <div class="exam-progress"><span>${answered}/20 câu đã trả lời</span>${bar(pct(answered, 20), "violet")}</div>

      <section class="card exam-section">
        <div class="card-head"><div><p class="eyebrow">Section 1</p><h3>Writing Part 1 · 5 câu</h3></div><span class="pill pill-soft">10 điểm</span></div>
        ${m.writing.map((item, i) => `<div class="exam-writing">
          <p class="exam-writing-q"><span>${i + 1}</span>${esc(item.prompt)}</p>
          <div class="answer-input-wrap compact">
            <span class="answer-start">${esc(item.start)}</span>
            <input type="text" placeholder="Viết phần còn lại…" data-input="mock-writing" data-key="w-${item.id}" value="${esc(m.answers["w-" + item.id] || "")}" aria-label="Câu viết ${i + 1}" />
          </div>
        </div>`).join("")}
      </section>

      <section class="card exam-section">
        <div class="card-head"><div><p class="eyebrow">Section 2</p><h3>Grammar & Vocabulary · 15 câu</h3></div><span class="pill pill-soft">15 điểm</span></div>
        ${m.grammar.map((q, i) => `<div class="exam-mcq">
          <p class="exam-writing-q"><span>${i + 1}</span>${esc(q.q)}</p>
          <div class="option-list">
            ${q.options.map((o, j) => `<label class="option ${m.answers["g-" + q.id] === j ? "is-chosen" : ""}"><input type="radio" name="mg${q.id}" value="${j}" ${m.answers["g-" + q.id] === j ? "checked" : ""} data-change="mock-grammar" data-id="${q.id}" data-q="${q.id}" /><span class="option-letter">${"ABCD"[j]}</span><span>${esc(o)}</span></label>`).join("")}
          </div>
        </div>`).join("")}
      </section>

      <div class="exam-submit-bottom"><span>${icon("info")} Kiểm tra lại trước khi nộp. Bài sẽ được chấm ngay.</span><button class="btn btn-primary" data-action="submit-mock">${icon("check-circle")} Nộp bài</button></div>
    `;
  });

  A.actions["mock-start"] = startMock;
  A.actions["submit-mock"] = function () { submitMock(false); };
  A.actions["mock-reset"] = function () { ui.mock = null; A.render(); };

  A.inputs["mock-writing"] = function (el) {
    if (!ui.mock) return;
    ui.mock.answers[el.dataset.key] = el.value;
    const count = Object.keys(ui.mock.answers).filter((k) => ui.mock.answers[k] !== undefined && ui.mock.answers[k] !== "").length;
    const p = A.$(".exam-progress span");
    if (p) p.textContent = `${count}/20 câu đã trả lời`;
  };

  A.changes["mock-grammar"] = function (el) {
    if (!ui.mock) return;
    ui.mock.answers["g-" + el.dataset.id] = Number(el.value);
    const list = el.closest(".option-list");
    if (list) A.$$(".option", list).forEach((l) => l.classList.toggle("is-chosen", !!l.querySelector("input:checked")));
    const count = Object.keys(ui.mock.answers).filter((k) => ui.mock.answers[k] !== undefined && ui.mock.answers[k] !== "").length;
    const p = A.$(".exam-progress span");
    if (p) p.textContent = `${count}/20 câu đã trả lời`;
  };

  A.onRender(function (route) {
    if (route.name !== "mock" || !ui.mock || ui.mock.submitted) return;
    const clock = A.$("#mockClock");
    if (!clock) return;
    const left = Math.max(0, Math.ceil((ui.mock.endsAt - Date.now()) / 1000));
    if (left <= 0) { submitMock(true); return; }
    const timer = A.createTimer({
      seconds: left,
      onTick(remaining) {
        const el = A.$("#mockClock");
        if (el) {
          el.innerHTML = `${icon("clock")} ${A.fmtClock(remaining)}`;
          el.classList.toggle("is-warning", remaining <= 300);
        }
      },
      onDone() { submitMock(true); }
    });
    timer.start();
  });
})(window.B1App);
