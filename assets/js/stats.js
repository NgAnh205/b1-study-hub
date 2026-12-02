/* ==========================================================================
   B1 Study Hub — Thống kê tiến độ
   ========================================================================== */
(function (A) {
  "use strict";
  const { icon, esc, pct, bar, ring, pageHead, store, fmtWhen, fmtDuration, dayKey } = A;

  /* --------------------------- biểu đồ nhiệt ----------------------------- */
  function heatmap() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const start = new Date(today);
    start.setDate(start.getDate() - ((start.getDay() + 6) % 7) - 13 * 7);

    const cells = [];
    let activeDays = 0;
    for (let i = 0; i < 14 * 7; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      if (d > today) { cells.push(`<span class="heat-cell is-empty"></span>`); continue; }
      const key = dayKey(d);
      const entry = store.daily[key] || {};
      const points = entry.points || 0;
      let level = 0;
      if (points >= 35) level = 4;
      else if (points >= 20) level = 3;
      else if (points >= 10) level = 2;
      else if (points > 0) level = 1;
      if (points > 0) activeDays += 1;
      const label = `${d.getDate()}/${d.getMonth() + 1}: ${points} điểm${entry.sec ? ` · ${fmtDuration(entry.sec)}` : ""}`;
      cells.push(`<span class="heat-cell level-${level}" title="${esc(label)}"></span>`);
    }

    return `<div class="heatmap-wrap">
      <div class="heatmap" role="img" aria-label="Biểu đồ hoạt động 14 tuần gần nhất">${cells.join("")}</div>
      <div class="heatmap-foot">
        <span>${activeDays} ngày có hoạt động trong 14 tuần</span>
        <span class="heat-legend">Ít <i class="heat-cell level-0"></i><i class="heat-cell level-1"></i><i class="heat-cell level-2"></i><i class="heat-cell level-3"></i><i class="heat-cell level-4"></i> Nhiều</span>
      </div>
    </div>`;
  }

  /* --------------------------- thống kê chủ đề --------------------------- */
  function writingByTopic() {
    const map = new Map();
    A.W.forEach((w) => {
      if (!map.has(w.topic)) map.set(w.topic, { topic: w.topic, total: 0, done: 0, attempts: 0, correct: 0 });
      const row = map.get(w.topic);
      row.total += 1;
      const p = store.writing[w.id];
      if (p) {
        row.attempts += p.attempts || 0;
        row.correct += p.correct || 0;
        if ((p.correct || 0) > 0) row.done += 1;
      }
    });
    return Array.from(map.values()).sort((a, b) => b.total - a.total || a.topic.localeCompare(b.topic, "vi"));
  }

  function testRows() {
    const rows = [];
    for (let n = 1; n <= 10; n++) {
      const r = store.tests["reading-" + n];
      const l = store.tests["listening-" + n];
      rows.push({
        n,
        reading: r && r.submitted && r.result ? r.result.score : null,
        listening: l && l.submitted && l.result ? l.result.score : null
      });
    }
    return rows;
  }

  function scoreChip(score, href) {
    if (score == null) return `<a class="score-chip is-empty" href="${href}">Chưa làm</a>`;
    return `<a class="score-chip ${score >= 5 ? "is-pass" : "is-fail"}" href="${href}">${score}/10</a>`;
  }

  /* ------------------------------ trang ---------------------------------- */
  A.register("stats", function () {
    const w = A.writingStats(), l = A.letterStats(), sp = A.speakingStats(), v = A.vocabStats(), t = A.testStats();
    const overall = A.overallPct();
    const streak = A.calcStreak();
    const days = Object.keys(store.daily).length;
    const totalSec = Object.values(store.daily).reduce((s, x) => s + (x.sec || 0), 0);
    const totalPoints = Object.values(store.daily).reduce((s, x) => s + (x.points || 0), 0);
    const topics = writingByTopic();
    const rows = testRows();
    const mockHistory = (store.mock.history || []).slice(0, 8);
    const sessions = store.sessions.slice(0, 20);

    const sessionIcon = (type) => type === "test" ? "check-circle" : type === "reading" ? "book" : type === "speaking" ? "mic" : type === "mock" ? "timer" : "zap";

    return `
      ${pageHead("Tiến độ", "Thống kê học tập", "Mọi hoạt động được lưu trên thiết bị này. Nhìn lại để biết phần nào cần dành thêm thời gian.", `<button class="btn btn-ghost" data-action="export-data">${icon("download")} Xuất dữ liệu</button>`)}
      <section class="stats-hero card">
        <div class="stats-ring">${ring(overall, overall + "%", "hoàn thành", 156)}</div>
        <div class="stats-hero-main">
          <p class="eyebrow">Bức tranh tổng thể</p>
          <h3>${overall >= 80 ? "Bạn đang rất sẵn sàng cho kỳ thi!" : overall >= 45 ? "Tiến độ tốt — giữ nhịp đều mỗi ngày." : "Mỗi ngày một chút, bạn sẽ đi rất xa."}</h3>
          <p>${w.done + l.done}/${A.W.length + A.L.length} bài viết · ${sp.done}/${A.SP.length} chủ đề nói · ${v.mastered}/${A.V.length} từ đã thuộc · ${t.done}/${t.total} bài đọc – nghe đã chấm.</p>
          <div class="stats-hero-chips">
            <span>${icon("flame")} Chuỗi ${streak} ngày</span>
            <span>${icon("clock")} ${fmtDuration(totalSec)} học</span>
            <span>${icon("zap")} ${totalPoints} điểm tích luỹ</span>
            <span>${icon("calendar")} ${days} ngày có hoạt động</span>
          </div>
        </div>
      </section>

      <section class="card heatmap-card">
        <div class="card-head"><div><p class="eyebrow">Hoạt động</p><h3>14 tuần gần nhất</h3></div><span class="pill pill-soft">${streak} ngày liên tiếp</span></div>
        ${heatmap()}
      </section>

      <div class="dashboard-grid">
        <section class="card">
          <div class="card-head"><div><p class="eyebrow">Writing Part 1</p><h3>Độ chính xác theo chủ đề</h3></div><a class="text-link" href="#/writing">Luyện thêm ${icon("arrow-right")}</a></div>
          <div class="topic-stats">
            ${topics.map((x) => `<div class="topic-row">
              <div class="topic-row-top"><strong>${esc(x.topic)}</strong><span>${x.done}/${x.total} câu · ${pct(x.correct, x.attempts)}% đúng</span></div>
              ${bar(pct(x.done, x.total), pct(x.done, x.total) >= 60 ? "teal" : "violet")}
            </div>`).join("")}
          </div>
        </section>

        <section class="card">
          <div class="card-head"><div><p class="eyebrow">Reading & Listening</p><h3>Điểm 10 test</h3></div><a class="text-link" href="#/skills">Chấm bài ${icon("arrow-right")}</a></div>
          <div class="test-history">
            <div class="test-history-head"><span>Test</span><span>Reading</span><span>Listening</span></div>
            ${rows.map((r) => `<div class="test-history-row">
              <strong>Test ${r.n}</strong>
              ${scoreChip(r.reading, `#/check/reading/${r.n}`)}
              ${scoreChip(r.listening, `#/check/listening/${r.n}`)}
            </div>`).join("")}
          </div>
          <div class="stats-mini-grid">
            <div><strong>${t.done}/${t.total}</strong><span>bài đã chấm</span></div>
            <div><strong>${t.avg || 0}</strong><span>điểm TB /10</span></div>
            <div><strong>${A.R.filter((r) => store.readingSets[r.id] && store.readingSets[r.id].submitted).length}/${A.R.length}</strong><span>bài đọc thêm</span></div>
          </div>
        </section>
      </div>

      <div class="dashboard-grid">
        <section class="card">
          <div class="card-head"><div><p class="eyebrow">Mock test</p><h3>Lịch sử thi thử</h3></div><a class="text-link" href="#/mock">Thi thử ${icon("arrow-right")}</a></div>
          ${mockHistory.length ? `<div class="mock-history-list">${mockHistory.map((h) => `<div class="mock-history-row">
            <div><strong>${h.score}/${h.total} điểm</strong><small>${fmtWhen(h.ts)}</small></div>
            <div class="mock-history-bar">${bar(h.percent, h.percent >= 60 ? "teal" : "amber")}<span>${h.percent}%</span></div>
          </div>`).join("")}</div>` : `<div class="empty-inline">${icon("timer")}<p>Chưa có lần thi thử nào. Làm một đề 45 phút để kiểm tra tốc độ và độ chính xác.</p><a class="btn btn-sm btn-primary" href="#/mock">Bắt đầu thi thử</a></div>`}
        </section>

        <section class="card">
          <div class="card-head"><div><p class="eyebrow">Nhật ký</p><h3>Hoạt động gần đây</h3></div><span class="pill pill-soft">${store.sessions.length} hoạt động</span></div>
          ${sessions.length ? `<ul class="activity-list tall">${sessions.map((s) => `<li class="activity-row">
            <span class="activity-icon">${icon(sessionIcon(s.type))}</span>
            <div><strong>${esc(s.title)}</strong><small>${fmtWhen(s.ts)}${s.total ? ` · ${s.score}/${s.total}` : ""}${s.sec ? ` · ${fmtDuration(s.sec)}` : ""}</small></div>
          </li>`).join("")}</ul>` : `<div class="empty-inline">${icon("sparkles")}<p>Chưa có hoạt động. Một câu viết hoặc 5 flashcard là khởi đầu tốt.</p><a class="btn btn-sm btn-primary" href="#/writing">Luyện viết ngay</a></div>`}
        </section>
      </div>

      <section class="card data-card">
        <div class="card-head"><div><p class="eyebrow">Dữ liệu</p><h3>Sao lưu & chuyển thiết bị</h3></div></div>
        <p class="side-note">Tiến độ nằm trong trình duyệt của bạn. Xuất file JSON để sao lưu, hoặc nhập lại khi đổi máy. Không có dữ liệu nào được gửi lên máy chủ.</p>
        <div class="data-actions">
          <button class="btn btn-ghost" data-action="export-data">${icon("download")} Xuất bản sao lưu</button>
          <button class="btn btn-ghost" data-action="import-data">${icon("upload")} Nhập dữ liệu</button>
          <button class="btn btn-danger" data-action="reset-data">${icon("trash")} Xoá toàn bộ tiến độ</button>
        </div>
      </section>
    `;
  });
})(window.B1App);
