/* Busca, filtros, ordenação, contadores e modos de visualização do arquivo de projetos. */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var grid = document.querySelector("[data-projects-grid]");
    var chipsWrap = document.querySelector("[data-category-filters]");
    var searchInput = document.querySelector("[data-search-input]");
    var sortSelect = document.querySelector("[data-sort-select]");
    var countEl = document.querySelector("[data-results-count]");
    var emptyState = document.querySelector("[data-empty-state]");
    var clearButton = document.querySelector("[data-clear-filters]");
    var emptyClear = document.querySelector("[data-empty-clear]");
    var statsMount = document.querySelector("[data-project-stats]");
    var viewButtons = Array.prototype.slice.call(document.querySelectorAll("[data-view]"));
    if (!grid || !chipsWrap) return;

    var projects = window.PROJECTS || [];
    var categories = window.CATEGORIES || [];
    var validCategories = categories.filter(function (c) {
      return c.id === "todos" || projects.some(function (p) { return p.category === c.id; });
    }).map(function (c) { return c.id; });
    var params = new URLSearchParams(window.location.search);
    var storedView = localStorage.getItem("jc-project-view");

    var state = {
      category: validCategories.indexOf(params.get("categoria")) !== -1 ? params.get("categoria") : "todos",
      query: params.get("busca") || "",
      sort: ["destaque", "recentes", "antigos", "az", "status"].indexOf(params.get("ordenar")) !== -1 ? params.get("ordenar") : "destaque",
      view: params.get("visual") === "compact" || storedView === "compact" ? "compact" : "grid"
    };

    function countByCategory(id) {
      return id === "todos" ? projects.length : projects.filter(function (p) { return p.category === id; }).length;
    }

    function renderStats() {
      if (!statsMount) return;
      var published = projects.filter(function (p) { return p.status === "publicado"; }).length;
      var inDev = projects.filter(function (p) { return p.status === "desenvolvimento"; }).length;
      var usedCategories = new Set(projects.map(function (p) { return p.category; })).size;
      statsMount.innerHTML =
        '<div><strong>' + projects.length + '</strong><span>projetos cadastrados</span></div>' +
        '<div><strong>' + published + '</strong><span>publicados</span></div>' +
        '<div><strong>' + inDev + '</strong><span>em desenvolvimento</span></div>' +
        '<div><strong>' + usedCategories + '</strong><span>categorias</span></div>';
    }

    function renderCategories() {
      chipsWrap.innerHTML = categories.filter(function (c) {
        return c.id === "todos" || countByCategory(c.id) > 0;
      }).map(function (c) {
        var count = countByCategory(c.id);
        return '<button type="button" class="chip-filter' + (state.category === c.id ? ' is-active' : '') + '" data-category="' +
          window.JC.escapeHtml(c.id) + '"><span>' + window.JC.escapeHtml(c.label) + '</span><b>' + count + '</b></button>';
      }).join("");
    }

    if (searchInput) searchInput.value = state.query;
    if (sortSelect) sortSelect.value = state.sort;

    function syncUrl() {
      var next = new URLSearchParams();
      if (state.category !== "todos") next.set("categoria", state.category);
      if (state.query) next.set("busca", state.query);
      if (state.sort !== "destaque") next.set("ordenar", state.sort);
      if (state.view === "compact") next.set("visual", "compact");
      var qs = next.toString();
      history.replaceState({}, "", location.pathname + (qs ? "?" + qs : ""));
    }

    function statusWeight(status) {
      return { publicado: 0, desenvolvimento: 1, concluido: 2 }[status] ?? 3;
    }

    function normalize(value) {
      return String(value || "").toLocaleLowerCase("pt-BR");
    }

    function getFiltered() {
      var q = normalize(state.query.trim());
      var list = projects.filter(function (p) {
        var matchesCategory = state.category === "todos" || p.category === state.category;
        var searchable = [p.title, p.shortDescription, p.problem, p.solution, p.status]
          .concat(p.stack || [])
          .join(" ");
        return matchesCategory && (!q || normalize(searchable).indexOf(q) !== -1);
      }).slice();

      switch (state.sort) {
        case "recentes": list.sort(function (a, b) { return b.year - a.year || a.title.localeCompare(b.title, "pt-BR"); }); break;
        case "antigos": list.sort(function (a, b) { return a.year - b.year || a.title.localeCompare(b.title, "pt-BR"); }); break;
        case "az": list.sort(function (a, b) { return a.title.localeCompare(b.title, "pt-BR"); }); break;
        case "status": list.sort(function (a, b) { return statusWeight(a.status) - statusWeight(b.status) || b.year - a.year; }); break;
        default:
          var priority = ["conecta", "refrao", "a2", "tom", "palavra-do-dia", "aprova-mais", "mais-perto-do-que-voce-imagina"];
          function priorityOf(p) {
            var index = priority.indexOf(p.id);
            return index === -1 ? priority.length : index;
          }
          list.sort(function (a, b) {
            return (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || b.year - a.year || priorityOf(a) - priorityOf(b) || a.title.localeCompare(b.title, "pt-BR");
          });
      }
      return list;
    }

    function updateView() {
      grid.classList.toggle("is-compact", state.view === "compact");
      viewButtons.forEach(function (button) {
        var active = button.getAttribute("data-view") === state.view;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });
      localStorage.setItem("jc-project-view", state.view);
    }

    function hasFilters() {
      return state.category !== "todos" || !!state.query.trim() || state.sort !== "destaque";
    }

    function render() {
      var list = getFiltered();
      renderCategories();
      updateView();

      if (!list.length) {
        grid.innerHTML = "";
        grid.hidden = true;
        emptyState.hidden = false;
      } else {
        grid.hidden = false;
        emptyState.hidden = true;
        grid.innerHTML = list.map(function (p, index) {
          return window.JC.projectCardHtml(p, { compact: state.view === "compact", index: index });
        }).join("");
        window.JC.initReveal(grid);
        window.JC.initProjectCardMotion(grid);
      }

      var total = projects.length;
      countEl.textContent = list.length === total
        ? total + " projeto" + (total === 1 ? "" : "s") + " no arquivo"
        : list.length + " de " + total + " projetos";

      if (clearButton) clearButton.hidden = !hasFilters();
      syncUrl();
    }

    function clearAll() {
      state.category = "todos";
      state.query = "";
      state.sort = "destaque";
      if (searchInput) searchInput.value = "";
      if (sortSelect) sortSelect.value = "destaque";
      render();
    }

    chipsWrap.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-category]");
      if (!btn) return;
      state.category = btn.getAttribute("data-category");
      render();
    });

    if (searchInput) {
      var debounceTimer;
      searchInput.addEventListener("input", function () {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(function () {
          state.query = searchInput.value;
          render();
        }, 120);
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener("change", function () {
        state.sort = sortSelect.value;
        render();
      });
    }

    viewButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        state.view = button.getAttribute("data-view") === "compact" ? "compact" : "grid";
        render();
      });
    });

    if (clearButton) clearButton.addEventListener("click", clearAll);
    if (emptyClear) emptyClear.addEventListener("click", clearAll);

    renderStats();
    render();
  });
})();
