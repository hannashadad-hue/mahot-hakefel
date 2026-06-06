const AVATARS = {
  boy: { name: "הילד האמיץ", img: "hero_boy.png" },
  dino: { name: "הדינוזאור האמיץ", img: "hero_dinosaur.png" }
};

const BOARD1 = "board_level_1.png";
const BOARD2 = "board_level_2.png";
const STAGE1_POSITIONS = [{"x": 18.8, "y": 23.3}, {"x": 28.7, "y": 23.3}, {"x": 38.6, "y": 23.3}, {"x": 48.9, "y": 23.3}, {"x": 59.9, "y": 23.3}, {"x": 69.8, "y": 23.3}, {"x": 78.3, "y": 23.3}, {"x": 86.9, "y": 23.3}, {"x": 86.3, "y": 49.0}, {"x": 69.6, "y": 49.0}, {"x": 45.0, "y": 49.0}, {"x": 33.3, "y": 49.0}, {"x": 22.3, "y": 49.0}, {"x": 10.2, "y": 49.0}, {"x": 18.0, "y": 79.6}, {"x": 28.8, "y": 79.6}, {"x": 39.0, "y": 79.6}, {"x": 50.7, "y": 79.6}, {"x": 62.7, "y": 79.6}, {"x": 73.5, "y": 79.6}];
const STAGE2_POSITIONS = [{"x": 6.6, "y": 44.0}, {"x": 25.8, "y": 48.0}, {"x": 41.3, "y": 31.5}, {"x": 48.3, "y": 56.3}, {"x": 62.8, "y": 56.3}, {"x": 69.9, "y": 75.8}];
const STAGE2_FINISH = {"x": 84.8, "y": 48.2};
const STAGE1_QUESTIONS = [{"type": "groups", "g": 2, "i": 1, "icon": "🍎", "answer": 2, "title": "2 קבוצות של 1 = ?", "options": [1, 2, 3]}, {"type": "groups", "g": 1, "i": 2, "icon": "⭐", "answer": 2, "title": "1 קבוצה של 2 = ?", "options": [1, 2, 4]}, {"type": "groups", "g": 2, "i": 2, "icon": "🔵", "answer": 4, "title": "2 קבוצות של 2 = ?", "options": [2, 4, 6]}, {"type": "groups", "g": 3, "i": 1, "icon": "🌸", "answer": 3, "title": "3 קבוצות של 1 = ?", "options": [2, 3, 4]}, {"type": "groups", "g": 1, "i": 3, "icon": "🪙", "answer": 3, "title": "1 קבוצה של 3 = ?", "options": [1, 3, 6]}, {"type": "groups", "g": 3, "i": 2, "icon": "💜", "answer": 6, "title": "3 קבוצות של 2 = ?", "options": [5, 6, 7]}, {"type": "groups", "g": 2, "i": 3, "icon": "🔺", "answer": 6, "title": "2 קבוצות של 3 = ?", "options": [5, 6, 8]}, {"type": "groups", "g": 3, "i": 3, "icon": "💎", "answer": 9, "title": "3 קבוצות של 3 = ?", "options": [6, 9, 12]}, {"type": "groups", "g": 2, "i": 1, "icon": "🟢", "answer": 2, "title": "2 קבוצות של 1 = ?", "options": [1, 2, 4]}, {"type": "groups", "g": 3, "i": 2, "icon": "🍓", "answer": 6, "title": "3 קבוצות של 2 = ?", "options": [4, 6, 8]}, {"type": "direct", "a": 1, "b": 2, "answer": 2, "title": "1 × 2 = ?", "options": [1, 2, 3]}, {"type": "direct", "a": 2, "b": 1, "answer": 2, "title": "2 × 1 = ?", "options": [1, 2, 4]}, {"type": "direct", "a": 2, "b": 2, "answer": 4, "title": "2 × 2 = ?", "options": [2, 4, 6]}, {"type": "direct", "a": 3, "b": 1, "answer": 3, "title": "3 × 1 = ?", "options": [1, 3, 6]}, {"type": "direct", "a": 1, "b": 3, "answer": 3, "title": "1 × 3 = ?", "options": [1, 2, 3]}, {"type": "direct", "a": 2, "b": 3, "answer": 6, "title": "2 × 3 = ?", "options": [5, 6, 8]}, {"type": "direct", "a": 3, "b": 2, "answer": 6, "title": "3 × 2 = ?", "options": [4, 6, 9]}, {"type": "direct", "a": 3, "b": 3, "answer": 9, "title": "3 × 3 = ?", "options": [6, 9, 12]}, {"type": "direct", "a": 2, "b": 2, "answer": 4, "title": "2 × 2 = ?", "options": [2, 4, 8]}, {"type": "direct", "a": 3, "b": 2, "answer": 6, "title": "3 × 2 = ?", "options": [5, 6, 7]}];
const STAGE2_QUESTIONS = [{"title": "אמא רוצה לתת לכל ילד 2 עוגיות. יש לה 2 ילדים. כמה עוגיות היא צריכה?", "visual": "👦🍪🍪 &nbsp;&nbsp; 👧🍪🍪", "options": [2, 4, 6], "answer": 4}, {"title": "יש 3 ילדים. כל ילד מקבל מדבקה אחת. כמה מדבקות צריך?", "visual": "🧒⭐ &nbsp;&nbsp; 🧒⭐ &nbsp;&nbsp; 🧒⭐", "options": [1, 3, 4], "answer": 3}, {"title": "יש 2 צלחות. על כל צלחת יש 3 עוגיות. כמה עוגיות יש ביחד?", "visual": "🍽️🍪🍪🍪 &nbsp;&nbsp; 🍽️🍪🍪🍪", "options": [3, 5, 6], "answer": 6}, {"title": "יש 3 שקיות. בכל שקית יש 2 סוכריות. כמה סוכריות יש?", "visual": "🛍️🍬🍬 &nbsp;&nbsp; 🛍️🍬🍬 &nbsp;&nbsp; 🛍️🍬🍬", "options": [5, 6, 8], "answer": 6}, {"title": "יש 2 קופסאות. בכל קופסה יש צעצוע אחד. כמה צעצועים יש?", "visual": "📦🧸 &nbsp;&nbsp; 📦🧸", "options": [1, 2, 3], "answer": 2}, {"title": "יש 3 סלים. בכל סל יש 3 תפוחים. כמה תפוחים יש בסך הכול?", "visual": "🧺🍎🍎🍎 &nbsp;&nbsp; 🧺🍎🍎🍎 &nbsp;&nbsp; 🧺🍎🍎🍎", "options": [6, 9, 12], "answer": 9}];

