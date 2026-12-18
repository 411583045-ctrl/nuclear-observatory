"use strict";

const questions = [
  {
    title: "核能發電主要利用哪一種反應產生熱？",
    answers: ["核分裂", "核融合", "燃燒鈾礦", "太陽光轉換"],
    correct: 0,
    explanation: "現有商用核電廠利用重核分裂釋放熱能，再以熱能產生蒸汽，推動渦輪與發電機。"
  },
  {
    title: "環境中測得到輻射，就代表附近有核電廠嗎？",
    answers: ["是，輻射只來自核電廠", "否，自然環境也有背景輻射"],
    correct: 1,
    explanation: "宇宙射線、岩石與土壤中的天然放射性物質都會造成背景輻射。判讀時需參考位置、時間與官方監測資訊。"
  },
  {
    title: "核能發電在運轉時會像燃煤電廠一樣燃燒燃料嗎？",
    answers: ["會，兩者都靠燃燒產熱", "不會，核分裂提供熱能"],
    correct: 1,
    explanation: "核分裂與化學燃燒是不同的過程。評估排放時仍需考慮建造、燃料供應與除役等生命週期活動。"
  },
  {
    title: "看到輻射劑量率數值時，哪個做法較合適？",
    answers: ["只憑單次數值判定健康影響", "查看單位、時間與官方說明", "把所有站點視為完全相同"],
    correct: 1,
    explanation: "劑量率常以微西弗／小時表示。實際累積劑量與暴露時間等因素有關，異常情形應依主管機關公告判讀。"
  },
  {
    title: "核電廠停止發電後，是否仍需要管理使用過的核燃料？",
    answers: ["需要", "不需要"],
    correct: 0,
    explanation: "用過核燃料仍會產生衰變熱並具有放射性，需要依規範冷卻、屏蔽與長期管理。"
  },
  {
    title: "每度電的歷史發電成本能直接代表家庭電費單價嗎？",
    answers: ["可以，兩者完全相同", "不能，計算範圍與定價方式不同"],
    correct: 1,
    explanation: "發電成本與零售電價的用途不同。電價還涉及輸配電、費率設計等因素。"
  },
  {
    title: "比較不同發電方式時，哪種方法較完整？",
    answers: ["只看單一年度成本", "同時考量成本、排放、供電特性與環境影響"],
    correct: 1,
    explanation: "各種電源有不同的成本、排放與供電特性。比較時應先確認資料年度與計算範圍。"
  },
  {
    title: "臺灣各地的環境輻射監測資訊可以去哪裡查看？",
    answers: ["核安會環境輻射監測網", "只能查看社群貼文"],
    correct: 0,
    explanation: "核安會環境輻射監測網公開各站監測資訊。請留意官方頁面顯示的時間與單位。"
  }
];

const costs = {
  "114": [
    ["慣常水力", 1.32], ["核能", 1.98], ["燃煤", 2.20], ["燃氣", 2.76],
    ["太陽光電", 4.04], ["風力", 4.89], ["燃油", 6.69], ["地熱", 21.23]
  ],
  "113": [
    ["慣常水力", 1.75], ["核能", 1.41], ["燃煤", 2.50], ["燃氣", 2.94],
    ["太陽光電", 3.94], ["風力", 4.40], ["燃油", 7.29], ["地熱", 9.23]
  ]
};

let questionIndex = 0;
let points = 0;
let answered = false;
let finished = false;

const quizContent = document.querySelector("#quiz-content");
const countLabel = document.querySelector("#question-count");
const scoreLabel = document.querySelector("#score");
const progress = document.querySelector("#progress");
const progressBar = document.querySelector(".progress-track");

function updateProgress() {
  const completed = finished ? questions.length : questionIndex + (answered ? 1 : 0);
  const percent = Math.round(completed / questions.length * 100);
  countLabel.textContent = finished ? "挑戰完成" : `第 ${questionIndex + 1} / ${questions.length} 題`;
  scoreLabel.textContent = `答對 ${points} 題`;
  progress.style.width = `${percent}%`;
  progressBar.setAttribute("aria-valuenow", String(percent));
}

function makeButton(label, className, action) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;
  button.textContent = label;
  button.addEventListener("click", action);
  return button;
}

function renderQuestion() {
  answered = false;
  updateProgress();
  quizContent.replaceChildren();
  const question = questions[questionIndex];
  const heading = document.createElement("h2");
  heading.className = "question-title";
  heading.textContent = question.title;
  heading.tabIndex = -1;
  quizContent.append(heading);

  const answers = document.createElement("div");
  answers.className = "answers";
  question.answers.forEach((answer, index) => {
    const button = makeButton("", "answer", () => selectAnswer(index));
    const letter = document.createElement("span");
    letter.className = "answer-letter";
    letter.textContent = String.fromCharCode(65 + index);
    letter.setAttribute("aria-hidden", "true");
    const label = document.createElement("span");
    label.textContent = answer;
    button.append(letter, label);
    answers.append(button);
  });
  quizContent.append(answers);
}

