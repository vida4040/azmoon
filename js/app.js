const setupScreen = document.getElementById("setupScreen");
const examScreen = document.getElementById("examScreen");
const resultScreen = document.getElementById("resultScreen");
const examForm = document.getElementById("examForm");
const languageCard = document.getElementById("languageCard");
const timerText = document.getElementById("timerText");
const timerBox = document.querySelector(".timer-box");
const examMeta = document.getElementById("examMeta");
const progressText = document.getElementById("progressText");
const answeredText = document.getElementById("answeredText");
const progressBar = document.getElementById("progressBar");
const questionNavigator = document.getElementById("questionNavigator");
const questionsList = document.getElementById("questionsList");
const singleQuestionActions = document.getElementById("singleQuestionActions");
const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");
const submitButton = document.getElementById("submitButton");
const restartButton = document.getElementById("restartButton");

const scorePercent = document.getElementById("scorePercent");
const scoreFraction = document.getElementById("scoreFraction");
const correctCount = document.getElementById("correctCount");
const wrongCount = document.getElementById("wrongCount");
const emptyCount = document.getElementById("emptyCount");
const reviewRequiredCount = document.getElementById("reviewRequiredCount");
const usedTime = document.getElementById("usedTime");
const resultSubtitle = document.getElementById("resultSubtitle");
const reviewList = document.getElementById("reviewList");

const subjectLabels = {
  russian: "روسی",
  chemistry: "شیمی",
  biology: "زیست"
};

const languageLabels = {
  russian: "روسی",
  english: "انگلیسی"
};

const typeLabels = {
  mcq: "تستی",
  fill: "جاخالی",
  essay: "تشریحی",
  multipart: "چند قسمتی"
};

const optionLetters = ["A", "B", "C", "D"];

let state = {
  subject: "russian",
  language: "russian",
  pageMode: "multiple",
  currentIndex: 0,
  selectedTypes: ["mcq", "fill", "essay", "multipart"],
  questions: [],
  answers: [],
  totalTime: 30 * 60,
  timeLeft: 30 * 60,
  timerId: null,
  startedAt: null,
  finishedAt: null
};

function showScreen(screen) {
  [setupScreen, examScreen, resultScreen].forEach((item) => item.classList.remove("active"));
  screen.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function clampNumber(value, min, max, fallback) {
  const number = Number.parseInt(value, 10);
  if (Number.isNaN(number)) return fallback;
  return Math.min(max, Math.max(min, number));
}

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function normalizeText(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[.,،;؛:]/g, "")
    .replace(/\s+/g, " ");
}

