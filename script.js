const colors = ["赤","茶","青","水","紫","黒","緑","黄","橙","桃"];
const colorCodes = ["red","brown","blue","skyblue","purple","black","green","yellow","orange","pink"];

let correct = 0;
let total = 0;
let running = false;
let remainingSeconds = 300; // 5分
let timerInterval;

const startButton = document.getElementById("startButton");
const testArea = document.getElementById("testArea");
const wordElement = document.getElementById("word");
const buttonsDiv = document.getElementById("buttons");
const resultElement = document.getElementById("result");
const summaryElement = document.getElementById("summary");
const timerElement = document.getElementById("timer");

startButton.addEventListener("click", startTest);

function startTest() {
  running = true;
  correct = 0;
  total = 0;
  remainingSeconds = 300;
  summaryElement.classList.add("hidden");
  testArea.classList.remove("hidden");
  startButton.classList.add("hidden");

  updateTimerDisplay();
  nextQuestion();

  // 1秒ごとにカウントダウン
  timerInterval = setInterval(() => {
    remainingSeconds--;
    updateTimerDisplay();
    if (remainingSeconds <= 0) {
      clearInterval(timerInterval);
      endTest();
    }
  }, 1000);
}

function updateTimerDisplay() {
  const min = Math.floor(remainingSeconds / 60);
  const sec = remainingSeconds % 60;
  timerElement.textContent = `残り時間: ${String(min).padStart(2,"0")}:${String(sec).padStart(2,"0")}`;
}

function nextQuestion() {
  if (!running) return;
  const textIndex = Math.floor(Math.random() * colors.length);
  const colorIndex = Math.floor(Math.random() * colors.length);

  wordElement.textContent = colors[textIndex];
  wordElement.style.color = colorCodes[colorIndex];

  buttonsDiv.innerHTML = "";
  colors.forEach((c, i) => {
    const btn = document.createElement("button");
    btn.textContent = c;
    btn.onclick = () => checkAnswer(i, colorIndex);
    buttonsDiv.appendChild(btn);
  });
}

function checkAnswer(selected, correctIndex) {
  if (!running) return;
  total++;
  if (selected === correctIndex) correct++;
  resultElement.textContent = `正答数: ${correct} / ${total}`;
  nextQuestion();
}

function endTest() {
  running = false;
  clearInterval(timerInterval);
  testArea.classList.add("hidden");
  summaryElement.classList.remove("hidden");
  startButton.classList.remove("hidden");
  startButton.textContent = "もう一度";
  const rate = total === 0 ? 0 : ((correct / total) * 100).toFixed(1);
  summaryElement.innerHTML = `
    <h2>テスト終了</h2>
    <p>正答数: ${correct}</p>
    <p>問題数: ${total}</p>
    <p>正答率: ${rate}%</p>
  `;
}

