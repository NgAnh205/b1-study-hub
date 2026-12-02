/* ==========================================================================
   B1 Study Hub — khởi động ứng dụng
   ========================================================================== */
(function (A) {
  "use strict";

  function bindChrome() {
    const menu = A.$("#menuBtn");
    if (menu) {
      menu.addEventListener("click", function () {
        document.body.classList.toggle("nav-open");
        menu.setAttribute("aria-expanded", document.body.classList.contains("nav-open") ? "true" : "false");
      });
    }

    const backdrop = A.$("#sidebarBackdrop");
    if (backdrop) backdrop.addEventListener("click", function () {
      document.body.classList.remove("nav-open");
      if (menu) menu.setAttribute("aria-expanded", "false");
    });

    const themeBtn = A.$("#themeBtn");
    if (themeBtn) themeBtn.addEventListener("click", function () { A.toggleTheme(); });

    const searchBtn = A.$("#searchBtn");
    if (searchBtn) searchBtn.addEventListener("click", function () { A.actions["open-search"] && A.actions["open-search"](); });

    document.addEventListener("click", function (e) {
      if (e.target.closest(".nav-item, .bottom-nav a")) {
        document.body.classList.remove("nav-open");
        if (menu) menu.setAttribute("aria-expanded", "false");
      }
    });

    if (window.matchMedia) {
      const mq = window.matchMedia("(prefers-color-scheme: light)");
      const onChange = function () {
        if ((A.store.settings.theme || "system") === "system") A.applySettings();
      };
      if (mq.addEventListener) mq.addEventListener("change", onChange);
      else if (mq.addListener) mq.addListener(onChange);
    }
  }

  function init() {
    A.actions["dismiss-welcome"] = function () {
      A.store.seenWelcome = true;
      A.save();
      A.render();
      A.toast("Đã ẩn lời chào. Chúc bạn học tốt!");
    };

    bindChrome();
    A.applySettings();

    if (!location.hash || location.hash === "#") {
      try { history.replaceState(null, "", "#/dashboard"); } catch (e) { location.hash = "#/dashboard"; }
    }

    window.addEventListener("hashchange", function () { A.render(); });
    A.render();

    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
      navigator.serviceWorker.register("./sw.js").catch(function (err) {
        console.warn("Service worker chưa đăng ký được:", err);
      });
    }

    window.B1StudyHub = A;
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})(window.B1App);
