"use strict";

/* ==========================================================
   KodeQuest – Complete Game Logic
   Includes: Core Quiz, localStorage, Daily Streak & Freezes,
   Question Timer, Streak Bonus XP, and Badges.
   ========================================================== */

/* ---------- 1. Constants ---------- */
const STORAGE_KEY = "kodequest-state-v1";
const THEME_KEY = "kodequest-theme";
const ROUND_LENGTH = 10;       // questions per round
const XP_PER_CORRECT = 10;     // base XP for a correct answer
const XP_PER_LEVEL = 100;      // XP needed for each level
const QUESTION_TIME = 20;      // seconds per question
const MASTER_TARGET = 25;      // correct questions needed for a topic badge
const LEVEL_TITLES = ["Beginner", "Apprentice", "Coder", "Developer", "Expert", "Master", "Legend"];

const TOPICS = {
  all: "All topics",
  html: "HTML",
  css: "CSS",
  js: "JavaScript"
};

function streakBonus(streak) {
  if (streak >= 5) return 10;
  if (streak >= 3) return 5;
  return 0;
}

/* ---------- 2. Badges ---------- */
function topicMasteredCount(s, topic) {
  return QUESTIONS.filter(q => q.topic === topic && s.mastered.includes(q.id)).length;
}

const BADGES = [
  { id: "first",    icon: "🌱", name: "First step",    desc: "Answer correctly for the first time", check: s => s.totalCorrect >= 1 },
  { id: "streak3",  icon: "⚡", name: "On a roll",     desc: "3 correct in a row",                  check: s => s.bestStreak >= 3 },
  { id: "streak5",  icon: "🔥", name: "Red hot",       desc: "5 correct in a row",                  check: s => s.bestStreak >= 5 },
  { id: "days5",    icon: "❄️", name: "Dedicated",     desc: "Reach a 5-day streak & earn a Freeze", check: s => s.dailyStreak >= 5 },
  { id: "perfect",  icon: "💯", name: "Perfect round", desc: "Get every answer right in a round",   check: s => s.perfectRounds >= 1 },
  { id: "rounds5",  icon: "🎯", name: "Persistent",    desc: "Finish 5 rounds",                     check: s => s.rounds >= 5 },
  { id: "level3",   icon: "⭐", name: "Level 3",       desc: "Reach level 3",                       check: s => getLevel(s.xp) >= 3 },
  { id: "html",     icon: "📄", name: "HTML pro",      desc: `Master ${MASTER_TARGET} HTML questions`, check: s => topicMasteredCount(s, "html") >= MASTER_TARGET },
  { id: "css",      icon: "🎨", name: "CSS pro",       desc: `Master ${MASTER_TARGET} CSS questions`,  check: s => topicMasteredCount(s, "css") >= MASTER_TARGET },
  { id: "js",       icon: "⚙️", name: "JS pro",        desc: `Master ${MASTER_TARGET} JS questions`,   check: s => topicMasteredCount(s, "js") >= MASTER_TARGET }
];

/* ---------- 3. Application State & localStorage ---------- */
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
    mistakes: [],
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
let timerId = null;
let dailyBannerSeen = false;

/* ---------- 4. Helper Functions ---------- */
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
  document.querySelector(".topbar").hidden = name === "quiz";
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

function applyTheme(dark) {
  document.documentElement.classList.toggle("dark", dark);
  const btn = $("theme-btn");
  if (btn) {
    btn.textContent = dark ? "☀️" : "🌙";
    btn.title = dark ? "Switch to light theme" : "Switch to dark theme";
  }
}

function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(saved ? saved === "dark" : prefersDark);
}

function toggleTheme() {
  const isDark = !document.documentElement.classList.contains("dark");
  applyTheme(isDark);
  try {
    localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
  } catch (err) {
    // Ignore storage errors
  }
}

function checkBadges() {
  const unlocked = [];
  for (const badge of BADGES) {
    if (!state.badges.includes(badge.id) && badge.check(state)) {
      state.badges.push(badge.id);
      unlocked.push(badge);
      toast(`${badge.icon} New badge: ${badge.name}`, "gold");
    }
  }
  return unlocked;
}

