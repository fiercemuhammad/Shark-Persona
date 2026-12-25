// Shark Persona — Results & Rare Discovery Reveal Controller
// Renders the full-bleed photographic reveal, normalized 8-species affinity chart,
// marine biology profile, and deep-sea ambient reveal for the secret rare specimen.

(function () {
  function getShark(id) {
    if (id === RARE_SHARK.id) return RARE_SHARK;
    return SHARKS[id] || null;
  }

  function resolveEntry() {
    const params = new URLSearchParams(window.location.search);
    const entryId = params.get("entry");
    if (entryId) {
      const saved = Storage.getEntryById(entryId);
      if (saved) return saved;
    }
    return Storage.readCurrentResult() || Storage.getLastResult();
  }

  function formatTimestamp(ts) {
    if (!ts) return "";
    return new Date(ts).toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  }

  function buildRationale(data, shark) {
    if (shark.rare) {
      return "This specimen was not selected by your assessment answers. It emerged from an independent 1-in-100 cryptographic draw — regardless of how you answered, the odds remained strictly 1%.";
    }
    const entries = Object.entries(data.totals || {}).sort((a, b) => b[1] - a[1]);
    if (!entries.length) {
      return `Your responses aligned most closely with ${shark.name} traits — ${shark.title.toLowerCase()} patterns in how you observe, decide, and connect.`;
    }
    const [topId, topVal] = entries[0];
    const totalPts = entries.reduce((acc, [, v]) => acc + v, 0) || 1;
    const sharePct = Math.round((topVal / totalPts) * 100);
    const runnerUp = entries[1] ? SHARKS[entries[1][0]] : null;
    const aff = (data.affinities && data.affinities[topId]) ? `${data.affinities[topId]}% profile affinity` : `${topVal} points`;
    const runnerNote = runnerUp
      ? ` Your closest secondary match was the ${runnerUp.name} (${runnerUp.title}).`
      : "";
    return `Your responses aligned most strongly with ${shark.name} traits (${aff}, representing ${sharePct}% of your weighted answers).${runnerNote}`;
  }

  function renderScoreChart(totals, affinities, winnerId) {
    const sorted = Object.entries(totals).sort((a, b) => b[1] - a[1]);
    const maxScore = Math.max(1, ...sorted.map(([, v]) => v));

    return sorted.map(([id, value]) => {
      const s = SHARKS[id];
      if (!s) return "";
      const widthPct = Math.round((value / maxScore) * 100);
      const isWinner = id === winnerId;
      const affLabel = affinities && typeof affinities[id] === "number" ? `${affinities[id]}%` : `${value} pts`;
      return `
        <div class="score-row ${isWinner ? "score-row--winner" : ""}" data-target="${widthPct}">
          <a href="encyclopedia.html#${s.id}" class="score-row__name">${s.name}</a>
          <span class="score-row__track"><span class="score-row__fill"></span></span>
          <span class="score-row__value">${affLabel}</span>
        </div>`;
    }).join("");
  }

  function animateBars(root) {
    requestAnimationFrame(() => {
      setTimeout(() => {
        root.querySelectorAll(".score-row").forEach(row => {
          const fill = row.querySelector(".score-row__fill");
          if (fill) fill.style.width = `${row.dataset.target}%`;
        });
        root.querySelectorAll(".trait-bar__fill").forEach(fill => {
          fill.style.width = `${fill.dataset.target}%`;
        });
      }, 90);
    });
  }

  function spawnAbyssalSnow() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const layer = document.createElement("div");
    layer.className = "abyssal-snow";
    layer.setAttribute("aria-hidden", "true");
    let html = "";
    for (let i = 0; i < 36; i++) {
      const left = (Math.random() * 100).toFixed(1);
      const delay = (Math.random() * 6).toFixed(2);
      const duration = (6 + Math.random() * 8).toFixed(1);
      const size = (2 + Math.random() * 3).toFixed(1);
      html += `<span class="abyssal-mote" style="left:${left}%; width:${size}px; height:${size}px; animation-delay:-${delay}s; animation-duration:${duration}s;"></span>`;
    }
    layer.innerHTML = html;
    document.body.appendChild(layer);
  }

  function renderEmpty(container) {
    container.innerHTML = `
      <div class="empty-state">
        <p class="eyebrow">No recorded result</p>
        <h1>Ready to find your match?</h1>
        <p>Complete the twelve-question assessment to generate your personal shark profile and biological dossier.</p>
        <a class="btn btn--primary" href="quiz.html">Begin the Assessment</a>
      </div>
    `;
  }

  function render() {
    const container = document.getElementById("resultRoot");
    if (!container) return;

    const data = resolveEntry();
    const shark = data ? getShark(data.sharkId) : null;
    if (!data || !shark) {
      renderEmpty(container);
      return;
    }

    const isRare = Boolean(data.isRare || shark.rare);
    document.body.classList.toggle("results--rare", isRare);
    document.documentElement.style.setProperty("--shark-color", shark.color);
    document.documentElement.style.setProperty("--shark-glow", shark.glow);
    document.title = `${shark.name} — Shark Persona Result`;

    const rationale = buildRationale(data, shark);
    const hasScores = !isRare && data.totals && Object.keys(data.totals).length > 0;
    const strengthLevels = shark.strengthLevels || [95, 90, 86, 82];
    const dateLabel = formatTimestamp(data.timestamp);

    container.innerHTML = `
      <section class="reveal-hero ${isRare ? "reveal-hero--rare" : ""}">
        <div class="reveal-hero__media">
          ${renderPortrait(shark, "shark-media--reveal", "../assets/images/", { eager: true })}
          <div class="reveal-hero__scrim" aria-hidden="true"></div>
        </div>
        <div class="container reveal-hero__content">
          <div class="reveal-hero__badges">
            ${isRare
              ? `<span class="badge badge--rare"><span class="badge__dot"></span>1-in-100 Abyssal Discovery</span>`
              : `<span class="badge">${shark.categoryLabel}</span>`}
            ${dateLabel ? `<span class="reveal-hero__date">Logged ${dateLabel}</span>` : ""}
          </div>
          <p class="reveal-hero__sci">${shark.scientificName}</p>
          <h1 class="reveal-hero__name">${shark.name}</h1>
          <p class="reveal-hero__archetype">${shark.title} &mdash; <em>&ldquo;${shark.tagline}&rdquo;</em></p>
          <div class="reveal-hero__actions">
            <button type="button" class="btn btn--primary" id="retakeBtn">Retake Assessment</button>
            <button type="button" class="btn btn--ghost" id="shareBtn">Share Result</button>
            <a class="btn btn--ghost" href="encyclopedia.html#${shark.id}">Open Encyclopedia</a>
          </div>
        </div>
      </section>

      <div class="container">
        <div class="result-spec-strip">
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

        <div class="result-editorial-grid">
          <aside class="result-sidebar">
            <div class="sidebar-block">
              <h2 class="sidebar-block__title">Core Strengths</h2>
              <div class="trait-bars">
                ${shark.strengths.map((label, idx) => `
                  <div class="trait-bar">
                    <div class="trait-bar__head">
                      <span>${label}</span>
                      <span class="mono-num">${strengthLevels[idx] || 80}%</span>
                    </div>
                    <div class="trait-bar__track">
                      <div class="trait-bar__fill" data-target="${strengthLevels[idx] || 80}"></div>
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>

            <div class="sidebar-block">
              <h2 class="sidebar-block__title">Habitat &amp; Diet</h2>
              <dl class="mini-dl">
                <dt>Habitat</dt>
                <dd>${shark.habitat}</dd>
                <dt>Diet</dt>
                <dd>${shark.diet}</dd>
              </dl>
            </div>

            <div class="sidebar-block">
              <h2 class="sidebar-block__title">Best Paired With</h2>
              <p class="sidebar-block__text">${shark.compatibility}</p>
            </div>
          </aside>

          <div class="result-main">
            <article class="result-section">
              <p class="eyebrow">Temperament Profile</p>
              <h2>${isRare ? "An anomaly from the deep" : "How you move through the world"}</h2>
              <p class="result-prose">${shark.personality}</p>
            </article>

            <article class="result-section">
              <p class="eyebrow">${isRare ? "Independent Roll" : "Assessment Match"}</p>
              <h2>Why this species surfaced</h2>
              <p class="result-prose">${rationale}</p>
              ${hasScores ? `
                <div class="score-chart">
                  ${renderScoreChart(data.totals, data.affinities, shark.id)}
                </div>
              ` : ""}
            </article>

            <article class="result-section">
              <p class="eyebrow">Balance Point</p>
              <h2>Where you can grow</h2>
              <p class="result-prose">${shark.growthEdge}</p>
            </article>

            <article class="result-section">
              <p class="eyebrow">Marine Biology Field Notes</p>
              <h2>Verified facts about the ${shark.name}</h2>
              <ol class="field-facts">
                ${shark.facts.map((fact, idx) => `
                  <li>
                    <span class="field-facts__num">${String(idx + 1).padStart(2, "0")}</span>
                    <span>${fact}</span>
                  </li>
                `).join("")}
              </ol>
            </article>
          </div>
        </div>
      </div>
    `;

    animateBars(container);
    if (isRare) spawnAbyssalSnow();

    document.getElementById("retakeBtn").addEventListener("click", () => {
      window.location.href = "quiz.html";
    });

    document.getElementById("shareBtn").addEventListener("click", async () => {
      const shareText = isRare
        ? `I discovered the rare Goblin Shark (1-in-100 odds) on Shark Persona.`
        : `I matched with the ${shark.name} — ${shark.title} on Shark Persona.`;
      try {
        if (navigator.share) {
          await navigator.share({ title: "Shark Persona Result", text: shareText });
        } else if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(shareText);
          if (typeof Toast !== "undefined") {
            Toast.show("Result copied to clipboard", { variant: "success" });
          }
        } else {
          if (typeof Toast !== "undefined") {
            Toast.show(shareText, { variant: "default", duration: 5000 });
          }
        }
      } catch (err) {
        if (err && err.name !== "AbortError" && typeof Toast !== "undefined") {
          Toast.show("Unable to share automatically — copy manually from this page.", { variant: "error" });
        }
      }
    });
  }

  document.addEventListener("DOMContentLoaded", render);
})();
