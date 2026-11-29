/* Muhammad Gamal — Portfolio. Vanilla JS only, zero dependencies.
   Replaces the old jQuery + Typed + Isotope + Venobox + AOS + Waypoints
   stack, whose files were never shipped — that is why the old site broke. */
(function () {
  "use strict";
  var body = document.body;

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

  /* ---------- Theme: dark / light, remembered ---------- */
  var moodBtn = document.getElementById("color-mood");
  var aboutImg = document.getElementById("aboutImage");
  function applyTheme(theme) {
    body.setAttribute("data-theme", theme);
    if (aboutImg) aboutImg.src = theme === "light"
      ? "assets/img/light_illustration.svg"
      : "assets/img/dark_illustration.svg";
    try { localStorage.setItem("MG-Theme", theme); } catch (e) { /* private mode */ }
  }
  var saved = null;
  try { saved = localStorage.getItem("MG-Theme"); } catch (e) { /* ignore */ }
  applyTheme(saved === "light" || saved === "dark" ? saved : "dark");
  if (moodBtn) moodBtn.addEventListener("click", function () {
    applyTheme(body.getAttribute("data-theme") === "light" ? "dark" : "light");
  });

  /* ---------- Mobile nav ---------- */
  var toggle = document.querySelector(".mobile-nav-toggle");
  if (toggle) toggle.addEventListener("click", function () {
    var open = body.classList.toggle("mobile-nav-active");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  document.querySelectorAll(".nav-menu a").forEach(function (a) {
    a.addEventListener("click", function () { body.classList.remove("mobile-nav-active"); });
  });

  /* ---------- Active nav item on scroll ---------- */
  var sections = Array.prototype.slice.call(document.querySelectorAll("main section, #hero"));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-menu a"));
  function setActive() {
    var pos = window.scrollY + 200, current = "hero";
    sections.forEach(function (s) { if (s.offsetTop <= pos) current = s.id; });
    navLinks.forEach(function (a) {
      a.parentElement.classList.toggle("active", a.getAttribute("href") === "#" + current);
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

  /* ---------- Typed hero (vanilla, replaces Typed.js) ---------- */
  var typedEl = document.querySelector(".typed");
  if (typedEl) {
    var items = (typedEl.getAttribute("data-typed-items") || "").split(",").map(function (s) { return s.trim(); }).filter(Boolean);
    var ti = 0, ci = 0, deleting = false;
    (function tick() {
      var word = items[ti % items.length];
      typedEl.textContent = word.slice(0, ci);
      var delay = deleting ? 50 : 100;
      if (!deleting && ci === word.length) { delay = 1600; deleting = true; }
      else if (deleting && ci === 0) { deleting = false; ti++; delay = 300; }
      else { ci += deleting ? -1 : 1; }
      setTimeout(tick, delay);
    })();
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
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal, .skills").forEach(function (el) { io.observe(el); });

  /* ---------- Portfolio filter (replaces Isotope) ---------- */
  document.querySelectorAll("#portfolio-flters li").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll("#portfolio-flters li").forEach(function (b) { b.classList.remove("filter-active"); });
      btn.classList.add("filter-active");
      var filter = btn.getAttribute("data-filter");
      document.querySelectorAll(".portfolio-item").forEach(function (item) {
        var show = filter === "*" || item.classList.contains(filter.replace(".", ""));
        item.classList.toggle("hidden", !show);
      });
    });
  });

  /* ---------- Lightbox (replaces Venobox) ---------- */
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightbox-img");
  var lightboxClose = document.getElementById("lightbox-close");
  function closeLightbox() { if (lightbox) lightbox.classList.remove("open"); }
  document.querySelectorAll(".portfolio-wrap img").forEach(function (img) {
    img.addEventListener("click", function () {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = img.getAttribute("data-full") || img.src;
      lightboxImg.alt = img.alt || "";
      lightbox.classList.add("open");
    });
  });
  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) lightbox.addEventListener("click", function (e) { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeLightbox(); });

  /* ---------- Contact form: validate + Google Apps Script web app via fetch (emails Muhammad.gamal.hamam@outlook.com; hidden-iframe fallback if fetch fails) ---------- */
  var form = document.getElementById("contact-form");
  var statusEl = document.getElementById("form-status");
  var submitBtn = document.getElementById("submit-btn");
  function setStatus(msg, ok) {
    if (!statusEl) return;
    statusEl.textContent = msg;
    statusEl.className = "form-status " + (ok ? "success" : "error");
  }
  function showSuccess() {
    if (!form) return;
    form.classList.add("sent");
    if (submitBtn) { submitBtn.textContent = "\u2713 Message sent"; submitBtn.classList.add("sent"); }
    setStatus("Thanks! I'll get back to you soon.", true);
    var again = document.getElementById("send-another");
    if (again) again.classList.add("show");
  }
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var subject = document.getElementById("subject").value.trim();
    var message = document.getElementById("message").value.trim();
    if (!name || !email || !subject || !message) return setStatus("All fields are required.", false);
    if (name.length < 4) return setStatus("Please enter at least 4 characters for your name.", false);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setStatus("Please enter a correct email address.", false);
    if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = "Sending…"; }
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
      var mailto = "mailto:Muhammad.gamal.hamam@outlook.com?subject=" + encodeURIComponent(subject + " — from " + name) + "&body=" + encodeURIComponent(message + "\n\n— " + name + " (" + email + ")");
      window.location.href = mailto;
      setStatus("Form did not send (" + reason + "). Your mail app has opened with the message ready — just press Send.", false);
    }).finally(function () {
      if (submitBtn && !(form && form.classList.contains("sent"))) { submitBtn.disabled = false; submitBtn.textContent = "Send Message"; }
    });
  });

  /* ---------- Thank-you return: ?sent=1 shows the sent state ---------- */
  try {
    if (new URLSearchParams(window.location.search).get("sent") === "1") {
      showSuccess();
      var cf = document.getElementById("contact");
      if (cf) cf.scrollIntoView();
      window.history.replaceState({}, "", window.location.pathname + window.location.hash);
    }
  } catch (e) {}

  /* ---------- "Send another message" restores the form ---------- */
  var againBtn = document.getElementById("send-another");
  if (againBtn) againBtn.addEventListener("click", function () {
    if (form) { form.classList.remove("sent"); form.reset(); }
    if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = "Send Message"; submitBtn.classList.remove("sent"); }
    if (statusEl) { statusEl.textContent = ""; statusEl.className = "form-status"; }
    againBtn.classList.remove("show");
  });

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();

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
