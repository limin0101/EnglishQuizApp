let isQuizActive = false;
let isAnswering = false;
let isAudioPlayingPhase = false;
let isUserReplayPhase = false;

window.addEventListener("beforeunload", (e) => {
  if (isQuizActive) {
    e.preventDefault();
    e.returnValue = "⚠️ 測驗正在進行中，重整或關閉將會遺失所有當前作答進度！確定要離開嗎？";
    return e.returnValue;
  }
});

function confirmLeaveCurrentQuiz() {
  if (!isQuizActive) return true;
  return confirm("⚠️ 目前測驗正在進行中，離開將會遺失當前作答進度，確定要中途退出嗎？");
}

function selectMainModuleSafe(mod) {
  if (isQuizActive && !confirmLeaveCurrentQuiz()) return;
  isQuizActive = false;
  isAnswering = false;
  isPaused = false;
  isAudioPlayingPhase = false;
  document.getElementById("pause-overlay").style.display = "none";
  stopAllAudio();
  cancelAutoNextTimer();
  stopQuestionTimer();
  selectMainModule(mod);
}

function switchVocabStageSafe(stage) {
  if (!confirmLeaveCurrentQuiz()) return;
  isQuizActive = false;
  isAnswering = false;
  isPaused = false;
  isAudioPlayingPhase = false;
  document.getElementById("pause-overlay").style.display = "none";
  switchVocabStage(stage);
}

function switchListeningStageSafe(stage) {
  if (!confirmLeaveCurrentQuiz()) return;
  isQuizActive = false;
  isAnswering = false;
  isPaused = false;
  isAudioPlayingPhase = false;
  document.getElementById("pause-overlay").style.display = "none";
  switchListeningStage(stage);
}

function switchReadingStageSafe(stage) {
  if (!confirmLeaveCurrentQuiz()) return;
  isQuizActive = false;
  isAnswering = false;
  isPaused = false;
  isAudioPlayingPhase = false;
  document.getElementById("pause-overlay").style.display = "none";
  switchReadingStage(stage);
}

function isBlindListeningQuestion(q) {
  const qMod = getEffectiveModule(q);
  if (qMod !== "listening") return false;
  const part = q.part || "";
  return part.includes("Part 1") || part.includes("Part 2");
}

function getMaskedBlindPrompt(q) {
  if (!isBlindListeningQuestion(q)) return q.prompt;
  const m = q.prompt.match(/^(Question\s*\d+)/i);
  const prefix = m ? m[1] : "🎧 聽力題";
  if (q.svgData) return `${prefix}：請觀察下方圖片，並從選項中選出最符合的描述`;
  return `${prefix}：請仔細聆聽問題，並從下方選出最適當的回應`;
}

function getEffectiveModule(q) {
  if (q && q.module) return q.module;
  if (currentModule !== "analysis") return currentModule;
  if (q && q.kkList && q.kkList.length > 0) return "vocab";
  if (q && q.audioText) return "listening";
  if (q && (q.passage || (q.part && q.part.includes("Reading")))) return "reading";
  return "grammar";
}

let audioCtx = null;
function getAudioContext() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function playSfxCorrect(combo = 0) {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const pitchMult = 1 + Math.min(combo * 0.05, 0.4);
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(880 * pitchMult, now);
    gain1.gain.setValueAtTime(0.35, now);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start(now);
    osc1.stop(now + 0.25);

    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(1318.5 * pitchMult, now + 0.09);
    gain2.gain.setValueAtTime(0.38, now + 0.09);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start(now + 0.09);
    osc2.stop(now + 0.38);
  } catch (e) {}
}

function playSfxWrong() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.setValueAtTime(200, now + 0.12);
    gain.gain.setValueAtTime(0.35, now);
    gain.gain.setValueAtTime(0.35, now + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.32);
  } catch (e) {}
}

function playSfxVictory() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const startTime = now + idx * 0.12;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);
      gain.gain.setValueAtTime(0.3, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(startTime);
      osc.stop(startTime + 0.4);
    });
  } catch (e) {}
}

const STREAK_KEY = "gram_b_streak_data";
const BADGES_KEY = "gram_b_badges_data";

function updateStreakOnQuizComplete() {
  const today = new Date().toLocaleDateString('sv-SE');
  let data = { lastDate: "", streak: 0 };
  try { data = JSON.parse(localStorage.getItem(STREAK_KEY)) || data; } catch (e) {}
  if (data.lastDate !== today) {
    if (!data.lastDate) {
      data.streak = 1;
    } else {
      const last = new Date(data.lastDate);
      const current = new Date(today);
      const diffDays = Math.round((current - last) / (1000 * 60 * 60 * 24));
      data.streak = (diffDays === 1) ? data.streak + 1 : 1;
    }
    data.lastDate = today;
    localStorage.setItem(STREAK_KEY, JSON.stringify(data));
  }
  renderGamifyStatus();
}

function unlockBadge(badgeId) {
  let badges = [];
  try { badges = JSON.parse(localStorage.getItem(BADGES_KEY)) || []; } catch (e) {}
  if (badges.includes(badgeId)) return;
  badges.push(badgeId);
  localStorage.setItem(BADGES_KEY, JSON.stringify(badges));
  renderGamifyStatus();
}

function renderGamifyStatus() {
  let streakData = { streak: 1 };
  let badges = [];
  try {
    streakData = JSON.parse(localStorage.getItem(STREAK_KEY)) || streakData;
    badges = JSON.parse(localStorage.getItem(BADGES_KEY)) || [];
  } catch (e) {}
  document.getElementById("streak-days").textContent = streakData.streak || 1;
  if (badges.includes("first")) document.getElementById("badge-first").classList.add("unlocked");
  if (badges.includes("streak") || (streakData.streak >= 3)) {
    document.getElementById("badge-streak").classList.add("unlocked");
    unlockBadge("streak");
  }
  if (badges.includes("perfect")) document.getElementById("badge-perfect").classList.add("unlocked");
  if (badges.includes("clean")) document.getElementById("badge-clean").classList.add("unlocked");
}

const SCORE_HISTORY_KEY = "gram_b_score_history";

function recordScoreHistory(score) {
  let history = [];
  try { history = JSON.parse(localStorage.getItem(SCORE_HISTORY_KEY)) || []; } catch (e) {}
  history.push(score);
  if (history.length > 5) history.shift();
  localStorage.setItem(SCORE_HISTORY_KEY, JSON.stringify(history));
  renderScoreChart();
}

function renderScoreChart() {
  let history = [];
  try { history = JSON.parse(localStorage.getItem(SCORE_HISTORY_KEY)) || []; } catch (e) {}
  const container = document.getElementById("chart-svg-box");
  if (!container) return;
  if (history.length < 2) {
    container.innerHTML = `<div style="font-size: 13px; color: #94a3b8; padding-top: 35px; text-align: center;">再完成 ${2 - history.length} 次測驗即可繪製進步曲線圖 🚀</div>`;
    return;
  }
  const w = 480, h = 110, padding = 28;
  const stepX = (w - padding * 2) / (history.length - 1);
  const points = history.map((val, idx) => ({
    x: padding + idx * stepX,
    y: h - padding - (val / 100) * (h - padding * 2),
    val
  }));
  const pathData = points.map((p, idx) => (idx === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`)).join(" ");
  let svgHtml = `<svg viewBox="0 0 ${w} ${h}" style="width: 100%; height: 100%;">
    <line x1="${padding}" y1="${h - padding}" x2="${w - padding}" y2="${h - padding}" stroke="#e2e8f0" stroke-width="1.5" />
    <line x1="${padding}" y1="${padding}" x2="${w - padding}" y2="${padding}" stroke="#f1f5f9" stroke-dasharray="3,3" stroke-width="1" />
    <path d="${pathData}" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round" />`;
  points.forEach((p, idx) => {
    svgHtml += `<circle cx="${p.x}" cy="${p.y}" r="5" fill="#2563eb" stroke="#ffffff" stroke-width="2" />
      <text x="${p.x}" y="${p.y - 8}" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b">${p.val}分</text>
      <text x="${p.x}" y="${h - 8}" text-anchor="middle" font-size="11" fill="#64748b">第${idx + 1}次</text>`;
  });
  svgHtml += `</svg>`;
  container.innerHTML = svgHtml;
}

const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLScPPuAAn9a-WxVNiYT2AvZIr2nNXgLKc7lQQJH8d582Bnsmww/formResponse";
const ENTRY_NAME      = "entry.1497266437";
const ENTRY_MODULE    = "entry.1362970063";
const ENTRY_PROMPT    = "entry.762033637";
const ENTRY_WRONG     = "entry.588673430";
const ENTRY_CORRECT   = "entry.1140385408";
const STUDENT_NAME    = "林小朋友";
let sessionSentMistakes = new Set();

function submitToGoogleForm(payload) {
  try {
    const formData = new URLSearchParams();
    formData.append(ENTRY_NAME, payload.name || STUDENT_NAME);
    formData.append(ENTRY_MODULE, payload.module);
    formData.append(ENTRY_PROMPT, payload.prompt);
    formData.append(ENTRY_WRONG, payload.wrong);
    formData.append(ENTRY_CORRECT, payload.correct);
    fetch(GOOGLE_FORM_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: formData.toString()
    }).catch(() => {});
  } catch (e) {}
}

function sendMistakeToGoogleForm(data) {
  const mistakeKey = `${data.qId || data.promptText}_${data.selectedWord}`;
  if (sessionSentMistakes.has(mistakeKey)) return;
  sessionSentMistakes.add(mistakeKey);
  submitToGoogleForm({
    module: data.moduleName,
    prompt: data.promptText,
    wrong: data.selectedWord,
    correct: `${data.correctWord} ${data.correctMeaning ? '(' + data.correctMeaning + ')' : ''}`
  });
}

function sendSessionSummaryToGoogleForm(moduleName, score, totalCount, correctCount) {
  const wrongCount = totalCount - correctCount;
  submitToGoogleForm({
    module: "🏁 測驗結算摘要",
    prompt: `【${moduleName}】測驗共 ${totalCount} 題`,
    wrong: `答錯 ${wrongCount} 題 / 答對 ${correctCount} 題`,
    correct: `最終得分: ${score} 分`
  });
}

let currentModule = "vocab";
let currentVocabStage = "b_level";
let currentListeningStage = "guide";
let currentReadingStage = "all";
let audioTimer = null;
let autoNextTimer = null;

// 單字總複習狀態
let currentVocabCategory = "all";
let vocabSearchQuery = "";
let hideVocabMeaning = false;

const VOCAB_CATEGORY_LABELS = {
  all: "全部顯示",
  house: "家具物品",
  food: "飲食餐具",
  action: "動作動詞",
  sports: "運動項目",
  hobby: "樂器娛樂",
  places: "建築地點",
  school: "學校課業",
  people: "人物親屬",
  adjectives: "形容詞天氣",
  time: "時間頻率",
  position: "空間位置"
};

let currentQuestions = [];
let currentIdx = 0;
let correctCount = 0;
let comboStreak = 0;
let cachedVoices = [];
let isMistakeMode = false;
let currentMistakeFilter = "all";
let audioReplayRemaining = 1;

let isPaused = false;
let pausedTimeLeft = 6;
let pausedPreviewTimeLeft = 3;
let isPreviewPhase = false;
let currentPlayPhase = 0;

let questionTimer = null;
let previewTimer = null;
let timeLeft = 6;

const TOTAL_TIME = 6;
const GRAMMAR_TIME = 15;
const READING_PART1_TIME = 15;
const READING_PART2_TIME = 120;
const READING_PART3_TIME = 120;

function getTotalTime() {
  const q = currentQuestions[currentIdx];
  if (!q) return TOTAL_TIME;
  const eff = getEffectiveModule(q);
  if (eff === "reading") {
    const part = q.part || "";
    if (part.includes("Part 1")) return READING_PART1_TIME;
    if (part.includes("Part 2")) return READING_PART2_TIME;
    if (part.includes("Part 3")) return READING_PART3_TIME;
    return READING_PART2_TIME;
  }
  if (eff === "grammar") return GRAMMAR_TIME;
  return TOTAL_TIME;
}
const PREVIEW_TIME = 3;

window.currentActiveUtterance = null;
let ttsWatchdogTimer = null;
let speechStartTimer = null;

const STORAGE_KEY = "gram_b_quiz_mistakes";

function getMistakes() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; } catch (e) { return []; }
}

