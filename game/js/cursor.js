// The cursor says what answers back before the player clicks.
// Each hotspot gets its own pointer shape and a plain verb label that
// follows the mouse. Nothing here guesses: a hotspot with no action
// still shows what looking at it does.

const CURSORS = {
  door: { cursor: "pointer", verb: "Open the door" },
  lamp: { cursor: "pointer", verb: "Light the lamp" },
  chart: { cursor: "pointer", verb: "Read the chart" },
  keeper: { cursor: "pointer", verb: "Talk to the keeper" },
  window: { cursor: "pointer", verb: "Look outside" },
};

export function cursorFor(hotspot) {
  if (!hotspot) return { cursor: "default", verb: "" };
  return CURSORS[hotspot.id] || { cursor: "pointer", verb: hotspot.verb };
}

export function applyCursor(canvas, label, hotspot) {
  const c = cursorFor(hotspot);
  canvas.style.cursor = c.cursor;
  if (!hotspot) {
    label.hidden = true;
    return;
  }
  label.hidden = false;
  label.textContent = c.verb;
}

export function moveLabel(label, clientX, clientY) {
  label.style.left = `${clientX + 14}px`;
  label.style.top = `${clientY + 16}px`;
}
