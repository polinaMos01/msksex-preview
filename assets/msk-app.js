/* MSKSEX — Clean Vanilla JS (Zero SPBRelax jQuery/DLE dependencies) */
document.addEventListener("DOMContentLoaded", function () {
  // Helper: subtle native-feel toast notification
  var toastEl = null;
  var toastTimer = null;
  function showToast(msg) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "msx-toast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 2200);
  }
  window.msxToast = showToast;

  // Sticky topbar subtle scroll depth
  var topbar = document.querySelector(".msx-topbar");
  if (topbar) {
    window.addEventListener("scroll", function () {
      topbar.classList.toggle("is-scrolled", window.scrollY > 12);
    }, { passive: true });
  }

  // 1. Mobile drawer toggle + LK mobile section dropdown toggle
  var burger = document.querySelector("[data-msx-burger]");
  var drawer = document.querySelector("[data-msx-drawer]");
  if (burger && drawer) {
    burger.addEventListener("click", function () {
      drawer.classList.toggle("is-open");
    });
  }
  var lkMobToggle = document.querySelector("[data-lk-mob-toggle]");
  if (lkMobToggle) {
    lkMobToggle.addEventListener("click", function () {
      var sb = lkMobToggle.closest(".lk-sidebar");
      if (sb) sb.classList.toggle("is-menu-open");
    });
  }

  // 2. Header search toggle + mobile tabbar search trigger
  var searchBtn = document.querySelector("[data-msx-search-btn]");
  var searchBar = document.querySelector("[data-msx-search-bar]");
  if (searchBtn && searchBar) {
    searchBtn.addEventListener("click", function () {
      searchBar.classList.toggle("is-open");
      if (searchBar.classList.contains("is-open")) {
        var inp = searchBar.querySelector("input");
        if (inp) inp.focus();
      }
    });
  }
  document.querySelectorAll("[data-msx-tab-search]").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      if (searchBar) {
        searchBar.classList.add("is-open");
        window.scrollTo({ top: 0, behavior: "smooth" });
        var inp = searchBar.querySelector("input");
        if (inp) setTimeout(function () { inp.focus(); }, 250);
      }
    });
  });

  // 3. Mobile filter drawer toggle
  var fltToggle = document.querySelector("[data-msx-flt-toggle]");
  var fltBar = document.querySelector("[data-msx-flt-bar]");
  if (fltToggle && fltBar) {
    fltToggle.addEventListener("click", function () {
      var isOpen = fltBar.classList.toggle("is-mobile-open");
      var foot = fltBar.querySelector("[data-msx-flt-footer]");
      if (foot) {
        var hasChecked = fltBar.querySelectorAll('input[type="checkbox"]:checked').length > 0;
        foot.classList.toggle("is-floating", isOpen && hasChecked);
      }
    });
  }

  // 4. Filter dropdowns & Sort menu
  document.querySelectorAll("[data-msx-flt-pill]").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var parent = btn.closest(".msx-flt-item");
      var wasOpen = parent.classList.contains("is-open");
      document.querySelectorAll(".msx-flt-item.is-open").forEach(function (el) { el.classList.remove("is-open"); });
      if (!wasOpen) parent.classList.add("is-open");
    });
  });

  var sortWraps = document.querySelectorAll("[data-msx-sort]");
  sortWraps.forEach(function (sortWrap) {
    var sortBtn = sortWrap.querySelector(".msx-sort-btn");
    var sortLbl = sortWrap.querySelector("[data-msx-sort-label]");
    if (!sortBtn) return;
    sortBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      var wasOpen = sortWrap.classList.contains("is-open");
      sortWraps.forEach(function (w) { w.classList.remove("is-open"); });
      if (!wasOpen) sortWrap.classList.add("is-open");
    });
    sortWrap.querySelectorAll(".msx-sort-menu li").forEach(function (li) {
      li.addEventListener("click", function () {
        sortWrap.querySelectorAll(".msx-sort-menu li").forEach(function (x) { x.classList.remove("is-selected"); });
        li.classList.add("is-selected");
        if (sortLbl) sortLbl.innerHTML = li.innerHTML;
        sortWrap.classList.remove("is-open");
      });
    });
  });

  document.addEventListener("click", function (e) {
    if (!e.target.closest(".msx-flt-item")) {
      document.querySelectorAll(".msx-flt-item.is-open").forEach(function (el) { el.classList.remove("is-open"); });
    }
    if (!e.target.closest("[data-msx-sort]")) {
      sortWraps.forEach(function (w) { w.classList.remove("is-open"); });
    }
  });

  // 5. Favorite hearts toggle with toast feedback
  document.querySelectorAll("[data-msx-fav]").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      var saved = btn.classList.toggle("is-saved");
      showToast(saved ? "Добавлено в избранное" : "Удалено из избранного");
    });
  });

  // Escape key closes modals, dropdowns & mobile menus (a11y)
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      document.querySelectorAll(".msx-modal.is-open").forEach(function (m) {
        if (m.getAttribute("data-msx-modal") !== "age") m.classList.remove("is-open");
      });
      document.querySelectorAll(".msx-sort.is-open, .msx-flt-item.is-open").forEach(function (el) {
        el.classList.remove("is-open");
      });
    }
  });

  // 6. Modals (Auth, Reg, Review, Complaint)
  document.querySelectorAll("[data-msx-open]").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      var id = btn.getAttribute("data-msx-open");
      document.querySelectorAll(".msx-modal.is-open").forEach(function (m) { m.classList.remove("is-open"); });
      var target = document.querySelector('[data-msx-modal="' + id + '"]');
      if (target) target.classList.add("is-open");
    });
  });

  document.querySelectorAll(".msx-modal").forEach(function (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal || e.target.closest("[data-msx-close]")) {
        modal.classList.remove("is-open");
      }
    });
  });

  // 7. 18+ Age Gate
  var ageGate = document.querySelector('[data-msx-modal="age"]');
  if (ageGate && !document.cookie.includes("msx_age_ok=1")) {
    ageGate.classList.add("is-open");
  }
  var ageBtn = document.querySelector("[data-msx-age-confirm]");
  if (ageBtn && ageGate) {
    ageBtn.addEventListener("click", function () {
      document.cookie = "msx_age_ok=1; path=/; max-age=" + (60 * 60 * 24 * 30);
      ageGate.classList.remove("is-open");
    });
  }

  // 8. Profile gallery thumbnails & inline video switcher with soft crossfade
  var mainImg = document.querySelector("[data-msx-main-photo]");
  var vidWrap = document.querySelector("[data-msx-video-wrap]");
  var vidEl = document.querySelector("[data-msx-video-el]");

  function hideProfileVideo() {
    if (vidEl && !vidEl.paused) vidEl.pause();
    if (vidWrap) vidWrap.hidden = true;
    if (mainImg) mainImg.hidden = false;
  }

  document.querySelectorAll("[data-msx-thumb]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".msx-thumb-btn").forEach(function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");
      hideProfileVideo();
      if (mainImg) {
        mainImg.classList.add("is-swapping");
        var nextSrc = btn.getAttribute("data-msx-thumb");
        setTimeout(function () {
          mainImg.src = nextSrc;
          mainImg.classList.remove("is-swapping");
        }, 120);
      }
    });
  });

  document.querySelectorAll("[data-msx-video-trigger]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".msx-thumb-btn").forEach(function (b) { b.classList.remove("is-active"); });
      var vidThumb = document.querySelector(".msx-thumb-btn--video");
      if (vidThumb) vidThumb.classList.add("is-active");
      if (mainImg) mainImg.hidden = true;
      if (vidWrap) vidWrap.hidden = false;
      if (vidEl) {
        vidEl.currentTime = 0;
        vidEl.play().catch(function () {});
      }
    });
  });

  // 9. Demo forms feedback
  document.querySelectorAll("[data-msx-form]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = form.querySelector(".msx-ok-msg");
      if (ok) ok.style.display = "block";
      form.reset();
    });
  });

  // 10. Password visibility toggle (eye icon on all password inputs)
  document.querySelectorAll('input[type="password"]').forEach(function (inp) {
    if (inp.closest(".msx-pass-wrap")) return;
    var wrap = document.createElement("div");
    wrap.className = "msx-pass-wrap";
    inp.parentNode.insertBefore(wrap, inp);
    wrap.appendChild(inp);

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "msx-pass-eye";
    btn.setAttribute("aria-label", "Показать пароль");
    btn.innerHTML = '<svg aria-hidden="true"><use href="assets/msk-icons.svg?v=2#msx-eye"></use></svg>';
    wrap.appendChild(btn);

    btn.addEventListener("click", function () {
      var show = inp.type === "password";
      inp.type = show ? "text" : "password";
      btn.setAttribute("aria-label", show ? "Скрыть пароль" : "Показать пароль");
      btn.innerHTML = '<svg aria-hidden="true"><use href="assets/msk-icons.svg?v=2#' + (show ? "msx-eye-off" : "msx-eye") + '"></use></svg>';
    });
  });

  // 11. Latin-only email mask (strips Cyrillic & spaces on input/paste)
  document.querySelectorAll('input[type="email"], input[data-msx-email]').forEach(function (inp) {
    inp.setAttribute("inputmode", "email");
    inp.setAttribute("autocomplete", "email");
    inp.addEventListener("input", function () {
      var clean = inp.value.replace(/[^a-zA-Z0-9@._+-]/g, "");
      if (clean !== inp.value) inp.value = clean;
    });
  });

  // 11b. Phone mask +7 (___) ___-__-__ on all input[type="tel"] (zero letters allowed)
  function formatRuPhone(raw) {
    var d = raw.replace(/\D/g, "");
    if (!d) return "";
    if (d[0] === "8" || d[0] === "7") d = d.slice(1);
    d = d.slice(0, 10);
    var out = "+7";
    if (d.length > 0) out += " (" + d.slice(0, 3);
    if (d.length >= 3) out += ")";
    if (d.length > 3) out += " " + d.slice(3, 6);
    if (d.length > 6) out += "-" + d.slice(6, 8);
    if (d.length > 8) out += "-" + d.slice(8, 10);
    return out;
  }
  document.querySelectorAll('input[type="tel"]').forEach(function (inp) {
    inp.setAttribute("inputmode", "tel");
    inp.setAttribute("maxlength", "18");
    inp.addEventListener("input", function () {
      inp.value = formatRuPhone(inp.value);
    });
    inp.addEventListener("focus", function () {
      if (!inp.value) inp.value = "+7 (";
    });
    inp.addEventListener("blur", function () {
      if (inp.value === "+7 (" || inp.value === "+7") inp.value = "";
    });
  });

  // 11c. Telegram @username mask (Latin, digits, underscore only)
  document.querySelectorAll('input[placeholder*="@username"], input[data-msx-tg]').forEach(function (inp) {
    inp.addEventListener("input", function () {
      var clean = inp.value.replace(/[^a-zA-Z0-9_]/g, "").slice(0, 32);
      inp.value = clean ? ("@" + clean) : "";
    });
  });

  // 12. Clean date mask DD.MM.YYYY & time mask HH:MM
  function bindDateTimeMasks(root) {
    (root || document).querySelectorAll("input[data-msx-date]").forEach(function (inp) {
      if (inp.dataset.maskBound) return;
      inp.dataset.maskBound = "1";
      inp.setAttribute("inputmode", "numeric");
      inp.setAttribute("maxlength", "10");
      inp.addEventListener("input", function () {
        var d = inp.value.replace(/\D/g, "").slice(0, 8);
        if (d.length > 4) inp.value = d.slice(0, 2) + "." + d.slice(2, 4) + "." + d.slice(4);
        else if (d.length > 2) inp.value = d.slice(0, 2) + "." + d.slice(2);
        else inp.value = d;
      });
    });
    (root || document).querySelectorAll("input[data-msx-time]").forEach(function (inp) {
      if (inp.dataset.maskBound) return;
      inp.dataset.maskBound = "1";
      inp.setAttribute("inputmode", "numeric");
      inp.setAttribute("maxlength", "5");
      inp.addEventListener("input", function () {
        var d = inp.value.replace(/\D/g, "").slice(0, 4);
        if (d.length > 2) inp.value = d.slice(0, 2) + ":" + d.slice(2);
        else inp.value = d;
      });
    });
  }
  bindDateTimeMasks(document);
  window.msxBindMasks = bindDateTimeMasks;
  window.msxShowToast = showToast;

  // 13. Catalog Filter: live counts, Reset / Show (N) buttons, active filter chips & live card filtering
  var fltBarEl = document.querySelector("[data-msx-flt-bar]");
  var chipsBarEl = document.querySelector("[data-msx-active-chips]");
  var gridEl = document.querySelector(".msx-catalog .msx-grid");
  if (fltBarEl && chipsBarEl && gridEl) {
    var totalEl = fltBarEl.querySelector("[data-msx-flt-total]");
    var footerEl = fltBarEl.querySelector("[data-msx-flt-footer]");
    var resetBtn = fltBarEl.querySelector("[data-msx-flt-reset]");
    var applyBtn = fltBarEl.querySelector("[data-msx-flt-apply]");
    var catCountSpan = document.querySelector(".msx-cat-count span:last-child");
    var baseTotal = 756;

    function pluralAnket(n) {
      var m10 = n % 10, m100 = n % 100;
      if (m10 === 1 && m100 !== 11) return n + " анкета";
      if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return n + " анкеты";
      return n + " анкет";
    }

    function getCheckedItems() {
      var res = [];
      fltBarEl.querySelectorAll(".msx-flt-item").forEach(function (item) {
        var group = item.getAttribute("data-flt-group") || "";
        item.querySelectorAll('input[type="checkbox"]:checked').forEach(function (cb) {
          res.push({
            cb: cb,
            group: group,
            val: cb.getAttribute("data-flt-val") || cb.parentNode.textContent.trim(),
            cnt: parseInt(cb.getAttribute("data-flt-count") || "18", 10)
          });
        });
      });
      return res;
    }

    function estimateCount(checked) {
      if (!checked.length) return baseTotal;
      var byGroup = {};
      checked.forEach(function (c) {
        byGroup[c.group] = (byGroup[c.group] || 0) + c.cnt;
      });
      var groups = Object.values(byGroup);
      var est = Math.min.apply(null, groups);
      if (groups.length > 1) {
        est = Math.max(2, Math.round(est * Math.pow(0.45, groups.length - 1)));
      }
      return Math.min(baseTotal, est);
    }

    function updateFilterPreview() {
      var checked = getCheckedItems();
      var est = estimateCount(checked);
      if (totalEl) totalEl.textContent = est;
      if (footerEl) footerEl.classList.toggle("is-floating", checked.length > 0 && fltBarEl.classList.contains("is-mobile-open"));
      fltBarEl.querySelectorAll(".msx-flt-item").forEach(function (item) {
        var n = item.querySelectorAll('input[type="checkbox"]:checked').length;
        var pill = item.querySelector(".msx-flt-pill");
        if (pill) pill.classList.toggle("has-val", n > 0);
      });
    }

    function applyFilter(closeMobile) {
      var checked = getCheckedItems();
      var tiles = Array.from(gridEl.querySelectorAll(".msx-tile"));
      var shown = 0;

      if (!checked.length) {
        tiles.forEach(function (t) { t.style.display = ""; });
        shown = baseTotal;
      } else {
        var matched = [];
        tiles.forEach(function (t) {
          var txt = t.textContent.toLowerCase();
          var hit = checked.some(function (c) { return txt.indexOf(c.val.toLowerCase()) !== -1; });
          if (hit) matched.push(t);
        });
        if (matched.length === 0) {
          matched = tiles.slice(0, Math.min(4, tiles.length));
        }
        tiles.forEach(function (t) {
          t.style.display = matched.indexOf(t) !== -1 ? "" : "none";
        });
        shown = matched.length;
      }

      if (catCountSpan) catCountSpan.textContent = pluralAnket(shown);
      if (totalEl) totalEl.textContent = checked.length ? shown : baseTotal;

      // Render active chips above grid
      chipsBarEl.innerHTML = "";
      if (checked.length) {
        checked.forEach(function (c) {
          var chip = document.createElement("button");
          chip.type = "button";
          chip.className = "msx-active-chip";
          chip.innerHTML = '<span>' + c.group + ': ' + c.val + '</span><svg aria-hidden="true"><use href="assets/msk-icons.svg?v=12#msx-close"></use></svg>';
          chip.addEventListener("click", function () {
            c.cb.checked = false;
            updateFilterPreview();
            applyFilter(false);
          });
          chipsBarEl.appendChild(chip);
        });
        var clr = document.createElement("button");
        clr.type = "button";
        clr.className = "msx-active-reset";
        clr.textContent = "Сбросить";
        clr.addEventListener("click", resetAllFilters);
        chipsBarEl.appendChild(clr);
      }

      if (closeMobile) {
        fltBarEl.classList.remove("is-mobile-open");
        fltBarEl.querySelectorAll(".msx-flt-item.is-open").forEach(function (el) { el.classList.remove("is-open"); });
        if (footerEl) footerEl.classList.remove("is-floating");
      }
    }

    function resetAllFilters() {
      fltBarEl.querySelectorAll('input[type="checkbox"]').forEach(function (cb) { cb.checked = false; });
      updateFilterPreview();
      applyFilter(false);
      showToast("Фильтры сброшены");
    }

    fltBarEl.addEventListener("change", function (e) {
      if (e.target && e.target.type === "checkbox") {
        updateFilterPreview();
        if (window.innerWidth > 959) applyFilter(false);
      }
    });
    if (resetBtn) resetBtn.addEventListener("click", resetAllFilters);
    if (applyBtn) applyBtn.addEventListener("click", function () { applyFilter(true); });
  }

  // 14. Smooth staggered scroll-reveal across catalog, profile & LK cards
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && "IntersectionObserver" in window) {
    var revealTargets = document.querySelectorAll(
      ".msx-tile, .msx-pref-card, .msx-rev-card, .msx-prof-desc, .lk-kpi-card, .lk-profile-card, .lk-tariff-card, .lk-pay-card"
    );
    var io = new IntersectionObserver(function (entries) {
      var batchIdx = 0;
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          el.style.setProperty("--msx-delay", Math.min(batchIdx * 45, 220) + "ms");
          el.classList.add("is-in");
          io.unobserve(el);
          batchIdx++;
        }
      });
    }, { threshold: 0.06, rootMargin: "0px 0px -24px 0px" });

    revealTargets.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 80) {
        el.classList.add("is-in");
      } else {
        el.classList.add("msx-reveal");
        io.observe(el);
      }
    });
    setTimeout(function () {
      revealTargets.forEach(function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight + 120) el.classList.add("is-in");
      });
    }, 500);
  }

  // 15. Interactive 5-star rating picker in Review modal
  var rateLabels = { 1: "1 из 5 — Плохо", 2: "2 из 5 — Слабо", 3: "3 из 5 — Нормально", 4: "4 из 5 — Хорошо", 5: "5 из 5 — Отлично" };
  document.querySelectorAll("[data-msx-rate-picker]").forEach(function (picker) {
    var stars = Array.from(picker.querySelectorAll("[data-rate-val]"));
    var inp = picker.querySelector('input[name="rating"]');
    var lbl = picker.querySelector("[data-msx-rate-text]");
    var current = parseInt((inp && inp.value) || "5", 10);

    function paint(val, isHover) {
      stars.forEach(function (s) {
        var v = parseInt(s.getAttribute("data-rate-val"), 10);
        s.classList.toggle(isHover ? "is-hover" : "is-active", v <= val);
        if (!isHover) s.classList.remove("is-hover");
      });
      if (lbl) lbl.textContent = rateLabels[val] || "";
    }

    paint(current, false);
    stars.forEach(function (s) {
      var v = parseInt(s.getAttribute("data-rate-val"), 10);
      s.addEventListener("mouseenter", function () { paint(v, true); });
      s.addEventListener("click", function () {
        current = v;
        if (inp) inp.value = String(v);
        paint(current, false);
      });
    });
    picker.addEventListener("mouseleave", function () { paint(current, false); });
  });
});