/* ---------- 5. Daily Streak & Freeze Logic ---------- */
function getDateKey(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function checkDailyStreak() {
  const today = getDateKey(0);
  const yesterday = getDateKey(-1);

  if (!state.lastActiveDate) {
    state.lastActiveDate = today;
    state.dailyStreak = 1;
    saveState();
    return;
  }

  if (state.lastActiveDate === today) {
    return;
  }

  if (state.lastActiveDate === yesterday || state.frozenDate === yesterday) {
    state.dailyStreak++;
    state.lastActiveDate = today;

    if (state.dailyStreak % 5 === 0) {
      state.freezes++;
      toast(`❄️ ${state.dailyStreak}-day streak! You earned +1 Streak Freeze!`, "ice");
    }
  } else {
    state.dailyStreak = 1;
    state.lastActiveDate = today;
    toast("Your daily streak reset to 1 day. Log in daily to build it back!", "");
  }

  checkBadges();
  saveState();
}

function activateFreezeForToday() {
  const today = getDateKey(0);
  if (state.freezes <= 0 || state.frozenDate === today) return;

  state.freezes--;
  state.frozenDate = today;
  saveState();
  renderHeader();
  renderDailyPanel();
  toast("❄️ Streak Freeze activated for today! Your streak is safe.", "ice");
}

/* ---------- 6. Rendering ---------- */
function renderHeader() {
  const level = getLevel(state.xp);
  const into = state.xp % XP_PER_LEVEL;

  $("daily-streak").textContent = state.dailyStreak;
  $("freezes-count").textContent = state.freezes;
  $("level-num").textContent = level;
  $("xp-total").textContent = state.xp;
  $("streak-now").textContent = state.streak + (state.streak > 0 ? " 🔥" : "");
  $("level-title").textContent = levelTitle(level);
  $("xp-next").textContent = `${XP_PER_LEVEL - into} XP to level ${level + 1}`;
  $("xp-fill").style.width = into + "%";
  $("xp-bar").setAttribute("aria-valuenow", into);
}

function renderDailyPanel() {
  const today = getDateKey(0);
  const isFrozenToday = state.frozenDate === today;
  const daysLeftForFreeze = 5 - (state.dailyStreak % 5);

  $("daily-status-title").textContent =
    `🔥 Daily streak: ${state.dailyStreak} ${state.dailyStreak === 1 ? "day" : "days"}` +
    (isFrozenToday ? " (❄️ Protected today)" : "");

  $("daily-status-desc").textContent =
    `${daysLeftForFreeze} more ${daysLeftForFreeze === 1 ? "day" : "days"} until next Freeze. ` +
    `Available freezes: ${state.freezes}.`;

  const btn = $("use-freeze-btn");
  if (isFrozenToday) {
    btn.textContent = "❄️ Freeze Active Today";
    btn.disabled = true;
  } else if (state.freezes > 0) {
    btn.textContent = `❄️ Use Freeze (${state.freezes} left)`;
    btn.disabled = false;
  } else {
    btn.textContent = "❄️ No Freezes Available";
    btn.disabled = true;
  }
}

function badgeItem(badge, earned) {
  const li = document.createElement("li");
  li.className = "badge " + (earned ? "earned" : "locked");

  const icon = document.createElement("span");
  icon.className = "badge-icon";
  icon.textContent = badge.icon;
  icon.setAttribute("aria-hidden", "true");

  const text = document.createElement("span");
  const name = document.createElement("span");
  name.className = "badge-name";
  name.textContent = badge.name;
  const desc = document.createElement("span");
  desc.className = "badge-desc";
  desc.textContent = (earned ? "" : "Locked: ") + badge.desc;
  text.append(name, desc);

  li.append(icon, text);
  return li;
}

function renderBadges() {
  const list = $("badges-list");
  list.replaceChildren(...BADGES.map(b => badgeItem(b, state.badges.includes(b.id))));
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
    const mistakesBtn = document.createElement("button");
    mistakesBtn.type = "button";
    mistakesBtn.className = "topic-btn topic-mistakes";
    mistakesBtn.dataset.topic = "mistakes";
    mistakesBtn.disabled = state.mistakes.length === 0;

    const mName = document.createElement("span");
    mName.className = "topic-name";
    mName.textContent = "Review Mistakes";

    const mMeta = document.createElement("span");
    mMeta.className = "topic-meta";
    mMeta.textContent = state.mistakes.length > 0
      ? `${state.mistakes.length} ${state.mistakes.length === 1 ? "question" : "questions"} to review`
      : "No mistakes yet";

    mistakesBtn.append(mName, mMeta);
    wrap.appendChild(mistakesBtn);
  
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
  renderDailyPanel();
  renderTopics();
  renderBadges();
  renderSummary();
  showView("start");
}

/* ---------- 7. Question Timer ---------- */
function stopTimer() {
  clearInterval(timerId);
  timerId = null;
}

function startTimer() {
  stopTimer();
  let left = QUESTION_TIME;
  const label = $("q-timer");
  label.textContent = left + " s";
  label.classList.remove("low");

  timerId = setInterval(() => {
    left--;
    label.textContent = left + " s";
    label.classList.toggle("low", left <= 5);
    if (left <= 0) answer(-1);
  }, 1000);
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
  startTimer();
}

/* ---------- 8. Game Flow ---------- */
function startRound(topic) {
  dailyBannerSeen = true;
  const pool =
    topic === "all" ? QUESTIONS :
    topic === "mistakes" ? QUESTIONS.filter(q => state.mistakes.includes(q.id)) :
    QUESTIONS.filter(q => q.topic === topic);

  if (pool.length === 0) return;

  round = {
    topic,
    questions: shuffle(pool).slice(0, ROUND_LENGTH),
    index: 0,
    correct: 0,
    xp: 0,
    answered: false,
    currentOptions: [],
    newBadges: []
  };
  showView("quiz");
  renderQuestion();
}

function answer(choice) {
  if (!round || round.answered) return;
  round.answered = true;
  stopTimer();

  const q = round.questions[round.index];
  const timedOut = choice === -1;
  const isCorrect = !timedOut && round.currentOptions[choice].isCorrect;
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
    state.mistakes = state.mistakes.filter(id => id !== q.id);

    gained = XP_PER_CORRECT + streakBonus(state.streak);
    state.xp += gained;
    round.correct++;
    round.xp += gained;
  } else {
    state.streak = 0;
    if (!state.mistakes.includes(q.id)) state.mistakes.push(q.id);
  }

  const bonus = gained - XP_PER_CORRECT;
  const feedback = $("feedback");
  feedback.classList.toggle("is-wrong", !isCorrect);
  $("feedback-title").textContent = isCorrect
    ? `Correct! +${gained} XP` + (bonus > 0 ? ` (incl. ${bonus} streak bonus)` : "")
    : (timedOut ? "Time's up!" : "Not quite …");
  $("feedback-text").textContent = q.explanation;
  $("next-btn").textContent = round.index === round.questions.length - 1 ? "See results" : "Next";
  feedback.hidden = false;
  $("next-btn").focus();

  const levelAfter = getLevel(state.xp);
  if (levelAfter > levelBefore) {
    toast(`🎉 Level up: ${levelAfter} – ${levelTitle(levelAfter)}!`, "gold");
  }
  round.newBadges.push(...checkBadges());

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
  round.newBadges.push(...checkBadges());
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

  const wrap = $("result-badges-wrap");
  wrap.hidden = round.newBadges.length === 0;
  $("result-badges").replaceChildren(...round.newBadges.map(b => badgeItem(b, true)));

  showView("result");
}

function quitRound() {
  stopTimer();
  round = null;
  renderStart();
}

function resetProgress() {
  if (!confirm("Delete all progress (XP, level, streaks, freezes and badges)?")) return;
  state = defaultState();
  state.lastActiveDate = getDateKey(0);
  dailyBannerSeen = false;
  saveState();
  renderStart();
}

/* ---------- 9. Initialization ---------- */
function init() {
  initTheme();
  $("theme-btn").addEventListener("click", toggleTheme);
  checkDailyStreak();

  $("use-freeze-btn").addEventListener("click", activateFreezeForToday);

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