function saveMistake(item) {
  const list = getMistakes();
  const existsIndex = list.findIndex(m => m.qId === item.qId);
  if (existsIndex >= 0) {
    list[existsIndex].selectedWord = item.selectedWord;
    list[existsIndex].masteryCount = 0;
  } else {
    item.masteryCount = 0;
    list.unshift(item);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  sendMistakeToGoogleForm(item);
}

function recordMistakeCorrectMastery(qId) {
  if (!qId) return;
  const list = getMistakes();
  const item = list.find(m => m.qId === qId);
  if (item) {
    item.masteryCount = (item.masteryCount || 0) + 1;
    if (item.masteryCount >= 2) {
      const updated = list.filter(m => m.qId !== qId);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      if (updated.length === 0) unlockBadge("clean");
    } else {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    }
  }
}

function clearMistakeHistory() {
  if (confirm("確定要清空所有累積的錯題記錄嗎？")) {
    localStorage.removeItem(STORAGE_KEY);
    renderAnalysisScreen();
  }
}

function setMistakeFilter(tag, btn) {
  currentMistakeFilter = tag;
  document.querySelectorAll(".tag-filter-btn").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  renderAnalysisScreen();
}

function initVoices() {
  if ('speechSynthesis' in window) {
    cachedVoices = window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => { cachedVoices = window.speechSynthesis.getVoices(); };
  }
}
initVoices();

function hasEnglishVoice() {
  return window.speechSynthesis.getVoices().some(v => v.lang && v.lang.toLowerCase().startsWith('en'));
}

function waitForVoices(callback) {
  if (!('speechSynthesis' in window) || hasEnglishVoice()) { callback(); return; }
  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    cachedVoices = window.speechSynthesis.getVoices();
    callback();
  };
  window.speechSynthesis.addEventListener('voiceschanged', () => { if (hasEnglishVoice()) finish(); });
  setTimeout(finish, 1500);
}

let noEnglishVoiceWarned = false;
function warnNoEnglishVoice() {
  if (noEnglishVoiceWarned) return;
  noEnglishVoiceWarned = true;
  const hint = document.getElementById("listen-hint");
  if (hint) hint.textContent = "⚠️ 這台電腦找不到英文語音，發音可能變成中文腔。請改用 Chrome 或 Edge，或在 Windows 設定中安裝「英文（美國）」語音。";
}

function stopAllAudio() {
  if (audioTimer) { clearTimeout(audioTimer); audioTimer = null; }
  if (ttsWatchdogTimer) { clearTimeout(ttsWatchdogTimer); ttsWatchdogTimer = null; }
  if (speechStartTimer) { clearTimeout(speechStartTimer); speechStartTimer = null; }
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  window.currentActiveUtterance = null;
}

function cancelAutoNextTimer() {
  if (autoNextTimer) { clearTimeout(autoNextTimer); autoNextTimer = null; }
}

function stopQuestionTimer() {
  if (questionTimer) { clearInterval(questionTimer); questionTimer = null; }
  if (previewTimer) { clearInterval(previewTimer); previewTimer = null; }
}

function setPreviewLock(on) {
  const box = document.getElementById("options-container");
  if (box) box.classList.toggle("preview-locked", on);
}

function setOptionButtonsDisabled(disabledState) {
  document.querySelectorAll(".opt-btn").forEach(b => { b.disabled = disabledState; });
}

function togglePauseQuiz() {
  if (!isQuizActive || isAnswering) return;
  const overlay = document.getElementById("pause-overlay");
  const pauseBtn = document.getElementById("pause-btn");

  if (!isPaused) {
    isPaused = true;
    stopAllAudio();
    cancelAutoNextTimer();
    pausedTimeLeft = timeLeft;
    stopQuestionTimer();
    overlay.style.display = "flex";
    pauseBtn.textContent = "▶️ 繼續";
  } else {
    isPaused = false;
    overlay.style.display = "none";
    pauseBtn.textContent = "⏸️ 暫停";

    if (isPreviewPhase) {
      resumePreviewCountdown();
    } else if (isAudioPlayingPhase && isUserReplayPhase) {
      setOptionButtonsDisabled(false);
      const badgeElem = document.getElementById("timer-badge");
      if (badgeElem) {
        badgeElem.classList.remove("preview", "warning", "danger");
        badgeElem.classList.add("waiting");
        badgeElem.textContent = "🎧 聆聽中...";
      }
      playCurrentAudio(() => {
        isAudioPlayingPhase = false;
        isUserReplayPhase = false;
        if (!isPaused && isQuizActive && !isAnswering) {
          updateAudioReplayButton();
          resumeQuestionTimer();
        }
      }, true);
    } else if (isAudioPlayingPhase) {
      setOptionButtonsDisabled(false);
      const badgeElem = document.getElementById("timer-badge");
      if (badgeElem) {
        badgeElem.classList.remove("preview", "warning", "danger");
        badgeElem.classList.add("waiting");
        badgeElem.textContent = "🎧 聆聽中...";
      }
      playCurrentAudio(() => {
        isAudioPlayingPhase = false;
        if (!isPaused && isQuizActive && !isAnswering) {
          updateAudioReplayButton();
          startQuestionTimer();
        }
      });
    } else {
      setOptionButtonsDisabled(false);
      resumeQuestionTimer();
    }
  }
}

function resumePreviewCountdown() {
  setOptionButtonsDisabled(true);
  setPreviewLock(true);
  let pTime = pausedPreviewTimeLeft > 0 ? pausedPreviewTimeLeft : PREVIEW_TIME;
  const badgeElem = document.getElementById("timer-badge");
  const barElem = document.getElementById("timer-bar");

  if (badgeElem) {
    badgeElem.classList.remove("warning", "danger", "waiting");
    badgeElem.classList.add("preview");
    badgeElem.innerHTML = `👀 審題預覽中: <b>${pTime}</b> 秒`;
  }

  previewTimer = setInterval(() => {
    pTime--;
    pausedPreviewTimeLeft = pTime;
    if (barElem) barElem.style.width = `${(pTime / PREVIEW_TIME) * 100}%`;
    if (badgeElem && pTime > 0) badgeElem.innerHTML = `👀 審題預覽中: <b>${pTime}</b> 秒`;

    if (pTime <= 0) {
      clearInterval(previewTimer);
      previewTimer = null;
      isPreviewPhase = false;
      isAudioPlayingPhase = true;
      setOptionButtonsDisabled(false);
      setPreviewLock(false);
      if (badgeElem) {
        badgeElem.classList.remove("preview");
        badgeElem.classList.add("waiting");
        badgeElem.textContent = "🎧 聆聽中...";
      }
      playCurrentAudio(() => {
        isAudioPlayingPhase = false;
        if (!isPaused && isQuizActive && !isAnswering) {
          updateAudioReplayButton();
          startQuestionTimer();
        }
      });
    }
  }, 1000);
}

function resumeQuestionTimer() {
  timeLeft = pausedTimeLeft > 0 ? pausedTimeLeft : getTotalTime();
  updateTimerVisuals(timeLeft);
  questionTimer = setInterval(() => {
    timeLeft--;
    pausedTimeLeft = timeLeft;
    updateTimerVisuals(timeLeft);
    if (timeLeft <= 0) {
      stopQuestionTimer();
      handleTimeOut();
    }
  }, 1000);
}

function formatTimeDisplay(sec) {
  if (sec >= 60) {
    const mins = Math.floor(sec / 60);
    const remSecs = sec % 60;
    const secStr = remSecs < 10 ? `0${remSecs}` : `${remSecs}`;
    return `<b id="timer-sec" style="font-size: 16px;">${mins}分${secStr}秒</b>`;
  }
  return `<b id="timer-sec" style="font-size: 16px;">${sec}</b> 秒`;
}

function updateTimerVisuals(sec) {
  const badgeElem = document.getElementById("timer-badge");
  const barElem = document.getElementById("timer-bar");
  if (!badgeElem || !barElem) return;
  badgeElem.classList.remove("waiting", "warning", "danger", "preview");
  const total = getTotalTime();
  barElem.style.width = `${(sec / total) * 100}%`;
  const timeHtml = formatTimeDisplay(sec);

  if (sec > total * 0.5) {
    barElem.style.backgroundColor = "#22c55e";
    badgeElem.innerHTML = `⏳ 倒數: ${timeHtml}`;
  } else if (sec > total * 0.25) {
    barElem.style.backgroundColor = "#eab308";
    badgeElem.classList.add("warning");
    badgeElem.innerHTML = `⚠️ 剩餘: ${timeHtml}`;
  } else {
    barElem.style.backgroundColor = "#ef4444";
    badgeElem.classList.add("danger");
    badgeElem.innerHTML = `🚨 快選: ${timeHtml}`;
  }
}

