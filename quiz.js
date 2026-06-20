/* Quiz engine for the Immanuel Kant quiz.
   Questions are pre-sorted easy -> hard in questions.js, so difficulty
   naturally increases as the player progresses through the session. */

(function () {
  "use strict";

  const state = {
    index: 0,
    score: 0,
    answered: false,
  };

  const el = {
    start: document.getElementById("start-screen"),
    quiz: document.getElementById("quiz-screen"),
    results: document.getElementById("results-screen"),
    startBtn: document.getElementById("start-btn"),
    restartBtn: document.getElementById("restart-btn"),
    qNum: document.getElementById("q-num"),
    qTotal: document.getElementById("q-total"),
    difficulty: document.getElementById("difficulty"),
    progressFill: document.getElementById("progress-fill"),
    question: document.getElementById("question"),
    choices: document.getElementById("choices"),
    feedback: document.getElementById("feedback"),
    finalScore: document.getElementById("final-score"),
    finalVerdict: document.getElementById("final-verdict"),
    finalDetail: document.getElementById("final-detail"),
  };

  const KEYS = ["A", "B", "C", "D"];

  function show(screen) {
    [el.start, el.quiz, el.results].forEach((s) => s.classList.add("hidden"));
    screen.classList.remove("hidden");
  }

  function startQuiz() {
    state.index = 0;
    state.score = 0;
    el.qTotal.textContent = QUESTIONS.length;
    show(el.quiz);
    renderQuestion();
  }

  function renderQuestion() {
    state.answered = false;
    const q = QUESTIONS[state.index];

    el.qNum.textContent = state.index + 1;
    el.difficulty.textContent = q.difficulty;
    el.progressFill.style.width =
      (state.index / QUESTIONS.length) * 100 + "%";
    el.question.textContent = q.question;
    el.feedback.classList.add("hidden");
    el.feedback.innerHTML = "";
    el.choices.innerHTML = "";

    q.choices.forEach((text, i) => {
      const btn = document.createElement("button");
      btn.className = "choice";
      btn.innerHTML =
        '<span class="key">' + KEYS[i] + "</span><span>" + escapeHtml(text) + "</span>";
      btn.addEventListener("click", () => selectAnswer(i, btn));
      el.choices.appendChild(btn);
    });
  }

  function selectAnswer(chosen, btn) {
    if (state.answered) return;
    state.answered = true;

    const q = QUESTIONS[state.index];
    const buttons = Array.from(el.choices.children);
    const correct = chosen === q.answer;
    if (correct) state.score++;

    buttons.forEach((b, i) => {
      b.disabled = true;
      if (i === q.answer) b.classList.add("correct");
      if (i === chosen && !correct) b.classList.add("wrong");
    });

    showFeedback(correct, q.explanation);
  }

  function showFeedback(correct, explanation) {
    const isLast = state.index === QUESTIONS.length - 1;
    el.feedback.className = "feedback " + (correct ? "right" : "wrongv");
    el.feedback.innerHTML =
      '<div class="verdict">' +
      (correct ? "Correct" : "Not quite") +
      "</div><p>" +
      escapeHtml(explanation) +
      '</p><div class="next-row"><button class="btn-next" id="next-btn">' +
      (isLast ? "See results" : "Next question") +
      "</button></div>";
    el.feedback.classList.remove("hidden");
    document.getElementById("next-btn").addEventListener("click", nextQuestion);
  }

  function nextQuestion() {
    state.index++;
    if (state.index >= QUESTIONS.length) {
      showResults();
    } else {
      renderQuestion();
    }
  }

  function showResults() {
    el.progressFill.style.width = "100%";
    const total = QUESTIONS.length;
    const pct = Math.round((state.score / total) * 100);
    el.finalScore.textContent = state.score + " / " + total;

    let verdict, detail;
    if (pct === 100) {
      verdict = "A true critical philosopher!";
      detail = "Flawless. Kant himself would tip his tricorne hat.";
    } else if (pct >= 70) {
      verdict = "Well reasoned.";
      detail = "A strong grasp of Kant's life and works.";
    } else if (pct >= 40) {
      verdict = "A promising start.";
      detail = "Revisit the Critiques and try again to sharpen your understanding.";
    } else {
      verdict = "Out of your dogmatic slumber!";
      detail = "Plenty of room to explore. Give it another go.";
    }
    el.finalVerdict.textContent = verdict;
    el.finalDetail.textContent = "Scored " + pct + "%. " + detail;
    show(el.results);
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    }[c]));
  }

  el.startBtn.addEventListener("click", startQuiz);
  el.restartBtn.addEventListener("click", startQuiz);
})();