function selectAnswer(index) {
  if (answered) return;
  answered = true;
  const question = questions[questionIndex];
  const isCorrect = index === question.correct;
  if (isCorrect) points++;
  updateProgress();
  quizContent.querySelectorAll(".answer").forEach((button, i) => {
    button.disabled = true;
    if (i === question.correct) button.classList.add("correct");
    if (i === index && !isCorrect) button.classList.add("wrong");
  });
  const feedback = document.createElement("div");
  feedback.className = "feedback";
  const result = document.createElement("strong");
  result.textContent = isCorrect ? "答對了！" : `正確答案是 ${String.fromCharCode(65 + question.correct)}`;
  const explanation = document.createElement("p");
  explanation.textContent = question.explanation;
  feedback.append(result, explanation);
  const actions = document.createElement("div");
  actions.className = "quiz-actions";
  const next = makeButton(questionIndex === questions.length - 1 ? "查看結果" : "下一題 →", "button primary", () => {
    if (questionIndex === questions.length - 1) {
      finished = true;
      renderResult();
    } else {
      questionIndex++;
      renderQuestion();
      quizContent.querySelector("h2").focus();
    }
  });
  actions.append(next);
  quizContent.append(feedback, actions);
  next.focus();
}

function renderResult() {
  updateProgress();
  quizContent.replaceChildren();
  const heading = document.createElement("h2");
  heading.className = "question-title";
  heading.textContent = `挑戰完成！答對 ${points} / ${questions.length} 題`;
  heading.tabIndex = -1;
  const description = document.createElement("p");
  description.textContent = "你可以再次挑戰，或前往成本比較與輻射監測繼續探索。";
  const actions = document.createElement("div");
  actions.className = "quiz-actions";
  actions.append(makeButton("重新挑戰", "button primary", () => {
    questionIndex = 0;
    points = 0;
    finished = false;
    renderQuestion();
    quizContent.querySelector("h2").focus();
  }));
  quizContent.append(heading, description, actions);
  heading.focus();
}

function renderCosts() {
  const year = document.querySelector("#year").value;
  const chart = document.querySelector("#cost-chart");
  chart.replaceChildren();
  const rows = [...costs[year]].sort((a, b) => a[1] - b[1]);
  const maximum = Math.max(...rows.map(row => row[1]));
  rows.forEach(([name, value]) => {
    const row = document.createElement("div");
    row.className = "chart-row" + (name === "核能" ? " highlight" : "");
    const label = document.createElement("span");
    label.className = "chart-name";
    label.textContent = name;
    const track = document.createElement("div");
    track.className = "bar-track";
    track.setAttribute("aria-hidden", "true");
    const bar = document.createElement("div");
    bar.className = "bar-fill";
    bar.style.width = `${value / maximum * 100}%`;
    track.append(bar);
    const number = document.createElement("span");
    number.className = "chart-value";
    number.textContent = value.toFixed(2);
    row.append(label, track, number);
    chart.append(row);
  });
}

const pageIds = ["home", "quiz", "cost", "radiation", "about"];
let stations = [];
let monitorLoading = false;

function renderStations() {
  const query = document.querySelector("#station-search").value.trim().toLowerCase();
  const rows = document.querySelector("#station-rows");
  rows.replaceChildren();
  const matches = stations.filter(station => station.name.toLowerCase().includes(query));
  matches.forEach(station => {
    const row = document.createElement("tr");
    [station.name, station.value.toFixed(3), station.time].forEach(value => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.append(cell);
    });
    rows.append(row);
  });
  document.querySelector("#monitor-status").textContent =
    `顯示 ${matches.length} / ${stations.length} 個站點。時間為官方資料所列時間。`;
}

async function loadStations() {
  if (monitorLoading) return;
  monitorLoading = true;
  const status = document.querySelector("#monitor-status");
  const refresh = document.querySelector("#refresh-monitor");
  refresh.disabled = true;
  status.textContent = "正在讀取監測資料…";
  try {
    const response = await fetch("./data/radiation.json", { cache: "no-store" });
    if (!response.ok) throw new Error("資料讀取失敗");
    const data = await response.json();
    if (!Array.isArray(data.stations) || !data.stations.every(s =>
      typeof s.name === "string" && typeof s.time === "string" && Number.isFinite(s.value)
    )) throw new Error("資料格式錯誤");
    stations = data.stations;
    renderStations();
  } catch {
    status.textContent = "無法讀取本站資料，請重試或開啟核安會官方網站。";
  } finally {
    monitorLoading = false;
    refresh.disabled = false;
  }
}

function showPage(moveFocus = false) {
  const requested = location.hash.slice(1);
  const page = pageIds.includes(requested) ? requested : "home";
  pageIds.forEach(id => { document.getElementById(id).hidden = id !== page; });
  document.querySelectorAll("[data-nav]").forEach(link => {
    if (link.dataset.nav === page) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  if (page === "radiation") {
    loadStations();
  }
  if (moveFocus) {
    const heading = document.querySelector(`#${page} h1`);
    heading.tabIndex = -1;
    heading.focus();
    window.scrollTo(0, 0);
  }
}

document.querySelector("#year").addEventListener("change", renderCosts);
document.querySelector("#station-search").addEventListener("input", renderStations);
document.querySelector("#refresh-monitor").addEventListener("click", loadStations);
window.setInterval(() => {
  if (location.hash === "#radiation" && !document.hidden) loadStations();
}, 5 * 60 * 1000);
window.addEventListener("hashchange", () => showPage(true));
renderQuestion();
renderCosts();
showPage();
