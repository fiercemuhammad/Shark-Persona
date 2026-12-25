// Shark Persona — Expedition Logbook (History) Controller
// Renders saved quiz history from localStorage with collection progress,
// filtering, per-entry deletion, direct result re-opening, and custom clear modal.

(function () {
  let activeFilter = "all";

  function getShark(id) {
    if (id === RARE_SHARK.id) return RARE_SHARK;
    return SHARKS[id] || null;
  }

  function formatDate(ts) {
    return new Date(ts).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  }

  function formatTime(ts) {
    return new Date(ts).toLocaleTimeString(undefined, {
      hour: "numeric",
      minute: "2-digit"
    });
  }

  function monthKey(ts) {
    return new Date(ts).toLocaleDateString(undefined, {
      year: "numeric",
      month: "long"
    });
  }

  function mostFrequent(history) {
    const counts = {};
    history.forEach(h => {
      counts[h.sharkId] = (counts[h.sharkId] || 0) + 1;
    });
    let bestId = null;
    let bestCount = 0;
    Object.entries(counts).forEach(([id, count]) => {
      if (count > bestCount) {
        bestId = id;
        bestCount = count;
      }
    });
    return bestId ? getShark(bestId) : null;
  }

  function groupByMonth(list) {
    const order = [];
    const map = new Map();
    list.forEach(entry => {
      const key = monthKey(entry.timestamp);
      if (!map.has(key)) {
        map.set(key, []);
        order.push(key);
      }
      map.get(key).push(entry);
    });
    return order.map(label => ({ label, entries: map.get(label) }));
  }

  function renderStats(history) {
    const rareCount = history.filter(h => h.isRare || h.sharkId === "goblin").length;
    const uniqueStandard = Storage.getUniqueStandardSpecies().length;
    const totalStandard = Object.keys(SHARKS).length;
    const frequent = mostFrequent(history);
    const pct = Math.round((uniqueStandard / totalStandard) * 100);

    return `
      <div class="log-kpis">
        <div class="log-kpi">
          <span class="log-kpi__label">Total Logs</span>
          <span class="log-kpi__value">${history.length}</span>
        </div>
        <div class="log-kpi">
          <span class="log-kpi__label">Species Discovered</span>
          <span class="log-kpi__value">${uniqueStandard} / ${totalStandard}</span>
        </div>
        <div class="log-kpi ${rareCount > 0 ? "log-kpi--rare" : ""}">
          <span class="log-kpi__label">Rare Sightings</span>
          <span class="log-kpi__value">${rareCount}</span>
        </div>
        <div class="log-kpi">
          <span class="log-kpi__label">Most Frequent</span>
          <span class="log-kpi__value log-kpi__value--text">${frequent ? frequent.name : "—"}</span>
        </div>
      </div>

      <div class="collection-bar">
        <div class="collection-bar__head">
          <span>Field Guide Completion</span>
          <span class="mono-num">${pct}% (${uniqueStandard} of ${totalStandard} species)</span>
        </div>
        <div class="collection-bar__track">
          <div class="collection-bar__fill" style="width:${pct}%"></div>
        </div>
      </div>
    `;
  }

  function renderCard(entry) {
    const shark = getShark(entry.sharkId);
    if (!shark) return "";
    const isRare = Boolean(entry.isRare || shark.rare);
    return `
      <article class="log-entry ${isRare ? "log-entry--rare" : ""}" data-entry-id="${entry.entryId}">
        <a href="results.html?entry=${encodeURIComponent(entry.entryId)}" class="log-entry__media" aria-label="View saved ${shark.name} result">
          ${renderPortrait(shark, "shark-media--card", "../assets/images/")}
          ${isRare ? `<span class="badge badge--rare log-entry__badge">Rare</span>` : ""}
        </a>
        <div class="log-entry__body">
          <div class="log-entry__meta">
            <span>${formatDate(entry.timestamp)}</span>
            <span>&middot;</span>
            <span>${formatTime(entry.timestamp)}</span>
          </div>
          <h3>${shark.name}</h3>
          <p class="log-entry__archetype">${shark.title}</p>
          <div class="log-entry__actions">
            <a href="results.html?entry=${encodeURIComponent(entry.entryId)}" class="log-entry__link">View Result &rarr;</a>
            <button type="button" class="log-entry__delete" data-delete-id="${entry.entryId}" aria-label="Delete ${shark.name} entry">Delete</button>
          </div>
        </div>
      </article>
    `;
  }

  function filterHistory(history) {
    if (activeFilter === "rare") return history.filter(h => h.isRare || h.sharkId === "goblin");
    if (activeFilter === "standard") return history.filter(h => !h.isRare && h.sharkId !== "goblin");
    return history;
  }

  function render() {
    const history = Storage.getHistory();
    const statsRoot = document.getElementById("historyStats");
    const root = document.getElementById("historyRoot");
    const clearBtn = document.getElementById("clearHistoryBtn");
    const filterRow = document.getElementById("historyFilters");

    if (!history.length) {
      statsRoot.innerHTML = "";
      root.innerHTML = `
        <div class="empty-state">
          <p class="eyebrow">Logbook empty</p>
          <h2>No discoveries recorded yet</h2>
          <p>Take the assessment to log your first shark persona and start tracking species over time.</p>
          <a class="btn btn--primary" href="quiz.html">Start the Assessment</a>
        </div>`;
      if (clearBtn) clearBtn.hidden = true;
      if (filterRow) filterRow.hidden = true;
      return;
    }

    if (clearBtn) clearBtn.hidden = false;
    if (filterRow) filterRow.hidden = false;

    statsRoot.innerHTML = renderStats(history);
    const filtered = filterHistory(history);

    if (!filtered.length) {
      root.innerHTML = `
        <div class="empty-state">
          <h3>No entries in this filter</h3>
          <p>Switch back to <strong>All</strong> to view your full discovery log.</p>
        </div>`;
      return;
    }

    const groups = groupByMonth(filtered);
    root.innerHTML = groups.map(group => `
      <section class="log-group">
        <h2 class="log-group__title">${group.label}</h2>
        <div class="log-grid">${group.entries.map(renderCard).join("")}</div>
      </section>
    `).join("");

    root.querySelectorAll("[data-delete-id]").forEach(btn => {
      btn.addEventListener("click", () => {
        const ok = Storage.deleteEntry(btn.dataset.deleteId);
        if (ok) {
          render();
          if (typeof Toast !== "undefined") {
            Toast.show("Entry removed from history", { variant: "default" });
          }
        }
      });
    });
  }

  function openConfirmModal() {
    const modal = document.getElementById("confirmModal");
    if (!modal) return;
    modal.classList.add("modal--open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    document.getElementById("confirmClearBtn").focus();
  }

  function closeConfirmModal() {
    const modal = document.getElementById("confirmModal");
    if (!modal) return;
    modal.classList.remove("modal--open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  function init() {
    render();

    document.querySelectorAll(".history-filter-chip").forEach(chip => {
      chip.addEventListener("click", () => {
        document.querySelectorAll(".history-filter-chip").forEach(c => c.classList.remove("filter-chip--active"));
        chip.classList.add("filter-chip--active");
        activeFilter = chip.dataset.filter;
        render();
      });
    });

    const clearBtn = document.getElementById("clearHistoryBtn");
    if (clearBtn) clearBtn.addEventListener("click", openConfirmModal);

    const cancelBtn = document.getElementById("cancelClearBtn");
    if (cancelBtn) cancelBtn.addEventListener("click", closeConfirmModal);

    const confirmBtn = document.getElementById("confirmClearBtn");
    if (confirmBtn) {
      confirmBtn.addEventListener("click", () => {
        Storage.clearHistory();
        closeConfirmModal();
        render();
        if (typeof Toast !== "undefined") {
          Toast.show("All saved history cleared", { variant: "success" });
        }
      });
    }

    const modal = document.getElementById("confirmModal");
    if (modal) {
      modal.addEventListener("click", e => {
        if (e.target.id === "confirmModal") closeConfirmModal();
      });
    }

    document.addEventListener("keydown", e => {
      if (e.key === "Escape") closeConfirmModal();
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