const introScreen = document.getElementById("introScreen");
const gameScreen = document.getElementById("gameScreen");
const beginBtn = document.getElementById("beginBtn");
const charCards = Array.from(document.querySelectorAll(".charCard"));
const boardImg = document.getElementById("boardImg");
const token = document.getElementById("token");
const openQuestionBtn = document.getElementById("openQuestionBtn");
const fullScreenBtn = document.getElementById("fullScreenBtn");
const questionOverlay = document.getElementById("questionOverlay");
const transitionOverlay = document.getElementById("transitionOverlay");
const finishOverlay = document.getElementById("finishOverlay");
const badgeStage = document.getElementById("badgeStage");
const badgeStation = document.getElementById("badgeStation");
const questionText = document.getElementById("questionText");
const visualBox = document.getElementById("visualBox");
const optionsBox = document.getElementById("optionsBox");
const feedback = document.getElementById("feedback");
const stageTitle = document.getElementById("stageTitle");
const stageSubtitle = document.getElementById("stageSubtitle");
const stageNumberText = document.getElementById("stageNumberText");
const stationText = document.getElementById("stationText");
const goalText = document.getElementById("goalText");
const progressBar = document.getElementById("progressBar");
const statusText = document.getElementById("statusText");
const scoreTotal = document.getElementById("scoreTotal");
const selectedHeroImg = document.getElementById("selectedHeroImg");
const selectedHeroName = document.getElementById("selectedHeroName");
const finishHeroImg = document.getElementById("finishHeroImg");
const finishHeroName = document.getElementById("finishHeroName");
const goStage2Btn = document.getElementById("goStage2Btn");
const playAgainBtn = document.getElementById("playAgainBtn");

