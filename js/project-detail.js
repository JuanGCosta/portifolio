/* Renderiza project.html?slug=... a partir da fonte única em data.js. */

(function () {
  "use strict";

  var ICON_EXTERNAL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 17L17 7M9 7h8v8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ICON_GITHUB = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.72 0 0 .84-.27 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.79-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.26 10.26 0 0 0 22 12.25C22 6.58 17.52 2 12 2z"/></svg>';

  function esc(value) { return window.JC.escapeHtml(value); }

  function renderMedia(project) {
    var images = project.images || [];
    var videos = project.videos || [];
    var output = "";

    if (images.length) {
      output += '<div class="project-media-showcase">' +
        '<div class="project-media-heading"><div><span>Galeria visual</span><strong>' + images.length + (images.length === 1 ? ' tela' : ' telas') + '</strong></div><p>Screenshots reais do projeto, apresentados sem cortes.</p></div>' +
        '<div class="project-gallery-grid">' + images.map(function (img, index) {
          return '<figure class="project-media-item' + (index === 0 ? ' is-featured' : '') + '" data-reveal>' +
            '<div class="media-window">' +
              '<div class="media-window-bar" aria-hidden="true"><span><i></i><i></i><i></i></span><b>' + esc(project.title) + '</b><em>' + String(index + 1).padStart(2, "0") + '</em></div>' +
              '<button class="media-image-wrap media-lightbox-trigger" type="button" data-lightbox-index="' + index + '" aria-label="Ampliar ' + esc(img.alt || project.title) + '"><img src="' + esc(img.src) + '" alt="' + esc(img.alt || project.title) + '" loading="lazy" /><span class="media-zoom-hint" aria-hidden="true">Ampliar</span></button>' +
            '</div>' +
            '<figcaption><span>' + String(index + 1).padStart(2, "0") + '</span><p>' + esc(img.alt || ('Tela do projeto ' + project.title)) + '</p></figcaption>' +
          '</figure>';
        }).join("") + '</div></div>';
    }

    if (videos.length) {
      output += '<div class="project-video-grid">' + videos.map(function (video) {
        return '<div class="project-video-frame"><video controls preload="metadata" playsinline><source src="' + esc(video.src) + '"' + (video.type ? ' type="' + esc(video.type) + '"' : '') + '></video></div>';
      }).join("") + '</div>';
    }

    if (!output) {
      output = '<div class="gallery-note"><strong>Galeria ainda não disponível.</strong><br>Novas capturas serão adicionadas quando estiverem disponíveis.</div>';
    }
    return output;
  }

  function initLightbox(project) {
    var images = project.images || [];
    if (!images.length) return;

    var modal = document.createElement("div");
    modal.className = "media-lightbox";
    modal.setAttribute("aria-hidden", "true");
    modal.innerHTML =
      '<div class="media-lightbox-backdrop" data-lightbox-close></div>' +
      '<div class="media-lightbox-dialog" role="dialog" aria-modal="true" aria-label="Visualização ampliada das imagens do projeto">' +
        '<div class="media-lightbox-topbar"><div><span class="media-lightbox-counter"></span><strong class="media-lightbox-title"></strong></div><button type="button" class="media-lightbox-close" data-lightbox-close aria-label="Fechar imagem">×</button></div>' +
        '<div class="media-lightbox-stage">' +
          '<button type="button" class="media-lightbox-nav prev" data-lightbox-prev aria-label="Imagem anterior">←</button>' +
          '<img class="media-lightbox-image" alt="" />' +
          '<button type="button" class="media-lightbox-nav next" data-lightbox-next aria-label="Próxima imagem">→</button>' +
        '</div>' +
        '<p class="media-lightbox-caption"></p>' +
      '</div>';
    document.body.appendChild(modal);

    var current = 0;
    var imageEl = modal.querySelector('.media-lightbox-image');
    var captionEl = modal.querySelector('.media-lightbox-caption');
    var titleEl = modal.querySelector('.media-lightbox-title');
    var counterEl = modal.querySelector('.media-lightbox-counter');
    var prevBtn = modal.querySelector('[data-lightbox-prev]');
    var nextBtn = modal.querySelector('[data-lightbox-next]');
    var lastFocus = null;

    function update() {
      var item = images[current];
      imageEl.src = item.src;
      imageEl.alt = item.alt || project.title;
      captionEl.textContent = item.alt || ('Tela do projeto ' + project.title);
      titleEl.textContent = project.title;
      counterEl.textContent = String(current + 1).padStart(2, '0') + ' / ' + String(images.length).padStart(2, '0');
      prevBtn.hidden = images.length < 2;
      nextBtn.hidden = images.length < 2;
    }

    function open(index, trigger) {
      current = index;
      lastFocus = trigger || document.activeElement;
      update();
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.documentElement.classList.add('lightbox-open');
      modal.querySelector('.media-lightbox-close').focus();
    }

    function close() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.documentElement.classList.remove('lightbox-open');
      imageEl.removeAttribute('src');
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    }

    function move(delta) {
      current = (current + delta + images.length) % images.length;
      update();
    }

    document.querySelectorAll('[data-lightbox-index]').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        open(Number(trigger.getAttribute('data-lightbox-index')) || 0, trigger);
      });
    });
    modal.querySelectorAll('[data-lightbox-close]').forEach(function (el) { el.addEventListener('click', close); });
    prevBtn.addEventListener('click', function () { move(-1); });
    nextBtn.addEventListener('click', function () { move(1); });
    document.addEventListener('keydown', function (event) {
      if (!modal.classList.contains('is-open')) return;
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowLeft' && images.length > 1) move(-1);
      if (event.key === 'ArrowRight' && images.length > 1) move(1);
    });
  }

  function render() {
    var root = document.querySelector("[data-project-root]");
    if (!root) return;

    var slug = new URLSearchParams(location.search).get("slug");
    var projects = window.PROJECTS || [];
    var index = projects.findIndex(function (p) { return p.id === slug; });

    if (index < 0) {
      root.innerHTML = '<div class="container" style="padding-block:120px;text-align:center;"><p class="eyebrow">404</p><h1 class="page-title">Projeto não encontrado</h1><p class="page-lede" style="margin-inline:auto;">Esse projeto não existe ou foi removido.</p><a class="btn btn-primary" style="margin-top:32px;" href="projects.html">Ver todos os projetos</a></div>';
      return;
    }

    var project = projects[index];
    var previous = projects[(index - 1 + projects.length) % projects.length];
    var next = projects[(index + 1) % projects.length];

    document.title = project.title + " | Juan Costa";
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", project.shortDescription);

    var links = "";
    if (project.live) links += '<a class="btn btn-primary" href="' + esc(project.live) + '" target="_blank" rel="noopener">Abrir projeto ' + ICON_EXTERNAL + '</a>';
    if (project.github) links += '<a class="btn btn-ghost" href="' + esc(project.github) + '" target="_blank" rel="noopener">' + ICON_GITHUB + ' Código no GitHub</a>';

    root.innerHTML =
      '<section class="project-hero container">' +
        '<a class="back-link" href="projects.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M15 18l-6-6 6-6" stroke-linecap="round" stroke-linejoin="round"/></svg>Arquivo de projetos</a>' +
        '<div class="project-hero-grid">' +
          '<div>' +
            '<div class="project-meta-row"><span class="card-status status-' + project.status + '">' + esc(window.JC.statusLabel(project.status)) + '</span><span class="card-meta">' + esc(window.JC.categoryLabel(project.category)) + ' · ' + project.year + '</span></div>' +
            '<h1 class="project-title">' + esc(project.title) + '</h1>' +
            '<p class="project-short">' + esc(project.shortDescription) + '</p>' +
            '<div class="project-links">' + links + '</div>' +
          '</div>' +
          '<aside class="project-facts">' +
            '<div><span>Meu papel</span><strong>' + esc(project.role) + '</strong></div>' +
            '<div><span>Tecnologias</span><div class="chip-row">' + window.JC.stackHtml(project) + '</div></div>' +
          '</aside>' +
        '</div>' +
        '<div class="project-cover has-visual" data-reveal>' + window.JC.projectVisualHtml(project) + '</div>' +
      '</section>' +

      '<div class="container project-body">' +
        '<div class="project-main">' +
          '<div class="content-block content-block-lead" data-reveal><p class="eyebrow">Contexto</p><h2>A ideia</h2><p>' + esc(project.problem) + '</p></div>' +
          '<div class="content-block" data-reveal><h2>O que foi desenvolvido</h2><p>' + esc(project.solution) + '</p></div>' +
          '<div class="content-block" data-reveal><h2>Principais funcionalidades</h2><ul class="feature-list">' + (project.features || []).map(function (f) { return '<li>' + esc(f) + '</li>'; }).join("") + '</ul></div>' +
          '<div class="content-block" data-reveal><h2>Mídia do projeto</h2>' + (project.disclaimer ? '<div class="project-disclaimer"><strong>Dados demonstrativos</strong><p>' + esc(project.disclaimer) + '</p></div>' : '') + renderMedia(project) + '</div>' +
        '</div>' +
        '<aside class="project-aside">' +
          '<div class="aside-block" data-reveal><p class="aside-title">Ficha rápida</p><dl class="project-specs"><div><dt>Categoria</dt><dd>' + esc(window.JC.categoryLabel(project.category)) + '</dd></div><div><dt>Ano</dt><dd>' + project.year + '</dd></div><div><dt>Status</dt><dd>' + esc(window.JC.statusLabel(project.status)) + '</dd></div></dl></div>' +
          (project.live || project.github ? '<div class="aside-block" data-reveal><p class="aside-title">Links</p><div class="aside-links">' + (project.live ? '<a href="' + esc(project.live) + '" target="_blank" rel="noopener">Projeto publicado ↗</a>' : '') + (project.github ? '<a href="' + esc(project.github) + '" target="_blank" rel="noopener">Repositório ↗</a>' : '') + '</div></div>' : '') +
        '</aside>' +
      '</div>' +

      '<nav class="project-pagination container" aria-label="Navegação entre projetos">' +
        '<a class="project-pagination-item prev" href="project.html?slug=' + encodeURIComponent(previous.id) + '"><span>← Anterior</span><strong>' + esc(previous.title) + '</strong></a>' +
        '<a class="project-pagination-item next" href="project.html?slug=' + encodeURIComponent(next.id) + '"><span>Próximo →</span><strong>' + esc(next.title) + '</strong></a>' +
      '</nav>';

    window.JC.initReveal(root);
    initLightbox(project);
  }

  document.addEventListener("DOMContentLoaded", render);
})();
