"use strict";

/* ==========================================================
   KodeQuest – Core Quiz Logic (Step 1: Questions, XP, Levels)
   ========================================================== */

/* ---------- 1. Constants ---------- */
const ROUND_LENGTH = 10;       // questions per round
const STORAGE_KEY = "kodequest-state-v1"; 
const XP_PER_CORRECT = 10;     // base XP for a correct answer
const XP_PER_LEVEL = 100;      // XP needed for each level
const LEVEL_TITLES = ["Beginner", "Apprentice", "Coder", "Developer", "Expert", "Master", "Legend"];

const TOPICS = {
  all: "All topics",
  html: "HTML",
  css: "CSS",
  js: "JavaScript"
};

/* ---------- 2. Application State & localStorage ---------- */
function defaultState() {
  return {
    xp: 0,
    streak: 0,
    bestStreak: 0,
    totalAnswered: 0,
    totalCorrect: 0,
    rounds: 0,
    perfectRounds: 0,
    mastered: [],
    badges: [],
    dailyStreak: 1,
    freezes: 0,
    lastActiveDate: null,
    frozenDate: null
  };
}

function loadState() {
  const base = defaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return base;
    const saved = JSON.parse(raw);
    for (const key of Object.keys(base)) {
      if (typeof saved[key] === typeof base[key] && (!Array.isArray(base[key]) || Array.isArray(saved[key]))) {
        base[key] = saved[key];
      }
    }
    return base;
  } catch (err) {
    return base;
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    // Ignore storage quota or private mode errors
  }
}

let state = loadState();
let round = null;
let dailyBannerSeen = false;

/* ---------- 3. Helper Functions ---------- */
const $ = id => document.getElementById(id);

function getLevel(xp) {
  return Math.floor(xp / XP_PER_LEVEL) + 1;
}

function levelTitle(level) {
  return LEVEL_TITLES[Math.min(level, LEVEL_TITLES.length) - 1];
}

