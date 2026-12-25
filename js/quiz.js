// Shark Persona — Assessment Controller
// Manages question navigation, progress rail, keyboard shortcuts, validation,
// transition choreography, scoring handoff, and independent rare-shark roll.

(function () {
  let currentIndex = 0;
  let selections = new Array(QUESTIONS.length).fill(null);
  let lastDirection = "forward";
  let isSubmitting = false;

  const els = {};

  function cacheEls() {
    els.progressFill = document.getElementById("progressFill");
    els.progressLabel = document.getElementById("progressLabel");
    els.answeredCount = document.getElementById("answeredCount");
    els.questionNumber = document.getElementById("questionNumber");
    els.categoryLabel = document.getElementById("categoryLabel");
    els.questionPrompt = document.getElementById("questionPrompt");
    els.optionsList = document.getElementById("optionsList");
    els.prevBtn = document.getElementById("prevBtn");
    els.nextBtn = document.getElementById("nextBtn");
    els.submitBtn = document.getElementById("submitBtn");
    els.resetBtn = document.getElementById("resetQuizBtn");
    els.validationMsg = document.getElementById("validationMsg");
    els.quizCard = document.getElementById("quizCard");
    els.questionDots = document.getElementById("questionDots");
    els.processingVeil = document.getElementById("processingVeil");
  }

  function countAnswered() {
    return selections.filter(s => s !== null).length;
  }

  function renderDots() {
    if (!els.questionDots) return;
    els.questionDots.innerHTML = QUESTIONS.map((q, i) => {
      const answered = selections[i] !== null;
      const current = i === currentIndex;
      const classes = ["rail-step"];
      if (answered) classes.push("rail-step--answered");
      if (current) classes.push("rail-step--current");

      return `
        <button type="button" class="${classes.join(" ")}" data-index="${i}" aria-current="${current ? "step" : "false"}">
          <span class="rail-step__marker">${answered ? "&#10003;" : String(i + 1).padStart(2, "0")}</span>
          <span class="rail-step__label">${q.tag}</span>
        </button>`;
    }).join("");

    els.questionDots.querySelectorAll(".rail-step").forEach(btn => {
      btn.addEventListener("click", () => jumpTo(parseInt(btn.dataset.index, 10)));
    });
  }

  function jumpTo(index) {
    if (isSubmitting || index === currentIndex || index < 0 || index >= QUESTIONS.length) return;
    lastDirection = index > currentIndex ? "forward" : "backward";
    currentIndex = index;
    renderQuestion();
  }

  function updateProgress() {
    const answered = countAnswered();
    const pct = Math.round((answered / QUESTIONS.length) * 100);
    if (els.progressFill) els.progressFill.style.width = `${pct}%`;
    if (els.progressLabel) {
      els.progressLabel.innerHTML = `<span>Question ${currentIndex + 1} of ${QUESTIONS.length}</span><span>${pct}% answered</span>`;
    }
    if (els.answeredCount) {
      els.answeredCount.textContent = `${answered} / ${QUESTIONS.length}`;
    }
  }

  function renderQuestion() {
    const q = QUESTIONS[currentIndex];
    if (!q) return;

    els.validationMsg.textContent = "";
    els.validationMsg.classList.remove("validation-msg--visible");

    if (els.questionNumber) {
      els.questionNumber.textContent = String(currentIndex + 1).padStart(2, "0");
    }
    els.categoryLabel.textContent = q.tag;
    els.questionPrompt.textContent = q.prompt;

    els.optionsList.innerHTML = "";
    q.options.forEach((opt, i) => {
      const selected = selections[currentIndex] === i;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option" + (selected ? " option--selected" : "");
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", selected ? "true" : "false");
      btn.innerHTML = `
        <span class="option__radio" aria-hidden="true"></span>
        <span class="option__text">${opt.text}</span>
        <kbd class="option__key" aria-hidden="true">${i + 1}</kbd>`;
      btn.addEventListener("click", () => selectOption(i));
      els.optionsList.appendChild(btn);
    });

    els.prevBtn.disabled = currentIndex === 0;
    const isLast = currentIndex === QUESTIONS.length - 1;
    els.nextBtn.style.display = isLast ? "none" : "inline-flex";
    els.submitBtn.style.display = isLast ? "inline-flex" : "none";

    updateProgress();
    renderDots();
    playTransition();
  }

  function playTransition() {
    const inClass = lastDirection === "forward" ? "slide-in-next" : "slide-in-prev";
    els.quizCard.classList.remove("slide-in-next", "slide-in-prev", "fade-in");
    void els.quizCard.offsetWidth;
    els.quizCard.classList.add(inClass);
  }

  function selectOption(i) {
    if (isSubmitting) return;
    selections[currentIndex] = i;

    els.optionsList.querySelectorAll(".option").forEach((btn, idx) => {
      const isSelected = idx === i;
      btn.classList.toggle("option--selected", isSelected);
      btn.setAttribute("aria-checked", isSelected ? "true" : "false");
    });

    els.validationMsg.textContent = "";
    els.validationMsg.classList.remove("validation-msg--visible");
    updateProgress();
    renderDots();
  }

  function goNext() {
    if (isSubmitting) return;
    if (selections[currentIndex] === null) {
      flashValidation("Select an answer before continuing — each response informs your profile.");
      return;
    }
    if (currentIndex < QUESTIONS.length - 1) {
      lastDirection = "forward";
      currentIndex++;
      renderQuestion();
    }
  }

  function goPrev() {
    if (isSubmitting || currentIndex === 0) return;
    lastDirection = "backward";
    currentIndex--;
    renderQuestion();
  }

  function resetQuiz() {
    if (isSubmitting) return;
    if (countAnswered() === 0) return;
    selections = new Array(QUESTIONS.length).fill(null);
    currentIndex = 0;
    lastDirection = "backward";
    renderQuestion();
    if (typeof Toast !== "undefined") {
      Toast.show("Assessment reset", { variant: "default" });
    }
  }

  function flashValidation(msg) {
    els.validationMsg.textContent = msg;
    els.validationMsg.classList.add("validation-msg--visible");
    if (typeof els.quizCard.animate === "function") {
      els.quizCard.animate(
        [
          { transform: "translateX(0)" },
          { transform: "translateX(-5px)" },
          { transform: "translateX(5px)" },
          { transform: "translateX(0)" }
        ],
        { duration: 240, easing: "ease-in-out" }
      );
    }
  }

  function buildAnswers() {
    return QUESTIONS.map((q, i) => {
      const chosenIndex = selections[i];
      if (chosenIndex === null) return null;
      return {
        questionId: q.id,
        optionIndex: chosenIndex,
        scores: q.options[chosenIndex].scores
      };
    });
  }

  function seedFromAnswers(answers) {
    return answers.reduce((acc, a, i) => acc + ((a ? a.optionIndex + 1 : 0) * (i + 1)), 0);
  }

  function submitQuiz() {
    if (isSubmitting) return;
    if (selections[currentIndex] === null) {
      flashValidation("Select an answer before completing the assessment.");
      return;
    }
    const missingIdx = selections.findIndex(s => s === null);
    if (missingIdx !== -1) {
      lastDirection = missingIdx > currentIndex ? "forward" : "backward";
      currentIndex = missingIdx;
      renderQuestion();
      flashValidation(`Question ${missingIdx + 1} is still unanswered — finish it to view your match.`);
      return;
    }

    isSubmitting = true;
    els.submitBtn.disabled = true;
    els.submitBtn.textContent = "Analyzing profile…";

    if (els.processingVeil) {
      els.processingVeil.classList.add("processing-veil--active");
      els.processingVeil.setAttribute("aria-hidden", "false");
    }

    const answers = buildAnswers();
    const seed = seedFromAnswers(answers);
    const { sharkId, totals, affinities } = Scoring.matchShark(answers, seed);

    const devForce = window.__sharkPersonaDevForceRare;
    const isRare = Scoring.rollForRareShark(devForce);
    const finalSharkId = isRare ? RARE_SHARK.id : sharkId;

    const saved = Storage.saveResult({
      sharkId: finalSharkId,
      isRare,
      totals,
      affinities,
      timestamp: Date.now()
    });

    Storage.stashCurrentResult(saved || {
      sharkId: finalSharkId,
      isRare,
      totals,
      affinities,
      timestamp: Date.now()
    });

    setTimeout(() => {
      window.location.href = "results.html";
    }, 650);
  }

  function handleKeydown(e) {
    if (isSubmitting) return;
    const tag = (document.activeElement && document.activeElement.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

    if (["1", "2", "3", "4"].includes(e.key)) {
      const idx = parseInt(e.key, 10) - 1;
      if (QUESTIONS[currentIndex].options[idx]) selectOption(idx);
    } else if (e.key === "ArrowRight") {
      goNext();
    } else if (e.key === "Enter" && tag !== "BUTTON" && tag !== "A") {
      if (currentIndex === QUESTIONS.length - 1) submitQuiz();
      else goNext();
    } else if (e.key === "ArrowLeft") {
      goPrev();
    }
  }

  function init() {
    cacheEls();
    if (!els.quizCard) return;

    els.nextBtn.addEventListener("click", goNext);
    els.prevBtn.addEventListener("click", goPrev);
    els.submitBtn.addEventListener("click", submitQuiz);
    if (els.resetBtn) els.resetBtn.addEventListener("click", resetQuiz);
    document.addEventListener("keydown", handleKeydown);

    renderQuestion();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
