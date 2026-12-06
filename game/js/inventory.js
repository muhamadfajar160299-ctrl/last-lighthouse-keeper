// The inventory strip: the things the apprentice carries, drawn as
// small canvas icons so the strip keeps the scene's art voice.
// Clicking a slot selects it; clicking it again puts it away.

export const ITEMS = {
  "brass-key": { name: "Brass key", hint: "Opens the lamp room door" },
  "lamp-oil": { name: "Bottle of lamp oil", hint: "Feeds the lamp" },
  matches: { name: "Matches", hint: "Strike one to light the lamp" },
};

function drawKeyIcon(ctx) {
  ctx.strokeStyle = "#d8b25e";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(16, 12, 6, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(16, 18);
  ctx.lineTo(16, 30);
  ctx.moveTo(16, 25);
  ctx.lineTo(22, 25);
  ctx.moveTo(16, 30);
  ctx.lineTo(22, 30);
  ctx.stroke();
}

function drawOilIcon(ctx) {
  ctx.strokeStyle = "#d8b25e";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(12, 10);
  ctx.lineTo(20, 10);
  ctx.lineTo(20, 16);
  ctx.lineTo(24, 22);
  ctx.lineTo(24, 30);
  ctx.lineTo(8, 30);
  ctx.lineTo(8, 22);
  ctx.lineTo(12, 16);
  ctx.closePath();
  ctx.stroke();
  ctx.fillStyle = "#c97b3d";
  ctx.fillRect(11, 24, 10, 4);
}

function drawMatchesIcon(ctx) {
  ctx.strokeStyle = "#d8b25e";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(10, 28);
  ctx.lineTo(20, 12);
  ctx.moveTo(16, 30);
  ctx.lineTo(26, 14);
  ctx.stroke();
  ctx.fillStyle = "#c9563c";
  ctx.beginPath();
  ctx.arc(20, 11, 3, 0, Math.PI * 2);
  ctx.arc(26, 13, 3, 0, Math.PI * 2);
  ctx.fill();
}

const ICON_DRAWERS = {
  "brass-key": drawKeyIcon,
  "lamp-oil": drawOilIcon,
  matches: drawMatchesIcon,
};

export function renderInventory(strip, inventory, selectedId, onSelect) {
  strip.innerHTML = "";
  for (const id of inventory) {
    const item = ITEMS[id];
    if (!item) continue;
    const slot = document.createElement("button");
    slot.type = "button";
    slot.className = "slot" + (selectedId === id ? " selected" : "");
    slot.title = `${item.name}: ${item.hint}`;
    slot.setAttribute("aria-label", item.name);
    const icon = document.createElement("canvas");
    icon.width = 32;
    icon.height = 32;
    const ctx = icon.getContext("2d");
    ICON_DRAWERS[id](ctx);
    const label = document.createElement("span");
    label.className = "slot-name";
    label.textContent = item.name;
    slot.appendChild(icon);
    slot.appendChild(label);
    slot.addEventListener("click", () => onSelect(id));
    strip.appendChild(slot);
  }
  if (inventory.length === 0) {
    const empty = document.createElement("span");
    empty.className = "slot-empty";
    empty.textContent = "Nothing carried";
    strip.appendChild(empty);
  }
}