function startPreviewCountdown(onPreviewEndCallback) {
  stopQuestionTimer();
  isPreviewPhase = true;
  setOptionButtonsDisabled(true);
  setPreviewLock(true);
  let pTime = PREVIEW_TIME;
  pausedPreviewTimeLeft = pTime;
  const badgeElem = document.getElementById("timer-badge");
  const barElem = document.getElementById("timer-bar");

  if (badgeElem) {
    badgeElem.classList.remove("warning", "danger", "waiting");
    badgeElem.classList.add("preview");
    badgeElem.innerHTML = `👀 審題預覽中: <b>${pTime}</b> 秒`;
  }
  if (barElem) {
    barElem.style.transition = "none";
    barElem.style.width = "100%";
    barElem.style.backgroundColor = "#6366f1";
    setTimeout(() => { barElem.style.transition = "width 1s linear"; }, 50);
  }

  previewTimer = setInterval(() => {
    pTime--;
    pausedPreviewTimeLeft = pTime;
    if (barElem) barElem.style.width = `${(pTime / PREVIEW_TIME) * 100}%`;
    if (badgeElem && pTime > 0) badgeElem.innerHTML = `👀 審題預覽中: <b>${pTime}</b> 秒`;
    if (pTime <= 0) {
      clearInterval(previewTimer);
      previewTimer = null;
      isPreviewPhase = false;
      setOptionButtonsDisabled(false);
      setPreviewLock(false);
      if (onPreviewEndCallback) onPreviewEndCallback();
    }
  }, 1000);
}

function startQuestionTimer() {
  stopQuestionTimer();
  isPreviewPhase = false;
  isAudioPlayingPhase = false;
  setOptionButtonsDisabled(false);
  timeLeft = getTotalTime();
  pausedTimeLeft = timeLeft;
  const barElem = document.getElementById("timer-bar");
  if (barElem) {
    barElem.style.transition = "none";
    barElem.style.width = "100%";
    setTimeout(() => { barElem.style.transition = "width 1s linear, background-color 0.4s"; }, 50);
  }
  updateTimerVisuals(timeLeft);
  questionTimer = setInterval(() => {
    timeLeft--;
    pausedTimeLeft = timeLeft;
    updateTimerVisuals(timeLeft);
    if (timeLeft <= 0) {
      stopQuestionTimer();
      handleTimeOut();
    }
  }, 1000);
}

function expandVocabOptionButtons(q) {
  const letters = ["A", "B", "C", "D"];
  q.options.forEach((opt, idx) => {
    const btn = document.getElementById(`opt-btn-${idx}`);
    if (!btn) return;
    const kk = (q.kkList && q.kkList[idx]) ? q.kkList[idx] : "";
    const mean = (q.meanings && q.meanings[idx]) ? q.meanings[idx] : "";
    const engWord = (q.wordsList && q.wordsList[idx]) ? q.wordsList[idx] : "";
    const kkHtml = kk ? `<span class="kk-badge">${kk}</span>` : "";
    if (q.isMeaningQuestion) {
      const wordBadge = engWord ? `<span class="meaning-badge">英文：${engWord}</span>` : "";
      btn.innerHTML = `<b>(${letters[idx]})</b> ${opt} ${wordBadge} ${kkHtml}`;
    } else {
      const meanHtml = mean ? `<span class="meaning-badge">中文：${mean}</span>` : "";
      btn.innerHTML = `<b>(${letters[idx]})</b> ${opt} ${kkHtml} ${meanHtml}`;
    }
  });
}

function revealBlindListeningPrompt(q) {
  const promptElem = document.getElementById("display-prompt");
  if (promptElem && q.prompt) promptElem.textContent = q.prompt;
}

function formatReadingPassageHtml(text) {
  return text.replace(/(__\d+\.__)/g, '<span class="reading-blank-highlight">$1</span>');
}

function hideAllScreens() {
  const ids = ["start-screen", "result-screen", "analysis-screen", "guide-screen", "quiz-active-area", "vocab-review-screen", "grammar-review-screen"];
  ids.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = "none";
  });
}

function checkAnswer(selectedIdx, targetBtn, correctIdx) {
  if (isPaused || isAnswering || isPreviewPhase) return;
  isAnswering = true;
  isPreviewPhase = false;
  isAudioPlayingPhase = false;
  stopAllAudio();
  cancelAutoNextTimer();
  stopQuestionTimer();
  setOptionButtonsDisabled(true);

  const playBtn = document.getElementById("play-audio-btn");
  if (playBtn) playBtn.disabled = true;

  const letters = ["A", "B", "C", "D"];
  const feedback = document.getElementById("feedback");
  const buttons = document.querySelectorAll(".opt-btn");
  const q = currentQuestions[currentIdx];
  const qMod = getEffectiveModule(q);

  if (qMod === "vocab") expandVocabOptionButtons(q);
  else if (isBlindListeningQuestion(q)) revealBlindListeningPrompt(q);

  const correctOptText = q.options[correctIdx];
  const selectedOptText = q.options[selectedIdx];
  const correctEngWord = (q.wordsList && q.wordsList[correctIdx]) ? q.wordsList[correctIdx] : (q.word || correctOptText);
  const correctMeaning = (qMod === "vocab" && q.meanings) ? q.meanings[correctIdx] : (q.meaning || "");
  const specificFeedback = (q.dynamicTips && q.dynamicTips[selectedOptText]) ? q.dynamicTips[selectedOptText] : null;

  if (selectedIdx === correctIdx) {
    correctCount++;
    comboStreak++;
    updateComboBanner();
    playSfxCorrect(comboStreak);
    targetBtn.classList.add("correct");
    feedback.textContent = (qMod === "vocab")
      ? `答對了！Very Good! 🎉 英文: ${correctEngWord} ，中文: ${correctMeaning}`
      : "答對了！Very Good! 🎉";
    feedback.style.color = "#15803d";
    if (isMistakeMode) recordMistakeCorrectMastery(q.qId);
    const delayTime = (qMod === "vocab" && q.audioText) ? 1800 : 1200;
    autoNextTimer = setTimeout(() => { nextQuestion(); }, delayTime);
  } else {
    comboStreak = 0;
    updateComboBanner();
    playSfxWrong();
    targetBtn.classList.add("wrong");
    feedback.textContent = (qMod === "vocab")
      ? `答錯囉！正確答案是 (${letters[correctIdx]}) 英文: ${correctEngWord} ，中文: ${correctMeaning}`
      : `答錯囉！正確答案是 (${letters[correctIdx]}) ${correctOptText}`;
    feedback.style.color = "#b91c1c";
    if (buttons[correctIdx]) buttons[correctIdx].classList.add("correct");

    let moduleTitle = "核心單字";
    if (qMod === "grammar") moduleTitle = "重點文法";
    else if (qMod === "listening") moduleTitle = "官方聽力";
    else if (qMod === "reading") moduleTitle = "官方閱讀";

    saveMistake({
      qId: q.qId,
      module: qMod,
      moduleName: moduleTitle,
      promptText: q.prompt,
      selectedWord: selectedOptText,
      correctWord: correctOptText,
      correctMeaning: qMod === "vocab" && !q.isMeaningQuestion ? correctMeaning : "",
      tip: q.tip || "",
      rawQuestion: JSON.parse(JSON.stringify(q))
    });
    document.getElementById("next-btn").style.display = "inline-block";
  }

  document.getElementById("score").textContent = Math.round((correctCount / currentQuestions.length) * 100);

  const tipBox = document.getElementById("tip-box");
  if (tipBox) {
    if (selectedIdx !== correctIdx && specificFeedback) {
      tipBox.innerHTML = `<div style="background: #fee2e2; border-left: 4px solid #ef4444; padding: 6px 10px; border-radius: 4px; margin-bottom: 6px; color: #991b1b; font-weight: 600;">❌ 錯誤原因說明：${specificFeedback}</div><div>${q.tip || ""}</div>`;
      tipBox.style.display = "block";
    } else if (q.tip) {
      tipBox.innerHTML = q.tip;
      tipBox.style.display = "block";
    } else {
      tipBox.style.display = "none";
    }
  }

  if (qMod === "vocab" && q.audioText) {
    audioTimer = setTimeout(() => { playSpeech(q.audioText); }, 350);
  }
}

function handleTimeOut() {
  if (isAnswering) return;
  isAnswering = true;
  isPreviewPhase = false;
  isAudioPlayingPhase = false;
  stopAllAudio();
  cancelAutoNextTimer();
  comboStreak = 0;
  updateComboBanner();
  playSfxWrong();
  setOptionButtonsDisabled(true);

  const playBtn = document.getElementById("play-audio-btn");
  if (playBtn) playBtn.disabled = true;

  const letters = ["A", "B", "C", "D"];
  const feedback = document.getElementById("feedback");
  const buttons = document.querySelectorAll(".opt-btn");
  const q = currentQuestions[currentIdx];
  const qMod = getEffectiveModule(q);

  if (qMod === "vocab") expandVocabOptionButtons(q);
  else if (isBlindListeningQuestion(q)) revealBlindListeningPrompt(q);

  const correctOptText = q.options[q.ans];
  const correctEngWord = (q.wordsList && q.wordsList[q.ans]) ? q.wordsList[q.ans] : (q.word || correctOptText);
  const correctMeaning = (qMod === "vocab" && q.meanings) ? q.meanings[q.ans] : (q.meaning || "");

  feedback.textContent = (qMod === "vocab")
    ? `⏰ 時間到！正確答案是 (${letters[q.ans]}) 英文: ${correctEngWord} ，中文: ${correctMeaning}`
    : `⏰ 時間到！正確答案是 (${letters[q.ans]}) ${correctOptText}`;
  feedback.style.color = "#dc2626";
  if (buttons[q.ans]) buttons[q.ans].classList.add("correct");

  let moduleTitle = "核心單字";
  if (qMod === "grammar") moduleTitle = "重點文法";
  else if (qMod === "listening") moduleTitle = "官方聽力";
  else if (qMod === "reading") moduleTitle = "官方閱讀";

  saveMistake({
    qId: q.qId,
    module: qMod,
    moduleName: moduleTitle,
    promptText: q.prompt,
    selectedWord: "⏰ 時間到 (未作答)",
    correctWord: correctOptText,
    correctMeaning: qMod === "vocab" && !q.isMeaningQuestion ? correctMeaning : "",
    tip: q.tip || "",
    rawQuestion: JSON.parse(JSON.stringify(q))
  });

  document.getElementById("score").textContent = Math.round((correctCount / currentQuestions.length) * 100);
  if (q.tip) {
    const tipBox = document.getElementById("tip-box");
    tipBox.innerHTML = q.tip;
    tipBox.style.display = "block";
  }
  if (qMod === "vocab" && q.audioText) {
    audioTimer = setTimeout(() => { playSpeech(q.audioText); }, 350);
  }
  document.getElementById("next-btn").style.display = "inline-block";
}

function updateComboBanner() {
  const banner = document.getElementById("combo-banner");
  if (!banner) return;
  if (comboStreak >= 2) {
    let msg = `🔥 ${comboStreak} 連對！太棒了！`;
    if (comboStreak >= 5) msg = `🌟 ${comboStreak} 連對！勢如破竹！`;
    if (comboStreak >= 10) msg = `👑 ${comboStreak} 連對！無懈可擊的神耳朵！`;
    banner.textContent = msg;
    banner.style.display = "inline-block";
  } else {
    banner.style.display = "none";
  }
}

