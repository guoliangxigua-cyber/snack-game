import { createInitialState, setDirection, tick, togglePause } from "./snakeGame.js";

const TICK_MS = 140;
const COLS = 20;
const ROWS = 20;

const boardEl = document.getElementById("board");
const scoreEl = document.getElementById("score");
const statusEl = document.getElementById("status");
const pauseBtn = document.getElementById("pauseBtn");
const restartBtn = document.getElementById("restartBtn");
const touchButtons = document.querySelectorAll(".touch-controls [data-dir]");

let state = createInitialState({ cols: COLS, rows: ROWS });

function render() {
  boardEl.innerHTML = "";
  boardEl.style.setProperty("--cols", String(state.cols));
  boardEl.style.setProperty("--rows", String(state.rows));

  for (let y = 0; y < state.rows; y += 1) {
    for (let x = 0; x < state.cols; x += 1) {
      const cell = document.createElement("div");
      cell.className = "cell";

      if (state.food && state.food.x === x && state.food.y === y) {
        cell.classList.add("food");
      }

      if (state.snake.some((segment) => segment.x === x && segment.y === y)) {
        cell.classList.add("snake");
      }

      if (state.snake[0].x === x && state.snake[0].y === y) {
        cell.classList.add("head");
      }

      boardEl.appendChild(cell);
    }
  }

  scoreEl.textContent = String(state.score);

  if (state.gameOver) {
    statusEl.textContent = "游戏结束，按“重新开始”再来一局。";
    pauseBtn.disabled = true;
    return;
  }

  pauseBtn.disabled = false;
  statusEl.textContent = state.paused ? "已暂停，按空格或“继续”恢复。" : "方向键或 WASD 控制，空格暂停。";
  pauseBtn.textContent = state.paused ? "继续" : "暂停";
}

function handleDirectionInput(dirName) {
  state = setDirection(state, dirName);
  render();
}

function restart() {
  state = createInitialState({ cols: COLS, rows: ROWS });
  pauseBtn.textContent = "暂停";
  render();
}

document.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  const keyMap = {
    arrowup: "up",
    w: "up",
    arrowdown: "down",
    s: "down",
    arrowleft: "left",
    a: "left",
    arrowright: "right",
    d: "right",
  };

  if (key in keyMap) {
    event.preventDefault();
    handleDirectionInput(keyMap[key]);
    return;
  }

  if (key === " " || key === "p") {
    event.preventDefault();
    state = togglePause(state);
    render();
  }
});

pauseBtn.addEventListener("click", () => {
  state = togglePause(state);
  render();
});

restartBtn.addEventListener("click", restart);

touchButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const dir = button.getAttribute("data-dir");
    if (dir) {
      handleDirectionInput(dir);
    }
  });
});

setInterval(() => {
  state = tick(state);
  render();
}, TICK_MS);

render();
