/* ==========================================================================
   B1 Study Hub — Speaking
   ========================================================================== */
(function (A) {
  "use strict";
  const { icon, esc, pct, bar, pageHead, backLink, store, ui } = A;

  function speakingStatus(id) {
    const p = store.speaking[id];
    return p && p.practiced ? "done" : (p && p.count ? "review" : "new");
  }

  A.register("speaking", function () {
    const stats = A.speakingStats();
    return `
      ${pageHead("Speaking", "10 chủ đề nói thường gặp", "Mỗi chủ đề có dàn ý, bài nói mẫu 2 phút, câu hỏi phụ và công cụ hẹn giờ 90 giây. Ghi âm lại để nghe và sửa.", `<button class="btn btn-primary" data-action="random-speaking">${icon("shuffle")} Chủ đề ngẫu nhiên</button>`)}
      <div class="overview-strip">
        <div><strong>${stats.done}/${stats.total}</strong><span>chủ đề đã luyện</span></div>
        <div><strong>${stats.count}</strong><span>lần luyện</span></div>
        <div><strong>90″</strong><span>mỗi bài nói</span></div>
        <div class="overview-progress">${bar(stats.pct, "rose")}</div>
      </div>
      <div class="speaking-grid">
        ${A.SP.map((s) => {
          const p = store.speaking[s.id] || {};
          const st = speakingStatus(s.id);
          return `<a class="speaking-card status-${st}" href="#/speaking/${s.id}">
            <div class="speaking-card-top"><span class="speaking-num">${String(s.id).padStart(2, "0")}</span><span class="chip chip-xs">${esc(s.topic)}</span></div>
            <h3>${esc(s.question)}</h3>
            <p>${esc(s.ideas[0])} · ${esc(s.ideas[1])}</p>
            <div class="speaking-card-foot"><span>${st === "done" ? `${icon("check-circle")} Đã luyện` : st === "review" ? `${icon("refresh")} Đang luyện` : `${icon("play")} Bắt đầu`}</span><span>${p.count || 0} lần</span></div>
          </a>`;
        }).join("")}
      </div>
      <section class="card tips-card">
        <div class="card-head"><h3>${icon("sparkles")} Mẹo nói 2 phút</h3></div>
        <div class="tips-grid">
          <div><strong>1. Mở bài</strong><p>Chào giảng viên, giới thiệu tên và chủ đề: “Today I will talk about…”</p></div>
          <div><strong>2. 4 ý chính</strong><p>Dùng First, Second, Furthermore, Finally. Mỗi ý 1–2 câu, có ví dụ.</p></div>
          <div><strong>3. Kết bài</strong><p>“In conclusion, … That is the end of my talk. Thank you for listening.”</p></div>
          <div><strong>4. Đừng học thuộc</strong><p>Học ý và cụm từ, không đọc nguyên bài. Nói chậm, rõ, tự nhiên.</p></div>
        </div>
      </section>
    `;
  });

  A.register("speakingDetail", function (params) {
    const id = Number(params[0]) || 1;
    const s = A.SP.find((x) => x.id === id) || A.SP[0];
    const p = store.speaking[s.id] || {};
    const prev = s.id > 1 ? s.id - 1 : A.SP.length;
    const next = s.id < A.SP.length ? s.id + 1 : 1;
    return `
      ${backLink("#/speaking", "Danh sách chủ đề nói")}
      <div class="detail-layout">
        <section class="card study-card speaking-study">
          <div class="card-head">
            <div class="detail-title"><span class="writing-number big">${String(s.id).padStart(2, "0")}</span><div><p class="eyebrow">${esc(s.topic)}</p><h2>Chủ đề nói ${s.id}</h2></div></div>
            <span class="chip">${p.practiced ? "Đã luyện" : "Chưa luyện"}</span>
          </div>

          <div class="prompt-block">
            <span class="answer-label">Câu hỏi</span>
            <p class="prompt-text speaking-question">${esc(s.question)}</p>
          </div>

          <div class="speaking-timer-card">
            <div class="speaking-clock" id="speakingClock">01:30</div>
            <div class="speaking-timer-bar">${bar(100, "rose")}</div>
            <div class="speaking-timer-actions">
              <button class="btn btn-sm btn-primary" data-action="speaking-timer-toggle">${icon("play")} <span id="speakingTimerLabel">Bắt đầu 90 giây</span></button>
              <button class="btn btn-sm btn-ghost" data-action="speaking-timer-reset">${icon("refresh")} Đặt lại</button>
              <button class="btn btn-sm btn-ghost" data-action="record-speaking" id="recordBtn">${icon("mic")} Ghi âm</button>
            </div>
            <div id="recordingBox" class="recording-box" hidden></div>
          </div>

          <div class="ideas-block">
            <span class="answer-label">4 ý chính để nói</span>
            <div class="ideas-grid">
              ${s.ideas.map((x, i) => `<div class="idea-item"><span>${i + 1}</span><p>${esc(x)}</p></div>`).join("")}
            </div>
          </div>

          <div class="study-actions">
            <button class="btn btn-primary" data-action="mark-speaking" data-id="${s.id}">${icon("check")} Đã luyện xong (+3)</button>
            <button class="btn btn-ghost" data-action="speak-sample" data-id="${s.id}">${icon("volume")} Nghe bài mẫu</button>
            <a class="btn btn-ghost" href="#/speaking/${next}">Chủ đề tiếp ${icon("arrow-right")}</a>
          </div>

          <div class="notes-block">
            <label class="answer-label" for="speakingNotes">Ghi chú của bạn (từ vựng, lỗi cần sửa…)</label>
            <textarea id="speakingNotes" rows="3" placeholder="Ví dụ: cần nói chậm hơn, thêm ví dụ về…" data-input="speaking-notes" data-id="${s.id}">${esc(p.notes || "")}</textarea>
          </div>
        </section>

        <aside class="detail-side">
          <section class="card side-card">
            <div class="card-head"><h3>${icon("book")} Bài nói mẫu</h3></div>
            <details class="sample-details" open>
              <summary>${icon("eye")} Hiện / ẩn bài mẫu</summary>
              <div class="sample-text">${esc(s.sample).split("\n").map((x) => `<p>${x || "&nbsp;"}</p>`).join("")}</div>
            </details>
          </section>
          <section class="card side-card">
            <div class="card-head"><h3>${icon("info")} Câu hỏi phụ</h3></div>
            <ul class="followup-list">${s.followups.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
            <p class="side-note">Giảng viên có thể hỏi thêm 2–3 câu. Trả lời ngắn 1–2 câu, mở rộng thêm lý do hoặc ví dụ.</p>
          </section>
          <section class="card side-card">
            <div class="card-head"><h3>${icon("sparkles")} Cụm từ nên dùng</h3></div>
            <ul class="phrase-list">${s.phrases.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          </section>
          <section class="card side-card">
            <div class="card-head"><h3>${icon("layers")} Điều hướng</h3></div>
            <div class="nav-pair">
              <a class="btn btn-sm btn-ghost" href="#/speaking/${prev}">${icon("arrow-left")} Chủ đề ${prev}</a>
              <a class="btn btn-sm btn-ghost" href="#/speaking/${next}">Chủ đề ${next} ${icon("arrow-right")}</a>
            </div>
          </section>
        </aside>
      </div>
    `;
  });

  /* ------------------------------ timer nói ------------------------------ */
  A.actions["speaking-timer-toggle"] = function () {
    const t = ui.speakingTimer;
    if (!t) return;
    if (t.running) t.pause(); else t.start();
    const label = A.$("#speakingTimerLabel");
    if (label) label.textContent = t.running ? "Tạm dừng" : "Tiếp tục";
  };

  A.actions["speaking-timer-reset"] = function () {
    const t = ui.speakingTimer;
    if (!t) return;
    t.reset(90);
    const label = A.$("#speakingTimerLabel");
    if (label) label.textContent = "Bắt đầu 90 giây";
  };

  /* ------------------------------ ghi âm -------------------------------- */
  function updateRecordUI(recording) {
    const btn = A.$("#recordBtn");
    if (!btn) return;
    btn.classList.toggle("is-recording", recording);
    btn.innerHTML = recording ? `${icon("pause")} Dừng ghi âm` : `${icon("mic")} Ghi âm`;
  }

  A.actions["record-speaking"] = async function () {
    if (ui.mediaRecorder && ui.mediaRecorder.state === "recording") {
      ui.mediaRecorder.stop();
      return;
    }
    if (!navigator.mediaDevices || !window.MediaRecorder) {
      A.toast("Trình duyệt không hỗ trợ ghi âm. Hãy dùng Chrome hoặc Edge.", "info");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks = [];
      const rec = new MediaRecorder(stream);
      ui.mediaRecorder = rec;
      ui.mediaStream = stream;
      rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
      rec.onstop = function () {
        const blob = new Blob(chunks, { type: chunks[0] ? chunks[0].type : "audio/webm" });
        if (ui.recordingUrl) { try { URL.revokeObjectURL(ui.recordingUrl); } catch (e) {} }
        ui.recordingUrl = URL.createObjectURL(blob);
        stream.getTracks().forEach((t) => t.stop());
        ui.mediaStream = null;
        ui.mediaRecorder = null;
        updateRecordUI(false);
        const box = A.$("#recordingBox");
        if (box) {
          box.hidden = false;
          box.innerHTML = `<div class="recording-label">${icon("mic")} Bản ghi của bạn</div><audio controls src="${ui.recordingUrl}"></audio><p class="side-note">Nghe lại, chú ý phát âm, ngữ điệu và tốc độ nói.</p>`;
        }
      };
      rec.start();
      updateRecordUI(true);
      A.toast("Đang ghi âm… bấm lại để dừng.");
    } catch (err) {
      A.toast("Không thể truy cập micro. Hãy cấp quyền trong trình duyệt.", "bad");
    }
  };

  /* ------------------------------ hành động ------------------------------ */
  A.inputs["speaking-notes"] = A.debounce(function (el) {
    const id = Number(el.dataset.id);
    const p = store.speaking[id] || (store.speaking[id] = {});
    p.notes = el.value;
    A.save();
  }, 300);

  A.actions["mark-speaking"] = function (el) {
    const id = Number(el.dataset.id);
    const p = store.speaking[id] || (store.speaking[id] = {});
    p.practiced = true;
    p.count = (p.count || 0) + 1;
    p.last = Date.now();
    A.save();
    A.logActivity("speaking", 3, true);
    A.addSession("speaking", "Luyện nói: " + (A.SP.find((x) => x.id === id) || {}).topic, null, null, 90);
    A.toast("Đã ghi nhận buổi luyện nói! +3 điểm.");
    A.render();
  };

  A.actions["speak-sample"] = function (el) {
    const s = A.SP.find((x) => x.id === Number(el.dataset.id));
    if (s) A.speak(s.sample);
  };

  A.actions["random-speaking"] = function () {
    A.go(`#/speaking/${A.sample(A.SP).id}`);
  };

  A.onRender(function (route) {
    if (route.name !== "speakingDetail") { ui.speakingTimer = null; return; }
    const clock = A.$("#speakingClock");
    if (!clock) return;
    const total = 90;
    ui.speakingTimer = A.createTimer({
      seconds: total,
      onTick(remaining) {
        const el = A.$("#speakingClock");
        if (el) {
          el.textContent = A.fmtClock(remaining);
          el.classList.toggle("is-warning", remaining <= 15);
        }
        const barEl = A.$(".speaking-timer-bar .bar i");
        if (barEl) barEl.style.width = Math.max(0, (remaining / total) * 100) + "%";
      },
      onDone() {
        const el = A.$("#speakingClock");
        if (el) { el.textContent = "Hết giờ"; el.classList.add("is-danger"); }
        A.toast("Hết 90 giây! Bấm “Đã luyện xong” nếu bạn đã hoàn thành.", "info");
        const label = A.$("#speakingTimerLabel");
        if (label) label.textContent = "Đặt lại để nói lại";
      }
    });
  });
})(window.B1App);