function changeVolume() {
  const vol = parseFloat(document.getElementById("volume-range").value);
  document.getElementById("volume-val").textContent = Math.round(vol * 100) + "%";
}

function shuffleArray(array) {
  const arr = array.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
  }
  return arr;
}

function unlockAudioAndStart() {
  stopAllAudio();
  cancelAutoNextTimer();
  stopQuestionTimer();
  isPaused = false;
  isAudioPlayingPhase = false;
  document.getElementById("pause-overlay").style.display = "none";
  comboStreak = 0;
  updateComboBanner();
  getAudioContext();
  if ('speechSynthesis' in window) {
    window.speechSynthesis.resume();
    const silentUtter = new SpeechSynthesisUtterance(" ");
    silentUtter.volume = 0.01;
    window.speechSynthesis.speak(silentUtter);
  }
  waitForVoices(startCurrentQuiz);
}

function setupStartScreen() {
  isQuizActive = false;
  isAudioPlayingPhase = false;
  stopAllAudio();
  cancelAutoNextTimer();
  stopQuestionTimer();
  comboStreak = 0;
  updateComboBanner();
  hideAllScreens();
  document.getElementById("start-screen").style.display = "flex";

  const titleElem = document.getElementById("start-title");
  const descElem = document.getElementById("start-desc");

  if (currentModule === "vocab") {
    titleElem.textContent = "⭐ 核心單字：B 級綜合測驗 (25題)";
    descElem.textContent = "從官方核心字彙庫隨機出題 25 題（含聽音選字與看字選義）。發音結束後展開 6 秒倒數，答對將自動跳題！";
  } else if (currentModule === "grammar") {
    titleElem.textContent = "📖 重點文法測驗 (38大考點不重複抽題)";
    descElem.textContent = "涵蓋時間介系詞、進行式、存在句與助動詞。具備選項專屬盲點診斷功能，每題限時 15 秒！";
  } else if (currentModule === "listening") {
    if (currentListeningStage === "p1") {
      titleElem.textContent = "🎯 Practice 1 聽力全真模擬測驗 (50題)";
      descElem.textContent = "選項順序與原卷不同，Part 1 附中文畫面描述，Part 3/4 對話依原卷念兩遍，點擊重聽可再聽完整內容。";
    }
  } else if (currentModule === "reading") {
    const p2Min = Math.round(READING_PART2_TIME / 60);
    const p3Min = Math.round(READING_PART3_TIME / 60);
    const stageLabels = {
      all: ["📘 Practice 1 閱讀全真模擬 (Q51~100 共 50題)", `Part 1 限時 ${READING_PART1_TIME} 秒，Part 2 限時 ${p2Min} 分鐘，Part 3 限時 ${p3Min} 分鐘；選項順序已打亂，答錯立即顯示錯誤原因！`],
      part1: ["📘 Practice 1 Part 1：句子填空 (15題)", `測試基本時態、介系詞、代名詞與疑問詞，每題限時 ${READING_PART1_TIME} 秒！`],
      part2: ["📘 Practice 1 Part 2：短文填空 (20題)", `閱讀 4 篇生活短文並選出最適合的空格字詞，每題限時 ${p2Min} 分鐘！`],
      part3: ["📘 Practice 1 Part 3：閱讀理解 (15題)", `包含家庭生活短文、電影海報、臥室擺設圖與浴室告示判讀，每題限時 ${p3Min} 分鐘！`],
      r2_all: ["📗 Practice 2 閱讀全真模擬 (Q51~100 共 50題)", `Part 1 限時 ${READING_PART1_TIME} 秒，Part 2 限時 ${p2Min} 分鐘，Part 3 限時 ${p3Min} 分鐘；選項順序已打亂，答錯立即顯示錯誤原因！`],
      r2_part1: ["📗 Practice 2 Part 1：句子填空 (15題)", `測試基本時態、介系詞、代名詞與疑問詞，每題限時 ${READING_PART1_TIME} 秒！`],
      r2_part2: ["📗 Practice 2 Part 2：短文填空 (20題)", `閱讀 4 篇生活短文並選出最適合的空格字詞，每題限時 ${p2Min} 分鐘！`],
      r2_part3: ["📗 Practice 2 Part 3：閱讀理解 (15題)", `包含週六家庭生活短文、街道地圖、公園情境圖與電影時刻表，每題限時 ${p3Min} 分鐘！`]
    };
    const info = stageLabels[currentReadingStage] || stageLabels.all;
    titleElem.textContent = info[0];
    descElem.textContent = info[1];
  }
}

// ===== 單字總複習專區 =====
function renderVocabCategoryButtons() {
  const container = document.getElementById("vocab-cat-filters");
  if (!container) return;
  const pool = Array.isArray(window.bLevelVocabMasterPool) ? window.bLevelVocabMasterPool : [];
  const counts = { all: pool.length };
  pool.forEach(item => {
    counts[item.category] = (counts[item.category] || 0) + 1;
  });

  container.innerHTML = "";
  Object.keys(VOCAB_CATEGORY_LABELS).forEach(cat => {
    if (cat !== "all" && !counts[cat]) return;
    const btn = document.createElement("button");
    btn.className = "vocab-cat-btn" + (currentVocabCategory === cat ? " active" : "");
    btn.textContent = `${VOCAB_CATEGORY_LABELS[cat]} (${counts[cat] || 0})`;
    btn.onclick = () => setVocabReviewCategory(cat, btn);
    container.appendChild(btn);
  });
}

function setVocabReviewCategory(cat) {
  currentVocabCategory = cat;
  renderVocabCategoryButtons();
  renderVocabReviewTable();
}

function onVocabSearchInput(val) {
  vocabSearchQuery = (val || "").trim().toLowerCase();
  renderVocabReviewTable();
}

function toggleHideVocabMeaning() {
  hideVocabMeaning = !hideVocabMeaning;
  const btn = document.getElementById("toggle-meaning-btn");
  if (btn) {
    btn.classList.toggle("active", hideVocabMeaning);
    btn.textContent = hideVocabMeaning ? "👀 顯示全部中文" : "🙈 隱藏中文 (自測模式)";
  }
  renderVocabReviewTable();
}

function revealSingleVocabMeaning(cell) {
  if (cell && cell.classList.contains("hidden-meaning")) {
    cell.classList.remove("hidden-meaning");
  }
}