let selectedAvatar = null;
let currentStage = 1;
let currentIndex = 0;
let totalScore = 0;
let locked = false;

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

charCards.forEach(card => {
  card.addEventListener("click", () => {
    charCards.forEach(c => c.classList.remove("selected"));
    card.classList.add("selected");
    selectedAvatar = card.dataset.avatar;
    beginBtn.disabled = false;
  });
});

beginBtn.addEventListener("click", startGame);
openQuestionBtn.addEventListener("click", openQuestion);
goStage2Btn.addEventListener("click", beginStage2);
playAgainBtn.addEventListener("click", resetAll);

fullScreenBtn.addEventListener("click", () => {
  const el = document.documentElement;
  if (!document.fullscreenElement && el.requestFullscreen) el.requestFullscreen();
  else if (document.exitFullscreen) document.exitFullscreen();
});

function startGame() {
  introScreen.classList.remove("active");
  gameScreen.classList.add("active");
  applyAvatar();
  currentStage = 1;
  currentIndex = 0;
  totalScore = 0;
  loadStage1();
  updateScore();
}

function applyAvatar() {
  const avatar = AVATARS[selectedAvatar];
  token.src = avatar.img;
  selectedHeroImg.src = avatar.img;
  selectedHeroName.textContent = avatar.name;
  finishHeroImg.src = avatar.img;
  finishHeroName.textContent = avatar.name;
}

function loadStage1() {
  boardImg.src = BOARD1;
  token.style.width = "10.5%";
  token.style.height = "auto";
  stageTitle.textContent = "שלב 1 – מסלול הכפל";
  stageSubtitle.textContent = "20 תחנות קלות: כפל ב־1, 2 או 3 והבנת קבוצות שוות.";
  stageNumberText.textContent = "1 / 2";
  goalText.textContent = "להבין קבוצות שוות";
  currentStage = 1;
  currentIndex = 0;
  setTokenPosition(STAGE1_POSITIONS[0]);
  updateStageStats();
  statusText.textContent = "שלב 1 התחיל! עובדים לאט על מהות הכפל: כמה קבוצות וכמה יש בכל קבוצה.";
}

function beginStage2() {
  transitionOverlay.classList.remove("show");
  boardImg.src = BOARD2;
  token.style.width = "10.2%";
  token.style.height = "auto";
  stageTitle.textContent = "שלב 2 – מצילים את הנסיכה";
  stageSubtitle.textContent = "6 תחנות של שאלות סיפור פשוטות בכפל בלבד.";
  stageNumberText.textContent = "2 / 2";
  goalText.textContent = "להגיע אל הנסיכה בטירה";
  currentStage = 2;
  currentIndex = 0;
  setTokenPosition(STAGE2_POSITIONS[0]);
  updateStageStats();
  statusText.textContent = "שלב 2 התחיל! עכשיו עונים על שאלות סיפור של כפל בלבד, מתקדמים במסלול ומגיעים לטירה.";
}

function getQuestions() {
  return currentStage === 1 ? STAGE1_QUESTIONS : STAGE2_QUESTIONS;
}

function updateStageStats() {
  const len = getQuestions().length;
  stationText.textContent = `${currentIndex + 1} / ${len}`;
  progressBar.style.width = `${(currentIndex / len) * 100}%`;
}

function updateScore() {
  scoreTotal.textContent = totalScore;
}

function setTokenPosition(pos) {
  token.style.left = pos.x + "%";
  token.style.top = pos.y + "%";
}

function renderStage1Visual(q) {
  if (q.type === "groups") {
    const groups = Array.from({ length: q.g }, () => {
      const inside = Array.from({ length: q.i }, () => q.icon).join(" ");
      return `<div class="groupItem">${inside}</div>`;
    }).join("");
    return `<div class="groupGrid">${groups}</div>`;
  }
  return `<div class="equation">${q.a} × ${q.b} = ?</div>`;
}

