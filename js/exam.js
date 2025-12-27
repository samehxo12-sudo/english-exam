const examNumber = localStorage.getItem("examNumber");
if (!examNumber) {
  alert("ارجع واختار امتحان");
  window.location.href = "index.html";
}

let questions = exams["exam" + examNumber];

let current = 0;
let answers = new Array(questions.length).fill(null);

const questionText = document.getElementById("question-text");
const optionsBox = document.querySelector(".options");
const progressText = document.getElementById("progress-text");

// ===== Timer =====
let time = 60 * 60;
const timerEl = document.getElementById("timer");

const timerInterval = setInterval(() => {
  let m = Math.floor(time / 60);
  let s = time % 60;
  timerEl.textContent = `${m}:${s < 10 ? "0" : ""}${s}`;
  time--;
  if (time < 0) finishExam();
}, 1000);

// ===== Load Question =====
function loadQuestion() {
  const q = questions[current];
  questionText.textContent = q.question;
  progressText.textContent = `Question ${current + 1} / ${questions.length}`;

  optionsBox.innerHTML = "";
  q.options.forEach((opt, i) => {
    const label = document.createElement("label");
    label.innerHTML = `
      <input type="radio" name="option" ${answers[current] === i ? "checked" : ""}>
      ${opt}
    `;
    label.querySelector("input").onchange = () => answers[current] = i;
    optionsBox.appendChild(label);
  });
}

// ===== Navigation =====
document.getElementById("next").onclick = () => {
  if (current < questions.length - 1) {
    current++;
    loadQuestion();
  }
};

document.getElementById("prev").onclick = () => {
  if (current > 0) {
    current--;
    loadQuestion();
  }
};

// ===== Finish =====
document.querySelector(".finish").onclick = () => {
  if (confirm("Finish exam?")) finishExam();
};

function finishExam() {
  clearInterval(timerInterval);
  let score = 0;
  questions.forEach((q, i) => {
    if (answers[i] === q.correct) score++;
  });

  localStorage.setItem("score", score);
  localStorage.setItem("total", questions.length);
  window.location.href = "result.html";
}

loadQuestion();