function shuffle(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function looksLikeCode(text) {
  return !/\s/.test(text)
    || /^[<.#:@\[{"'`$]/.test(text)
    || /^[a-z-]+:\s/.test(text)
    || /[;{}]|=>|\w\(/.test(text);
}

function showView(name) {
  for (const view of ["start", "quiz", "result"]) {
    $("view-" + view).hidden = view !== name;
  }
  const showBanner = name === "start" && !dailyBannerSeen;
  $("daily-panel").hidden = !showBanner;
  $("stat-days").hidden = showBanner;
  $("stat-freezes").hidden = showBanner;
  window.scrollTo({ top: 0 });
}

function toast(message, type = "") {
  const el = document.createElement("div");
  el.className = "toast" + (type ? " " + type : "");
  el.textContent = message;
  $("toasts").appendChild(el);
  setTimeout(() => el.remove(), 3500);
}

function bump(el) {
  el.classList.remove("bump");
  void el.offsetWidth;
  el.classList.add("bump");
}

/* ---------- 4. Rendering ---------- */
function renderHeader() {
  const level = getLevel(state.xp);
  const into = state.xp % XP_PER_LEVEL;

  $("level-num").textContent = level;
  $("xp-total").textContent = state.xp;
  $("streak-now").textContent = state.streak + (state.streak > 0 ? " 🔥" : "");
  $("level-title").textContent = levelTitle(level);
  $("xp-next").textContent = `${XP_PER_LEVEL - into} XP to level ${level + 1}`;
  $("xp-fill").style.width = into + "%";
  $("xp-bar").setAttribute("aria-valuenow", into);
}

function renderTopics() {
  const wrap = $("topics");
  wrap.replaceChildren();

  for (const key of Object.keys(TOPICS)) {
    const pool = key === "all" ? QUESTIONS : QUESTIONS.filter(q => q.topic === key);
    const done = pool.filter(q => state.mastered.includes(q.id)).length;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "topic-btn";
    btn.dataset.topic = key;

    const name = document.createElement("span");
    name.className = "topic-name";
    name.textContent = TOPICS[key];

    const meta = document.createElement("span");
    meta.className = "topic-meta";
    meta.textContent = `${done} of ${pool.length} mastered`;

    const mini = document.createElement("span");
    mini.className = "mini-bar";
    const fill = document.createElement("span");
    fill.style.width = (done / pool.length) * 100 + "%";
    mini.appendChild(fill);

    btn.append(name, meta, mini);
    wrap.appendChild(btn);
  }
}

function renderSummary() {
  const acc = state.totalAnswered
    ? Math.round((state.totalCorrect / state.totalAnswered) * 100)
    : 0;
  $("summary-line").textContent =
    `Rounds: ${state.rounds} · Correct: ${state.totalCorrect}/${state.totalAnswered} (${acc}%) · Best streak: ${state.bestStreak}`;
}

function renderStart() {
  renderHeader();
  renderTopics();
  renderSummary();
  showView("start");
}

function renderQuestion() {
  const q = round.questions[round.index];
  round.answered = false;

  $("q-topic").textContent = TOPICS[q.topic];
  $("q-counter").textContent = `Question ${round.index + 1} of ${round.questions.length}`;
  $("round-fill").style.width = (round.index / round.questions.length) * 100 + "%";
  $("question-text").textContent = q.text;

  const codeBox = $("question-code");
  codeBox.hidden = !q.code;
  if (q.code) codeBox.firstElementChild.textContent = q.code;

  const options = shuffle(q.options.map((text, i) => ({ text, isCorrect: i === q.correct })));
  round.currentOptions = options;

  $("options").replaceChildren(...options.map((opt, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option";
    btn.dataset.index = i;

    const key = document.createElement("span");
    key.className = "option-key";
    key.textContent = i + 1;

    const label = document.createElement("span");
    label.className = "option-text" + (looksLikeCode(opt.text) ? " mono" : "");
    label.textContent = opt.text;

    btn.append(key, label);
    return btn;
  }));

  $("feedback").hidden = true;
  $("feedback").classList.remove("is-wrong");
}

/* ---------- 5. Game Flow ---------- */
function startRound(topic) {
  dailyBannerSeen = true;
  const pool = topic === "all" ? QUESTIONS : QUESTIONS.filter(q => q.topic === topic);
  round = {
    topic,
    questions: shuffle(pool).slice(0, ROUND_LENGTH),
    index: 0,
    correct: 0,
    xp: 0,
    answered: false,
    currentOptions: []
  };
  showView("quiz");
  renderQuestion();
}

function answer(choice) {
  if (!round || round.answered) return;
  round.answered = true;

  const q = round.questions[round.index];
  const isCorrect = round.currentOptions[choice].isCorrect;
  const levelBefore = getLevel(state.xp);

  document.querySelectorAll(".option").forEach((btn, i) => {
    btn.disabled = true;
    if (round.currentOptions[i].isCorrect) btn.classList.add("correct");
    else if (i === choice) btn.classList.add("wrong");
  });

  state.totalAnswered++;
  let gained = 0;

  if (isCorrect) {
    state.totalCorrect++;
    state.streak++;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    if (!state.mastered.includes(q.id)) state.mastered.push(q.id);

    gained = XP_PER_CORRECT;
    state.xp += gained;
    round.correct++;
    round.xp += gained;
  } else {
    state.streak = 0;
  }

  const feedback = $("feedback");
  feedback.classList.toggle("is-wrong", !isCorrect);
  $("feedback-title").textContent = isCorrect ? `Correct! +${gained} XP` : "Not quite …";
  $("feedback-text").textContent = q.explanation;
  $("next-btn").textContent = round.index === round.questions.length - 1 ? "See results" : "Next";
  feedback.hidden = false;
  $("next-btn").focus();

  const levelAfter = getLevel(state.xp);
  if (levelAfter > levelBefore) {
    toast(`🎉 Level up: ${levelAfter} – ${levelTitle(levelAfter)}!`, "gold");
  }
  saveState();
  renderHeader();
  bump($("xp-total"));
  bump($("streak-now"));
}
  

function nextQuestion() {
  if (!round || !round.answered) return;
  round.index++;
  if (round.index >= round.questions.length) finishRound();
  else renderQuestion();
}

function finishRound() {
  state.rounds++;
  if (round.correct === round.questions.length) state.perfectRounds++;
  saveState();
  renderHeader();

  const total = round.questions.length;
  const pct = round.correct / total;
  $("result-score").textContent = round.correct;
  $("result-total").textContent = total;
  $("result-xp").textContent = round.xp;
  $("result-message").textContent =
    pct === 1 ? "Perfect! Not a single mistake." :
    pct >= 0.7 ? "Great job! You know your stuff." :
    pct >= 0.4 ? "Getting there. Read the explanations and try again." :
                 "Practice makes perfect. Try another round!";

  showView("result");
}

function quitRound() {
  round = null;
  renderStart();
}

function resetProgress() {
  if (!confirm("Delete all progress (XP, level, streaks, freezes and badges)?")) return;
  state = defaultState();
  dailyBannerSeen = false;
  saveState();
  renderStart();
}

/* ---------- 6. Initialization ---------- */
function init() {
  $("topics").addEventListener("click", e => {
    const btn = e.target.closest(".topic-btn");
    if (btn) startRound(btn.dataset.topic);
  });

  $("options").addEventListener("click", e => {
    const btn = e.target.closest(".option");
    if (btn) answer(Number(btn.dataset.index));
  });

  $("next-btn").addEventListener("click", nextQuestion);
  $("quit-btn").addEventListener("click", quitRound);
  $("again-btn").addEventListener("click", () => startRound(round ? round.topic : "all"));
  $("home-btn").addEventListener("click", quitRound);
  $("reset-btn").addEventListener("click", resetProgress);

  document.addEventListener("keydown", e => {
    if (!round || $("view-quiz").hidden || round.answered) return;
    const n = Number(e.key);
    if (n >= 1 && n <= round.currentOptions.length) answer(n - 1);
  });

  renderStart();
}

document.addEventListener("DOMContentLoaded", init);