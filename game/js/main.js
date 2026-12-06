// Wires the keeper's cottage together: input, walking, actions, the
// game loop and the win. The puzzle rules live in state.js; the
// pictures live in scene.js; this file only connects them.

import {
  createGame,
  readChart,
  talkKeeper,
  keeperChoices,
  keeperLine,
  useLamp,
  openDoor,
  lookAt,
  isWon,
  endingLine,
  stormLabel,
  STORM_MAX,
} from "./state.js";
import { drawScene, SCENE_WIDTH, SCENE_HEIGHT, FLOOR_Y } from "./scene.js";
import { hotspotAt, hotspotById, hotspotCenter } from "./hotspots.js";
import { applyCursor, moveLabel } from "./cursor.js";
import { showLine, showChoices, clearChoices } from "./dialogue.js";
import { renderInventory } from "./inventory.js";
import { ensureAudio, playChime, playThock, setWind } from "./audio.js";

const WALK_SPEED = 1100;
const ARRIVE_DIST = 40;

const canvas = document.getElementById("scene");
const ctx = canvas.getContext("2d");
const bar = document.getElementById("dialogue");
const strip = document.getElementById("inventory");
const label = document.getElementById("hover-label");
const stormText = document.getElementById("storm-text");
const stormDots = document.getElementById("storm-dots");
const winOverlay = document.getElementById("win");
const winText = document.getElementById("win-text");
const againButton = document.getElementById("play-again");

let game = createGame();
let apprentice = { x: 330, facing: 1, walking: false, targetX: null };
let pendingAction = null;
let hoverId = null;
let lastHoverId = null;
let selectedId = null;
let won = false;
let lastTime = 0;

function refreshChrome() {
  showLine(bar, game.speaker, game.line);
  renderInventory(strip, game.inventory, selectedId, (id) => {
    selectedId = selectedId === id ? null : id;
    refreshChrome();
  });
  stormText.textContent = stormLabel(game);
  stormDots.innerHTML = "";
  for (let i = 0; i < STORM_MAX; i++) {
    const dot = document.createElement("span");
    dot.className = "storm-dot" + (i < game.flags.stormStep ? " filled" : "");
    stormDots.appendChild(dot);
  }
  setWind(game.flags.stormStep);
  if (isWon(game) && !won) {
    won = true;
    winText.textContent = endingLine(game);
    winOverlay.hidden = false;
  }
}

function walkTo(x, action) {
  apprentice.targetX = Math.max(120, Math.min(1180, x));
  apprentice.walking = true;
  pendingAction = action || null;
}

function runAction(hotspot) {
  const beforeMatches = game.flags.hasMatches;
  if (hotspot.id === "door") {
    openDoor(game);
    if (game.flags.doorOpen) playThock();
  } else if (hotspot.id === "lamp") {
    useLamp(game);
    if (game.flags.lampLit) playChime();
  } else if (hotspot.id === "chart") {
    readChart(game);
  } else if (hotspot.id === "keeper") {
    const choices = keeperChoices(game);
    showLine(bar, "Keeper", keeperLine(game));
    showChoices(bar, choices, (choiceId) => {
      ensureAudio();
      clearChoices(bar);
      talkKeeper(game, choiceId);
      if (game.flags.hasMatches && !beforeMatches) playChime();
      refreshChrome();
    });
    return;
  } else if (hotspot.id === "window") {
    lookAt(game, "window");
  }
  clearChoices(bar);
  refreshChrome();
}

function useHotspot(hotspot) {
  if (!hotspot) return;
  ensureAudio();
  clearChoices(bar);
  if (selectedId === "brass-key" && hotspot.id === "door") {
    selectedId = null;
  } else if ((selectedId === "lamp-oil" || selectedId === "matches") && hotspot.id === "lamp") {
    selectedId = null;
  }
  const center = hotspotCenter(hotspot);
  walkTo(hotspot.floorX, () => runAction(hotspot));
  if (Math.abs(apprentice.x - hotspot.floorX) <= ARRIVE_DIST) {
    apprentice.targetX = null;
    apprentice.walking = false;
    const action = pendingAction;
    pendingAction = null;
    if (action) action();
  }
}

function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * SCENE_WIDTH,
    y: ((event.clientY - rect.top) / rect.height) * SCENE_HEIGHT,
  };
}

canvas.addEventListener("pointermove", (event) => {
  const p = canvasPoint(event);
  const hotspot = hotspotAt(p.x, p.y);
  hoverId = hotspot ? hotspot.id : null;
  if (hotspot) lastHoverId = hotspot.id;
  applyCursor(canvas, label, hotspot);
  moveLabel(label, event.clientX, event.clientY);
});

canvas.addEventListener("pointerleave", () => {
  hoverId = null;
  applyCursor(canvas, label, null);
});

canvas.addEventListener("click", (event) => {
  const p = canvasPoint(event);
  const hotspot = hotspotAt(p.x, p.y);
  if (hotspot) {
    useHotspot(hotspot);
    return;
  }
  ensureAudio();
  clearChoices(bar);
  walkTo(p.x, null);
});

document.addEventListener("keydown", (event) => {
  if (event.key >= "1" && event.key <= "5") {
    const ids = ["door", "lamp", "chart", "keeper", "window"];
    const hotspot = hotspotById(ids[Number(event.key) - 1]);
    if (hotspot) useHotspot(hotspot);
  } else if (event.key === "Enter" && lastHoverId) {
    const hotspot = hotspotById(lastHoverId);
    if (hotspot) useHotspot(hotspot);
  } else if (event.key === "Escape") {
    selectedId = null;
    clearChoices(bar);
    refreshChrome();
  }
});

againButton.addEventListener("click", () => {
  game = createGame();
  apprentice = { x: 330, facing: 1, walking: false, targetX: null };
  pendingAction = null;
  selectedId = null;
  won = false;
  winOverlay.hidden = true;
  clearChoices(bar);
  refreshChrome();
});

function frame(time) {
  const dt = Math.min(0.05, (time - lastTime) / 1000 || 0);
  lastTime = time;
  if (apprentice.walking && apprentice.targetX !== null) {
    const dx = apprentice.targetX - apprentice.x;
    const step = WALK_SPEED * dt;
    if (Math.abs(dx) <= Math.max(step, ARRIVE_DIST)) {
      apprentice.x = apprentice.targetX;
      apprentice.walking = false;
      apprentice.targetX = null;
      const action = pendingAction;
      pendingAction = null;
      if (action) action();
    } else {
      apprentice.facing = dx > 0 ? 1 : -1;
      apprentice.x += Math.sign(dx) * step;
    }
  }
  drawScene(ctx, game, apprentice, hoverId, time);
  requestAnimationFrame(frame);
}

refreshChrome();
requestAnimationFrame(frame);

window.__game = {
  get state() {
    return game;
  },
  get apprentice() {
    return apprentice;
  },
  clickHotspot(id) {
    const hotspot = hotspotById(id);
    if (hotspot) useHotspot(hotspot);
  },
  reset() {
    againButton.click();
  },
};
window.__gameReady = true;
