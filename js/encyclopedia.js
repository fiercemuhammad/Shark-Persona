// Shark Persona — Digital Marine Encyclopedia Controller
// Supports live search, temperament filtering, sorting, grid/list views,
// deep-linking (#shark-id), and unlocking the secret rare specimen once found.

(function () {
  let allSharks = [];
  let activeFilter = "all";
  let searchTerm = "";
  let sortMode = "default";
  let viewMode = "grid";
  let lastFocusedEl = null;

  function collectSharks() {
    const list = Object.values(SHARKS);
    if (typeof Storage !== "undefined" && Storage.hasDiscoveredRare()) {
      list.push(RARE_SHARK);
    }
    return list;
  }

  function matchesSearch(shark, term) {
    if (!term.trim()) return true;
    const haystack = [
      shark.name,
      shark.scientificName,
      shark.title,
      shark.tagline,
      shark.habitat,
      shark.diet,
      shark.categoryLabel,
      shark.conservationStatus
    ].join(" ").toLowerCase();
    return haystack.includes(term.trim().toLowerCase());
  }

  function getFilteredAndSorted() {
    const filtered = allSharks.filter(s => {
      const catMatch = activeFilter === "all" || s.category === activeFilter;
      return catMatch && matchesSearch(s, searchTerm);
    });

    if (sortMode === "name") {
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortMode === "archetype") {
      return [...filtered].sort((a, b) => a.title.localeCompare(b.title));
    }
    return filtered;
  }

  function renderMeta(list) {
    const countEl = document.getElementById("resultCount");
    const rareBanner = document.getElementById("rareUnlockNote");
    const rareUnlocked = allSharks.some(s => s.rare);

    if (countEl) {
      countEl.textContent = list.length === allSharks.length
        ? `Showing all ${list.length} documented species`
        : `Showing ${list.length} of ${allSharks.length} species`;
    }

    if (rareBanner) {
      rareBanner.hidden = !rareUnlocked;
    }

    const rareChip = document.querySelector('.filter-chip[data-filter="rare"]');
    if (rareChip) rareChip.hidden = !rareUnlocked;
  }

  function renderGrid(list) {
    return list.map(s => `
      <button type="button" class="species-card ${s.rare ? "species-card--rare" : ""}" data-id="${s.id}">
        <div class="species-card__media">
          ${renderPortrait(s, "shark-media--card", "../assets/images/")}
          <span class="species-card__badge ${s.rare ? "species-card__badge--rare" : ""}">${s.categoryLabel}</span>
        </div>
        <div class="species-card__body">
          <p class="species-card__sci">${s.scientificName}</p>
          <h3 class="species-card__name">${s.name}</h3>
          <p class="species-card__title">${s.title}</p>
          <p class="species-card__tagline">${s.tagline}</p>
          <div class="species-card__meta">
            <span>${s.depthRange}</span>
            <span>${s.conservationStatus}</span>
          </div>
        </div>
      </button>
    `).join("");
  }

  function renderList(list) {
    return list.map(s => `
      <button type="button" class="species-row ${s.rare ? "species-row--rare" : ""}" data-id="${s.id}">
        <div class="species-row__thumb">
          ${renderPortrait(s, "shark-media--thumb", "../assets/images/")}
        </div>
        <div class="species-row__main">
          <div class="species-row__heading">
            <h3>${s.name}</h3>
            <span class="species-row__sci">${s.scientificName}</span>
          </div>
          <p class="species-row__desc">${s.title} &mdash; ${s.tagline}</p>
        </div>
        <div class="species-row__spec">
          <span class="mono-label">${s.depthRange}</span>
          <span class="species-row__status">${s.conservationStatus}</span>
        </div>
        <span class="species-row__arrow" aria-hidden="true">&rarr;</span>
      </button>
    `).join("");
  }

  function render() {
    const container = document.getElementById("encyclopediaGrid");
    if (!container) return;

    const list = getFilteredAndSorted();
    renderMeta(list);

    if (!list.length) {
      container.className = "encyclopedia-empty-wrap";
      container.innerHTML = `
        <div class="empty-state">
          <h3>No matching species found</h3>
          <p>Try broadening your search query or clearing the active filter.</p>
          <button type="button" class="btn btn--ghost" id="clearFiltersBtn">Reset Search &amp; Filters</button>
        </div>
      `;
      document.getElementById("clearFiltersBtn").addEventListener("click", () => {
        searchTerm = "";
        activeFilter = "all";
        sortMode = "default";
        document.getElementById("searchInput").value = "";
        const sortEl = document.getElementById("sortSelect");
        if (sortEl) sortEl.value = "default";
        document.querySelectorAll(".filter-chip").forEach(c => {
          c.classList.toggle("filter-chip--active", c.dataset.filter === "all");
        });
        render();
      });
      return;
    }

    if (viewMode === "grid") {
      container.className = "encyclopedia-grid fade-in";
      container.innerHTML = renderGrid(list);
    } else {
      container.className = "encyclopedia-list fade-in";
      container.innerHTML = renderList(list);
    }

    container.querySelectorAll("[data-id]").forEach(el => {
      el.addEventListener("click", () => openDetail(el.dataset.id));
    });
  }

  function openDetail(id) {
    const shark = allSharks.find(s => s.id === id);
    if (!shark) return;

    const modal = document.getElementById("detailModal");
    const body = document.getElementById("detailBody");
    lastFocusedEl = document.activeElement;

    body.innerHTML = `
      <div class="modal-media ${shark.rare ? "modal-media--rare" : ""}">
        ${renderPortrait(shark, "shark-media--modal", "../assets/images/", { eager: true })}
        <span class="badge ${shark.rare ? "badge--rare" : ""} modal-media__badge">${shark.categoryLabel}</span>
      </div>
      <div class="modal-content">
        <p class="modal-content__sci">${shark.scientificName}</p>
        <h2 id="modalTitle">${shark.name}</h2>
        <p class="modal-content__archetype">${shark.title} &mdash; <em>&ldquo;${shark.tagline}&rdquo;</em></p>

        <div class="modal-specs">
          <div class="spec-item">
            <span class="spec-item__label">Depth Range</span>
            <span class="spec-item__value">${shark.depthRange}</span>
          </div>
          <div class="spec-item">
            <span class="spec-item__label">Adult Length</span>
            <span class="spec-item__value">${shark.maxLength}</span>
          </div>
          <div class="spec-item">
            <span class="spec-item__label">Peak Speed</span>
            <span class="spec-item__value">${shark.topSpeed}</span>
          </div>
          <div class="spec-item">
            <span class="spec-item__label">IUCN Status</span>
            <span class="spec-item__value">${shark.conservationStatus}</span>
          </div>
        </div>

        <div class="modal-cols">
          <div>
            <h4>Habitat</h4>
            <p>${shark.habitat}</p>
          </div>
          <div>
            <h4>Primary Diet</h4>
            <p>${shark.diet}</p>
          </div>
        </div>

        <div class="modal-section">
          <h4>Temperament &amp; Archetype</h4>
          <p>${shark.personality}</p>
        </div>

        <div class="modal-section">
          <h4>Field Notes</h4>
          <ul class="modal-facts">
            ${shark.facts.map(f => `<li>${f}</li>`).join("")}
          </ul>
        </div>
      </div>
    `;

    modal.classList.add("modal--open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    history.replaceState(null, "", "#" + id);
    document.getElementById("modalClose").focus();
  }

  function closeDetail() {
    const modal = document.getElementById("detailModal");
    if (!modal || !modal.classList.contains("modal--open")) return;
    modal.classList.remove("modal--open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    history.replaceState(null, "", window.location.pathname);
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function openFromHash() {
    const id = window.location.hash.replace("#", "").trim();
    if (!id) return;
    if (allSharks.some(s => s.id === id)) {
      openDetail(id);
    }
  }

  function setViewMode(mode) {
    viewMode = mode;
    document.querySelectorAll(".view-toggle button").forEach(btn => {
      const active = btn.dataset.view === mode;
      btn.classList.toggle("view-toggle--active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
    render();
  }

  function init() {
    allSharks = collectSharks();
    render();
    openFromHash();

    let debounce;
    document.getElementById("searchInput").addEventListener("input", e => {
      clearTimeout(debounce);
      const val = e.target.value;
      debounce = setTimeout(() => {
        searchTerm = val;
        render();
      }, 100);
    });

    const sortEl = document.getElementById("sortSelect");
    if (sortEl) {
      sortEl.addEventListener("change", e => {
        sortMode = e.target.value;
        render();
      });
    }

    document.querySelectorAll(".filter-chip").forEach(chip => {
      chip.addEventListener("click", () => {
        document.querySelectorAll(".filter-chip").forEach(c => c.classList.remove("filter-chip--active"));
        chip.classList.add("filter-chip--active");
        activeFilter = chip.dataset.filter;
        render();
      });
    });

    document.querySelectorAll(".view-toggle button").forEach(btn => {
      btn.addEventListener("click", () => setViewMode(btn.dataset.view));
    });

    document.getElementById("modalClose").addEventListener("click", closeDetail);
    document.getElementById("detailModal").addEventListener("click", e => {
      if (e.target.id === "detailModal") closeDetail();
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") closeDetail();
    });
    window.addEventListener("hashchange", openFromHash);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
