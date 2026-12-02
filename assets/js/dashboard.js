/* ==========================================================================
   B1 Study Hub — Dashboard
   ========================================================================== */
(function (A) {
  "use strict";
  const { icon, esc, pct, ring, bar, chip, pageHead, fmtWhen, fmtDuration, store, ui } = A;

  function daysToExam() {
    if (!store.settings.examDate) return null;
    const end = new Date(store.settings.examDate + "T23:59:59");
    return Math.ceil((end.getTime() - Date.now()) / 86400000);
  }

  function todayTasks() {
    const d = A.daily();
    return [
      { key: "writing", label: "Viết lại 5 câu", done: Math.min(d.writing || 0, 5), target: 5, href: "#/writing", icon: "pen" },
      { key: "vocab", label: "Ôn 10 flashcard", done: Math.min(d.vocab || 0, 10), target: 10, href: "#/flashcards", icon: "cards" },
      { key: "speaking", label: "Luyện 1 chủ đề nói", done: Math.min(d.speaking || 0, 1), target: 1, href: "#/speaking", icon: "mic" },
      { key: "test", label: "1 bài đọc / chấm đáp án", done: Math.min((d.test || 0) + (d.reading || 0), 1), target: 1, href: "#/skills", icon: "headphones" }
    ];
  }

  function recommended() {
    const w = A.W.find((x) => !(store.writing[x.id] && store.writing[x.id].correct > 0));
    if (w) return { href: `#/writing/${w.id}`, label: `Viết câu ${w.id}: ${w.prompt}`, type: "Writing Part 1", icon: "pen" };
    const l = A.L.find((x) => !(store.letters[x.id] && store.letters[x.id].completed));
    if (l) return { href: `#/letters/${l.id}`, label: `Viết thư: ${l.title}`, type: "Writing Part 2", icon: "mail" };
    const s = A.SP.find((x) => !(store.speaking[x.id] && store.speaking[x.id].practiced));
    if (s) return { href: `#/speaking/${s.id}`, label: `Nói: ${s.question}`, type: "Speaking", icon: "mic" };
    const v = A.V.find((x) => { const p = store.vocab[x.id]; return !p || !p.reps; });
    if (v) return { href: "#/flashcards", label: `Học từ mới: ${v.word}`, type: "Vocabulary", icon: "cards" };
    return { href: "#/mock", label: "Làm một đề thi thử 45 phút", type: "Mock test", icon: "timer" };
  }

  A.register("dashboard", function () {
    const w = A.writingStats(), l = A.letterStats(), sp = A.speakingStats(), v = A.vocabStats(), t = A.testStats();
    const overall = A.overallPct();
    const d = A.daily();
    const goal = Math.max(1, store.settings.dailyGoal || 30);
    const goalPct = pct(d.points || 0, goal);
    const days = daysToExam();
    const tasks = todayTasks();
    const tasksDone = tasks.filter((x) => x.done >= x.target).length;
    const rec = recommended();
    const name = store.settings.name ? esc(store.settings.name) : "bạn";
    const streak = A.calcStreak();

    const statTiles = [
      { label: "Chuỗi ngày học", value: `${streak}`, unit: "ngày", sub: streak > 0 ? "Đang giữ phong độ!" : "Học hôm nay để bắt đầu", icon: "flame", tone: "amber" },
      { label: "Độ chính xác viết", value: `${pct(w.correct, w.attempts)}%`, unit: "", sub: `${w.correct}/${w.attempts || 0} lần đúng`, icon: "target", tone: "violet" },
      { label: "Thời gian học", value: fmtDuration(Object.values(store.daily).reduce((s, x) => s + (x.sec || 0), 0)), unit: "", sub: "Tổng thời gian tích luỹ", icon: "clock", tone: "teal" },
      { label: "Bài đã chấm", value: `${t.done}`, unit: `/ ${t.total}`, sub: `Điểm TB ${t.avg || 0}/10`, icon: "check-circle", tone: "blue" }
    ];

    const skillCards = [
      { title: "Writing", desc: `${w.done}/${w.total} câu viết · ${l.done}/${l.total} thư`, value: pct(w.done + l.done, w.total + l.total), href: "#/writing", icon: "pen", tone: "violet" },
      { title: "Speaking", desc: `${sp.done}/${sp.total} chủ đề đã luyện`, value: sp.pct, href: "#/speaking", icon: "mic", tone: "rose" },
      { title: "Reading & Listening", desc: `${t.done}/${t.total} bài đã chấm`, value: t.pct, href: "#/skills", icon: "headphones", tone: "teal" },
      { title: "Vocabulary", desc: `${v.mastered}/${v.total} từ đã thuộc · ${v.due} cần ôn`, value: v.pct, href: "#/flashcards", icon: "cards", tone: "amber" }
    ];

    const recent = store.sessions.slice(0, 5);
    const recentHtml = recent.length ? recent.map((s) => `
      <li class="activity-row">
        <span class="activity-icon">${icon(s.type === "test" ? "check-circle" : s.type === "speaking" ? "mic" : s.type === "reading" ? "book" : "zap")}</span>
        <div><strong>${esc(s.title)}</strong><small>${fmtWhen(s.ts)}${s.total ? ` · ${s.score}/${s.total}` : ""}</small></div>
      </li>`).join("") : `<li class="activity-empty">Chưa có hoạt động nào. Bắt đầu một bài học nhỏ nhé!</li>`;

    return `
      ${store.seenWelcome ? "" : `<div class="welcome-banner"><div>${icon("sparkles")}<div><strong>Chào mừng đến B1 Study Hub!</strong><p>Toàn bộ tiến độ được lưu trên thiết bị này. Hãy đặt tên và ngày thi để lộ trình chính xác hơn.</p></div></div><div class="welcome-actions"><a class="btn btn-sm btn-ghost" href="#/settings">Thiết lập</a><button class="btn btn-sm btn-ghost" data-action="dismiss-welcome">Đã hiểu</button></div></div>`}
      <section class="hero-card">
        <div class="hero-copy">
          <span class="pill"><i></i> Lộ trình B1 · 4 kỹ năng</span>
          <h2>${A.greeting()}, ${name}!<br/><span>Sẵn sàng chinh phục B1?</span></h2>
          <p>30 câu viết lại, 10 bài thư mẫu, 10 chủ đề nói, 96 từ vựng và đáp án 10 test Reading – Listening. Mỗi ngày một chút, đều đặn là thắng.</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="${rec.href}">${icon(rec.icon)} Tiếp tục học</a>
            <a class="btn btn-ghost" href="#/mock">${icon("timer")} Thi thử 45 phút</a>
          </div>
          <div class="hero-meta">
            <span>${icon("flame")} ${streak} ngày liên tiếp</span>
            <span>${icon("award")} ${overall}% hoàn thành</span>
            <span>${icon("clock")} Mục tiêu ${goal} điểm/ngày</span>
          </div>
        </div>
        <div class="hero-side">
          ${ring(goalPct, `${d.points || 0}/${goal}`, "điểm hôm nay", 148)}
          <div class="hero-side-note">${days == null ? "Chưa đặt ngày thi" : days >= 0 ? `Còn <strong>${days}</strong> ngày đến kỳ thi` : "Kỳ thi đã qua — cố lên nhé!"}</div>
          ${days == null ? `<a class="text-link" href="#/settings">Đặt ngày thi ${icon("arrow-right")}</a>` : `<a class="text-link" href="#/stats">Xem tiến độ ${icon("arrow-right")}</a>`}
        </div>
      </section>

      <section class="stat-row">
        ${statTiles.map((s) => `<div class="stat-tile tone-${s.tone}">
          <span class="stat-icon">${icon(s.icon)}</span>
          <div><small>${esc(s.label)}</small><strong>${esc(s.value)} <em>${esc(s.unit)}</em></strong><span>${esc(s.sub)}</span></div>
        </div>`).join("")}
      </section>

      <div class="dashboard-grid">
        <section class="card plan-card">
          <div class="card-head"><div><p class="eyebrow">Hôm nay</p><h3>Lộ trình ${tasksDone}/${tasks.length} việc</h3></div><span class="pill pill-soft">${goalPct}% mục tiêu</span></div>
          ${bar(pct(tasksDone, tasks.length), "teal")}
          <ul class="task-list">
            ${tasks.map((t) => {
              const done = t.done >= t.target;
              return `<li class="${done ? "is-done" : ""}">
                <a href="${t.href}">
                  <span class="task-check">${done ? icon("check") : ""}</span>
                  <span class="task-icon">${icon(t.icon)}</span>
                  <span class="task-text"><strong>${esc(t.label)}</strong><small>${t.done}/${t.target}</small></span>
                  ${done ? `<span class="task-done-label">Xong</span>` : `<span class="task-go">Làm ${icon("arrow-right")}</span>`}
                </a>
              </li>`;
            }).join("")}
          </ul>
          <div class="plan-foot">
            <span>${icon("zap")} Hoàn thành 4 việc để giữ chuỗi ngày học.</span>
            <a class="text-link" href="#/stats">Chi tiết ${icon("arrow-right")}</a>
          </div>
        </section>

        <section class="card continue-card">
          <div class="card-head"><div><p class="eyebrow">Gợi ý tiếp theo</p><h3>Học đúng chỗ đang cần</h3></div></div>
          <a class="continue-main" href="${rec.href}">
            <span class="continue-icon">${icon(rec.icon)}</span>
            <span class="continue-text"><small>${esc(rec.type)}</small><strong>${esc(rec.label)}</strong></span>
            ${icon("arrow-right")}
          </a>
          <div class="mini-list">
            <a href="#/writing">${icon("pen")} Viết câu <span>${w.done}/${w.total}</span></a>
            <a href="#/letters">${icon("mail")} Thư mẫu <span>${l.done}/${l.total}</span></a>
            <a href="#/flashcards">${icon("cards")} Từ vựng <span>${v.mastered}/${v.total}</span></a>
            <a href="#/skills">${icon("headphones")} Đọc – Nghe <span>${t.done}/${t.total}</span></a>
          </div>
          <div class="tip-box">${icon("info")}<p><strong>Mẹo:</strong> mỗi ngày 20 phút hiệu quả hơn 3 giờ trước kỳ thi. Hãy học đều và quay lại các câu đã sai.</p></div>
        </section>
      </div>

      <section class="section-block">
        <div class="section-head"><div><p class="eyebrow">4 kỹ năng</p><h3>Tiến độ từng phần</h3></div><a class="text-link" href="#/stats">Xem thống kê ${icon("arrow-right")}</a></div>
        <div class="skill-grid">
          ${skillCards.map((s) => `<a class="skill-card tone-${s.tone}" href="${s.href}">
            <span class="skill-icon">${icon(s.icon)}</span>
            <div class="skill-top"><strong>${esc(s.title)}</strong><span>${s.value}%</span></div>
            <p>${esc(s.desc)}</p>
            ${bar(s.value, s.tone)}
          </a>`).join("")}
        </div>
      </section>

      <div class="dashboard-grid">
        <section class="card">
          <div class="card-head"><div><p class="eyebrow">Hoạt động</p><h3>Gần đây</h3></div><a class="text-link" href="#/stats">Tất cả ${icon("arrow-right")}</a></div>
          <ul class="activity-list">${recentHtml}</ul>
        </section>
        <section class="card">
          <div class="card-head"><div><p class="eyebrow">Tài liệu gốc</p><h3>Mở nhanh trên Drive</h3></div><a class="text-link" href="#/library">Thư viện ${icon("arrow-right")}</a></div>
          <div class="quick-links">
            ${A.M.slice(0, 6).map((m) => `<a href="${m.link}" target="_blank" rel="noopener" class="quick-link"><span>${icon(m.icon)}</span><div><strong>${esc(m.title)}</strong><small>${esc(m.type)} · ${esc(m.tag)}</small></div>${icon("external")}</a>`).join("")}
          </div>
        </section>
      </div>
    `;
  });
})(window.B1App);