function renderVocabReviewTable() {
  const pool = Array.isArray(window.bLevelVocabMasterPool) ? window.bLevelVocabMasterPool : [];
  const tbody = document.getElementById("vocab-review-tbody");
  const countElem = document.getElementById("vocab-review-count");
  const totalBadge = document.getElementById("vocab-total-badge");
  if (totalBadge) totalBadge.textContent = pool.length;
  if (!tbody) return;

  const filtered = pool.filter(item => {
    const matchCat = (currentVocabCategory === "all") || (item.category === currentVocabCategory);
    if (!matchCat) return false;
    if (!vocabSearchQuery) return true;
    return item.word.toLowerCase().includes(vocabSearchQuery) || item.meaning.toLowerCase().includes(vocabSearchQuery);
  });

  if (countElem) {
    countElem.textContent = `顯示 ${filtered.length} / ${pool.length} 字`;
  }

  tbody.innerHTML = "";
  if (filtered.length === 0) {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td colspan="4" style="text-align:center; padding: 20px; color: #64748b;">找不到符合條件的單字</td>`;
    tbody.appendChild(tr);
    return;
  }

  filtered.forEach((item, idx) => {
    const tr = document.createElement("tr");
    const catLabel = VOCAB_CATEGORY_LABELS[item.category] || item.category;

    const tdIdx = document.createElement("td");
    tdIdx.className = "vocab-idx-cell";
    tdIdx.textContent = idx + 1;

    const tdWord = document.createElement("td");
    const wordSpan = document.createElement("span");
    wordSpan.className = "vocab-word-main";
    wordSpan.textContent = item.word;
    const kkSpan = document.createElement("span");
    kkSpan.className = "vocab-kk-sub";
    kkSpan.textContent = item.kk || "";
    const br = document.createElement("br");
    const catSpan = document.createElement("span");
    catSpan.className = "vocab-cat-tag";
    catSpan.textContent = catLabel;
    tdWord.appendChild(wordSpan);
    tdWord.appendChild(kkSpan);
    tdWord.appendChild(br);
    tdWord.appendChild(catSpan);

    const tdMeaning = document.createElement("td");
    tdMeaning.className = "vocab-meaning-cell" + (hideVocabMeaning ? " hidden-meaning" : "");
    tdMeaning.textContent = item.meaning;
    tdMeaning.onclick = () => revealSingleVocabMeaning(tdMeaning);

    const tdPlay = document.createElement("td");
    tdPlay.style.textAlign = "center";
    const playBtn = document.createElement("button");
    playBtn.className = "vocab-play-btn";
    playBtn.textContent = "🔊 念";
    playBtn.onclick = () => {
      getAudioContext();
      playSpeech(item.word);
    };
    tdPlay.appendChild(playBtn);

    tr.appendChild(tdIdx);
    tr.appendChild(tdWord);
    tr.appendChild(tdMeaning);
    tr.appendChild(tdPlay);
    tbody.appendChild(tr);
  });
}

function renderVocabReviewScreen() {
  isQuizActive = false;
  isAudioPlayingPhase = false;
  stopAllAudio();
  cancelAutoNextTimer();
  stopQuestionTimer();
  hideAllScreens();
  const screen = document.getElementById("vocab-review-screen");
  if (screen) screen.style.display = "flex";
  renderVocabCategoryButtons();
  renderVocabReviewTable();
}
// ==========================

function renderGuideScreen() {
  isQuizActive = false;
  isAudioPlayingPhase = false;
  stopAllAudio();
  cancelAutoNextTimer();
  stopQuestionTimer();
  hideAllScreens();
  document.getElementById("guide-screen").style.display = "flex";
}

function renderAnalysisScreen() {
  isQuizActive = false;
  isAudioPlayingPhase = false;
  stopAllAudio();
  cancelAutoNextTimer();
  stopQuestionTimer();
  hideAllScreens();
  document.getElementById("analysis-screen").style.display = "flex";

  const list = getMistakes();
  document.getElementById("stat-total").textContent = list.length;
  document.getElementById("stat-vocab").textContent = list.filter(m => m.module === "vocab").length;
  document.getElementById("stat-grammar").textContent = list.filter(m => m.module === "grammar").length;
  document.getElementById("stat-listening").textContent = list.filter(m => m.module === "listening").length;
  const readingStat = document.getElementById("stat-reading");
  if (readingStat) readingStat.textContent = list.filter(m => m.module === "reading").length;

  let filtered = list;
  if (currentMistakeFilter === "vocab") filtered = list.filter(m => m.module === "vocab");
  else if (currentMistakeFilter === "grammar") filtered = list.filter(m => m.module === "grammar");
  else if (currentMistakeFilter === "listening") filtered = list.filter(m => m.module === "listening");
  else if (currentMistakeFilter === "reading") filtered = list.filter(m => m.module === "reading");
  else if (currentMistakeFilter === "timeout") filtered = list.filter(m => m.selectedWord && m.selectedWord.includes("時間到"));

  const container = document.getElementById("mistake-list-container");
  container.innerHTML = "";
  if (filtered.length === 0) {
    container.innerHTML = `<div style="color: #64748b; padding: 20px;">此類別沒有任何錯題紀錄 🎉</div>`;
    return;
  }

  filtered.forEach((m, idx) => {
    const item = document.createElement("div");
    item.className = "mistake-item";
    const count = m.masteryCount || 0;
    const badgeHtml = count === 1
      ? `<span class="mastery-badge level-1">⭐ 熟練度: 1/2 (掌握中)</span>`
      : `<span class="mastery-badge">熟練度: 0/2 (需加強)</span>`;
    item.innerHTML = `
      <div class="mistake-item-header">
        <span class="mistake-q">#${idx + 1} [${m.moduleName}] ${m.promptText}</span>
        ${badgeHtml}
      </div>
      <div class="mistake-wrong-tag">❌ 曾選/狀態：${m.selectedWord}</div>
      <div class="mistake-ans">✅ 正確答案：${m.correctWord} ${m.correctMeaning ? `(${m.correctMeaning})` : ''}</div>
      ${m.tip ? `<div class="mistake-tip">${m.tip}</div>` : ''}
    `;
    container.appendChild(item);
  });
}

function startMistakeReviewQuiz() {
  const list = getMistakes();
  if (list.length === 0) {
    alert("目前沒有任何錯題可進行重測！");
    return;
  }
  getAudioContext();
  if ('speechSynthesis' in window) window.speechSynthesis.resume();

  isMistakeMode = true;
  isQuizActive = true;
  isAnswering = false;
  isPaused = false;
  isAudioPlayingPhase = false;
  document.getElementById("pause-overlay").style.display = "none";
  comboStreak = 0;
  updateComboBanner();
  cancelAutoNextTimer();
  sessionSentMistakes.clear();
  hideAllScreens();
  document.getElementById("quiz-active-area").style.display = "block";

  const reviewTargets = shuffleArray(list).slice(0, 20);
  currentQuestions = reviewTargets.map(m => {
    const rawQ = JSON.parse(JSON.stringify(m.rawQuestion));
    if (!rawQ.module && m.module) rawQ.module = m.module;
    if (rawQ.fullAudioText) rawQ.audioText = rawQ.fullAudioText;
    return buildSyncedQuestion(rawQ);
  });
  currentIdx = 0;
  correctCount = 0;
  document.getElementById("score").textContent = "0";
  loadQuestion();
}

function handleResultRestart() {
  if (isMistakeMode) startMistakeReviewQuiz();
  else unlockAudioAndStart();
}

function buildSyncedQuestion(q) {
  if (!q.options || q.options.length === 0) return Object.assign({}, q);
  const letters = ["A", "B", "C", "D"];
  const combined = q.options.map((opt, idx) => ({
    origIdx: idx,
    opt: opt,
    word: (q.wordsList && q.wordsList[idx]) ? q.wordsList[idx] : "",
    meaning: (q.meanings && q.meanings[idx]) ? q.meanings[idx] : (q.meaning || ""),
    kk: (q.kkList && q.kkList[idx]) ? q.kkList[idx] : "",
    isCorrect: idx === q.ans
  }));

  let shuffled = shuffleArray(combined);
  if (combined.length > 1) {
    let attempts = 0;
    while (attempts < 30) {
      if (!shuffled.some((item, newIdx) => item.origIdx === newIdx)) break;
      shuffled = shuffleArray(combined);
      attempts++;
    }
    if (shuffled.some((item, newIdx) => item.origIdx === newIdx)) {
      shuffled = combined.slice(1).concat(combined[0]);
    }
  }

  const newOptions = shuffled.map(c => c.opt);
  const newWordsList = shuffled.map(c => c.word);
  const newMeanings = shuffled.map(c => c.meaning);
  const newKkList = shuffled.map(c => c.kk);
  const newAns = shuffled.findIndex(c => c.isCorrect);

  let newAudioText = q.audioText;
  if (q.audioText && q.audioText.includes("Statement A:")) {
    const matchIntro = q.audioText.match(/^(.*?)(?=Statement A:)/i);
    const introText = matchIntro ? matchIntro[1].trim() : "Look at the picture and choose the best answer.";
    const parts = [introText];
    newOptions.forEach((opt, idx) => {
      const cleanOptForSpeech = opt.replace(/\s*\([^)]*\)/g, "").trim();
      parts.push(`Statement ${letters[idx]}: ${cleanOptForSpeech}`);
    });
    newAudioText = parts.join(" ");
  }

  return Object.assign({}, q, {
    options: newOptions,
    wordsList: newWordsList,
    meanings: newMeanings,
    kkList: newKkList,
    ans: newAns,
    audioText: newAudioText
  });
}

function startCurrentQuiz() {
  isMistakeMode = false;
  isQuizActive = true;
  isAnswering = false;
  isAudioPlayingPhase = false;
  comboStreak = 0;
  updateComboBanner();
  cancelAutoNextTimer();
  sessionSentMistakes.clear();

  hideAllScreens();
  document.getElementById("quiz-active-area").style.display = "block";

  let source = [];
  let shouldShuffleQuestions = true;

  if (currentModule === "vocab") {
    if (typeof buildDynamicVocabQuiz === 'function') {
      source = buildDynamicVocabQuiz(25, "⭐ B級綜合測驗 (25題)");
      shouldShuffleQuestions = false;
    } else if (typeof rawVocabBLevel !== 'undefined') {
      source = rawVocabBLevel.slice(0, 25);
    }
  } else if (currentModule === "grammar") {
    if (typeof getDiverseGrammarQuiz === 'function') {
      source = getDiverseGrammarQuiz(25);
      shouldShuffleQuestions = false;
    } else if (typeof rawGrammarQuestions !== 'undefined' && rawGrammarQuestions.length > 0) {
      source = shuffleArray(rawGrammarQuestions).slice(0, 25);
    } else if (typeof generate500GrammarQuestions === 'function') {
      source = shuffleArray(generate500GrammarQuestions()).slice(0, 25);
    }
  } else if (currentModule === "listening") {
    if (currentListeningStage === "p1") {
      source = (typeof buildDynamicMockP1 === 'function') ? buildDynamicMockP1() : ((typeof rawMockP1 !== 'undefined') ? rawMockP1 : []);
      shouldShuffleQuestions = false;
    }
  } else if (currentModule === "reading") {
    if (currentReadingStage.startsWith("r2_")) {
      const subStage = currentReadingStage.replace("r2_", "");
      source = (typeof buildDynamicReadingTest2 === 'function') ? buildDynamicReadingTest2(subStage) : [];
    } else if (typeof buildDynamicReadingTest === 'function') {
      source = buildDynamicReadingTest(currentReadingStage);
    } else if (typeof rawReadingTest !== 'undefined') {
      source = rawReadingTest;
    }
    shouldShuffleQuestions = false;
  }

  if (!source || source.length === 0) {
    alert("題庫載入中，請稍候重試！");
    setupStartScreen();
    return;
  }

  const finalPool = shouldShuffleQuestions ? shuffleArray(source) : source.slice();
  currentQuestions = finalPool.map(q => buildSyncedQuestion(JSON.parse(JSON.stringify(q))));
  currentIdx = 0;
  correctCount = 0;
  document.getElementById("score").textContent = "0";
  loadQuestion();
}

function selectMainModule(mod) {
  currentModule = mod;
  isMistakeMode = false;
  currentQuestions = [];
  currentIdx = 0;
  correctCount = 0;
  comboStreak = 0;
  updateComboBanner();

  const tabBtns = document.querySelectorAll(".main-tab-btn");
  tabBtns.forEach(b => b.classList.remove("active"));

  const vocabNav = document.getElementById("vocab-subnav");
  const grammarNav = document.getElementById("grammar-subnav");
  const listenNav = document.getElementById("listening-subnav");
  const readingNav = document.getElementById("reading-subnav");
  const audioControls = document.getElementById("audio-ctrl-group");
  const listenHint = document.getElementById("listen-hint");

  hideAllScreens();
  document.getElementById("start-screen").style.display = "flex";

  if (grammarNav) grammarNav.style.display = "none";
  if (mod === "vocab") {
    tabBtns[0].classList.add("active");
    vocabNav.style.display = "flex";
    listenNav.style.display = "none";
    if (readingNav) readingNav.style.display = "none";
    audioControls.style.display = "flex";
    listenHint.textContent = "🔊 進入題目自動發音，也可手動點擊：";
    switchVocabStage(currentVocabStage || "b_level");
  } else if (mod === "grammar") {
    tabBtns[1].classList.add("active");
    vocabNav.style.display = "none";
    if (grammarNav) grammarNav.style.display = "flex";
    listenNav.style.display = "none";
    if (readingNav) readingNav.style.display = "none";
    audioControls.style.display = "none";
    listenHint.textContent = "✏️ 請閱讀題目，選出最適當的答案：";
    switchGrammarStage(currentGrammarStage || "quiz");
  } else if (mod === "listening") {
    tabBtns[2].classList.add("active");
    vocabNav.style.display = "none";
    listenNav.style.display = "flex";
    if (readingNav) readingNav.style.display = "none";
    audioControls.style.display = "flex";
    listenHint.textContent = "🎧 聽力播放中，請注意聆聽：";
    switchListeningStage('guide');
  } else if (mod === "reading") {
    tabBtns[3].classList.add("active");
    vocabNav.style.display = "none";
    listenNav.style.display = "none";
    if (readingNav) readingNav.style.display = "flex";
    audioControls.style.display = "none";
    listenHint.textContent = "📰 請仔細閱讀文章或圖表，選出最適當的答案：";
    switchReadingStage('all');
  } else if (mod === "analysis") {
    tabBtns[4].classList.add("active");
    vocabNav.style.display = "none";
    listenNav.style.display = "none";
    if (readingNav) readingNav.style.display = "none";
    renderAnalysisScreen();
  }
}

function switchVocabStage(stage) {
  stopAllAudio();
  cancelAutoNextTimer();
  stopQuestionTimer();
  currentVocabStage = stage;
  const subBtns = document.querySelectorAll("#vocab-subnav .sub-btn");
  subBtns.forEach(b => b.classList.remove("active"));
  if (stage === 'review') {
    if (subBtns[1]) subBtns[1].classList.add("active");
    renderVocabReviewScreen();
  } else {
    if (subBtns[0]) subBtns[0].classList.add("active");
    setupStartScreen();
  }
}

function switchListeningStage(stage) {
  stopAllAudio();
  cancelAutoNextTimer();
  stopQuestionTimer();
  currentListeningStage = stage;
  const subBtns = document.querySelectorAll("#listening-subnav .sub-btn");
  subBtns.forEach(b => b.classList.remove("active"));
  if (stage === 'guide') {
    if (subBtns[0]) subBtns[0].classList.add("active");
    renderGuideScreen();
  } else if (stage === 'p1') {
    if (subBtns[1]) subBtns[1].classList.add("active");
    setupStartScreen();
  }
}

function switchReadingStage(stage) {
  stopAllAudio();
  cancelAutoNextTimer();
  stopQuestionTimer();
  currentReadingStage = stage;
  const subBtns = document.querySelectorAll("#reading-subnav .sub-btn");
  subBtns.forEach(b => b.classList.remove("active"));
  const idx = ['all', 'part1', 'part2', 'part3', 'r2_all', 'r2_part1', 'r2_part2', 'r2_part3'].indexOf(stage);
  if (idx >= 0 && subBtns[idx]) subBtns[idx].classList.add("active");
  setupStartScreen();
}

function playSpeech(text, callback) {
  if (!('speechSynthesis' in window)) {
    if (callback) callback();
    return;
  }
  if (ttsWatchdogTimer) { clearTimeout(ttsWatchdogTimer); ttsWatchdogTimer = null; }
  window.speechSynthesis.cancel();
  if (speechStartTimer) clearTimeout(speechStartTimer);
  speechStartTimer = setTimeout(() => {
    speechStartTimer = null;
    const utter = new SpeechSynthesisUtterance(text);
    window.currentActiveUtterance = utter;
    const speedSelect = document.getElementById("speed-select");
    const volumeRange = document.getElementById("volume-range");
    const currentRate = speedSelect ? parseFloat(speedSelect.value) : 0.85;
    const currentVol = volumeRange ? parseFloat(volumeRange.value) : 1.0;

    utter.lang = 'en-US';
    utter.rate = currentRate;
    utter.volume = currentVol;
    utter.pitch = 1.0;

    cachedVoices = window.speechSynthesis.getVoices();
    const preferredVoices = ["Google US English", "Microsoft Aria", "Microsoft Jenny", "Microsoft Zira", "Samantha", "Alex"];
    const englishVoices = cachedVoices.filter(v => v.lang && v.lang.toLowerCase().replace('_', '-').startsWith('en'));
    let selectedVoice = null;
    for (let pref of preferredVoices) {
      selectedVoice = englishVoices.find(v => v.name.includes(pref));
      if (selectedVoice) break;
    }
    if (!selectedVoice) selectedVoice = englishVoices.find(v => v.lang.toLowerCase().replace('_', '-').startsWith('en-us'));
    if (!selectedVoice) selectedVoice = englishVoices[0];
    if (!selectedVoice && cachedVoices.length > 0) warnNoEnglishVoice();
    if (selectedVoice) utter.voice = selectedVoice;

    let hasHandled = false;
    const finishExecution = () => {
      if (hasHandled) return;
      hasHandled = true;
      if (ttsWatchdogTimer) { clearTimeout(ttsWatchdogTimer); ttsWatchdogTimer = null; }
      window.currentActiveUtterance = null;
      if (callback) callback();
    };

    utter.onend = finishExecution;
    utter.onerror = (err) => {
      if (err && err.error === 'interrupted') return;
      finishExecution();
    };

    const wordsCount = text.split(/\s+/).length;
    const expectedTimeMs = Math.max(4000, (wordsCount / currentRate) * 1200 + 4000);
    ttsWatchdogTimer = setTimeout(finishExecution, expectedTimeMs);
    window.speechSynthesis.speak(utter);
  }, 50);
}

function playCurrentAudioUser() {
  if (audioReplayRemaining <= 0 || isPaused || isAnswering || isPreviewPhase || isAudioPlayingPhase) return;
  audioReplayRemaining--;
  updateAudioReplayButton();
  pausedTimeLeft = timeLeft;
  stopQuestionTimer();
  cancelAutoNextTimer();
  isAudioPlayingPhase = true;
  isUserReplayPhase = true;

  const badgeElem = document.getElementById("timer-badge");
  if (badgeElem) {
    badgeElem.classList.remove("warning", "danger", "preview");
    badgeElem.classList.add("waiting");
    badgeElem.textContent = "🎧 聆聽中...";
  }
  playCurrentAudio(() => {
    isAudioPlayingPhase = false;
    isUserReplayPhase = false;
    if (!isPaused && isQuizActive && !isAnswering) {
      updateAudioReplayButton();
      resumeQuestionTimer();
    }
  }, true);
}

function updateAudioReplayButton() {
  const btn = document.getElementById("play-audio-btn");
  if (!btn) return;
  if (isAnswering || isPreviewPhase || isAudioPlayingPhase) {
    btn.disabled = true;
    btn.textContent = audioReplayRemaining > 0 ? `🔊 重聽音訊 (剩餘: ${audioReplayRemaining}次)` : "🔇 重聽次數已用完";
    return;
  }
  if (audioReplayRemaining > 0) {
    btn.disabled = false;
    btn.textContent = `🔊 重聽音訊 (剩餘: ${audioReplayRemaining}次)`;
  } else {
    btn.disabled = true;
    btn.textContent = "🔇 重聽次數已用完";
  }
}

function playCurrentAudio(onFinishedCallback, useFullAudio = false) {
  const q = currentQuestions[currentIdx];
  if (!q || !q.audioText) {
    if (onFinishedCallback) onFinishedCallback();
    return;
  }
  const targetSpeechText = (useFullAudio && q.fullAudioText) ? q.fullAudioText : q.audioText;
  if (q.repeat && !useFullAudio) {
    currentPlayPhase = 1;
    playSpeech(targetSpeechText, () => {
      if (isPaused) return;
      audioTimer = setTimeout(() => {
        if (isPaused) return;
        currentPlayPhase = 2;
        playSpeech(targetSpeechText, () => {
          currentPlayPhase = 0;
          if (onFinishedCallback) onFinishedCallback();
        });
      }, 800);
    });
  } else {
    currentPlayPhase = 1;
    playSpeech(targetSpeechText, () => {
      currentPlayPhase = 0;
      if (onFinishedCallback) onFinishedCallback();
    });
  }
}

function loadQuestion() {
  stopAllAudio();
  cancelAutoNextTimer();
  stopQuestionTimer();
  isAnswering = false;
  isPreviewPhase = false;
  isAudioPlayingPhase = false;
  isUserReplayPhase = false;
  setPreviewLock(false);
  timeLeft = getTotalTime();
  pausedTimeLeft = timeLeft;

  if ('speechSynthesis' in window && window.speechSynthesis.paused) window.speechSynthesis.resume();
  if (!currentQuestions || currentQuestions.length === 0 || !currentQuestions[currentIdx]) return;

  const q = currentQuestions[currentIdx];
  const qMod = getEffectiveModule(q);
  const isBlind = isBlindListeningQuestion(q);
  audioReplayRemaining = 1;

  const audioControls = document.getElementById("audio-ctrl-group");
  const listenHint = document.getElementById("listen-hint");
  if (qMod === "grammar") {
    audioControls.style.display = "none";
    listenHint.textContent = "✏️ 請閱讀題目，選出最適當的答案：";
  } else if (qMod === "reading") {
    audioControls.style.display = "none";
    listenHint.textContent = `📰 ${q.part || "閱讀測驗"}：請仔細閱讀短文或圖片後作答：`;
  } else if (qMod === "vocab") {
    audioControls.style.display = "flex";
    listenHint.textContent = "🔊 進入題目自動發音，也可手動點擊：";
  } else {
    audioControls.style.display = "flex";
    listenHint.textContent = "🎧 聽力播放中，請仔細聆聽並選出正確答案：";
  }

  document.getElementById("q-index").textContent = currentIdx + 1;
  document.getElementById("total-q").textContent = currentQuestions.length;
  document.getElementById("display-prompt").textContent = getMaskedBlindPrompt(q);
  document.getElementById("feedback").textContent = "";
  document.getElementById("tip-box").style.display = "none";
  document.getElementById("next-btn").style.display = "none";

  const passageBox = document.getElementById("reading-passage-box");
  if (passageBox) {
    if (q.passage) {
      passageBox.innerHTML = formatReadingPassageHtml(q.passage);
      passageBox.style.display = "block";
    } else {
      passageBox.innerHTML = "";
      passageBox.style.display = "none";
    }
  }

  const imgContainer = document.getElementById("question-image-container");
  const sceneBox = document.getElementById("scene-hint-box");
  if (q.svgData) {
    imgContainer.innerHTML = q.svgData;
    imgContainer.style.display = "block";
    if (q.sceneHint && (q.part || "").includes("Part 1")) {
      const cleanHint = q.sceneHint.replace(/（[^（）]*）/g, "").replace(/\([^()]*\)/g, "");
      sceneBox.textContent = `🖼 畫面描述：${cleanHint}`;
      sceneBox.style.display = "block";
    } else {
      sceneBox.style.display = "none";
    }
  } else {
    imgContainer.innerHTML = "";
    imgContainer.style.display = "none";
    if (q.sceneHint && !isBlind) {
      sceneBox.textContent = `🖼 畫面提示：${q.sceneHint}`;
      sceneBox.style.display = "block";
    } else {
      sceneBox.style.display = "none";
    }
  }

  const container = document.getElementById("options-container");
  container.innerHTML = "";
  const letters = ["A", "B", "C", "D"];
  q.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className = "opt-btn";
    btn.id = `opt-btn-${idx}`;
    let kkHtml = "";
    if (qMod === "vocab" && !q.isMeaningQuestion && q.kkList && q.kkList[idx]) {
      kkHtml = `<span class="kk-badge">${q.kkList[idx]}</span>`;
    }
    btn.innerHTML = `<b>(${letters[idx]})</b> ${opt} ${kkHtml}`;
    btn.onclick = () => checkAnswer(idx, btn, q.ans);
    container.appendChild(btn);
  });

  if (qMod === "listening") {
    updateAudioReplayButton();
    startPreviewCountdown(() => {
      isAudioPlayingPhase = true;
      updateAudioReplayButton();
      const badgeElem = document.getElementById("timer-badge");
      if (badgeElem) {
        badgeElem.classList.remove("preview");
        badgeElem.classList.add("waiting");
        badgeElem.textContent = "🎧 聆聽中...";
      }
      playCurrentAudio(() => {
        isAudioPlayingPhase = false;
        if (!isPaused && isQuizActive && !isAnswering) {
          updateAudioReplayButton();
          startQuestionTimer();
        }
      });
    });
  } else if (qMod === "vocab") {
    isAudioPlayingPhase = true;
    updateAudioReplayButton();
    const badgeElem = document.getElementById("timer-badge");
    if (badgeElem) {
      badgeElem.classList.remove("preview", "warning", "danger");
      badgeElem.classList.add("waiting");
      badgeElem.textContent = "🎧 聆聽中...";
    }
    let hasStartedTimer = false;
    const triggerTimer = () => {
      if (hasStartedTimer) return;
      hasStartedTimer = true;
      isAudioPlayingPhase = false;
      if (!isPaused && isQuizActive && !isAnswering) {
        updateAudioReplayButton();
        startQuestionTimer();
      }
    };
    playCurrentAudio(triggerTimer);
    audioTimer = setTimeout(triggerTimer, 1500);
  } else {
    const badgeElem = document.getElementById("timer-badge");
    if (badgeElem) badgeElem.classList.remove("waiting", "preview");
    startQuestionTimer();
  }
}

function nextQuestion() {
  stopAllAudio();
  cancelAutoNextTimer();
  stopQuestionTimer();
  currentIdx++;
  if (currentIdx < currentQuestions.length) {
    loadQuestion();
  } else {
    isQuizActive = false;
    isAudioPlayingPhase = false;
    document.getElementById("quiz-active-area").style.display = "none";
    const finalScore = Math.round((correctCount / currentQuestions.length) * 100);
    document.getElementById("final-score").textContent = finalScore;
    document.getElementById("result-screen").style.display = "flex";
    const restartBtn = document.getElementById("result-restart-btn");
    if (restartBtn) restartBtn.textContent = isMistakeMode ? "🔄 繼續重測錯題" : "🔄 重新隨機測驗";
    if (finalScore >= 80) playSfxVictory();
    if (finalScore === 100) unlockBadge("perfect");
    unlockBadge("first");
    updateStreakOnQuizComplete();
    recordScoreHistory(finalScore);

    let moduleName = "核心單字 (B級綜合測驗)";
    if (currentModule === "grammar") moduleName = "重點文法測驗";
    if (currentModule === "listening") moduleName = `官方聽力 (${currentListeningStage})`;
    if (currentModule === "reading") moduleName = `官方閱讀測驗 (${currentReadingStage})`;
    if (isMistakeMode) moduleName = "錯題專項重測";
    sendSessionSummaryToGoogleForm(moduleName, finalScore, currentQuestions.length, correctCount);
  }
}

renderGamifyStatus();
setupStartScreen();

// ===== 重點文法規則總複習 (38大考點) =====
let currentGrammarStage = "quiz";
let currentGrammarCategory = "all";
let grammarSearchQuery = "";

const GRAMMAR_RULES_DATA = [
  {
    "tag": 0,
    "cat": "時間與頻率",
    "title": "時間介系詞：具體鐘點 (at)",
    "rule": "具體幾點幾分（如 6:30 a.m.、noon、night）前面一律使用介系詞 at。",
    "example": "The school bus arrives at 7:15 a.m.",
    "trap": "on 用於星期/日期，in 用於月份/季節，for 用於一段時間長度。"
  },
  {
    "tag": 1,
    "cat": "時間與頻率",
    "title": "時間介系詞：特定星期與早中晚 (on)",
    "rule": "特定星期或某一天的早晨/下午/晚上（如 Monday morning）一律使用 on。",
    "example": "We have an English contest on Monday morning.",
    "trap": "單純寫「在早上」用 in the morning，但加上星期（Monday morning）必須改用 on。"
  },
  {
    "tag": 2,
    "cat": "時間與頻率",
    "title": "時間介系詞：月份與季節 (in)",
    "rule": "較長的時間區間，如月份（January）、季節（summer）、年份前面使用 in。",
    "example": "Many families love to travel in summer.",
    "trap": "單純季節用 in，不可用 at 或 on。"
  },
  {
    "tag": 3,
    "cat": "時態與動詞",
    "title": "現在進行式：單數主詞 (is + V-ing)",
    "rule": "出現 Look!、Listen!、now 等提示詞時，表示此時此刻正在發生，單數主詞用 is + V-ing。",
    "example": "Listen! The baby is crying in the room.",
    "trap": "不能漏掉 be 動詞（is），也不可與表習慣的現在簡單式混淆。"
  },
  {
    "tag": 4,
    "cat": "時態與動詞",
    "title": "現在進行式：複數主詞 (are + V-ing)",
    "rule": "主詞為複數（The boys、They、A and B）且句尾有 right now / now 時，用 are + V-ing。",
    "example": "Look over there! The boys are playing basketball right now.",
    "trap": "不可誤用單數 is，進行式也不可少了 be 動詞。"
  },
  {
    "tag": 5,
    "cat": "名詞與數量",
    "title": "不可數名詞數量疑問詞 (How much)",
    "rule": "sugar、milk、oil、butter、water、money、time 等不可數名詞，詢問數量用 How much。",
    "example": "How much sugar does Mom need for cooking?",
    "trap": "不可用 How many 詢問不可數名詞。"
  },
  {
    "tag": 6,
    "cat": "名詞與數量",
    "title": "可數名詞數量疑問詞 (How many)",
    "rule": "pillows、cookies、tables、rooms 等可數名詞複數，詢問數量用 How many。",
    "example": "How many cookies can you see on the table?",
    "trap": "How many 後面要接可數複數名詞，不可用 How much。"
  },
  {
    "tag": 7,
    "cat": "助動詞與情態",
    "title": "助動詞問句：還原原形 (Does ... V)",
    "rule": "問句開頭已有助動詞 Does（承擔三單變化）時，後方主要動詞必須還原為原形動詞。",
    "example": "Does Susan study hard every day after school?",
    "trap": "不可再把動詞加 s 或改為過去式。"
  },
  {
    "tag": 8,
    "cat": "時態與動詞",
    "title": "現在簡單式：三單動詞加 s/es",
    "rule": "主詞為第三人稱單數（He/She/It/單數人名），且有 always / every day 等習慣字詞時，動詞字尾加 s 或 es。",
    "example": "Henry always plays basketball on weekends.",
    "trap": "不可漏掉字尾 s/es，也不可在沒有 be 動詞時單獨使用 V-ing。"
  },
  {
    "tag": 9,
    "cat": "時間與頻率",
    "title": "頻率副詞語意與位置",
    "rule": "頻率高低：always(100%) > usually(80%) > often(60%) > sometimes(40%) > rarely(10%) > never(0%)。位置通常在 be 動詞之後、一般動詞之前。",
    "example": "Tina is polite. She is never rude to teachers.",
    "trap": "rarely 代表「極少但有發生」，never 代表「完全沒有（0%）」。"
  },
  {
    "tag": 10,
    "cat": "介系詞與片語",
    "title": "空間介系詞：兩者之間 (between A and B)",
    "rule": "表示位於兩個建築物或物品的正中間，固定使用 between A and B。",
    "example": "The bank is between the library and the park.",
    "trap": "next to / beside / behind 只接單一地點，不搭配 ... and ...。"
  },
  {
    "tag": 11,
    "cat": "句型與連接詞",
    "title": "否定祈使句：Don't + 原形動詞",
    "rule": "勸阻或禁止別人做某事，句首使用 Don't + 原形動詞。",
    "example": "Don't run in the hallway! It is very dangerous.",
    "trap": "祈使句對象是 you，不可用 Doesn't 或直接用 Not 開頭。"
  },
  {
    "tag": 12,
    "cat": "疑問詞與簡答",
    "title": "疑問詞：詢問所有權 (Whose)",
    "rule": "詢問物品「是誰的」，使用 Whose + 名詞；答句常搭配 belongs to 或所有格。",
    "example": "Whose pillow is this on the sofa?",
    "trap": "Who 問「誰」，後面不能直接修飾名詞。"
  },
  {
    "tag": 13,
    "cat": "助動詞與情態",
    "title": "情態助動詞：can 後接原形動詞",
    "rule": "助動詞 can / cannot (can't) 後方動詞一律使用原形，不論主詞是否為第三人稱單數。",
    "example": "Frank can play the guitar very well.",
    "trap": "can 後面絕對不能加 s、ing 或過去式。"
  },
  {
    "tag": 14,
    "cat": "助動詞與情態",
    "title": "義務情態：三單 have to 變化 (has to)",
    "rule": "表示「必須」，第三人稱單數主詞（he/she/it/單數人名）需將 have to 改為 has to + 原形動詞。",
    "example": "Susan has to finish her homework before dinner.",
    "trap": "不可誤用 have to，也不能改為進行式 is having。"
  },
  {
    "tag": 15,
    "cat": "名詞與數量",
    "title": "不規則名詞複數變化",
    "rule": "常見不規則複數：child→children、man→men、woman→women、tooth→teeth、foot→feet。",
    "example": "There are three children playing in the park.",
    "trap": "這些字不可直接加 s（如 childs、mans 皆為錯誤）。"
  },
  {
    "tag": 16,
    "cat": "名詞與數量",
    "title": "量詞片語：不可數名詞計量",
    "rule": "不可數名詞（milk、water、shampoo）加上容器量詞時，複數 s 要加在容器名詞上，並加上 of。",
    "example": "Mom bought two bottles of milk.",
    "trap": "量詞數量大於 1 時，不可漏掉 s 或 of（bottle of 是錯的）。"
  },
  {
    "tag": 17,
    "cat": "時態與動詞",
    "title": "過去簡單式：過去時間副詞",
    "rule": "句中含有 yesterday、last night、ago 等過去時間副詞時，動詞必須使用過去式。",
    "example": "Henry cleaned the room yesterday afternoon.",
    "trap": "不可使用現在式原形或三單加 s。"
  },
  {
    "tag": 18,
    "cat": "助動詞與情態",
    "title": "過去式助動詞問句：Did ... 原形動詞",
    "rule": "問句開頭已有過去式助動詞 Did 時，後方主要動詞必須還原為原形動詞。",
    "example": "Did you wash dishes last night? Yes, I did.",
    "trap": "不可在 Did 後面再用過去式動詞。"
  },
  {
    "tag": 19,
    "cat": "代名詞與所有格",
    "title": "受格代名詞：置於動詞或介系詞後",
    "rule": "動詞（help、call、like）或介系詞（to、with）後面必須接「受格」：me、you、him、her、us、them。",
    "example": "This box is too big. Can you help me?",
    "trap": "不可把主格（I、he、she、we、they）放在動詞或介系詞後。"
  },
  {
    "tag": 20,
    "cat": "名詞與數量",
    "title": "存在句：There is / There are",
    "rule": "表示「某地方有某物」用 There is（接單數或不可數名詞）/ There are（接複數名詞）；看 be 動詞後第一個名詞決定。",
    "example": "There is some milk and two apples on the table.",
    "trap": "不可說成 There have 或 There has。"
  },
  {
    "tag": 21,
    "cat": "名詞與數量",
    "title": "否定句與疑問句用 any",
    "rule": "some 用於肯定句；否定句（not / don't / isn't / aren't）與疑問句通常改用 any。",
    "example": "There aren't any pictures on the wall.",
    "trap": "複數或不可數名詞在否定句中不可用 a 或 one，通常也不用 some。"
  },
  {
    "tag": 22,
    "cat": "句型與連接詞",
    "title": "連接詞：因果關係 (because)",
    "rule": "because（因為）後面要接「原因」子句。",
    "example": "Kathy is thin because she runs every day.",
    "trap": "so（所以）後面才是接「結果」，兩者方向相反。"
  },
  {
    "tag": 23,
    "cat": "句型與連接詞",
    "title": "連接詞：轉折相反 (but)",
    "rule": "but（但是）用來連接前後意思相反或出乎意料的兩個句子。",
    "example": "Frank can play the guitar, but he cannot drive a car.",
    "trap": "前後不是因果關係，不可誤用 so 或 because。"
  },
  {
    "tag": 24,
    "cat": "介系詞與片語",
    "title": "授與動詞：給某人某物 (… to someone)",
    "rule": "give、lend、show、send、pass + 物品 + to + 人，表示把東西交到某人手上。",
    "example": "Please give that storybook to me.",
    "trap": "for 通常搭配 buy、make 這類「替某人做／買」的動詞。"
  },
  {
    "tag": 25,
    "cat": "時態與動詞",
    "title": "喜好動詞後接動名詞 (like + V-ing)",
    "rule": "like 後面若要直接接另一個動作，通常改為 V-ing（動名詞）。",
    "example": "Henry really likes swimming in summer.",
    "trap": "like 後面不能接加 s 的動詞或過去式；invite 要去 e 再加 ing。"
  },
  {
    "tag": 26,
    "cat": "疑問詞與簡答",
    "title": "疑問詞：詢問頻率 (How often)",
    "rule": "回答為 Once a week、Twice a month、Every day（多常一次）時，問句用 How often。",
    "example": "How often do you practice the piano? Twice a week.",
    "trap": "How many 問數量、How much 問價錢、How long 問時間長度。"
  },
  {
    "tag": 27,
    "cat": "句型與連接詞",
    "title": "肯定祈使句：原形動詞開頭",
    "rule": "請別人或指示別人做某事時，句首直接用「原形動詞」開頭。",
    "example": "Brush your teeth before you go to bed.",
    "trap": "句首不可加 s、不可用 V-ing，也不可用 To + V。"
  },
  {
    "tag": 28,
    "cat": "時間與頻率",
    "title": "時間讀法：half past / quarter past / quarter to",
    "rule": "30 分用 half past；15 分用 a quarter past；45 分用 a quarter to（差 15 分到下一個整點）。",
    "example": "It's 4:45. = It is a quarter to five.",
    "trap": "聽到 to 代表「還沒到」那個整點（4:45 是 a quarter to five，不是 four）。"
  },
  {
    "tag": 29,
    "cat": "疑問詞與簡答",
    "title": "簡答一致：問句用什麼開頭，簡答就用什麼",
    "rule": "Do→do/don't、Does→does/doesn't、Can→can/can't、Is there→there is、Are you→I am。",
    "example": "Do you have to go on time? No, I don't.",
    "trap": "Do you have to... 是一般動詞問句，不可回答 No, I haven't。"
  },
  {
    "tag": 30,
    "cat": "介系詞與片語",
    "title": "固定片語與介系詞（閱讀 P1&P2 強化）",
    "rule": "常見固定搭配：on time（準時）、important for（對…重要）、for sale（出售中）、go to the doctor（看醫生）、on the corner（在轉角）、next to（在旁邊）、take off（脫下）、go into（走進）、go to school（去上學）。",
    "example": "We have to be in the classroom on time.",
    "trap": "這些介系詞為固定慣用語，不可隨意替換。"
  },
  {
    "tag": 31,
    "cat": "名詞與數量",
    "title": "序數用法：the + 序數 + 名詞",
    "rule": "定冠詞 the 或所有格後面表達「第幾個／順序」時，要使用序數（first、second、third、sixth、ninth）。",
    "example": "Amy is the sixth person in the line.",
    "trap": "one/nine 是基數（數量），twice 是頻率（兩次），不能用來表示順序。"
  },
  {
    "tag": 32,
    "cat": "代名詞與所有格",
    "title": "所有格形容詞：置於名詞前",
    "rule": "名詞前面表達「誰的」，必須使用所有格：my、your、his、her、our、their。",
    "example": "We are doing our homework together.",
    "trap": "主格（we/I）與受格（us/me）不可直接放在名詞前面。"
  },
  {
    "tag": 33,
    "cat": "時態與動詞",
    "title": "複數主詞與進行式一致 (children / A and B)",
    "rule": "不規則複數名詞（children、men、women）或 A and B（Jessie and her friend）皆為複數主詞，be 動詞必須用 are。",
    "example": "The children are playing in the park now.",
    "trap": "children 字尾沒有 s，但仍是複數，不可配 is playing。"
  },
  {
    "tag": 34,
    "cat": "時態與動詞",
    "title": "三單動詞拼字變化 (-s / -es / -ies)",
    "rule": "一般加 s（reads、speaks）；字尾 o / s / x / ch / sh 加 es（goes、brushes、stretches）；字尾「子音 + y」去 y 加 ies（studies）。",
    "example": "She studies English every day.",
    "trap": "不可拼成 studys 或 brushs；Right now 出現時要改用進行式 is teaching。"
  },
  {
    "tag": 35,
    "cat": "時態與動詞",
    "title": "對等動詞時態一致 (A and B)",
    "rule": "同一句中由 and 連接的兩個或多個動詞，時態與主詞變化必須保持一致。",
    "example": "He yawns, stretches, and gets out of bed.",
    "trap": "前面的動詞加了 s/es，後面的動詞不可突然變成原形或過去式。"
  },
  {
    "tag": 36,
    "cat": "疑問詞與簡答",
    "title": "疑問詞辨析：When / Where / What",
    "rule": "When 問時間（at ten o'clock / On Fridays）；Where 問地點（next to the school）；What 問事物（comic books）。",
    "example": "When do you have P.E. class? At ten o'clock.",
    "trap": "先看答句回答的是時間、地點還是物品，再決定疑問詞。"
  },
  {
    "tag": 37,
    "cat": "名詞與數量",
    "title": "不可數修飾詞與存在句進階 (much / There is/are)",
    "rule": "time 為不可數名詞，肯定句表「充裕的時間」用 much；no class 為單數用 There is；some noises 為複數用 There are。",
    "example": "Suddenly, there are some noises outside.",
    "trap": "不可用 many 修飾不可數名詞 time；看到 noises 字尾有 s 要配 are。"
  }
];

function switchGrammarStageSafe(stage) {
  if (!confirmLeaveCurrentQuiz()) return;
  isQuizActive = false;
  isAnswering = false;
  isPaused = false;
  isAudioPlayingPhase = false;
  document.getElementById("pause-overlay").style.display = "none";
  switchGrammarStage(stage);
}

function switchGrammarStage(stage) {
  stopAllAudio();
  cancelAutoNextTimer();
  stopQuestionTimer();
  currentGrammarStage = stage;
  const subBtns = document.querySelectorAll("#grammar-subnav .sub-btn");
  subBtns.forEach(b => b.classList.remove("active"));
  if (stage === "review") {
    if (subBtns[1]) subBtns[1].classList.add("active");
    renderGrammarReviewScreen();
  } else {
    if (subBtns[0]) subBtns[0].classList.add("active");
    setupStartScreen();
  }
}

function renderGrammarCategoryButtons() {
  const container = document.getElementById("grammar-cat-filters");
  if (!container) return;
  const counts = { all: GRAMMAR_RULES_DATA.length };
  GRAMMAR_RULES_DATA.forEach(r => {
    counts[r.cat] = (counts[r.cat] || 0) + 1;
  });
  container.innerHTML = "";
  Object.keys(counts).forEach(cat => {
    const btn = document.createElement("button");
    btn.className = "vocab-cat-btn" + (currentGrammarCategory === cat ? " active" : "");
    btn.textContent = (cat === "all" ? "全部顯示" : cat) + ` (${counts[cat]})`;
    btn.onclick = () => {
      currentGrammarCategory = cat;
      renderGrammarCategoryButtons();
      renderGrammarRulesList();
    };
    container.appendChild(btn);
  });
}

function onGrammarSearchInput(val) {
  grammarSearchQuery = (val || "").trim().toLowerCase();
  renderGrammarRulesList();
}

function renderGrammarRulesList() {
  const container = document.getElementById("grammar-rules-container");
  const countElem = document.getElementById("grammar-review-count");
  if (!container) return;

  const filtered = GRAMMAR_RULES_DATA.filter(r => {
    const matchCat = (currentGrammarCategory === "all") || (r.cat === currentGrammarCategory);
    if (!matchCat) return false;
    if (!grammarSearchQuery) return true;
    const text = (r.title + " " + r.rule + " " + r.example + " " + r.trap).toLowerCase();
    return text.includes(grammarSearchQuery);
  });

  if (countElem) countElem.textContent = `顯示 ${filtered.length} / ${GRAMMAR_RULES_DATA.length} 條`;

  container.innerHTML = "";
  if (filtered.length === 0) {
    container.innerHTML = `<div style="color:#64748b; padding:20px; text-align:center;">找不到符合條件的文法規則</div>`;
    return;
  }

  filtered.forEach(r => {
    const card = document.createElement("div");
    card.className = "grammar-rule-card";
    const safeEx = r.example.replace(/'/g, "\\'");
    card.innerHTML = `
      <div class="grammar-rule-header">
        <span class="grammar-rule-title">#${r.tag + 1} ${r.title}</span>
        <span class="grammar-cat-pill">${r.cat}</span>
      </div>
      <div class="guide-item-desc" style="margin-bottom:8px;">${r.rule}</div>
      <div class="guide-item-sample" style="margin-bottom:8px;">
        <span>🗣️ 例句：<b>${r.example}</b></span>
        <button class="play-sample-btn" onclick="playSpeech('${safeEx}')">🔊 聽例句</button>
      </div>
      <div class="guide-trap-box">⚠️ 常見陷阱：${r.trap}</div>
    `;
    container.appendChild(card);
  });
}

function renderGrammarReviewScreen() {
  isQuizActive = false;
  isAudioPlayingPhase = false;
  stopAllAudio();
  cancelAutoNextTimer();
  stopQuestionTimer();
  hideAllScreens();
  const screen = document.getElementById("grammar-review-screen");
  if (screen) screen.style.display = "flex";
  renderGrammarCategoryButtons();
  renderGrammarRulesList();
}
// =========================================
