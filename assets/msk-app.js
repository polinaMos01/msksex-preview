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
      fltBar.classList.toggle("is-mobile-open");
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
        if (sortLbl) sortLbl.textContent = li.textContent;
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

  // 8. Profile gallery thumbnails switcher with soft crossfade
  var mainImg = document.querySelector("[data-msx-main-photo]");
  document.querySelectorAll("[data-msx-thumb]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (btn.classList.contains("is-active")) return;
      document.querySelectorAll("[data-msx-thumb]").forEach(function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");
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

  // 12. Clean date mask DD.MM.YYYY (replaces ugly native datepicker)
  document.querySelectorAll("input[data-msx-date]").forEach(function (inp) {
    inp.setAttribute("inputmode", "numeric");
    inp.setAttribute("maxlength", "10");
    inp.addEventListener("input", function () {
      var d = inp.value.replace(/\D/g, "").slice(0, 8);
      if (d.length > 4) inp.value = d.slice(0, 2) + "." + d.slice(2, 4) + "." + d.slice(4);
      else if (d.length > 2) inp.value = d.slice(0, 2) + "." + d.slice(2);
      else inp.value = d;
    });
  });
});
