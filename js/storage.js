// Shark Persona — Local Storage & Session Result Manager
// Handles persistent discovery history safely even in restricted browser modes.

const Storage = (function () {
  const HISTORY_KEY = "sharkPersona.history";
  const CURRENT_KEY = "sharkPersona.currentResult";
  const MAX_ENTRIES = 100;

  function makeId() {
    return "sp_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 8);
  }

  function safeParse(raw, fallback) {
    try {
      const parsed = JSON.parse(raw);
      return parsed !== null && parsed !== undefined ? parsed : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function normalizeEntry(entry) {
    if (!entry || typeof entry !== "object" || !entry.sharkId) return null;
    return {
      entryId: entry.entryId || makeId(),
      sharkId: entry.sharkId,
      isRare: Boolean(entry.isRare),
      timestamp: typeof entry.timestamp === "number" ? entry.timestamp : Date.now(),
      totals: entry.totals && typeof entry.totals === "object" ? entry.totals : {},
      affinities: entry.affinities && typeof entry.affinities === "object" ? entry.affinities : {}
    };
  }

  function getHistory() {
    try {
      const raw = window.localStorage.getItem(HISTORY_KEY);
      if (!raw) return [];
      const parsed = safeParse(raw, []);
      if (!Array.isArray(parsed)) return [];
      return parsed.map(normalizeEntry).filter(Boolean);
    } catch (e) {
      return [];
    }
  }

  function saveHistory(list) {
    try {
      window.localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, MAX_ENTRIES)));
      return true;
    } catch (e) {
      return false;
    }
  }

  function saveResult(entry) {
    const normalized = normalizeEntry(entry);
    if (!normalized) return null;
    const history = getHistory();
    history.unshift(normalized);
    saveHistory(history);
    return normalized;
  }

  function deleteEntry(entryId) {
    const history = getHistory();
    const filtered = history.filter(item => item.entryId !== entryId);
    if (filtered.length === history.length) return false;
    return saveHistory(filtered);
  }

  function getEntryById(entryId) {
    return getHistory().find(item => item.entryId === entryId) || null;
  }

  function clearHistory() {
    try {
      window.localStorage.removeItem(HISTORY_KEY);
      window.sessionStorage.removeItem(CURRENT_KEY);
      return true;
    } catch (e) {
      return false;
    }
  }

  function getLastResult() {
    const history = getHistory();
    return history.length ? history[0] : null;
  }

  function hasDiscoveredRare() {
    return getHistory().some(item => item.isRare || item.sharkId === "goblin");
  }

  function getUniqueStandardSpecies() {
    const seen = new Set();
    getHistory().forEach(item => {
      if (!item.isRare && typeof SHARKS !== "undefined" && SHARKS[item.sharkId]) {
        seen.add(item.sharkId);
      }
    });
    return Array.from(seen);
  }

  function stashCurrentResult(data) {
    try {
      const normalized = normalizeEntry(data);
      if (!normalized) return false;
      window.sessionStorage.setItem(CURRENT_KEY, JSON.stringify(normalized));
      return true;
    } catch (e) {
      return false;
    }
  }

  function readCurrentResult() {
    try {
      const raw = window.sessionStorage.getItem(CURRENT_KEY);
      if (!raw) return null;
      return normalizeEntry(safeParse(raw, null));
    } catch (e) {
      return null;
    }
  }

  return {
    getHistory,
    saveResult,
    deleteEntry,
    getEntryById,
    clearHistory,
    getLastResult,
    hasDiscoveredRare,
    getUniqueStandardSpecies,
    stashCurrentResult,
    readCurrentResult
  };
})();

if (typeof module !== "undefined") {
  module.exports = { Storage };
}
