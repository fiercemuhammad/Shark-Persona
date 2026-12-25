// Shark Persona — Development-Only Rare Shark Testing Hook
// Console-only utility with zero visible UI impact for normal visitors.
//
// Usage in browser DevTools console:
//   sharkPersonaDev.forceRare(true)   -> next submission always discovers Goblin Shark
//   sharkPersonaDev.forceRare(false)  -> next submission never triggers rare discovery
//   sharkPersonaDev.forceRare(null)   -> restore genuine 1-in-100 odds
//   sharkPersonaDev.status()          -> inspect current override state

window.__sharkPersonaDevForceRare = null;

window.sharkPersonaDev = {
  forceRare: function (value) {
    if (value !== true && value !== false && value !== null) {
      console.warn("[Shark Persona Dev] Expected true, false, or null.");
      return;
    }
    window.__sharkPersonaDevForceRare = value;
    if (value === null) {
      console.log("[Shark Persona Dev] Override cleared — genuine 1-in-100 odds active.");
    } else {
      console.log("[Shark Persona Dev] Rare discovery override set to:", value);
    }
  },
  status: function () {
    console.log("[Shark Persona Dev] Override:", window.__sharkPersonaDevForceRare);
    return window.__sharkPersonaDevForceRare;
  }
};
