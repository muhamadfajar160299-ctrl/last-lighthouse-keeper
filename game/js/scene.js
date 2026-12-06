// Paints the lighthouse keeper's cottage at dusk on one canvas.
// One consistent art voice: muted dusk blues against warm lamp amber.
// Every picture in the scene is drawn from code, no image files.
// The lighthouse beam is the focal point; characters read by silhouette.

export const SCENE_WIDTH = 1280;
export const SCENE_HEIGHT = 800;
export const FLOOR_Y = 640;

function seededRandom(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const rand = seededRandom(20261206);
const STARS = [];
for (let i = 0; i < 46; i++) {
  STARS.push({ x: rand() * 1280, y: rand() * 300, r: 0.4 + rand() * 1.1, a: 0.25 + rand() * 0.5 });
}
const SEA_SPARK = [];
for (let i = 0; i < 60; i++) {
  SEA_SPARK.push({ x: 440 + rand() * 400, y: 470 + rand() * 60, len: 8 + rand() * 26 });
}
const WALL_MARKS = [];
for (let i = 0; i < 26; i++) {
  WALL_MARKS.push({ x: rand() * 1280, y: rand() * 620, w: 30 + rand() * 90, a: 0.02 + rand() * 0.03 });
}

function roundedArch(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + w / 2, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
}

export function drawSky(ctx, beamOn) {
  const sky = ctx.createLinearGradient(0, 0, 0, 470);
  sky.addColorStop(0, "#182238");
  sky.addColorStop(0.55, "#2c3a5c");
  sky.addColorStop(0.85, "#5d5468");
  sky.addColorStop(1, "#a06a42");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 470);
  for (const s of STARS) {
    ctx.globalAlpha = s.a;
    ctx.fillStyle = "#dfe8ff";
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

export function drawSea(ctx, time) {
  const sea = ctx.createLinearGradient(0, 470, 0, 560);
  sea.addColorStop(0, "#3a4a68");
  sea.addColorStop(1, "#1d2a44");
  ctx.fillStyle = sea;
  ctx.fillRect(0, 470, 1280, 90);
  ctx.strokeStyle = "rgba(214, 226, 255, 0.28)";
  ctx.lineWidth = 1.4;
  for (const sp of SEA_SPARK) {
    const wob = Math.sin(time / 900 + sp.x / 60) * 3;
    ctx.beginPath();
    ctx.moveTo(sp.x, sp.y + wob);
    ctx.lineTo(sp.x + sp.len, sp.y + wob);
    ctx.stroke();
  }
  ctx.fillStyle = "#101827";
  ctx.beginPath();
  ctx.moveTo(0, 560);
  ctx.lineTo(0, 500);
  ctx.quadraticCurveTo(180, 470, 330, 505);
  ctx.quadraticCurveTo(430, 525, 520, 560);
  ctx.closePath();
  ctx.fill();
}

export function drawLighthouse(ctx, time, beamBright) {
  const bx = 740;
  const baseY = 532;
  ctx.fillStyle = "#20242e";
  ctx.beginPath();
  ctx.moveTo(bx - 150, baseY);
  ctx.lineTo(bx - 60, baseY - 60);
  ctx.lineTo(bx + 90, baseY - 40);
  ctx.lineTo(bx + 170, baseY);
  ctx.closePath();
  ctx.fill();
  const tower = ctx.createLinearGradient(bx - 26, 0, bx + 26, 0);
  tower.addColorStop(0, "#8e94a3");
  tower.addColorStop(0.5, "#c9cdd6");
  tower.addColorStop(1, "#6d7382");
  ctx.fillStyle = tower;
  ctx.beginPath();
  ctx.moveTo(bx - 26, baseY - 40);
  ctx.lineTo(bx - 16, baseY - 210);
  ctx.lineTo(bx + 16, baseY - 210);
  ctx.lineTo(bx + 26, baseY - 40);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#7d2e35";
  ctx.beginPath();
  ctx.moveTo(bx - 23, baseY - 90);
  ctx.lineTo(bx - 20, baseY - 130);
  ctx.lineTo(bx + 20, baseY - 130);
  ctx.lineTo(bx + 23, baseY - 90);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#232733";
  ctx.fillRect(bx - 20, baseY - 238, 40, 30);
  ctx.fillStyle = beamBright ? "#ffd98a" : "#8a7a55";
  ctx.fillRect(bx - 14, baseY - 234, 28, 20);
  ctx.fillStyle = "#232733";
  ctx.beginPath();
  ctx.moveTo(bx - 24, baseY - 238);
  ctx.lineTo(bx, baseY - 256);
  ctx.lineTo(bx + 24, baseY - 238);
  ctx.closePath();
  ctx.fill();
  drawBeam(ctx, bx, baseY - 224, time, beamBright);
}

export function drawBeam(ctx, x, y, time, beamBright) {
  const angle = Math.PI + Math.sin(time / 5200) * 0.45;
  const len = 900;
  const spread = 0.16;
  const alpha = beamBright ? 0.5 : 0.12;
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.translate(x, y);
  ctx.rotate(angle);
  const grad = ctx.createLinearGradient(0, 0, len, 0);
  grad.addColorStop(0, `rgba(255, 205, 120, ${alpha})`);
  grad.addColorStop(1, "rgba(255, 205, 120, 0)");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, -6);
  ctx.lineTo(len, -len * spread);
  ctx.lineTo(len, len * spread);
  ctx.lineTo(0, 6);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  const glow = ctx.createRadialGradient(x, y, 2, x, y, 90);
  glow.addColorStop(0, `rgba(255, 214, 140, ${beamBright ? 0.85 : 0.25})`);
  glow.addColorStop(1, "rgba(255, 214, 140, 0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, y, 90, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawInterior(ctx) {
  const wall = ctx.createLinearGradient(0, 0, 0, FLOOR_Y);
  wall.addColorStop(0, "#2b3449");
  wall.addColorStop(1, "#232b3d");
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, 1280, FLOOR_Y);
  ctx.fillStyle = "rgba(0, 0, 0, 0.25)";
  for (const m of WALL_MARKS) {
    ctx.globalAlpha = m.a;
    ctx.fillRect(m.x, m.y, m.w, 3);
  }
  ctx.globalAlpha = 1;
  const floor = ctx.createLinearGradient(0, FLOOR_Y, 0, 800);
  floor.addColorStop(0, "#4a3624");
  floor.addColorStop(1, "#2e2013");
  ctx.fillStyle = floor;
  ctx.fillRect(0, FLOOR_Y, 1280, 160);
  ctx.strokeStyle = "rgba(0, 0, 0, 0.35)";
  ctx.lineWidth = 2;
  for (let y = FLOOR_Y + 26; y < 800; y += 30) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1280, y);
    ctx.stroke();
  }
  ctx.strokeStyle = "rgba(0, 0, 0, 0.22)";
  for (let x = 90; x < 1280; x += 170) {
    ctx.beginPath();
    ctx.moveTo(x, FLOOR_Y);
    ctx.lineTo(x - 30, 800);
    ctx.stroke();
  }
  ctx.fillStyle = "#5d2f2a";
  ctx.beginPath();
  ctx.ellipse(640, 730, 260, 34, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(216, 178, 120, 0.35)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(640, 730, 240, 28, 0, 0, Math.PI * 2);
  ctx.stroke();
}