function formatTimer(seconds) {
  const safeSeconds = Math.max(0, seconds);
  const hours = Math.floor(safeSeconds / 3600);
  const minutes = Math.floor((safeSeconds % 3600) / 60);
  const secs = safeSeconds % 60;

  if (hours > 0) {
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function formatElapsed(seconds) {
  const safeSeconds = Math.max(0, seconds);
  const minutes = Math.floor(safeSeconds / 60);
  const secs = safeSeconds % 60;

  if (minutes === 0) return `${secs} ثانیه`;
  if (secs === 0) return `${minutes} دقیقه`;
  return `${minutes} دقیقه و ${secs} ثانیه`;
}

function getQuestionPoints(question) {
  if (question.type === "multipart") return question.parts.length;
  if (question.points) return question.points;
  return 1;
}

function createEmptyAnswer(question) {
  if (question.type === "mcq") return { type: "mcq", selected: null };
  if (question.type === "fill") return { type: "fill", value: "" };
  if (question.type === "essay") return { type: "essay", value: "" };
  return {
    type: "multipart",
    parts: question.parts.map((part) => createEmptyAnswer(part))
  };
}

function isAnswerProvided(question, answer) {
  if (!answer) return false;
  if (question.type === "mcq") return answer.selected !== null;
  if (question.type === "fill" || question.type === "essay") return Boolean(answer.value && answer.value.trim());
  return question.parts.some((part, index) => isAnswerProvided(part, answer.parts[index]));
}

function answerStatus(question, answer) {
  if (!isAnswerProvided(question, answer)) return "empty";
  if (question.type === "essay") return "review";
  if (question.type === "multipart" && question.parts.some((part) => part.type === "essay")) return "review";
  const result = gradeQuestion(question, answer);
  return result.awarded === result.autoPoints ? "correct" : "wrong";
}

function updateChoiceStyles(groupName) {
  document.querySelectorAll(`input[name="${groupName}"]`).forEach((input) => {
    const wrapper = input.closest("label");
    if (wrapper) wrapper.classList.toggle("active", input.checked);
  });
}

function updateTypeStyles() {
  const selectedTypes = getSelectedTypes();
  document.querySelectorAll('input[name="questionTypes"]').forEach((input) => {
    const wrapper = input.closest("label");
    if (wrapper) wrapper.classList.toggle("active", input.checked);
  });
  document.getElementById("questionTypeHint").textContent = selectedTypes.length === 4
    ? "همه نوع سؤال‌ها فعال هستند."
    : `نوع‌های فعال: ${selectedTypes.map((type) => typeLabels[type]).join("، ")}`;
}

function handleSubjectChange() {
  const subject = document.querySelector('input[name="subject"]:checked').value;
  const needsLanguage = subject === "chemistry" || subject === "biology";
  languageCard.classList.toggle("hidden", !needsLanguage);

  updateChoiceStyles("subject");
  updateChoiceStyles("questionLanguage");
  updateChoiceStyles("pageMode");
}

function getSelectedTypes() {
  const checked = [...document.querySelectorAll('input[name="questionTypes"]:checked')].map((input) => input.value);
  if (checked.length > 0) return checked;

  const fallback = document.querySelector('input[name="questionTypes"][value="mcq"]');
  fallback.checked = true;
  return ["mcq"];
}

function getFilteredQuestions(subject, language, selectedTypes = getSelectedTypes()) {
  const source = QUESTION_BANK[subject][language] || [];
  return source.filter((question) => selectedTypes.includes(question.type));
}

function getAvailableCount(subject, language, selectedTypes = getSelectedTypes()) {
  return getFilteredQuestions(subject, language, selectedTypes).length;
}

function updateQuestionLimit() {
  const questionCount = document.getElementById("questionCount");
  const subject = document.querySelector('input[name="subject"]:checked').value;
  const selectedLanguage = document.querySelector('input[name="questionLanguage"]:checked').value;
  const language = subject === "russian" ? "russian" : selectedLanguage;
  const selectedTypes = getSelectedTypes();
  const max = Math.max(1, getAvailableCount(subject, language, selectedTypes));
  questionCount.max = max;
  questionCount.value = clampNumber(questionCount.value, 1, max, Math.min(6, max));
  document.getElementById("questionCountHint").textContent = `از ۱ تا ${max} سؤال بر اساس نوع‌های انتخاب‌شده`;
  updateTypeStyles();
}

function normalizeInputs() {
  updateQuestionLimit();
  const questionCount = document.getElementById("questionCount");
  const examTime = document.getElementById("examTime");
  const maxCount = Number.parseInt(questionCount.max, 10);
  questionCount.value = clampNumber(questionCount.value, 1, maxCount, Math.min(6, maxCount));
  examTime.value = clampNumber(examTime.value, 5, 180, 45);
}

function startExam(event) {
  event.preventDefault();
  normalizeInputs();

  const subject = document.querySelector('input[name="subject"]:checked').value;
  const selectedLanguage = document.querySelector('input[name="questionLanguage"]:checked').value;
  const pageMode = document.querySelector('input[name="pageMode"]:checked').value;
  const selectedTypes = getSelectedTypes();
  const language = subject === "russian" ? "russian" : selectedLanguage;
  const count = clampNumber(document.getElementById("questionCount").value, 1, Number.parseInt(document.getElementById("questionCount").max, 10), 6);
  const totalMinutes = clampNumber(document.getElementById("examTime").value, 5, 180, 45);
  const totalTime = totalMinutes * 60;
  const sourceQuestions = getFilteredQuestions(subject, language, selectedTypes);
  const questions = shuffle(sourceQuestions).slice(0, count);

  state = {
    subject,
    language,
    pageMode,
    currentIndex: 0,
    selectedTypes,
    questions,
    answers: questions.map((question) => createEmptyAnswer(question)),
    totalTime,
    timeLeft: totalTime,
    timerId: null,
    startedAt: Date.now(),
    finishedAt: null
  };

  showScreen(examScreen);
  renderExam();
  startTimer();
}

function startTimer() {
  clearInterval(state.timerId);
  timerBox.classList.remove("danger");
  timerText.textContent = formatTimer(state.timeLeft);

  state.timerId = setInterval(() => {
    state.timeLeft -= 1;
    timerText.textContent = formatTimer(state.timeLeft);
    timerBox.classList.toggle("danger", state.timeLeft <= 60);

    if (state.timeLeft <= 0) {
      clearInterval(state.timerId);
      showResults("زمان آزمون به پایان رسید و پاسخ‌ها به‌صورت خودکار ثبت شدند.");
    }
  }, 1000);
}

function renderExam() {
  const total = state.questions.length;
  const answered = state.questions.filter((question, index) => isAnswerProvided(question, state.answers[index])).length;
  const progress = total ? (answered / total) * 100 : 0;
  const totalPoints = state.questions.reduce((sum, question) => sum + getQuestionPoints(question), 0);

  examMeta.textContent = `آزمون ورودی دانشگاه / ${subjectLabels[state.subject]} / ${languageLabels[state.language]} / ${totalPoints} امتیاز`;
  progressText.textContent = state.pageMode === "single"
    ? `سؤال ${state.currentIndex + 1} از ${total}`
    : `${total} سؤال در دفترچه`;
  answeredText.textContent = `${answered} پاسخ داده شده`;
  progressBar.style.width = `${progress}%`;
  singleQuestionActions.classList.toggle("hidden", state.pageMode !== "single");
  prevButton.disabled = state.currentIndex === 0;
  nextButton.disabled = state.currentIndex === total - 1;

  renderNavigator();
  renderQuestions();
}

function renderNavigator() {
  questionNavigator.innerHTML = "";

  state.questions.forEach((question, index) => {
    const status = answerStatus(question, state.answers[index]);
    const button = document.createElement("button");
    button.type = "button";
    button.className = `nav-chip ${status}`;
    button.classList.toggle("current", state.pageMode === "single" && index === state.currentIndex);
    button.textContent = index + 1;
    button.setAttribute("aria-label", `رفتن به سؤال ${index + 1}`);
    button.addEventListener("click", () => {
      if (state.pageMode === "single") {
        state.currentIndex = index;
        renderExam();
      } else {
        document.getElementById(`question-${index}`).scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
    questionNavigator.appendChild(button);
  });
}

function renderQuestions() {
  questionsList.innerHTML = "";

  const visibleQuestions = state.pageMode === "single"
    ? [[state.questions[state.currentIndex], state.currentIndex]]
    : state.questions.map((question, index) => [question, index]);

  visibleQuestions.forEach(([question, index]) => {
    const card = document.createElement("article");
    card.className = "question-card";
    card.id = `question-${index}`;
    card.innerHTML = `
      <div class="question-head">
        <div class="question-meta">
          <span class="question-number">سؤال ${index + 1}</span>
          <span class="question-tag">${typeLabels[question.type]}</span>
          <span class="question-tag">${question.difficulty || "استاندارد"}</span>
        </div>
        <span class="points-badge">${getQuestionPoints(question)} امتیاز</span>
      </div>
      <h3>${question.prompt}</h3>
      <div class="answer-zone"></div>
    `;

    const answerZone = card.querySelector(".answer-zone");
    renderAnswerControl(answerZone, question, state.answers[index], [index]);
    questionsList.appendChild(card);
  });
}

function moveQuestion(step) {
  const nextIndex = state.currentIndex + step;
  if (nextIndex >= 0 && nextIndex < state.questions.length) {
    state.currentIndex = nextIndex;
    renderExam();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function renderAnswerControl(container, question, answer, path) {
  if (question.type === "mcq") {
    const list = document.createElement("div");
    list.className = "options-list";
    question.options.forEach((option, optionIndex) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `option-button ${answer.selected === optionIndex ? "selected" : ""}`;
      button.innerHTML = `<span class="option-letter">${optionLetters[optionIndex]}</span><span>${option}</span>`;
      button.addEventListener("click", () => updateAnswer(path, optionIndex));
      list.appendChild(button);
    });
    container.appendChild(list);
    return;
  }

  if (question.type === "fill") {
    const input = document.createElement("input");
    input.className = "text-answer";
    input.type = "text";
    input.placeholder = "پاسخ کوتاه را وارد کنید";
    input.value = answer.value;
    input.addEventListener("input", (event) => updateAnswer(path, event.target.value, false));
    container.appendChild(input);
    return;
  }

  if (question.type === "essay") {
    const textarea = document.createElement("textarea");
    textarea.className = "essay-answer";
    textarea.rows = 6;
    textarea.placeholder = "پاسخ تشریحی را اینجا بنویسید";
    textarea.value = answer.value;
    textarea.addEventListener("input", (event) => updateAnswer(path, event.target.value, false));
    container.appendChild(textarea);

    if (question.rubric && question.rubric.length) {
      const rubric = document.createElement("ul");
      rubric.className = "rubric-list";
      rubric.innerHTML = question.rubric.map((item) => `<li>${item}</li>`).join("");
      container.appendChild(rubric);
    }
    return;
  }

  const wrapper = document.createElement("div");
  wrapper.className = "multipart-list";
  question.parts.forEach((part, partIndex) => {
    const partBlock = document.createElement("section");
    partBlock.className = "part-block";
    partBlock.innerHTML = `
      <div class="part-title">
        <span>${part.label || partIndex + 1}</span>
        <strong>${part.prompt}</strong>
      </div>
    `;
    renderAnswerControl(partBlock, part, answer.parts[partIndex], [...path, partIndex]);
    wrapper.appendChild(partBlock);
  });
  container.appendChild(wrapper);
}

function updateAnswer(path, value, rerender = true) {
  const [questionIndex, partIndex] = path;
  const question = state.questions[questionIndex];

  if (partIndex === undefined) {
    if (question.type === "mcq") state.answers[questionIndex].selected = value;
    if (question.type === "fill" || question.type === "essay") state.answers[questionIndex].value = value;
  } else {
    const part = question.parts[partIndex];
    const partAnswer = state.answers[questionIndex].parts[partIndex];
    if (part.type === "mcq") partAnswer.selected = value;
    if (part.type === "fill" || part.type === "essay") partAnswer.value = value;
  }

  if (rerender) {
    renderExam();
  } else {
    renderNavigator();
    const total = state.questions.length;
    const answered = state.questions.filter((item, index) => isAnswerProvided(item, state.answers[index])).length;
    answeredText.textContent = `${answered} پاسخ داده شده`;
    progressBar.style.width = `${total ? (answered / total) * 100 : 0}%`;
  }
}

function gradeQuestion(question, answer) {
  if (question.type === "mcq") {
    return {
      awarded: answer.selected === question.answerIndex ? 1 : 0,
      autoPoints: 1,
      reviewPoints: 0
    };
  }

  if (question.type === "fill") {
    const normalized = normalizeText(answer.value);
    const accepted = question.acceptedAnswers || [];
    return {
      awarded: accepted.some((item) => normalizeText(item) === normalized) ? 1 : 0,
      autoPoints: 1,
      reviewPoints: 0
    };
  }

  if (question.type === "essay") {
    return {
      awarded: 0,
      autoPoints: 0,
      reviewPoints: getQuestionPoints(question)
    };
  }

  return question.parts.reduce(
    (sum, part, index) => {
      const result = gradeQuestion(part, answer.parts[index]);
      return {
        awarded: sum.awarded + result.awarded,
        autoPoints: sum.autoPoints + result.autoPoints,
        reviewPoints: sum.reviewPoints + result.reviewPoints
      };
    },
    { awarded: 0, autoPoints: 0, reviewPoints: 0 }
  );
}

function showResults(message = "گزارش عملکرد شما در آزمون شبیه‌سازی‌شده") {
  clearInterval(state.timerId);
  state.finishedAt = Date.now();

  const total = state.questions.length;
  const grades = state.questions.map((question, index) => gradeQuestion(question, state.answers[index]));
  const autoPoints = grades.reduce((sum, grade) => sum + grade.autoPoints, 0);
  const awarded = grades.reduce((sum, grade) => sum + grade.awarded, 0);
  const reviewPoints = grades.reduce((sum, grade) => sum + grade.reviewPoints, 0);
  const empty = state.questions.filter((question, index) => !isAnswerProvided(question, state.answers[index])).length;
  const correct = grades.filter((grade) => grade.autoPoints > 0 && grade.awarded === grade.autoPoints).length;
  const wrong = grades.filter((grade, index) => {
    const hasReview = grade.reviewPoints > 0;
    return !hasReview && isAnswerProvided(state.questions[index], state.answers[index]) && grade.awarded < grade.autoPoints;
  }).length;
  const reviewRequired = grades.filter((grade, index) => grade.reviewPoints > 0 && isAnswerProvided(state.questions[index], state.answers[index])).length;
  const percent = autoPoints === 0 ? 0 : Math.round((awarded / autoPoints) * 100);
  const elapsed = state.startedAt ? Math.min(state.totalTime, Math.round((state.finishedAt - state.startedAt) / 1000)) : 0;

  scorePercent.textContent = `${percent}%`;
  scoreFraction.textContent = `${awarded}/${autoPoints}`;
  document.querySelector(".score-ring").style.setProperty("--score-deg", `${percent * 3.6}deg`);
  correctCount.textContent = correct;
  wrongCount.textContent = wrong;
  emptyCount.textContent = empty;
  reviewRequiredCount.textContent = reviewRequired;
  usedTime.textContent = formatElapsed(elapsed);
  resultSubtitle.textContent = reviewPoints > 0
    ? `${message} نمره خودکار از ${autoPoints} امتیاز محاسبه شد و ${reviewPoints} امتیاز تشریحی نیازمند بررسی است.`
    : message;

  renderReview();
  showScreen(resultScreen);
}

function getAnswerText(question, answer) {
  if (!isAnswerProvided(question, answer)) return "بدون پاسخ";
  if (question.type === "mcq") return `${optionLetters[answer.selected]}. ${question.options[answer.selected]}`;
  if (question.type === "fill" || question.type === "essay") return answer.value;
  return question.parts.map((part, index) => `${part.label || index + 1}: ${getAnswerText(part, answer.parts[index])}`).join("<br>");
}

function getCorrectText(question) {
  if (question.type === "mcq") return `${optionLetters[question.answerIndex]}. ${question.options[question.answerIndex]}`;
  if (question.type === "fill") return (question.acceptedAnswers || []).join(" / ");
  if (question.type === "essay") return "پاسخ تشریحی باید با معیارهای سؤال بررسی شود.";
  return question.parts.map((part, index) => `${part.label || index + 1}: ${getCorrectText(part)}`).join("<br>");
}

function renderReview() {
  reviewList.innerHTML = "";

  state.questions.forEach((question, index) => {
    const answer = state.answers[index];
    const grade = gradeQuestion(question, answer);
    const provided = isAnswerProvided(question, answer);
    const status = !provided ? "empty" : grade.reviewPoints > 0 ? "review" : grade.awarded === grade.autoPoints ? "correct" : "wrong";

    const item = document.createElement("article");
    item.className = `review-item ${status}`;
    item.innerHTML = `
      <div class="review-question">${index + 1}. ${question.prompt}</div>
      <div class="review-grid">
        <div class="review-answer"><span>پاسخ شما</span>${getAnswerText(question, answer)}</div>
        <div class="review-answer"><span>پاسخ/کلید</span>${getCorrectText(question)}</div>
      </div>
      <div class="explanation">${question.explanation || "این سؤال نیازمند بررسی آموزشی است."}</div>
      <div class="review-score">امتیاز خودکار: ${grade.awarded} از ${grade.autoPoints}${grade.reviewPoints ? ` | امتیاز تشریحی قابل بررسی: ${grade.reviewPoints}` : ""}</div>
    `;
    reviewList.appendChild(item);
  });
}

function bindEvents() {
  document.querySelectorAll('input[name="subject"]').forEach((input) => {
    input.addEventListener("change", () => {
      handleSubjectChange();
      updateQuestionLimit();
    });
  });

  document.querySelectorAll('input[name="questionLanguage"]').forEach((input) => {
    input.addEventListener("change", () => {
      updateChoiceStyles("questionLanguage");
      updateQuestionLimit();
    });
  });

  document.querySelectorAll('input[name="pageMode"]').forEach((input) => {
    input.addEventListener("change", () => updateChoiceStyles("pageMode"));
  });

  document.querySelectorAll('input[name="questionTypes"]').forEach((input) => {
    input.addEventListener("change", () => {
      if (getSelectedTypes().length === 0) input.checked = true;
      updateQuestionLimit();
    });
  });

  document.querySelectorAll(".number-control button").forEach((button) => {
    button.addEventListener("click", () => {
      const target = document.getElementById(button.dataset.target);
      const step = Number.parseInt(button.dataset.step, 10);
      const min = Number.parseInt(target.min, 10);
      const max = Number.parseInt(target.max, 10);
      const fallback = target.id === "examTime" ? 45 : Math.min(6, max);
      target.value = clampNumber(Number.parseInt(target.value, 10) + step, min, max, fallback);
    });
  });

  document.getElementById("questionCount").addEventListener("blur", normalizeInputs);
  document.getElementById("examTime").addEventListener("blur", normalizeInputs);
  examForm.addEventListener("submit", startExam);
  prevButton.addEventListener("click", () => moveQuestion(-1));
  nextButton.addEventListener("click", () => moveQuestion(1));
  submitButton.addEventListener("click", () => showResults("آزمون توسط شما ثبت شد."));
  restartButton.addEventListener("click", () => {
    clearInterval(state.timerId);
    showScreen(setupScreen);
  });
}

bindEvents();
handleSubjectChange();
updateQuestionLimit();
