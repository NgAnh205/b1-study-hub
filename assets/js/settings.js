/* ==========================================================================
   B1 Study Hub — Cài đặt & dữ liệu
   ========================================================================== */
(function (A) {
  "use strict";
  const { icon, esc, pageHead, store } = A;

  function daysToExam() {
    if (!store.settings.examDate) return null;
    const end = new Date(store.settings.examDate + "T23:59:59");
    return Math.ceil((end.getTime() - Date.now()) / 86400000);
  }

  function examHint() {
    const d = daysToExam();
    if (d == null) return "Chưa đặt ngày thi. Thêm ngày để xem đếm ngược.";
    if (d < 0) return "Ngày thi đã qua. Bạn có thể cập nhật ngày mới.";
    if (d === 0) return "Hôm nay là ngày thi — chúc bạn bình tĩnh và làm bài tốt!";
    return `Còn ${d} ngày nữa. Hãy chia nhỏ nội dung và ôn đều mỗi ngày.`;
  }

  /* ------------------------------ dữ liệu -------------------------------- */
  function exportData() {
    try {
      const payload = Object.assign({}, store, { exportedAt: new Date().toISOString(), app: "b1-study-hub" });
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `b1-study-hub-${A.dayKey()}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1200);
      A.toast("Đã tải bản sao lưu dữ liệu.");
    } catch (e) {
      A.toast("Không xuất được dữ liệu trên trình duyệt này.", "bad");
    }
  }
  A.exportData = exportData;

  function importData() {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "application/json,.json";
    input.style.display = "none";
    document.body.appendChild(input);
    input.addEventListener("change", function () {
      const file = input.files && input.files[0];
      if (!file) { input.remove(); return; }
      const reader = new FileReader();
      reader.onload = function () {
        try {
          const data = JSON.parse(String(reader.result || "{}"));
          if (!data || typeof data !== "object" || !data.settings) throw new Error("invalid");
          localStorage.setItem(A.KEY, JSON.stringify(data));
          A.toast("Đã nhập dữ liệu. Đang tải lại…");
          setTimeout(() => location.reload(), 700);
        } catch (e) {
          A.toast("File không đúng định dạng sao lưu của B1 Study Hub.", "bad");
        }
      };
      reader.onerror = function () { A.toast("Không đọc được file.", "bad"); };
      reader.readAsText(file);
      input.remove();
    });
    input.click();
  }

  function resetData() {
    A.confirmModal(
      "Xoá toàn bộ tiến độ?",
      "Tất cả câu đã làm, điểm số, flashcard và ghi chú trên thiết bị này sẽ bị xoá. Hành động không thể hoàn tác. Hãy xuất bản sao lưu trước nếu cần.",
      function () {
        try { localStorage.removeItem(A.KEY); } catch (e) {}
        location.hash = "#/dashboard";
        location.reload();
      },
      "Xoá hết"
    );
  }

  A.actions["export-data"] = exportData;
  A.actions["import-data"] = importData;
  A.actions["reset-data"] = resetData;
  A.actions["install-app"] = function () { A.installApp(); };

  /* ------------------------------ giao diện ------------------------------ */
  A.register("settings", function () {
    const st = store.settings;
    const name = st.name || "";
    const initial = (name.trim().charAt(0) || "B").toUpperCase();
    const goal = Math.max(1, Number(st.dailyGoal) || 30);

    const themeOpts = [
      ["system", "Theo hệ thống", "sun"],
      ["light", "Sáng", "sun"],
      ["dark", "Tối", "moon"]
    ];
    const fontOpts = [["sm", "Nhỏ"], ["md", "Vừa"], ["lg", "Lớn"]];

    return `
      ${pageHead("Tuỳ chỉnh", "Cài đặt", "Cá nhân hoá trải nghiệm học, đặt mục tiêu và quản lý dữ liệu trên thiết bị.", "")}

      <div class="settings-layout">
        <div class="settings-main">
          <section class="card settings-card">
            <div class="card-head"><div><p class="eyebrow">Hồ sơ</p><h3>Thông tin của bạn</h3></div></div>
            <div class="profile-row">
              <span class="avatar" id="settingsAvatar">${esc(initial)}</span>
              <div class="profile-fields">
                <label class="field"><span>Tên hiển thị</span><input type="text" maxlength="40" placeholder="Ví dụ: Ngân" value="${esc(name)}" data-input="settings-name" /></label>
                <p class="field-hint" id="settingsHello">${name ? `Chào ${esc(name)}, chúc bạn học tốt hôm nay!` : "Tên chỉ dùng để chào bạn trên trang tổng quan."}</p>
              </div>
            </div>
          </section>

          <section class="card settings-card">
            <div class="card-head"><div><p class="eyebrow">Mục tiêu</p><h3>Kế hoạch ôn thi</h3></div></div>
            <div class="settings-grid">
              <label class="field"><span>Ngày thi dự kiến</span><input type="date" value="${esc(st.examDate || "")}" data-change="settings-exam" /></label>
              <label class="field"><span>Mục tiêu điểm mỗi ngày</span>
                <span class="range-wrap"><input type="range" min="5" max="100" step="5" value="${goal}" data-input="settings-goal" /><output id="goalValue">${goal}</output></span>
              </label>
            </div>
            <p class="field-hint" id="examCountdown">${esc(examHint())}</p>
            <div class="goal-scale"><span>5 · nhẹ nhàng</span><span>30 · vừa sức</span><span>60 · tập trung</span><span>100 · cao độ</span></div>
          </section>

          <section class="card settings-card">
            <div class="card-head"><div><p class="eyebrow">Giao diện</p><h3>Hiển thị & trải nghiệm</h3></div></div>
            <div class="setting-row">
              <div><strong>Chế độ màu</strong><small>Chọn sáng, tối hoặc theo cài đặt thiết bị.</small></div>
              <div class="segmented">
                ${themeOpts.map(([value, label, ic]) => `<button class="${st.theme === value ? "is-active" : ""}" data-action="set-theme" data-value="${value}">${icon(ic)} ${label}</button>`).join("")}
              </div>
            </div>
            <div class="setting-row">
              <div><strong>Cỡ chữ</strong><small>Điều chỉnh kích thước chữ trong toàn bộ ứng dụng.</small></div>
              <div class="segmented">
                ${fontOpts.map(([value, label]) => `<button class="${st.font === value ? "is-active" : ""}" data-action="set-font" data-value="${value}">${label}</button>`).join("")}
              </div>
            </div>
            <label class="setting-row toggle-row">
              <div><strong>Hiệu ứng chuyển động</strong><small>Giảm animation nếu bạn thấy mỏi mắt.</small></div>
              <span class="switch"><input type="checkbox" ${st.reduceMotion ? "checked" : ""} data-change="toggle-motion" /><i></i></span>
            </label>
            <label class="setting-row toggle-row">
              <div><strong>Âm thanh phản hồi</strong><small>Tiếng báo khi trả lời đúng hoặc sai.</small></div>
              <span class="switch"><input type="checkbox" ${st.sound ? "checked" : ""} data-change="toggle-sound" /><i></i></span>
            </label>
            <label class="setting-row toggle-row">
              <div><strong>Xáo trộn câu hỏi</strong><small>Đảo thứ tự câu trong bài thi thử và luyện tập.</small></div>
              <span class="switch"><input type="checkbox" ${st.shuffle ? "checked" : ""} data-change="toggle-shuffle" /><i></i></span>
            </label>
          </section>

          <section class="card settings-card">
            <div class="card-head"><div><p class="eyebrow">Dữ liệu</p><h3>Sao lưu & khôi phục</h3></div></div>
            <p class="side-note">Dữ liệu chỉ nằm trên thiết bị này. Xuất file JSON để giữ an toàn hoặc chuyển sang máy khác.</p>
            <div class="data-actions">
              <button class="btn btn-ghost" data-action="export-data">${icon("download")} Xuất dữ liệu</button>
              <button class="btn btn-ghost" data-action="import-data">${icon("upload")} Nhập dữ liệu</button>
              <button class="btn btn-danger" data-action="reset-data">${icon("trash")} Xoá tiến độ</button>
            </div>
          </section>
        </div>

        <aside class="settings-side">
          <section class="card side-card">
            <div class="card-head"><h3>${icon("sparkles")} Cài như ứng dụng</h3></div>
            <p class="side-note">Thêm B1 Study Hub vào màn hình chính để mở nhanh và dùng offline sau lần tải đầu.</p>
            <button class="btn btn-primary btn-block" id="installBtn" data-action="install-app">${icon("download")} Thêm vào màn hình chính</button>
          </section>

          <section class="card side-card">
            <div class="card-head"><h3>${icon("info")} Về ứng dụng</h3></div>
            <ul class="simple-list">
              <li><strong>B1 Study Hub</strong> · phiên bản 1.0</li>
              <li>Nội dung biên soạn từ tài liệu ôn thi B1 của TTNN VHU.</li>
              <li>Hoạt động offline sau lần tải đầu tiên.</li>
              <li>Không có tài khoản, không gửi dữ liệu lên máy chủ.</li>
            </ul>
            <a class="text-link" href="#/library">Xem nguồn tài liệu ${icon("arrow-right")}</a>
          </section>

          <section class="card side-card">
            <div class="card-head"><h3>${icon("translate")} Dịch nhanh</h3></div>
            <p class="side-note">Bôi đen một đoạn tiếng Anh (hoặc tiếng Việt) bất kỳ, bấm chuột phải và chọn <strong>Dịch</strong>. Kết quả hiện ngay trong ứng dụng, có thể sao chép hoặc dịch ngược.</p>
          </section>

          <section class="card side-card">
            <div class="card-head"><h3>${icon("target")} Mẹo giữ tiến độ</h3></div>
            <p class="side-note">Học 20–30 phút mỗi ngày hiệu quả hơn học dồn. Ưu tiên câu viết sai, từ vựng đến hạn và một bài đọc ngắn.</p>
            <a class="btn btn-sm btn-ghost btn-block" href="#/stats">${icon("chart")} Xem thống kê</a>
          </section>
        </aside>
      </div>
    `;
  });

  /* ------------------------------ hành động ------------------------------ */
  A.actions["set-theme"] = function (el) {
    store.settings.theme = el.dataset.value || "system";
    A.save();
    A.applySettings();
    A.render();
  };

  A.actions["set-font"] = function (el) {
    store.settings.font = el.dataset.value || "md";
    A.save();
    A.applySettings();
    A.render();
  };

  A.inputs["settings-name"] = A.debounce(function (el) {
    const value = el.value.trim().slice(0, 40);
    store.settings.name = value;
    A.save();
    const avatar = A.$("#settingsAvatar");
    if (avatar) avatar.textContent = (value.charAt(0) || "B").toUpperCase();
    const hello = A.$("#settingsHello");
    if (hello) hello.textContent = value ? `Chào ${value}, chúc bạn học tốt hôm nay!` : "Tên chỉ dùng để chào bạn trên trang tổng quan.";
    A.updateChrome();
  }, 280);

  A.changes["settings-exam"] = function (el) {
    store.settings.examDate = el.value || "";
    A.save();
    const hint = A.$("#examCountdown");
    if (hint) hint.textContent = examHint();
    A.toast(store.settings.examDate ? "Đã lưu ngày thi dự kiến." : "Đã xoá ngày thi.");
  };

  A.inputs["settings-goal"] = function (el) {
    const value = A.clamp(Number(el.value) || 30, 5, 100);
    store.settings.dailyGoal = value;
    A.save();
    const out = A.$("#goalValue");
    if (out) out.textContent = value;
    A.updateChrome();
  };

  A.changes["toggle-motion"] = function (el) {
    store.settings.reduceMotion = el.checked;
    A.save();
    A.applySettings();
  };

  A.changes["toggle-sound"] = function (el) {
    store.settings.sound = el.checked;
    A.save();
    if (el.checked) A.sound(true);
  };

  A.changes["toggle-shuffle"] = function (el) {
    store.settings.shuffle = el.checked;
    A.save();
  };
})(window.B1App);
