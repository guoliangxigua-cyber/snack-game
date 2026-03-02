import test from "node:test";
import assert from "node:assert/strict";
import { createInitialState, placeFood, setDirection, tick } from "../src/snakeGame.js";

test("tick should move snake head by one cell", () => {
  const state = {
    ...createInitialState({ cols: 8, rows: 8, rng: () => 0 }),
    snake: [
      { x: 3, y: 3 },
      { x: 2, y: 3 },
      { x: 1, y: 3 },
    ],
    direction: { x: 1, y: 0 },
    food: { x: 7, y: 7 },
  };

  const next = tick(state);
  assert.deepEqual(next.snake[0], { x: 4, y: 3 });
  assert.equal(next.snake.length, 3);
});

test("tick should end game on wall collision", () => {
  const state = {
    ...createInitialState({ cols: 5, rows: 5, rng: () => 0 }),
    snake: [{ x: 4, y: 2 }],
    direction: { x: 1, y: 0 },
    food: { x: 0, y: 0 },
  };

  const next = tick(state);
  assert.equal(next.gameOver, true);
});

test("tick should grow snake and increase score after eating food", () => {
  const state = {
    ...createInitialState({ cols: 6, rows: 6, rng: () => 0 }),
    snake: [
      { x: 2, y: 2 },
      { x: 1, y: 2 },
      { x: 0, y: 2 },
    ],
    direction: { x: 1, y: 0 },
    food: { x: 3, y: 2 },
  };

  const next = tick(state, { rng: () => 0 });
  assert.equal(next.score, 1);
  assert.equal(next.snake.length, 4);
  assert.ok(next.food);
  assert.notDeepEqual(next.food, { x: 3, y: 2 });
});

test("setDirection should ignore opposite direction", () => {
  const state = {
    ...createInitialState({ cols: 6, rows: 6 }),
    direction: { x: 1, y: 0 },
  };

  const next = setDirection(state, "left");
  assert.deepEqual(next.direction, { x: 1, y: 0 });
});

test("placeFood should return null when board is full", () => {
  const snake = [];
  for (let y = 0; y < 2; y += 1) {
    for (let x = 0; x < 2; x += 1) {
      snake.push({ x, y });
    }
  }

  const result = placeFood({ cols: 2, rows: 2, snake, rng: () => 0 });
  assert.equal(result, null);
});
