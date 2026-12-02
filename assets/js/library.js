/* ==========================================================================
   B1 Study Hub — Thư viện tài liệu
   ========================================================================== */
(function (A) {
  "use strict";
  const { icon, esc, pageHead, store, ui } = A;

  function tags() {
    return Array.from(new Set(A.M.map((m) => m.tag)));
  }

  function matches(m, q) {
    if (!q) return true;
    const hay = A.normalize([m.title, m.desc, m.tag, m.type].join(" "));
    return hay.includes(q);
  }

  A.register("library", function () {
    const q = A.normalize(ui.libraryQuery || "");
    let list = A.M.slice();
    if (ui.libraryTag !== "all") list = list.filter((m) => m.tag === ui.libraryTag);
    if (q) list = list.filter((m) => matches(m, q));

    const cards = list.map((m) => `<a class="material-card" href="${m.link}" target="_blank" rel="noopener">
      <span class="material-icon tone-${m.tag === "Listening" ? "teal" : m.tag === "Writing" ? "violet" : m.tag === "Speaking" ? "rose" : m.tag === "Đáp án" ? "amber" : "blue"}">${icon(m.icon)}</span>
      <div class="material-body">
        <div class="material-top"><span class="chip chip-xs">${esc(m.type)}</span><span class="material-tag">${esc(m.tag)}</span></div>
        <h3>${esc(m.title)}</h3>
        <p>${esc(m.desc)}</p>
        <span class="text-link">Mở trên Google Drive ${icon("external")}</span>
      </div>
    </a>`).join("");

    const letters = A.L.map((l) => `<a class="letter-tile" href="#/letters/${l.id}">
      <span class="letter-thumb small">
        <img src="${A.data.letterImage(l.imageId)}" alt="Ảnh đề: ${esc(l.title)}" loading="lazy" onerror="this.style.display='none'" />
        <span class="letter-thumb-fallback">${icon("image")}</span>
      </span>
      <span class="letter-tile-body"><strong>${esc(l.title)}</strong><small>${esc(l.topic)} · Bài ${l.id}</small></span>
    </a>`).join("");

    return `
      ${pageHead("Tài liệu", "Thư viện ôn thi", "Toàn bộ PDF, audio, video và ảnh đề gốc được liên kết trực tiếp từ thư mục Drive. Tài liệu có bản quyền, web chỉ mở liên kết gốc.", `<a class="btn btn-ghost" href="https://drive.google.com/drive/folders/1B9KIxJYFUR-Iz-RFWOw-DG3qqwLuHVMt" target="_blank" rel="noopener">${icon("folder")} Mở thư mục gốc ${icon("external")}</a>`)}

      <div class="library-banner">
        <div>${icon("book")}<div><strong>Nguồn: Trung tâm Ngoại ngữ VHU</strong><p>Bộ tài liệu “TÀI LIỆU CẦN DÙNG CHO B1” gồm đề thi, đáp án, audio, bài mẫu Writing – Speaking và video buổi học.</p></div></div>
        <a class="btn btn-sm btn-primary" href="https://drive.google.com/drive/folders/1n9U4oknEtIV-BwOMFn-MT_-x9mLLm1tC" target="_blank" rel="noopener">${icon("play")} Xem video buổi học</a>
      </div>

      <div class="toolbar">
        <label class="search-field">${icon("search")}<input type="search" placeholder="Tìm tài liệu: writing, listening, đáp án…" value="${esc(ui.libraryQuery)}" data-input="library-search" /></label>
        <div class="chips scroll-x">
          <button class="chip-btn ${ui.libraryTag === "all" ? "is-active" : ""}" data-action="library-tag" data-tag="all">Tất cả</button>
          ${tags().map((t) => `<button class="chip-btn ${ui.libraryTag === t ? "is-active" : ""}" data-action="library-tag" data-tag="${esc(t)}">${esc(t)}</button>`).join("")}
        </div>
      </div>

      ${list.length ? `<div class="material-grid">${cards}</div>` : A.empty("Không tìm thấy tài liệu", "Thử từ khoá khác hoặc chọn nhóm tài liệu khác.", `<button class="btn btn-ghost" data-action="library-tag" data-tag="all">Xoá bộ lọc</button>`)}

      <section class="section-block">
        <div class="section-head"><div><p class="eyebrow">Writing Part 2</p><h3>10 ảnh đề viết thư gốc</h3></div><a class="text-link" href="#/letters">Xem danh sách bài ${icon("arrow-right")}</a></div>
        <div class="letter-tile-grid">${letters}</div>
      </section>

      <section class="card library-note">
        <div class="card-head"><h3>${icon("info")} Lưu ý bản quyền</h3></div>
        <p>Audio, PDF và video thuộc bản quyền của nhà xuất bản và trung tâm. B1 Study Hub không lưu trữ hay phát lại các file này; web chỉ mở liên kết Google Drive gốc do bạn cung cấp. Nội dung bài viết mẫu, chủ đề nói và từ vựng được biên soạn lại phục vụ mục đích học tập cá nhân.</p>
      </section>
    `;
  });

  A.actions["library-tag"] = function (el) {
    ui.libraryTag = el.dataset.tag || "all";
    A.render();
  };

  A.inputs["library-search"] = A.debounce(function (el) {
    ui.libraryQuery = el.value;
    const pos = el.selectionStart;
    A.render();
    const next = A.$('[data-input="library-search"]');
    if (next) { next.focus(); try { next.setSelectionRange(pos, pos); } catch (e) {} }
  }, 220);
})(window.B1App);
