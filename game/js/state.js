// The puzzle state of The Last Lighthouse Keeper.
// Pure logic: no DOM, no canvas, no audio. The browser wires this up
// through main.js, and node --test exercises it directly.

export const STORM_MAX = 6;

const LINES = {
  greeting:
    "Evening. You are the new lad, then. Storm is coming in off the water, and the lamp is still dark. I hope you brought steady hands.",
  chartRead:
    "High water at half past nine. The surge comes in with the turn of the tide, and the wind behind it.",
  keeperWantsAnswer:
    "You want the matches? Tell me when the water turns. The chart is on the wall. Read it first.",
  keeperNotLooked:
    "Then look. The chart is pinned by the door, and the tide will not wait for you to learn it.",
  keeperWrong:
    "Dawn? The ships would be on the rocks by dawn. Go and read the chart, lad, then come back.",
  keeperGivesMatches:
    "Half past nine. Aye, you read it right. Here, take the matches. Strike them like you mean it.",
  keeperHasMatches:
    "You have the matches. Light the lamp, lad. The dark is coming on fast.",
  keeperAfterChart:
    "You read the chart, then. So tell me, when does the water turn?",
  lampNoFlame:
    "The wick drinks the oil, but there is no flame to catch. I need a light.",
  lampLit:
    "There she burns. Steady now. The oil will hold her till morning if the wind lets it.",
  lampAlready: "The lamp already burns. Leave her be.",
  doorLocked: "Locked. It wants the brass key.",
  doorOpens:
    "The brass key turns, stiff as an old hinge. The stair up to the lamp room stands open.",
  doorAlready: "The door stands open. Up you go.",
  keeperAfterLamp:
    "She is lit. Good. Now get up those stairs and mind the beam. It turns whether you are ready or not.",
  endingBeforeStorm:
    "The light is out before the storm. The ships will see it in time. You did well, lad.",
  endingStormHere:
    "The storm is on us, but the light is out over the water. The ships will see it. You did well, lad.",
};

const LOOK_LINES = {
  door: "The lamp room door. Iron-bound oak, locked, with the stairs to the great lamp behind it.",
  lamp: "The keeper's oil lamp on the table. Brass, dented, smelling faintly of paraffin.",
  chart:
    "The tide chart, pinned to the wall. Ink and salt stains. Someone has circled tonight in pencil.",
  keeper:
    "The old keeper. He has watched this light for forty years, and it shows in the set of his shoulders.",
  window:
    "Through the window the sea is going grey. The lighthouse stands out on the point, waiting for its light.",
  beam: "The great lamp above, dark for now. When it turns, every ship for twenty miles will see it.",
};

export function createGame() {
  return {
    flags: {
      chartRead: false,
      metKeeper: false,
      hasMatches: false,
      lampLit: false,
      doorOpen: false,
      stormStep: 0,
    },
    inventory: ["brass-key", "lamp-oil"],
    speaker: "Keeper",
    line: LINES.greeting,
  };
}

function stormAdvance(game) {
  if (game.flags.stormStep < STORM_MAX) game.flags.stormStep += 1;
}

export function readChart(game) {
  game.flags.chartRead = true;
  stormAdvance(game);
  game.speaker = "You";
  game.line = LINES.chartRead;
  return game.line;
}

export function keeperChoices(game) {
  const choices = [
    { id: "dawn", text: "At dawn, when the light comes back.", correct: false },
    {
      id: "not-looked",
      text: "I have not looked at the chart yet.",
      correct: false,
    },
  ];
  if (game.flags.chartRead) {
    choices.unshift({
      id: "half-nine",
      text: "Half past nine, and the surge comes with it.",
      correct: true,
    });
  }
  return choices;
}

export function keeperLine(game) {
  const f = game.flags;
  if (f.lampLit) return LINES.keeperAfterLamp;
  if (f.hasMatches) return LINES.keeperHasMatches;
  if (f.chartRead) return LINES.keeperAfterChart;
  return LINES.greeting;
}

export function talkKeeper(game, choiceId) {
  game.flags.metKeeper = true;
  stormAdvance(game);
  game.speaker = "Keeper";
  const f = game.flags;
  if (f.lampLit) {
    game.line = LINES.keeperAfterLamp;
    return game.line;
  }
  if (f.hasMatches) {
    game.line = LINES.keeperHasMatches;
    return game.line;
  }
  const choices = keeperChoices(game);
  const picked = choices.find((c) => c.id === choiceId);
  if (picked && picked.correct) {
    f.hasMatches = true;
    game.inventory.push("matches");
    game.line = LINES.keeperGivesMatches;
    return game.line;
  }
  if (choiceId === "not-looked") {
    game.line = LINES.keeperNotLooked;
    return game.line;
  }
  game.line = picked ? LINES.keeperWrong : LINES.keeperWantsAnswer;
  return game.line;
}

export function useLamp(game) {
  stormAdvance(game);
  game.speaker = "You";
  const f = game.flags;
  if (f.lampLit) {
    game.line = LINES.lampAlready;
    return game.line;
  }
  if (!f.hasMatches) {
    game.line = LINES.lampNoFlame;
    return game.line;
  }
  f.lampLit = true;
  game.line = LINES.lampLit;
  return game.line;
}

export function openDoor(game) {
  stormAdvance(game);
  game.speaker = "You";
  const f = game.flags;
  if (f.doorOpen) {
    game.line = LINES.doorAlready;
    return game.line;
  }
  if (!game.inventory.includes("brass-key")) {
    game.line = LINES.doorLocked;
    return game.line;
  }
  f.doorOpen = true;
  game.line = LINES.doorOpens;
  return game.line;
}

export function lookAt(game, target) {
  game.speaker = "You";
  game.line = LOOK_LINES[target] || "Nothing much to see there.";
  return game.line;
}

export function isWon(game) {
  return game.flags.lampLit && game.flags.doorOpen;
}

export function endingLine(game) {
  return game.flags.stormStep >= STORM_MAX
    ? LINES.endingStormHere
    : LINES.endingBeforeStorm;
}

export function stormLabel(game) {
  const step = game.flags.stormStep;
  if (step <= 1) return "The sea is going grey.";
  if (step <= 3) return "Wind is rising off the water.";
  if (step <= 5) return "Rain on the glass. The storm is close.";
  return "The storm is here.";
}
