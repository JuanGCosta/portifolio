/* Comportamento global: tema, menu mobile, reveal, navegação e renderização compartilhada. */

(function () {
  "use strict";

  var THEME_KEY = "jc-theme";
  var root = document.documentElement;

  function applyTheme(theme) {
    if (theme === "light" || theme === "dark") root.setAttribute("data-theme", theme);
    else root.removeAttribute("data-theme");
  }

  function currentEffectiveTheme() {
    var stored = localStorage.getItem(THEME_KEY);
    if (stored) return stored;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  applyTheme(localStorage.getItem(THEME_KEY));

  function initThemeToggle() {
    var toggle = document.querySelector("[data-theme-toggle]");
    if (!toggle) return;
    toggle.addEventListener("click", function () {
      var next = currentEffectiveTheme() === "dark" ? "light" : "dark";
      localStorage.setItem(THEME_KEY, next);
      applyTheme(next);
      toggle.setAttribute("aria-pressed", String(next === "dark"));
    });
    toggle.setAttribute("aria-pressed", String(currentEffectiveTheme() === "dark"));
  }

  function initMobileNav() {
    var toggle = document.querySelector("[data-nav-toggle]");
    var menu = document.querySelector("[data-mobile-nav]");
    if (!toggle || !menu) return;

    function close() {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }

    toggle.addEventListener("click", function () {
      var isOpen = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      document.body.style.overflow = isOpen ? "hidden" : "";
    });

    menu.querySelectorAll("a").forEach(function (link) { link.addEventListener("click", close); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  }

  function initReveal(scope) {
    var parent = scope || document;
    var targets = parent.querySelectorAll("[data-reveal]:not(.is-visible)");
    if (!targets.length) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      targets.forEach(function (t) { t.classList.add("is-visible"); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });

    targets.forEach(function (t) { observer.observe(t); });
  }

  function initActiveNav() {
    var sections = document.querySelectorAll("main section[id]");
    var links = document.querySelectorAll(".main-nav a[href*='#']");
    if (!sections.length || !links.length || !("IntersectionObserver" in window)) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.getAttribute("id");
        links.forEach(function (link) {
          link.classList.toggle("is-active", link.getAttribute("href").endsWith("#" + id));
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });

    sections.forEach(function (s) { observer.observe(s); });
  }

  function initYear() {
    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  }

  function escapeHtml(str) {
    var div = document.createElement("div");
    div.textContent = str == null ? "" : String(str);
    return div.innerHTML;
  }

  function initials(title) {
    return String(title || "")
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map(function (word) { return word[0]; })
      .join("")
      .toUpperCase();
  }

  var CATEGORY_LABELS = {};
  (window.CATEGORIES || []).forEach(function (c) { CATEGORY_LABELS[c.id] = c.label; });

  function categoryLabel(id) { return CATEGORY_LABELS[id] || id; }
  function statusLabel(id) { return (window.STATUS_LABELS || {})[id] || id; }

  function visualHtml(project, options) {
    var visual = project.visual || "generic";
    var title = escapeHtml(project.title);
    var inner = "";

    // A2: preserve the portrait screenshots inside the landscape project cards.
    if (project.id === "a2" && options && options.card) {
      return '<div class="project-visual a2-mobile-preview" role="img" aria-label="A2 — duas telas da versão mobile">' +
        '<div class="a2-mobile-screens" aria-hidden="true">' +
          '<img src="assets/projects/a2/a2-entrada-mobile.webp" alt="" loading="lazy" />' +
          '<img src="assets/projects/a2/a2-inicio-mobile.webp" alt="" loading="lazy" />' +
        '</div><span class="a2-mobile-label">Versão mobile</span></div>';
    }

    if (options && options.card && (project.id === "conecta" || project.id === "palavra-do-dia")) {
      var isPalavra = project.id === "palavra-do-dia";
      var src = isPalavra ? "assets/projects/palavra-do-dia/palavra-capa.webp" : project.coverImage;
      return '<div class="project-visual project-preview-clean ' + (isPalavra ? 'preview-palavra' : 'preview-conecta') + '">' +
        '<img src="' + escapeHtml(src) + '" alt="' + (isPalavra ? 'Tela de meditação do Palavra do Dia, versão mobile' : 'Página inicial completa do Conecta') + '" loading="lazy" />' +
        '</div>';
    }

    if (project.coverImage) {
      return '<div role="img" class="project-visual project-visual-image" aria-label="Preview do projeto ' + title + '">' +
        '<img src="' + escapeHtml(project.coverImage) + '" alt="Preview do projeto ' + title + '" loading="lazy" />' +
        '<span class="project-visual-browser"><i></i><i></i><i></i><b>' + title + '</b></span>' +
      '</div>';
    }

    if (visual === "simplecalc") {
      inner = '<div class="visual-simplecalc-wrap">' +
        '<div class="visual-simplecalc-card"><strong>Calculadora</strong><div class="visual-simplecalc-screen">128</div><div class="visual-simplecalc-keys">' +
        '<i>C</i><i>÷</i><i>×</i><i>←</i><i>7</i><i>8</i><i>9</i><i>−</i><i>4</i><i>5</i><i>6</i><i>+</i><i>1</i><i>2</i><i>3</i><i class="equal">=</i><i class="zero">0</i><i>.</i>' +
        '</div></div></div>';
    } else if (visual === "calculator") {
      inner = '<div class="visual-calculator-desktop">' +
        '<span class="visual-calc-icon visual-calc-pc"></span><span class="visual-calc-icon visual-calc-folder"></span><span class="visual-calc-icon visual-calc-bin"></span>' +
        '<div class="visual-calc-window"><div class="visual-calc-titlebar"><span>Calculadora</span><i>— □ ×</i></div><div class="visual-calc-body"><div class="visual-calc-screen">123</div><div class="visual-calc-keys">' +
        '<i></i><i></i><i></i><i class="op"></i><i></i><i></i><i></i><i class="op"></i><i></i><i></i><i></i><i class="op"></i><i class="zero"></i><i></i><i class="op"></i>' +
        '</div></div></div><div class="visual-calc-taskbar"><b></b><span></span><span></span><span></span><em>12:45</em></div></div>';
    } else if (visual === "water") {
      inner = '<div class="visual-water">' +
        '<div class="water-score"><span><b>JUAN</b><i style="--fill:82%"></i></span><strong>VS</strong><span><b>PLAYER 2</b><i style="--fill:64%"></i></span></div>' +
        '<div class="water-drop"><span></span></div>' +
        '<div class="water-footer"><small>META DIÁRIA</small><b>2.1 L / 2.5 L</b></div>' +
      '</div>';
    } else if (visual === "aprova") {
      inner = '<div class="visual-app visual-aprova">' +
        '<div class="mock-sidebar"><i></i><span></span><span></span><span></span><span></span></div>' +
        '<div class="mock-main"><div class="mock-heading"></div><div class="mock-cards"><i></i><i></i><i></i></div><div class="mock-chart"></div></div>' +
      '</div>';
    } else if (visual === "sentrus") {
      inner = '<div class="visual-sentrus">' +
        '<div class="camera-meta">CAM 01 <span>ONLINE</span></div>' +
        '<div class="detection-frame"><div class="person-shape"></div><b>EPI DETECTADO</b></div>' +
        '<div class="camera-footer"><span>CAPACETE ✓</span><span>COLETE ✓</span></div>' +
      '</div>';
    } else if (visual === "conecta") {
      inner = '<div class="visual-conecta">' +
        '<div class="profile-card p1"><i></i><b>Marcenaria</b><span>12 trabalhos</span></div>' +
        '<div class="profile-card p2"><i></i><b>Elétrica</b><span>8 trabalhos</span></div>' +
        '<div class="profile-card p3"><i></i><b>Pintura</b><span>19 trabalhos</span></div>' +
      '</div>';
    } else if (visual === "psico") {
      inner = '<div class="visual-app visual-psico">' +
        '<div class="psico-top"><i></i><span>Agenda de hoje</span></div>' +
        '<div class="psico-list"><div><b>09:00</b><span>Paciente A</span></div><div><b>11:30</b><span>Paciente B</span></div><div><b>15:00</b><span>Paciente C</span></div></div>' +
        '<div class="psico-stat"><b>6</b><span>sessões esta semana</span></div>' +
      '</div>';
    } else {
      inner = '<span class="cover-mark" aria-hidden="true">' + escapeHtml(initials(project.title)) + '</span>';
    }

    return '<div role="img" class="project-visual project-visual-' + escapeHtml(visual) + '" aria-label="Representação visual do projeto ' + title + '">' + inner + '</div>';
  }

  function stackHtml(project, limit) {
    var stack = project.stack || [];
    var shown = typeof limit === "number" ? stack.slice(0, limit) : stack;
    var html = shown.map(function (s) { return '<span class="chip">' + escapeHtml(s) + '</span>'; }).join("");
    if (typeof limit === "number" && stack.length > limit) {
      html += '<span class="chip chip-more">+' + (stack.length - limit) + '</span>';
    }
    return html;
  }

  function projectCardHtml(project, options) {
    options = options || {};
    var compact = !!options.compact;
    var featured = !!project.featured;
    return (
      '<article class="project-card' + (compact ? ' project-card-compact' : '') + (featured ? ' is-featured' : '') + '" data-reveal style="--reveal-delay:' + Math.min(Number(options.index || 0) * 70, 350) + 'ms">' +
        '<a class="project-card-link" href="project.html?slug=' + encodeURIComponent(project.id) + '">' +
          '<div class="card-cover">' +
            visualHtml(project, { card: true }) +
            '<span class="card-status status-' + project.status + '">' + escapeHtml(statusLabel(project.status)) + '</span>' +
            (featured ? '<span class="featured-pin">Destaque</span>' : '') +
          '</div>' +
          '<div class="card-body">' +
            '<div class="card-meta"><span>' + escapeHtml(categoryLabel(project.category)) + '</span><span>' + project.year + '</span></div>' +
            '<h3 class="card-title">' + escapeHtml(project.title) + '</h3>' +
            '<p class="card-desc">' + escapeHtml(project.shortDescription) + '</p>' +
            '<div class="card-footer"><div class="card-stack">' + stackHtml(project, compact ? 2 : 3) + '</div><span class="card-arrow" aria-hidden="true">↗</span></div>' +
          '</div>' +
        '</a>' +
      '</article>'
    );
  }

  window.JC = {
    escapeHtml: escapeHtml,
    initials: initials,
    categoryLabel: categoryLabel,
    statusLabel: statusLabel,
    projectCardHtml: projectCardHtml,
    projectVisualHtml: visualHtml,
    stackHtml: stackHtml,
    initReveal: initReveal,
    initProjectCardMotion: initProjectCardMotion
  };

  function renderFeatured() {
    var mount = document.querySelector("[data-featured-projects]");
    if (!mount) return;
    var featured = (window.PROJECTS || []).filter(function (p) { return p.featured; }).slice(0, 3);
    mount.innerHTML = featured.map(function (project, index) { return projectCardHtml(project, { index: index }); }).join("");
    initReveal(mount);
    initProjectCardMotion(mount);
  }

  var TECH_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 17l-5-5 5-5M15 7l5 5-5 5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var TECH_LIST = ["HTML", "CSS", "JavaScript", "Firebase", "Supabase", "Git", "GitHub", "VS Code", "Netlify", "Render", "Vercel", "Node.js", "Socket.IO"];

  function renderTech() {
    var mount = document.querySelector("[data-tech-grid]");
    if (!mount) return;
    mount.innerHTML = TECH_LIST.map(function (t) {
      return '<span class="tech-chip">' + TECH_ICON + escapeHtml(t) + '</span>';
    }).join("");
  }


  function initScrollProgress() {
    if (document.querySelector(".scroll-progress")) return;
    var track = document.createElement("div");
    track.className = "scroll-progress";
    track.setAttribute("aria-hidden", "true");
    track.innerHTML = "<span></span>";
    document.body.appendChild(track);
    var bar = track.firstElementChild;

    function update() {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = "scaleX(" + progress + ")";
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
  }

  function initProjectCardMotion(scope) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var parent = scope || document;
    parent.querySelectorAll(".project-card:not([data-motion-ready])").forEach(function (card) {
      card.setAttribute("data-motion-ready", "true");
      card.addEventListener("pointermove", function (event) {
        if (event.pointerType === "touch") return;
        var rect = card.getBoundingClientRect();
        var x = (event.clientX - rect.left) / rect.width - 0.5;
        var y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty("--tilt-x", (-y * 1.3).toFixed(2) + "deg");
        card.style.setProperty("--tilt-y", (x * 1.6).toFixed(2) + "deg");
      });
      card.addEventListener("pointerleave", function () {
        card.style.setProperty("--tilt-x", "0deg");
        card.style.setProperty("--tilt-y", "0deg");
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initThemeToggle();
    initMobileNav();
    initReveal();
    initActiveNav();
    initScrollProgress();
    initYear();
    renderFeatured();
    renderTech();
    initProjectCardMotion();
    requestAnimationFrame(function () { document.body.classList.add("page-loaded"); });
  });
})();