export function drawWindow(ctx, time, beamBright) {
  ctx.save();
  roundedArch(ctx, 440, 90, 400, 450, 70);
  ctx.clip();
  drawSky(ctx, beamBright);
  drawSea(ctx, time);
  drawLighthouse(ctx, time, beamBright);
  ctx.restore();
  ctx.strokeStyle = "#1d130b";
  ctx.lineWidth = 14;
  roundedArch(ctx, 440, 90, 400, 450, 70);
  ctx.stroke();
  ctx.strokeStyle = "#1d130b";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(640, 90);
  ctx.lineTo(640, 540);
  ctx.moveTo(440, 315);
  ctx.lineTo(840, 315);
  ctx.stroke();
  ctx.fillStyle = "rgba(255, 205, 120, 0.08)";
  roundedArch(ctx, 448, 98, 384, 434, 62);
  ctx.fill();
}

export function drawDoor(ctx, hover) {
  ctx.fillStyle = "#191411";
  roundedArch(ctx, 62, 232, 176, 408, 60);
  ctx.fill();
  const wood = ctx.createLinearGradient(70, 0, 230, 0);
  wood.addColorStop(0, "#5d4126");
  wood.addColorStop(0.5, "#7a5636");
  wood.addColorStop(1, "#4a3018");
  ctx.fillStyle = wood;
  roundedArch(ctx, 72, 242, 156, 398, 52);
  ctx.fill();
  ctx.strokeStyle = "rgba(0, 0, 0, 0.4)";
  ctx.lineWidth = 3;
  for (let x = 112; x < 228; x += 38) {
    ctx.beginPath();
    ctx.moveTo(x, 250);
    ctx.lineTo(x, 632);
    ctx.stroke();
  }
  ctx.fillStyle = "#2b2b30";
  ctx.fillRect(72, 330, 156, 12);
  ctx.fillRect(72, 480, 156, 12);
  ctx.strokeStyle = "#c9a25e";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(204, 450, 14, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#c9a25e";
  ctx.beginPath();
  ctx.arc(204, 450, 4, 0, Math.PI * 2);
  ctx.fill();
  if (hover) {
    ctx.strokeStyle = "rgba(255, 205, 120, 0.9)";
    ctx.lineWidth = 3;
    roundedArch(ctx, 72, 242, 156, 398, 52);
    ctx.stroke();
  }
}

export function drawChart(ctx, hover) {
  ctx.save();
  ctx.translate(1130, 260);
  ctx.rotate(0.02);
  ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
  ctx.fillRect(-76, -62, 168, 138);
  ctx.fillStyle = "#d8c9a3";
  ctx.fillRect(-82, -68, 168, 138);
  ctx.strokeStyle = "#8a7a55";
  ctx.lineWidth = 2;
  ctx.strokeRect(-82, -68, 168, 138);
  ctx.strokeStyle = "#5d6b8a";
  ctx.lineWidth = 1.5;
  for (let x = -70; x <= 74; x += 18) {
    ctx.beginPath();
    ctx.moveTo(x, -56);
    ctx.lineTo(x, 58);
    ctx.stroke();
  }
  for (let y = -56; y <= 58; y += 18) {
    ctx.beginPath();
    ctx.moveTo(-70, y);
    ctx.lineTo(74, y);
    ctx.stroke();
  }
  ctx.strokeStyle = "#2b3449";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-70, 30);
  ctx.quadraticCurveTo(-20, -40, 20, 10);
  ctx.quadraticCurveTo(45, 40, 74, -30);
  ctx.stroke();
  ctx.fillStyle = "#2b3449";
  ctx.font = "bold 15px Georgia, serif";
  ctx.fillText("HIGH WATER", -66, -44);
  ctx.fillText("21:30", -66, 48);
  ctx.strokeStyle = "#a03a2e";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(30, -18, 16, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#a03a2e";
  ctx.beginPath();
  ctx.arc(0, -68, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  if (hover) {
    ctx.strokeStyle = "rgba(255, 205, 120, 0.9)";
    ctx.lineWidth = 3;
    ctx.strokeRect(1042, 186, 176, 146);
  }
}

export function drawTable(ctx, lampLit, time, hover) {
  ctx.fillStyle = "#3a2a18";
  ctx.fillRect(470, 596, 340, 16);
  ctx.fillStyle = "#54401f";
  ctx.fillRect(470, 596, 340, 6);
  ctx.fillStyle = "#332415";
  ctx.fillRect(492, 612, 14, 96);
  ctx.fillRect(774, 612, 14, 96);
  ctx.fillStyle = "#6b5a44";
  ctx.fillRect(700, 566, 66, 30);
  ctx.fillStyle = "#8a6f4d";
  ctx.fillRect(704, 556, 58, 12);
  ctx.strokeStyle = "rgba(0,0,0,0.4)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(700, 576);
  ctx.lineTo(700, 596);
  ctx.lineTo(766, 596);
  ctx.lineTo(766, 576);
  ctx.stroke();
  drawLamp(ctx, lampLit, time, hover);
}

export function drawLamp(ctx, lampLit, time, hover) {
  const lx = 630;
  const ly = 596;
  if (lampLit) {
    const flick = Math.sin(time / 130) * 4 + Math.sin(time / 47) * 2;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const glow = ctx.createRadialGradient(lx, ly - 46, 4, lx, ly - 46, 130 + flick * 3);
    glow.addColorStop(0, "rgba(255, 190, 90, 0.55)");
    glow.addColorStop(1, "rgba(255, 190, 90, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(lx, ly - 46, 130, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = "#8a6f2e";
  ctx.beginPath();
  ctx.ellipse(lx, ly - 4, 34, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#a8842f";
  ctx.beginPath();
  ctx.ellipse(lx, ly - 10, 26, 12, 0, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = "rgba(220, 235, 255, 0.35)";
  ctx.beginPath();
  ctx.moveTo(lx - 12, ly - 20);
  ctx.lineTo(lx - 8, ly - 62);
  ctx.lineTo(lx + 8, ly - 62);
  ctx.lineTo(lx + 12, ly - 20);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(220, 235, 255, 0.6)";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  if (lampLit) {
    const flick = Math.sin(time / 120) * 2.5;
    ctx.fillStyle = "#ffcf6e";
    ctx.beginPath();
    ctx.moveTo(lx, ly - 58 + flick);
    ctx.quadraticCurveTo(lx + 7, ly - 42, lx, ly - 32);
    ctx.quadraticCurveTo(lx - 7, ly - 42, lx, ly - 58 + flick);
    ctx.fill();
    ctx.fillStyle = "#fff3cf";
    ctx.beginPath();
    ctx.ellipse(lx, ly - 40, 3, 6 + flick * 0.4, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.strokeStyle = "#3a2f22";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(lx, ly - 32);
    ctx.quadraticCurveTo(lx + 3, ly - 40, lx, ly - 46);
    ctx.stroke();
  }
  if (hover) {
    ctx.strokeStyle = "rgba(255, 205, 120, 0.9)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(lx, ly - 32, 46, 44, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
}

function drawFigure(ctx, x, y, height, coat, rim, facing, walking, time) {
  const bob = walking ? Math.sin(time / 90) * 3 : Math.sin(time / 900) * 1.2;
  const top = y - height + bob;
  const legSwing = walking ? Math.sin(time / 90) * 7 : 0;
  ctx.fillStyle = "#14161d";
  ctx.beginPath();
  ctx.moveTo(x - 13, y);
  ctx.lineTo(x - 13 + legSwing, top + height * 0.62);
  ctx.lineTo(x + 13 + legSwing, top + height * 0.62);
  ctx.lineTo(x + 13, y);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(x - 24, top + height * 0.62);
  ctx.quadraticCurveTo(x - 28, top + height * 0.2, x - 16, top + height * 0.12);
  ctx.lineTo(x + 16, top + height * 0.12);
  ctx.quadraticCurveTo(x + 28, top + height * 0.2, x + 24, top + height * 0.62);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#14161d";
  ctx.beginPath();
  ctx.arc(x, top + height * 0.05, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = rim;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(x, top + height * 0.05, 15, facing > 0 ? -1.2 : Math.PI - 1.2, facing > 0 ? 1.2 : Math.PI + 1.2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 24, top + height * 0.2);
  ctx.quadraticCurveTo(x - 28, top + height * 0.4, x - 24, top + height * 0.6);
  ctx.stroke();
}

export function drawKeeper(ctx, time, hover) {
  drawFigure(ctx, 950, FLOOR_Y, 196, "#232a3d", "#ffb84d", -1, false, time);
  ctx.fillStyle = "#14161d";
  ctx.fillRect(935, FLOOR_Y - 196, 30, 8);
  ctx.fillStyle = "#9aa0ad";
  ctx.beginPath();
  ctx.moveTo(942, FLOOR_Y - 182);
  ctx.lineTo(958, FLOOR_Y - 182);
  ctx.lineTo(950, FLOOR_Y - 164);
  ctx.closePath();
  ctx.fill();
  if (hover) {
    ctx.strokeStyle = "rgba(255, 205, 120, 0.9)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(950, FLOOR_Y - 100, 42, 104, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
}

export function drawApprentice(ctx, x, facing, walking, time) {
  drawFigure(ctx, x, FLOOR_Y, 168, "#2e3a55", "#ffd98a", facing, walking, time);
  ctx.strokeStyle = "#6b5a34";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x - 13, FLOOR_Y - 126);
  ctx.lineTo(x + 13, FLOOR_Y - 98);
  ctx.stroke();
  ctx.fillStyle = "#6b5a34";
  ctx.fillRect(x + 6, FLOOR_Y - 100, 11, 13);
}

export function drawRain(ctx, intensity, time) {
  if (intensity <= 0) return;
  ctx.save();
  ctx.strokeStyle = `rgba(180, 200, 235, ${0.12 + intensity * 0.05})`;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (let i = 0; i < intensity * 22; i++) {
    const rx = ((i * 137 + time / 16) % 420) + 440;
    const ry = ((i * 89 + time / 9) % 450) + 90;
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 6, ry + 18);
  }
  ctx.stroke();
  ctx.restore();
}

export function drawScene(ctx, state, apprentice, hoverId, time) {
  const beamBright = state.flags.lampLit && state.flags.doorOpen;
  ctx.clearRect(0, 0, SCENE_WIDTH, SCENE_HEIGHT);
  drawInterior(ctx);
  drawWindow(ctx, time, beamBright);
  drawDoor(ctx, hoverId === "door");
  drawChart(ctx, hoverId === "chart");
  drawTable(ctx, state.flags.lampLit, time, hoverId === "lamp");
  drawKeeper(ctx, time, hoverId === "keeper");
  drawApprentice(ctx, apprentice.x, apprentice.facing, apprentice.walking, time);
  const rain = state.flags.stormStep >= 6 ? 3 : state.flags.stormStep >= 4 ? 2 : 0;
  drawRain(ctx, rain, time);
}
