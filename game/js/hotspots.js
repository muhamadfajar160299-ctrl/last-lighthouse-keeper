// The things in the scene the player can click, and what each one does.
// Rects are in scene pixels (1280 x 800). floorX is where the apprentice
// stands to use the thing.

export const HOTSPOTS = [
  {
    id: "door",
    name: "Lamp room door",
    verb: "Open the door",
    lookVerb: "Look at the door",
    rect: { x: 62, y: 232, w: 176, h: 408 },
    floorX: 300,
  },
  {
    id: "lamp",
    name: "Oil lamp",
    verb: "Light the lamp",
    lookVerb: "Look at the lamp",
    rect: { x: 584, y: 530, w: 92, h: 80 },
    floorX: 630,
  },
  {
    id: "chart",
    name: "Tide chart",
    verb: "Read the chart",
    lookVerb: "Look at the chart",
    rect: { x: 1042, y: 186, w: 176, h: 146 },
    floorX: 1120,
  },
  {
    id: "keeper",
    name: "Old keeper",
    verb: "Talk to the keeper",
    lookVerb: "Look at the keeper",
    rect: { x: 908, y: 436, w: 84, h: 204 },
    floorX: 880,
  },
  {
    id: "window",
    name: "Window",
    verb: "Look outside",
    lookVerb: "Look at the sea",
    rect: { x: 448, y: 98, w: 384, h: 434 },
    floorX: 640,
  },
];

export function hotspotAt(x, y) {
  for (let i = HOTSPOTS.length - 1; i >= 0; i--) {
    const h = HOTSPOTS[i];
    if (x >= h.rect.x && x <= h.rect.x + h.rect.w && y >= h.rect.y && y <= h.rect.y + h.rect.h) {
      return h;
    }
  }
  return null;
}

export function hotspotById(id) {
  return HOTSPOTS.find((h) => h.id === id) || null;
}

export function hotspotCenter(h) {
  return { x: h.rect.x + h.rect.w / 2, y: h.rect.y + h.rect.h / 2 };
}
