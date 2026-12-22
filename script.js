// list of questions, "correct" is the position of the right answer (starts at 0)
const questions = [
  { text: "What is the capital city of Rwanda?", answers: ["Huye", "Kigali", "Musanze", "Rubavu"], correct: 1 },
  { text: "What does HTML stand for?", answers: ["HyperText Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyper Transfer Main Link"], correct: 0 },
  { text: "Which one is used to style a web page?", answers: ["HTML", "Python", "CSS", "Git"], correct: 2 },
  { text: "What is 8 x 7?", answers: ["54", "64", "48", "56"], correct: 3 },
  { text: "Which keyword makes a variable that cannot be reassigned?", answers: ["let", "const", "var", "new"], correct: 1 }
];

// get the elements from the page
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const progressText = document.getElementById("progress");
const timeText = document.getElementById("time");
const questionText = document.getElementById("question");
const answersBox = document.getElementById("answers");
const feedbackText = document.getElementById("feedback");
const nextButton = document.getElementById("next-button");
const barFill = document.getElementById("bar-fill");
const resultText = document.getElementById("result");
const bestScoreText = document.getElementById("best-score");

let current = 0;
let score = 0;
let timeLeft = 15;
let timer;
let bestScore = Number(localStorage.getItem("bestScore")) || 0;

bestScoreText.textContent = bestScore;

function startQuiz() {
  current = 0;
  score = 0;
  startScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  showQuestion();
}

function showQuestion() {
  const q = questions[current];

  progressText.textContent = "Question " + (current + 1) + " of " + questions.length;
  barFill.style.width = ((current + 1) / questions.length) * 100 + "%";
  questionText.textContent = q.text;
  feedbackText.textContent = "";
  nextButton.classList.add("hidden");
  answersBox.innerHTML = "";

  // make one button for each answer
  for (let i = 0; i < q.answers.length; i++) {
    const button = document.createElement("button");
    button.textContent = q.answers[i];
    button.addEventListener("click", function () {
      checkAnswer(i);
    });
    answersBox.appendChild(button);
  }

  // countdown timer
  timeLeft = 15;
  timeText.textContent = timeLeft;
  timer = setInterval(function () {
    timeLeft = timeLeft - 1;
    timeText.textContent = timeLeft;
    if (timeLeft === 0) {
      checkAnswer(-1); // -1 means no answer was chosen
    }
  }, 1000);
}

function checkAnswer(choice) {
  clearInterval(timer);

  const correct = questions[current].correct;
  const buttons = answersBox.querySelectorAll("button");

  for (let i = 0; i < buttons.length; i++) {
    buttons[i].disabled = true;
  }

  buttons[correct].classList.add("correct");

  if (choice === correct) {
    score = score + 1;
    feedbackText.textContent = "Correct!";
  } else if (choice === -1) {
    feedbackText.textContent = "Time is up!";
  } else {
    buttons[choice].classList.add("wrong");
    feedbackText.textContent = "Wrong!";
  }

  nextButton.classList.remove("hidden");
}

function nextQuestion() {
  current = current + 1;
  if (current < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
  resultText.textContent = "You got " + score + " out of " + questions.length;

  if (score > bestScore) {
    bestScore = score;
    localStorage.setItem("bestScore", bestScore);
    bestScoreText.textContent = bestScore;
  }
}

document.getElementById("start-button").addEventListener("click", startQuiz);
document.getElementById("restart-button").addEventListener("click", startQuiz);
nextButton.addEventListener("click", nextQuestion);
