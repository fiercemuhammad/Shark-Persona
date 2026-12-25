// Shark Persona — Media & Brand Icon Renderer
// Renders high-resolution local shark photography from assets/images/.
// If an image is missing or fails to load, gracefully displays a refined
// marine silhouette placeholder with species metadata instead of a broken icon.

function fallbackSilhouette(id) {
  const base = 'viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet"';
  const paths = {
    great_white:
      '<path d="M28 96 C62 66 128 54 166 56 L178 24 L196 58 C222 64 246 74 268 84 L298 48 L286 92 L300 124 L266 102 C240 116 204 122 162 122 C116 122 68 118 28 96 Z" fill="currentColor" opacity="0.22"/><path d="M108 104 L126 144 L148 112" fill="currentColor" opacity="0.16"/>',
    hammerhead:
      '<path d="M22 92 L46 68 L54 90 C92 70 132 58 164 58 L178 18 L194 60 C222 68 246 78 268 86 L298 46 L284 92 L296 120 L264 100 C236 114 202 118 158 116 C112 114 68 108 22 92 Z" fill="currentColor" opacity="0.22"/>',
    mako:
      '<path d="M20 96 C58 68 122 58 166 60 L176 32 L192 62 C222 68 248 76 268 86 L298 48 L286 90 L298 126 L266 104 C236 116 196 120 152 118 C108 116 62 112 20 96 Z" fill="currentColor" opacity="0.22"/>',
    reef:
      '<path d="M30 96 C66 70 122 62 158 62 L170 30 L188 64 C216 70 242 78 264 88 L296 54 L282 94 L292 120 L262 102 C234 114 196 118 154 116 C112 114 70 110 30 96 Z" fill="currentColor" opacity="0.22"/>',
    tiger:
      '<path d="M24 94 C60 66 124 56 164 58 L178 26 L194 60 C224 66 248 76 270 86 L298 46 L286 92 L298 122 L266 102 C238 116 200 122 156 120 C110 118 64 112 24 94 Z" fill="currentColor" opacity="0.22"/>',
    whale:
      '<path d="M18 92 C58 58 134 50 184 56 L198 32 L214 62 C238 68 258 76 274 86 L302 52 L290 92 L302 126 L272 104 C244 122 198 132 146 130 C94 128 48 114 18 92 Z" fill="currentColor" opacity="0.22"/>',
    nurse:
      '<path d="M26 102 C68 78 128 70 176 74 L190 50 L206 76 C226 80 246 84 266 90 L296 64 L286 102 L266 110 C236 120 194 124 146 122 C98 120 56 114 26 102 Z" fill="currentColor" opacity="0.22"/>',
    thresher:
      '<path d="M22 98 C50 74 96 64 134 66 L146 38 L160 68 C184 74 202 82 214 90 C248 72 280 42 306 20 C286 58 262 84 224 102 L218 118 L206 104 C180 114 144 120 104 118 C68 116 42 110 22 98 Z" fill="currentColor" opacity="0.22"/>',
    goblin:
      '<path d="M12 96 L82 80 C114 68 148 64 176 66 L186 48 L200 68 C224 72 246 78 266 86 L302 58 L286 96 L264 102 C238 114 198 120 156 118 C118 116 90 112 76 104 L12 96 Z" fill="currentColor" opacity="0.24"/>'
  };
  return `<svg ${base} aria-hidden="true">${paths[id] || paths.great_white}</svg>`;
}

/**
 * Renders a shark's photography container with graceful fallback handling.
 * @param {object} shark     Entry from SHARKS or RARE_SHARK
 * @param {string} sizeCls   Modifier class(es) for aspect/frame style
 * @param {string} imgBase   Relative path to assets/images/
 * @param {object} opts      Optional { eager: boolean, showMeta: boolean }
 */
function renderPortrait(shark, sizeCls, imgBase, opts) {
  const classes = sizeCls || "";
  const base = imgBase || "../assets/images/";
  const options = opts || {};
  const loadingAttr = options.eager ? 'loading="eager" decoding="sync"' : 'loading="lazy" decoding="async"';
  const safeAlt = `${shark.name} (${shark.scientificName}) underwater photograph`;
  const accent = shark.color || "#2E7FA3";

  return `
    <div class="shark-media ${classes}" data-shark="${shark.id}" style="--media-accent:${accent}">
      <img
        class="shark-media__img"
        src="${base}${shark.image}"
        alt="${safeAlt}"
        ${loadingAttr}
        onerror="this.closest('.shark-media').classList.add('shark-media--fallback'); this.remove();"
      >
      <div class="shark-media__fallback" aria-hidden="true">
        ${fallbackSilhouette(shark.id)}
        <span class="shark-media__fallback-label">${shark.scientificName}</span>
      </div>
    </div>`;
}

if (typeof module !== "undefined") {
  module.exports = { renderPortrait, fallbackSilhouette };
}
