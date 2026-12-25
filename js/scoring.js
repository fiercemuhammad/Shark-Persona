// Shark Persona — Scoring Engine
// Pure deterministic calculation with normalized match percentages and a
// genuine 1-in-100 independent rare shark roll.

const Scoring = (function () {
  function getMaxPossibleByShark() {
    const maxMap = {};
    Object.keys(SHARKS).forEach(id => { maxMap[id] = 0; });
    if (typeof QUESTIONS === "undefined" || !Array.isArray(QUESTIONS)) {
      return maxMap;
    }
    QUESTIONS.forEach(q => {
      const perQuestionMax = {};
      q.options.forEach(opt => {
        Object.entries(opt.scores || {}).forEach(([id, pts]) => {
          if (maxMap.hasOwnProperty(id)) {
            perQuestionMax[id] = Math.max(perQuestionMax[id] || 0, pts);
          }
        });
      });
      Object.entries(perQuestionMax).forEach(([id, pts]) => {
        maxMap[id] += pts;
      });
    });
    return maxMap;
  }

  function tally(answers) {
    const totals = {};
    Object.keys(SHARKS).forEach(id => { totals[id] = 0; });

    answers.forEach(answer => {
      if (!answer || !answer.scores) return;
      Object.entries(answer.scores).forEach(([sharkId, points]) => {
        if (Object.prototype.hasOwnProperty.call(totals, sharkId)) {
          totals[sharkId] += points;
        }
      });
    });
    return totals;
  }

  function computeAffinities(totals) {
    const maxMap = getMaxPossibleByShark();
    const affinities = {};
    Object.entries(totals).forEach(([id, score]) => {
      const maxPts = maxMap[id] || 1;
      affinities[id] = Math.round((score / maxPts) * 100);
    });
    return affinities;
  }

  function highestScoring(totals) {
    let best = [];
    let bestScore = -Infinity;
    Object.entries(totals).forEach(([id, score]) => {
      if (score > bestScore) {
        bestScore = score;
        best = [id];
      } else if (score === bestScore) {
        best.push(id);
      }
    });
    return { candidates: best, score: bestScore };
  }

  function resolveTie(candidates, seed, affinities) {
    if (candidates.length === 1) return candidates[0];
    // Secondary tie-break by normalized affinity so balanced coverage wins fairly
    if (affinities) {
      let bestAff = -Infinity;
      let narrowed = [];
      candidates.forEach(id => {
        const aff = affinities[id] || 0;
        if (aff > bestAff) {
          bestAff = aff;
          narrowed = [id];
        } else if (aff === bestAff) {
          narrowed.push(id);
        }
      });
      if (narrowed.length === 1) return narrowed[0];
      candidates = narrowed;
    }
    const index = Math.abs(seed || 0) % candidates.length;
    return candidates[index];
  }

  function matchShark(answers, seed) {
    const totals = tally(answers);
    const affinities = computeAffinities(totals);
    const { candidates } = highestScoring(totals);
    const sharkId = resolveTie(candidates, seed, affinities);
    return { sharkId, totals, affinities };
  }

  // Genuine 1-in-100 independent roll using crypto randomness when available.
  function rollForRareShark(devForceRare) {
    if (devForceRare === true) return true;
    if (devForceRare === false) return false;

    let roll;
    if (typeof window !== "undefined" && window.crypto && window.crypto.getRandomValues) {
      const buffer = new Uint32Array(1);
      window.crypto.getRandomValues(buffer);
      roll = buffer[0] / 4294967296;
    } else {
      roll = Math.random();
    }
    return roll < 0.01;
  }

  return {
    getMaxPossibleByShark,
    tally,
    computeAffinities,
    highestScoring,
    resolveTie,
    matchShark,
    rollForRareShark
  };
})();

if (typeof module !== "undefined") {
  module.exports = { Scoring };
}
