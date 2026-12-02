/* ==========================================================================
   B1 Study Hub — dịch nhanh đoạn bôi đen (chuột phải)
   ========================================================================== */
(function (A) {
  "use strict";
  const { icon, esc } = A;

  const MAX_CHARS = 1500;
  const cache = new Map();
  const pending = new Map();
  let menuEl = null;
  let lastOriginal = "";
  let lastTranslated = "";

  function hasVietnamese(text) {
    return /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i.test(text);
  }

  function detectSource(text) {
    return hasVietnamese(text) ? "vi" : "en";
  }

  function autoTarget(text) {
    return detectSource(text) === "vi" ? "en" : "vi";
  }

  function googleUrl(text, target) {
    return "https://translate.google.com/?sl=auto&tl=" + target + "&text=" + encodeURIComponent(text) + "&op=translate";
  }

  async function googleTranslate(text, target) {
    const url = "https://translate.googleapis.com/translate_a/single?" + new URLSearchParams({
      client: "gtx", sl: "auto", tl: target, dt: "t", q: text
    });
    const res = await fetch(url, { headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error("google-" + res.status);
    const data = await res.json();
    const out = (data[0] || []).map((part) => part && part[0]).filter(Boolean).join("");
    if (!out) throw new Error("google-empty");
    return { text: out, provider: "Google Dịch" };
  }

  async function myMemoryTranslate(text, target) {
    const source = detectSource(text);
    const url = "https://api.mymemory.translated.net/get?" + new URLSearchParams({
      q: text, langpair: source + "|" + target
    });
    const res = await fetch(url, { headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error("mymemory-" + res.status);
    const data = await res.json();
    const out = data && data.responseData && data.responseData.translatedText;
    if (!out || /INVALID SOURCE LANGUAGE/i.test(out)) throw new Error("mymemory-empty");
    return { text: out, provider: "MyMemory" };
  }

  async function translate(text, target) {
    const key = target + "|" + text;
    if (cache.has(key)) return cache.get(key);
    if (pending.has(key)) return pending.get(key);
    const task = (async function () {
      let lastError;
      for (const fn of [googleTranslate, myMemoryTranslate]) {
        try {
          const result = await fn(text, target);
          cache.set(key, result);
          return result;
        } catch (err) {
          lastError = err;
        }
      }
      throw lastError || new Error("translate-failed");
    })();
    pending.set(key, task);
    try {
      return await task;
    } finally {
      pending.delete(key);
    }
  }

  /* ------------------------------ context menu --------------------------- */
  function selectedText() {
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount) return "";
    const raw = sel.toString().replace(/\s+/g, " ").trim();
    if (!raw) return "";
    return raw.slice(0, MAX_CHARS);
  }

  function closeMenu() {
    if (menuEl) {
      menuEl.remove();
      menuEl = null;
    }
  }

  function openMenu(x, y, text) {
    closeMenu();
    const target = autoTarget(text);
    const other = target === "vi" ? "en" : "vi";
    const short = text.length > 46 ? text.slice(0, 46) + "…" : text;
    menuEl = document.createElement("div");
    menuEl.className = "translate-menu";
    menuEl.setAttribute("role", "menu");
    menuEl.innerHTML = `
      <div class="translate-menu-label">${icon("translate")}<span>${esc(short)}</span></div>
      <button type="button" role="menuitem" data-translate-target="${target}">
        ${icon("translate")}<span>${target === "vi" ? "Dịch sang tiếng Việt" : "Dịch sang tiếng Anh"}</span><kbd>Gợi ý</kbd>
      </button>
      <button type="button" role="menuitem" data-translate-target="${other}">
        ${icon("translate")}<span>${other === "vi" ? "Dịch sang tiếng Việt" : "Dịch sang tiếng Anh"}</span>
      </button>
      <button type="button" role="menuitem" data-translate-open="1">
        ${icon("external")}<span>Mở Google Dịch</span>
      </button>
      <button type="button" role="menuitem" data-translate-copy="1">
        ${icon("copy")}<span>Sao chép đoạn đã chọn</span>
      </button>`;
    document.body.appendChild(menuEl);

    const rect = menuEl.getBoundingClientRect();
    const pad = 8;
    const left = Math.max(pad, Math.min(x, window.innerWidth - rect.width - pad));
    const top = Math.max(pad, Math.min(y, window.innerHeight - rect.height - pad));
    menuEl.style.left = left + "px";
    menuEl.style.top = top + "px";

    menuEl.addEventListener("click", function (e) {
      const btn = e.target.closest("button");
      if (!btn) return;
      if (btn.dataset.translateOpen) {
        window.open(googleUrl(text, target), "_blank", "noopener");
        closeMenu();
        return;
      }
      if (btn.dataset.translateCopy) {
        copyFallback(text, "Đã sao chép đoạn đã chọn.");
        closeMenu();
        return;
      }
      const chosen = btn.dataset.translateTarget;
      closeMenu();
      runTranslate(text, chosen);
    });
  }

  /* ------------------------------ kết quả dịch --------------------------- */
  function loadingHtml(target) {
    return `<div class="modal-head"><h3>${icon("translate")} Đang dịch…</h3><button class="icon-btn" data-action="close-modal" aria-label="Đóng">${icon("close")}</button></div>
      <div class="translate-loading"><span class="translate-spin" aria-hidden="true"></span><p>Đang dịch ${target === "vi" ? "sang tiếng Việt" : "sang tiếng Anh"}…</p></div>`;
  }

  function resultHtml(text, target, result) {
    const label = target === "vi" ? "Tiếng Việt" : "Tiếng Anh";
    return `<div class="modal-head"><h3>${icon("translate")} Kết quả dịch</h3><button class="icon-btn" data-action="close-modal" aria-label="Đóng">${icon("close")}</button></div>
      <div class="translate-result">
        <div class="translate-block"><span class="translate-label">Bản gốc</span><p>${esc(text)}</p></div>
        <div class="translate-block is-out"><span class="translate-label">${label} <em>${esc(result.provider)}</em></span><p>${esc(result.text)}</p></div>
        <div class="translate-actions">
          <button class="btn btn-sm btn-primary" data-action="copy-translation">${icon("copy")} Sao chép bản dịch</button>
          <button class="btn btn-sm btn-ghost" data-action="translate-reverse" data-target="${target === "vi" ? "en" : "vi"}">${icon("refresh")} Dịch ngược</button>
          <a class="btn btn-sm btn-ghost" href="${googleUrl(text, target)}" target="_blank" rel="noopener">${icon("external")} Google Dịch</a>
        </div>
      </div>`;
  }

  function errorHtml(text, target) {
    return `<div class="modal-head"><h3>${icon("alert")} Chưa dịch được</h3><button class="icon-btn" data-action="close-modal" aria-label="Đóng">${icon("close")}</button></div>
      <div class="translate-error">
        <p>Không kết nối được dịch vụ dịch. Bạn kiểm tra mạng rồi thử lại, hoặc mở Google Dịch để dịch đoạn này.</p>
        <div class="translate-actions">
          <button class="btn btn-sm btn-primary" data-action="retry-translate" data-target="${target}">${icon("refresh")} Thử lại</button>
          <a class="btn btn-sm btn-ghost" href="${googleUrl(text, target)}" target="_blank" rel="noopener">${icon("external")} Mở Google Dịch</a>
        </div>
      </div>`;
  }

  async function runTranslate(text, target) {
    lastOriginal = text;
    A.openModal(loadingHtml(target), { label: "Dịch" });
    try {
      const result = await translate(text, target);
      lastTranslated = result.text;
      A.openModal(resultHtml(text, target, result), { label: "Kết quả dịch", wide: true });
    } catch (err) {
      lastTranslated = "";
      A.openModal(errorHtml(text, target), { label: "Dịch" });
    }
  }

  function copyFallback(text, message) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    ta.remove();
    A.toast(ok ? (message || "Đã sao chép.") : "Không sao chép được trên trình duyệt này.", ok ? "success" : "bad");
  }

  A.actions["copy-translation"] = function () {
    if (!lastTranslated) return;
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(lastTranslated).then(function () {
        A.toast("Đã sao chép bản dịch.");
      }).catch(function () { copyFallback(lastTranslated, "Đã sao chép bản dịch."); });
    } else {
      copyFallback(lastTranslated, "Đã sao chép bản dịch.");
    }
  };

  A.actions["translate-reverse"] = function (el) {
    if (!lastTranslated) return;
    runTranslate(lastTranslated, el.dataset.target || "vi");
  };

  A.actions["retry-translate"] = function (el) {
    if (lastOriginal) runTranslate(lastOriginal, el.dataset.target || "vi");
  };

  A.actions["open-translate"] = function () {
    const text = selectedText() || lastOriginal;
    if (!text) {
      A.toast("Bôi đen một đoạn văn bản rồi chuột phải để dịch.", "info");
      return;
    }
    runTranslate(text, autoTarget(text));
  };

  /* ------------------------------ sự kiện --------------------------------- */
  document.addEventListener("contextmenu", function (e) {
    if (e.target.closest("input, textarea, select, [contenteditable='true'], .no-translate")) return;
    const text = selectedText();
    if (!text) { closeMenu(); return; }
    e.preventDefault();
    openMenu(e.clientX, e.clientY, text);
  });

  document.addEventListener("pointerdown", function (e) {
    if (menuEl && !menuEl.contains(e.target)) closeMenu();
  }, true);

  window.addEventListener("scroll", closeMenu, true);
  window.addEventListener("resize", closeMenu);

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeMenu();
  });
})(window.B1App);
