/* Muhammad Gamal | Portfolio. Vanilla JS only, zero dependencies.
   Replaces the old jQuery + Typed + Isotope + Venobox + AOS + Waypoints
   stack, whose files were never shipped. That is why the old site broke. */
(function () {
  "use strict";
  var body = document.body;

  /* ---------- Render data-driven sections from data.js ---------- */
  /* data.js defines window.SITE_DATA. main.js runs before i18n.js (defer
     order), so the rendered nodes are already in the DOM when i18n applies
     its translations: the data-i18n attributes below are translated on
     load and again on every language toggle. */
  var DATA = window.SITE_DATA || { projects: [], skills: [], certs: [], testimonials: [] };
  function mkEl(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  /* ---------- Projects: 12 at a time, "Show more" reveals the rest ---------- */
  var PAGE_SIZE = 12;
  var visibleCount = PAGE_SIZE;
  var currentFilter = "*";
  /* Card visual: a real screenshot wins when p.img is set; otherwise the
     card is a CSS gradient from p.colors (same look as the old SVG
     placeholders, but no image file is needed to add a project). */
  function projectVisual(p) {
    if (p.img) {
      var img = mkEl("img");
      img.src = p.img; img.alt = p.alt; img.loading = "lazy";
      img.width = 1200; img.height = 800;
      return img;
    }
    var c = p.colors || ["#141e30", "#355c7d"];
    var v = mkEl("div", "portfolio-visual");
    v.style.background = "linear-gradient(135deg, " + c[0] + ", " + c[1] + ")";
    v.appendChild(mkEl("span", "pv-title", p.title));
    if (p.short) v.appendChild(mkEl("span", "pv-tech", p.short));
    return v;
  }
  function applyPortfolioVisibility() {
    var shown = 0, total = 0;
    document.querySelectorAll(".portfolio-item").forEach(function (item) {
      var match = currentFilter === "*" || item.classList.contains(currentFilter.replace(".", ""));
      if (match) total++;
      var show = match && shown < visibleCount;
      if (show) shown++;
      item.classList.toggle("hidden", !show);
    });
    var moreBtn = document.getElementById("load-more");
    if (moreBtn) moreBtn.style.display = shown < total ? "" : "none";
  }
  function renderProjects() {
    var box = document.getElementById("portfolio-container");
    if (!box) return;
    box.innerHTML = "";
    DATA.projects.forEach(function (p) {
      if (p.hidden) return; /* disabled (hidden) projects stay in data.js with all their content, but do not render; remove hidden: true to show one again */
      var card = mkEl("article", "portfolio-item filter-" + p.cat + (p.console ? " filter-console" : ""));
      var wrap = mkEl("div", "portfolio-wrap");
      wrap.appendChild(projectVisual(p));
      var info = mkEl("div", "portfolio-info");
      info.appendChild(mkEl("h4", null, p.title));
      info.appendChild(mkEl("p", null, p.tech));
      if (p.link) {
        var a = mkEl("a", "card-link", "View on GitHub");
        a.href = p.link; a.target = "_blank"; a.rel = "noopener";
        a.setAttribute("data-i18n", "portfolio.view");
        info.appendChild(a);
      } else if (p.status === "client") {
        var c = mkEl("span", "card-status", "Client project (code private)");
        c.setAttribute("data-i18n", "portfolio.clientProject");
        info.appendChild(c);
      } else {
        var s = mkEl("span", "card-status", "In active development");
        s.setAttribute("data-i18n", "portfolio.inDevelopment");
        info.appendChild(s);
      }
      wrap.appendChild(info); card.appendChild(wrap);
      box.appendChild(card);
    });
    applyPortfolioVisibility();
  }
  function renderSkills() {
    var box = document.querySelector(".skills-grid");
    if (!box) return;
    box.innerHTML = "";
    DATA.skills.forEach(function (s) {
      var row = mkEl("div", "progress");
      var label = mkEl("span", "skill");
      label.appendChild(document.createTextNode(s.name + " "));
      label.appendChild(mkEl("i", "val", s.pct + "%"));
      var wrap = mkEl("div", "progress-bar-wrap");
      var bar = mkEl("div", "progress-bar");
      bar.setAttribute("data-value", String(s.pct));
      wrap.appendChild(bar); row.appendChild(label); row.appendChild(wrap);
      box.appendChild(row);
    });
  }
  function renderCerts() {
    var box = document.querySelector(".cert-grid");
    if (!box) return;
    box.innerHTML = "";
    DATA.certs.forEach(function (c) {
      var card = mkEl("article", "cert-card");
      card.appendChild(mkEl("h3", null, c.title));
      var issuer = mkEl("p"); issuer.appendChild(mkEl("em", null, c.issuer));
      card.appendChild(issuer);
      card.appendChild(mkEl("p", null, c.year));
      box.appendChild(card);
    });
  }
  function renderTestimonials() {
    var box = document.querySelector(".testi-grid");
    if (!box) return;
    box.innerHTML = "";
    DATA.testimonials.forEach(function (t) {
      var card = mkEl("article", "testi-card");
      if (t.lang === "ar") { card.setAttribute("dir", "rtl"); card.setAttribute("lang", "ar"); }
      card.appendChild(mkEl("p", "testi-quote", "“" + t.quote + "”"));
      var who = mkEl("p", "testi-who");
      who.appendChild(mkEl("span", "testi-name", t.name));
      who.appendChild(mkEl("span", "testi-role", t.role));
      card.appendChild(who);
      box.appendChild(card);
    });
  }
  renderProjects(); renderSkills(); renderCerts(); renderTestimonials();
  /* "Show more" reveals the next 12 projects. */
  var moreBtn = document.getElementById("load-more");
  if (moreBtn) moreBtn.addEventListener("click", function () {
    visibleCount += PAGE_SIZE;
    applyPortfolioVisibility();
  });

  /* ---------- Preloader ---------- */
  window.addEventListener("load", function () {
    var pre = document.getElementById("preloader");
    if (pre) setTimeout(function () { pre.classList.add("done"); }, 400);
  });
  // Safety: never trap the user behind the preloader if load is slow.
  setTimeout(function () {
    var pre = document.getElementById("preloader");
    if (pre) pre.classList.add("done");
  }, 3000);

  /* ---------- Theme: dark / light, default follows the browser, remembered after ---------- */
  var moodBtn = document.getElementById("color-mood");
  var aboutImg = document.getElementById("aboutImage");
  function applyTheme(theme) {
    body.setAttribute("data-theme", theme);
    var themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.setAttribute("content", theme === "light" ? "#f8fafc" : "#070b12");
    if (aboutImg) aboutImg.src = theme === "light"
      ? "assets/img/light_illustration.svg"
      : "assets/img/dark_illustration.svg";
    try { localStorage.setItem("MG-Theme", theme); } catch (e) { /* private mode */ }
  }
  var saved = null;
  try { saved = localStorage.getItem("MG-Theme"); } catch (e) { /* ignore */ }
  var preferred = "dark";
  try {
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) preferred = "light";
  } catch (e) { /* ignore */ }
  applyTheme(saved === "light" || saved === "dark" ? saved : preferred);
  if (moodBtn) moodBtn.addEventListener("click", function () {
    applyTheme(body.getAttribute("data-theme") === "light" ? "dark" : "light");
  });

  /* ---------- Mobile nav ---------- */
  var toggle = document.querySelector(".mobile-nav-toggle");
  if (toggle) toggle.addEventListener("click", function () {
    var open = body.classList.toggle("mobile-nav-active");
    document.documentElement.classList.toggle("mobile-nav-active", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  document.querySelectorAll(".nav-menu a").forEach(function (a) {
    a.addEventListener("click", function () { body.classList.remove("mobile-nav-active"); document.documentElement.classList.remove("mobile-nav-active"); if (toggle) toggle.setAttribute("aria-expanded", "false"); });
  });

  /* ---------- Active nav item on scroll (Certifications has no nav item, so it is excluded: while it is on screen the previous section stays active) ---------- */
  var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]:not(#certifications), #hero"));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-menu a"));
  function setActive() {
    var pos = window.scrollY + 200, current = "hero";
    sections.forEach(function (s) { if (s.offsetTop <= pos) current = s.id; });
    navLinks.forEach(function (a) {
      var on = a.getAttribute("href") === "#" + current;
      a.parentElement.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", setActive, { passive: true });
  setActive();

  /* ---------- Back to top ---------- */
  var topBtn = document.getElementById("back-to-top");
  window.addEventListener("scroll", function () {
    if (topBtn) topBtn.classList.toggle("show", window.scrollY > 300);
  }, { passive: true });
  if (topBtn) topBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* Keep the back-to-top arrow visible at all times, but lift it above
     the footer whenever the footer is on screen, so the arrow and the
     footer icons never cover each other. */
  var footerEl = document.getElementById("footer");
  function moveTopBtn() {
    if (!topBtn || !footerEl) return;
    var f = footerEl.getBoundingClientRect();
    var visible = window.innerHeight - f.top; /* footer height on screen */
    topBtn.style.bottom = (visible > 0 ? visible + 15 : 15) + "px";
  }
  window.addEventListener("scroll", moveTopBtn, { passive: true });
  window.addEventListener("resize", moveTopBtn);
  moveTopBtn();

  /* ---------- Typed hero (vanilla, replaces Typed.js) ---------- */
  var typedEl = document.querySelector(".typed");
  if (typedEl) {
    var items = (typedEl.getAttribute("data-typed-items") || "").split(",").map(function (s) { return s.trim(); }).filter(Boolean);
    var ti = 0, ci = 0, deleting = false, ticking = false;
    function tick() {
      if (!items.length) { ticking = false; return; } /* empty role list: do not run the ticker */
      ticking = true;
      var word = items[ti % items.length];
      typedEl.textContent = word.slice(0, ci);
      var delay = deleting ? 50 : 100;
      if (!deleting && ci === word.length) { delay = 1600; deleting = true; }
      else if (deleting && ci === 0) { deleting = false; ti++; delay = 300; }
      else { ci += deleting ? -1 : 1; }
      setTimeout(tick, delay);
    }
    tick();
    /* Language switch restarts the ticker with translated role names. */
    window.__setTypedItems = function (list) {
      if (Array.isArray(list) && list.length) { items = list; ti = 0; ci = 0; deleting = false; if (!ticking) tick(); }
    };
  }

  /* ---------- Reveal on scroll + skill bars (replaces AOS + Waypoints) ---------- */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add("visible");
      e.target.querySelectorAll(".progress-bar").forEach(function (bar) {
        bar.style.width = (bar.getAttribute("data-value") || 0) + "%";
      });
      io.unobserve(e.target);
    });
  }, { threshold: 0 });
  document.querySelectorAll(".reveal, .skills").forEach(function (el) { io.observe(el); });

  /* ---------- Portfolio filter (replaces Isotope) ---------- */
  document.querySelectorAll("#portfolio-flters li").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll("#portfolio-flters li").forEach(function (b) { b.classList.remove("filter-active"); });
      btn.classList.add("filter-active");
      currentFilter = btn.getAttribute("data-filter");
      visibleCount = PAGE_SIZE; /* a new filter starts from the first 12 */
      applyPortfolioVisibility();
    });
    btn.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); btn.click(); }
    });
  });

  /* ---------- Contact form: validate + Google Apps Script web app via fetch (emails Muhammad.gamal.hamam@outlook.com; hidden-iframe fallback if fetch fails) ---------- */
  var form = document.getElementById("contact-form");
  var statusEl = document.getElementById("form-status");
  var submitBtn = document.getElementById("submit-btn");
  function setStatus(msg, ok) {
    if (!statusEl) return;
    statusEl.textContent = msg;
    statusEl.className = "form-status " + (ok ? "success" : "error");
  }
  /* Translated form texts (via the i18n.js hook; English fallback if it is missing). */
  function formTexts() {
    if (typeof window.__formTexts === "function") return window.__formTexts();
    return { required: "All fields are required.", name: "Please enter at least 2 characters for your name.", email: "Please enter a correct email address.", sending: "Sending\u2026", sendFailed: "Form did not send ({reason}). Your mail app has opened with the message ready, just press Send.", send: "Send Message" };
  }
  function showSuccess() {
    if (!form) return;
    form.classList.add("sent");
    var sent = (typeof window.__sentTexts === "function") ? window.__sentTexts() : null;
    if (submitBtn) { submitBtn.textContent = sent ? sent.sent : "✓ Message sent"; submitBtn.classList.add("sent"); submitBtn.disabled = true; /* stays disabled after success, so a second click cannot show "All fields are required" right after a successful send */ }
    if (statusEl) {
      statusEl.innerHTML = sent ? sent.thanks : "<span class=\"sent-check\">✓</span> Thanks! I’ll be in touch soon.";
      statusEl.className = "form-status success";
    }
    var again = document.getElementById("send-another");
    if (again) again.classList.add("show");
  }
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var subject = document.getElementById("subject").value.trim();
    var message = document.getElementById("message").value.trim();
    if (!name || !email || !subject || !message) return setStatus(formTexts().required, false);
    if (name.length < 2) return setStatus(formTexts().name, false);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setStatus(formTexts().email, false);
    if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = formTexts().sending; }
    fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { "Accept": "application/json" }
    }).then(function (res) { return res.json().then(function (data) { return { ok: res.ok, data: data }; }); }).then(function (r) {
      if (!r.ok || !r.data || r.data.result !== "success") throw new Error((r.data && (r.data.message || r.data.error)) || "Apps Script error");
      form.reset();
      showSuccess();
    }).catch(function (err) {
      // fetch() can fail when the page is opened by double-click (file://)
      // or when the script's redirect cannot be read: fall back to a plain
      // form submission into the hidden iframe (form.submit() bypasses this
      // submit listener, so it will not loop).
      if (err) {
        // fetch failed or the script's redirect could not be read: send the form
        // the classic way into a hidden iframe, so the page never navigates away.
        // The Apps Script emails the message server-side before responding.
        var frame = document.getElementById("form-target");
        if (frame) {
          frame.onload = function () { form.reset(); showSuccess(); };
          form.target = "form-target";
          form.submit();
          return;
        }
      }
      var reason = (err && err.message) ? err.message : "network error";
      var mailto = "mailto:Muhammad.gamal.hamam@outlook.com?subject=" + encodeURIComponent(subject + " - from " + name) + "&body=" + encodeURIComponent(message + "\n\n- " + name + " (" + email + ")");
      window.location.href = mailto;
      setStatus(formTexts().sendFailed.replace("{reason}", reason), false);
    }).finally(function () {
      if (submitBtn && !(form && form.classList.contains("sent"))) { submitBtn.disabled = false; submitBtn.textContent = formTexts().send; }
    });
  });

  /* ---------- "Send another message" restores the form ---------- */
  var againBtn = document.getElementById("send-another");
  if (againBtn) againBtn.addEventListener("click", function () {
    if (form) { form.classList.remove("sent"); form.reset(); }
    if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = formTexts().send; submitBtn.classList.remove("sent"); }
    if (statusEl) { statusEl.textContent = ""; statusEl.className = "form-status"; }
    againBtn.classList.remove("show");
  });

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();

  /* ---------- Years of experience: auto-calculated from June 2020 ---------- */
  /* Exposed as __fillYears so i18n.js can re-run it after injecting a
     [data-years-since] span inside a translated paragraph. */
  window.__fillYears = function () {
    document.querySelectorAll("[data-years-since]").forEach(function (el) {
      var since = new Date(el.getAttribute("data-years-since") + "-01T00:00:00");
      var now = new Date();
      var years = now.getFullYear() - since.getFullYear();
      if (now.getMonth() < since.getMonth()) years--;
      if (el.classList.contains("stat-num")) el.setAttribute("data-count", years);
      else el.textContent = years + "+";
    });
  };
  window.__fillYears();

  /* ---------- Animated stat counters ---------- */
  var counters = document.querySelectorAll(".stat-num[data-count]");
  var cio = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target, target = parseInt(el.getAttribute("data-count"), 10), start = null;
      (function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / 900, 1);
        el.textContent = Math.round(target * p);
        if (p < 1) requestAnimationFrame(step);
      })(performance.now());
      cio.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(function (el) { cio.observe(el); });

  /* ---------- Scroll progress bar ---------- */
  var prog = document.getElementById("scroll-progress");
  function setProg() {
    if (!prog) return;
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    prog.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  }
  window.addEventListener("scroll", setProg, { passive: true });
  setProg();
