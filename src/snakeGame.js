const DIRECTIONS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

function sameCell(a, b) {
  return a.x === b.x && a.y === b.y;
}

function isOppositeDirection(a, b) {
  return a.x + b.x === 0 && a.y + b.y === 0;
}

function isInBounds(cell, cols, rows) {
  return cell.x >= 0 && cell.y >= 0 && cell.x < cols && cell.y < rows;
}

export function placeFood({ cols, rows, snake, rng = Math.random }) {
  const occupied = new Set(snake.map((cell) => `${cell.x},${cell.y}`));
  const empty = [];

  for (let y = 0; y < rows; y += 1) {
    for (let x = 0; x < cols; x += 1) {
      if (!occupied.has(`${x},${y}`)) {
        empty.push({ x, y });
      }
    }
  }

  if (empty.length === 0) {
    return null;
  }

  const index = Math.floor(rng() * empty.length);
  return empty[index];
}

export function createInitialState({ cols = 20, rows = 20, rng = Math.random } = {}) {
  const startX = Math.floor(cols / 2);
  const startY = Math.floor(rows / 2);
  const snake = [
    { x: startX, y: startY },
    { x: startX - 1, y: startY },
    { x: startX - 2, y: startY },
  ];

  return {
    cols,
    rows,
    snake,
    direction: DIRECTIONS.right,
    food: placeFood({ cols, rows, snake, rng }),
    score: 0,
    gameOver: false,
    paused: false,
  };
}

export function setDirection(state, directionName) {
  const next = DIRECTIONS[directionName];
  if (!next || state.gameOver) {
    return state;
  }
  if (isOppositeDirection(state.direction, next)) {
    return state;
  }
  return {
    ...state,
    direction: next,
  };
}

export function togglePause(state) {
  if (state.gameOver) {
    return state;
  }
  return {
    ...state,
    paused: !state.paused,
  };
}

export function tick(state, { rng = Math.random } = {}) {
  if (state.gameOver || state.paused) {
    return state;
  }

  const head = state.snake[0];
  const nextHead = {
    x: head.x + state.direction.x,
    y: head.y + state.direction.y,
  };

  if (!isInBounds(nextHead, state.cols, state.rows)) {
    return {
      ...state,
      gameOver: true,
    };
  }

  const ateFood = state.food && sameCell(nextHead, state.food);
  const bodyToCheck = ateFood ? state.snake : state.snake.slice(0, -1);
  const hitSelf = bodyToCheck.some((segment) => sameCell(segment, nextHead));

  if (hitSelf) {
    return {
      ...state,
      gameOver: true,
    };
  }

  const nextSnake = [nextHead, ...state.snake];
  if (!ateFood) {
    nextSnake.pop();
  }

  const nextFood = ateFood
    ? placeFood({ cols: state.cols, rows: state.rows, snake: nextSnake, rng })
    : state.food;

  return {
    ...state,
    snake: nextSnake,
    food: nextFood,
    score: state.score + (ateFood ? 1 : 0),
    gameOver: ateFood && nextFood === null ? true : state.gameOver,
  };
}