function renderStage2Visual(q) {
  return `<div class="storyVisual">${q.visual}</div>`;
}

function openQuestion() {
  if (locked) return;
  const q = getQuestions()[currentIndex];

  badgeStage.textContent = currentStage === 1 ? "שלב 1 – מהות הכפל" : "שלב 2 – שאלות סיפור";
  badgeStation.textContent = `תחנה ${currentIndex + 1}`;
  questionText.textContent = q.title;
  visualBox.innerHTML = currentStage === 1 ? renderStage1Visual(q) : renderStage2Visual(q);
  optionsBox.innerHTML = "";
  feedback.textContent = "";
  feedback.className = "feedback";

  const shuffledOptions = shuffleArray(q.options);
  shuffledOptions.forEach(opt => {
    const btn = document.createElement("button");
    btn.className = "optionBtn";
    btn.textContent = opt;
    btn.addEventListener("click", () => handleAnswer(opt));
    optionsBox.appendChild(btn);
  });

  questionOverlay.classList.add("show");
}

function handleAnswer(opt) {
  if (locked) return;
  const q = getQuestions()[currentIndex];

  if (opt === q.answer) {
    locked = true;
    totalScore += 1;
    updateScore();
    feedback.textContent = "נכון מאוד! 🎉";
    feedback.className = "feedback good";

    setTimeout(() => {
      questionOverlay.classList.remove("show");
      advanceGame();
      locked = false;
    }, 800);
  } else {
    feedback.textContent = "כמעט! נסו שוב 🙂";
    feedback.className = "feedback bad";
  }
}

function advanceGame() {
  const len = getQuestions().length;

  if (currentStage === 1) {
    if (currentIndex < len - 1) {
      currentIndex += 1;
      setTokenPosition(STAGE1_POSITIONS[currentIndex]);
      updateStageStats();
      statusText.textContent = "יפה מאוד! הדמות התקדמה. לחצו שוב על “פתח שאלה” לתחנה הבאה.";
    } else {
      progressBar.style.width = "100%";
      statusText.textContent = "סיימתם את שלב 1! עכשיו עוברים לשלב 2.";
      transitionOverlay.classList.add("show");
    }
  } else {
    if (currentIndex < len - 1) {
      currentIndex += 1;
      setTokenPosition(STAGE2_POSITIONS[currentIndex]);
      updateStageStats();
      statusText.textContent = "מעולה! עוד קצת והנסיכה תינצל. לחצו שוב על “פתח שאלה”.";
    } else {
      progressBar.style.width = "100%";
      setTokenPosition(STAGE2_FINISH);
      statusText.textContent = "יששש! הגעתם לטירה והצלתם את הנסיכה!";
      setTimeout(showFinish, 900);
    }
  }
}

function showFinish() {
  const avatar = AVATARS[selectedAvatar];
  document.getElementById("finishText").textContent =
    `עניתם נכון על ${totalScore} שאלות והצלחתם להביא את ${avatar.name} עד לנסיכה.`;
  finishOverlay.classList.add("show");
}

function resetAll() {
  finishOverlay.classList.remove("show");
  transitionOverlay.classList.remove("show");
  questionOverlay.classList.remove("show");
  charCards.forEach(c => c.classList.remove("selected"));
  selectedAvatar = null;
  beginBtn.disabled = true;
  introScreen.classList.add("active");
  gameScreen.classList.remove("active");
  currentStage = 1;
  currentIndex = 0;
  totalScore = 0;
  locked = false;
  token.src = AVATARS.boy.img;
  selectedHeroImg.src = AVATARS.boy.img;
  finishHeroImg.src = AVATARS.boy.img;
  selectedHeroName.textContent = AVATARS.boy.name;
  finishHeroName.textContent = AVATARS.boy.name;
  scoreTotal.textContent = "0";
  progressBar.style.width = "0%";
  statusText.textContent = "ברוכים הבאים! לחצו על “פתח שאלה” כדי להתחיל.";
}
