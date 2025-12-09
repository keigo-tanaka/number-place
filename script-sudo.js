// いくつかの問題と解答を事前に用意（81文字の文字列）
const puzzles = [
  {
    // 0 は空マス
    puzzle:
      "530070000" +
      "600195000" +
      "098000060" +
      "800060003" +
      "400803001" +
      "700020006" +
      "060000280" +
      "000419005" +
      "000080079",
    solution:
      "534678912" +
      "672195348" +
      "198342567" +
      "859761423" +
      "426853791" +
      "713924856" +
      "961537284" +
      "287419635" +
      "345286179",
  },
  {
    puzzle:
      "000260701" +
      "680070090" +
      "190004500" +
      "820100040" +
      "004602900" +
      "050003028" +
      "009300074" +
      "040050036" +
      "703018000",
    solution:
      "435269781" +
      "682571493" +
      "197834562" +
      "826195347" +
      "374682915" +
      "951743628" +
      "519326874" +
      "248957136" +
      "763418259",
  }
];

let currentPuzzle = null; // { puzzle, solution } を保持

const container = document.getElementById("sudoku-container");
const messageEl = document.getElementById("message");
const newPuzzleBtn = document.getElementById("newPuzzleBtn");
const checkBtn = document.getElementById("checkBtn");
const solveBtn = document.getElementById("solveBtn");

function createGrid() {
  container.innerHTML = "";
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      const input = document.createElement("input");
      input.type = "text";
      input.maxLength = 1;
      input.classList.add("sudoku-cell");

      // 3x3ブロック毎の太線制御用 attribute
      if (row % 3 === 0) {
        input.setAttribute("row-border-top", "true");
      }
      if (row === 8) {
        input.setAttribute("row-border-bottom", "true");
      }

      input.dataset.row = row;
      input.dataset.col = col;

      // 1〜9 以外は入力させない
      input.addEventListener("input", (e) => {
        const v = e.target.value.replace(/[^1-9]/g, "");
        e.target.value = v;
        e.target.classList.remove("error");
        clearMessage();
      });

      container.appendChild(input);
    }
  }
}

function loadRandomPuzzle() {
  currentPuzzle = puzzles[Math.floor(Math.random() * puzzles.length)];
  const cells = container.querySelectorAll(".sudoku-cell");

  cells.forEach((cell, index) => {
    const value = currentPuzzle.puzzle[index];
    cell.classList.remove("prefilled", "error");
    cell.disabled = false;

    if (value !== "0") {
      cell.value = value;
      cell.classList.add("prefilled");
      cell.disabled = true;
    } else {
      cell.value = "";
    }
  });

  showMessage("新しい問題を読み込みました。", "success");
}

function checkAnswer() {
  if (!currentPuzzle) return;
  const cells = container.querySelectorAll(".sudoku-cell");
  let allCorrectSoFar = true;

  cells.forEach((cell, index) => {
    if (cell.disabled) return; // 問題マスはスキップ
    const correct = currentPuzzle.solution[index];
    const value = cell.value;

    // 空白はチェック対象にしない（そのまま）
    if (!value) {
      cell.classList.remove("error");
      allCorrectSoFar = false;
      return;
    }

    if (value === correct) {
      cell.classList.remove("error");
    } else {
      cell.classList.add("error");
      allCorrectSoFar = false;
    }
  });

  if (allCorrectSoFar) {
    showMessage("おめでとうございます！ 全て正解です 🎉", "success");
  } else {
    showMessage("間違っているマスが赤く表示されます。", "error");
  }
}

function showSolution() {
  if (!currentPuzzle) return;
  const cells = container.querySelectorAll(".sudoku-cell");

  cells.forEach((cell, index) => {
    cell.value = currentPuzzle.solution[index];
    cell.classList.remove("error");
    cell.disabled = true;
  });

  showMessage("解答を表示しました。", "success");
}

function showMessage(text, type) {
  messageEl.textContent = text;
  messageEl.classList.remove("success-message", "error-message");
  if (type === "success") {
    messageEl.classList.add("success-message");
  } else if (type === "error") {
    messageEl.classList.add("error-message");
  }
}

function clearMessage() {
  messageEl.textContent = "";
  messageEl.classList.remove("success-message", "error-message");
}

// 初期化
createGrid();
loadRandomPuzzle();

// ボタン操作
newPuzzleBtn.addEventListener("click", loadRandomPuzzle);
checkBtn.addEventListener("click", checkAnswer);
solveBtn.addEventListener("click", showSolution);
