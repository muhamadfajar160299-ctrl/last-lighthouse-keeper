import { test } from "node:test";
import assert from "node:assert/strict";
import {
  createGame,
  readChart,
  talkKeeper,
  keeperChoices,
  useLamp,
  openDoor,
  isWon,
  keeperLine,
} from "../game/js/state.js";

test("a new game starts with key and oil, lamp dark, door shut", () => {
  const g = createGame();
  assert.deepEqual([...g.inventory].sort(), ["brass-key", "lamp-oil"]);
  assert.equal(g.flags.lampLit, false);
  assert.equal(g.flags.doorOpen, false);
  assert.equal(g.flags.hasMatches, false);
  assert.equal(g.flags.chartRead, false);
  assert.equal(isWon(g), false);
});

test("reading the tide chart marks it read and names the turn of the tide", () => {
  const g = createGame();
  const line = readChart(g);
  assert.equal(g.flags.chartRead, true);
  assert.match(line, /half past nine/i);
});

test("the keeper will not hand over matches before the chart is read", () => {
  const g = createGame();
  const choices = keeperChoices(g);
  assert.equal(choices.some((c) => c.correct), false);
  const line = talkKeeper(g, "not-looked");
  assert.equal(g.flags.hasMatches, false);
  assert.match(line, /chart/i);
});

test("the keeper hands over matches once the chart is understood", () => {
  const g = createGame();
  readChart(g);
  const choices = keeperChoices(g);
  const right = choices.find((c) => c.correct);
  assert.ok(right, "a correct answer must be offered after reading");
  talkKeeper(g, right.id);
  assert.equal(g.flags.hasMatches, true);
  assert.ok(g.inventory.includes("matches"));
});

test("a wrong answer to the keeper earns no matches", () => {
  const g = createGame();
  readChart(g);
  const wrong = keeperChoices(g).find((c) => !c.correct);
  talkKeeper(g, wrong.id);
  assert.equal(g.flags.hasMatches, false);
});

test("the lamp will not light without matches, even with oil in hand", () => {
  const g = createGame();
  const line = useLamp(g);
  assert.equal(g.flags.lampLit, false);
  assert.match(line, /flame|light|match/i);
});

test("oil plus matches lights the lamp", () => {
  const g = createGame();
  readChart(g);
  const right = keeperChoices(g).find((c) => c.correct);
  talkKeeper(g, right.id);
  const line = useLamp(g);
  assert.equal(g.flags.lampLit, true);
  assert.match(line, /burn|lit|glow/i);
});

test("the brass key opens the lamp room door", () => {
  const g = createGame();
  const line = openDoor(g);
  assert.equal(g.flags.doorOpen, true);
  assert.match(line, /key|open/i);
});

test("the game is won only when the lamp burns and the door stands open", () => {
  const g = createGame();
  readChart(g);
  const right = keeperChoices(g).find((c) => c.correct);
  talkKeeper(g, right.id);
  useLamp(g);
  assert.equal(isWon(g), false);
  openDoor(g);
  assert.equal(isWon(g), true);
});

test("the keeper remembers what the player did: his line changes each stage", () => {
  const g = createGame();
  const first = keeperLine(g);
  readChart(g);
  const afterChart = keeperLine(g);
  const right = keeperChoices(g).find((c) => c.correct);
  talkKeeper(g, right.id);
  const afterMatches = keeperLine(g);
  useLamp(g);
  const afterLamp = keeperLine(g);
  const lines = new Set([first, afterChart, afterMatches, afterLamp]);
  assert.equal(lines.size, 4, "keeper must speak differently at each stage");
});

test("each thing the player does brings the storm one step nearer, and no further than the last step", () => {
  const g = createGame();
  assert.equal(g.flags.stormStep, 0);
  readChart(g);
  assert.equal(g.flags.stormStep, 1);
  for (let i = 0; i < 20; i++) readChart(g);
  assert.equal(g.flags.stormStep, 6);
});
