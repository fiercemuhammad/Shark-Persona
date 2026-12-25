// Shark Persona — Homepage Controller
// Hydrates the hero specimen plate, editorial species gallery, and abyssal teaser.

(function () {
  function renderHeroSpecimen() {
    const slot = document.getElementById("heroVisualSlot");
    if (!slot || typeof SHARKS === "undefined") return;

    const specimen = SHARKS.great_white;
    slot.innerHTML = `
      <figure class="specimen-plate">
        <a href="pages/encyclopedia.html#${specimen.id}" class="specimen-plate__link" aria-label="Inspect ${specimen.name} in the encyclopedia">
          ${renderPortrait(specimen, "shark-media--hero", "assets/images/", { eager: true })}
        </a>
        <figcaption class="specimen-plate__caption">
          <div class="specimen-plate__meta">
            <span class="mono-label">${specimen.scientificName}</span>
            <span class="specimen-plate__sep">&middot;</span>
            <span class="mono-label">${specimen.depthRange}</span>
          </div>
          <div class="specimen-plate__title">
            <strong>${specimen.name}</strong>
            <span>${specimen.title}</span>
          </div>
        </figcaption>
      </figure>
    `;
  }

  function renderSpeciesGallery() {
    const container = document.getElementById("showcaseGrid");
    if (!container || typeof SHARKS === "undefined") return;

    const sharks = Object.values(SHARKS);
    container.innerHTML = sharks.map((shark, idx) => {
      const indexStr = String(idx + 1).padStart(2, "0");
      const isFeatured = idx === 0 || idx === 5;
      return `
        <a href="pages/encyclopedia.html#${shark.id}" class="editorial-species ${isFeatured ? "editorial-species--wide" : ""}" data-shark="${shark.id}">
          <div class="editorial-species__media">
            ${renderPortrait(shark, "shark-media--card", "assets/images/")}
            <span class="editorial-species__tag">${shark.categoryLabel}</span>
          </div>
          <div class="editorial-species__body">
            <div class="editorial-species__top">
              <span class="mono-index">${indexStr}</span>
              <span class="editorial-species__sci">${shark.scientificName}</span>
            </div>
            <h3>${shark.name}</h3>
            <p class="editorial-species__archetype">${shark.title}</p>
            <p class="editorial-species__tagline">${shark.tagline}</p>
            <div class="editorial-species__specs">
              <span>${shark.depthRange}</span>
              <span>${shark.maxLength}</span>
              <span class="editorial-species__arrow" aria-hidden="true">Explore &rarr;</span>
            </div>
          </div>
        </a>
      `;
    }).join("");
  }

  function initSubtleMarineSnow() {
    const field = document.getElementById("rareParticles");
    if (!field) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const count = 20;
    let html = "";
    for (let i = 0; i < count; i++) {
      const left = (Math.random() * 100).toFixed(1);
      const top = (Math.random() * 100).toFixed(1);
      const delay = (Math.random() * 9).toFixed(2);
      const duration = (8 + Math.random() * 10).toFixed(1);
      const size = (1.5 + Math.random() * 2.5).toFixed(1);
      html += `<span class="marine-mote" style="left:${left}%; top:${top}%; width:${size}px; height:${size}px; animation-delay:-${delay}s; animation-duration:${duration}s;"></span>`;
    }
    field.innerHTML = html;
  }

  function init() {
    renderHeroSpecimen();
    renderSpeciesGallery();
    initSubtleMarineSnow();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
