// The dialogue bar under the scene: one speaker, one line, and the
// keeper's questions as plain choice buttons. No line ever waits on
// the player; choices appear only when the keeper is asking.

export function showLine(bar, speaker, text) {
  const nameEl = bar.querySelector(".speaker");
  const textEl = bar.querySelector(".line");
  nameEl.textContent = speaker;
  textEl.textContent = text;
  bar.classList.remove("is-question");
}

export function showChoices(bar, choices, onPick) {
  const row = bar.querySelector(".choices");
  row.innerHTML = "";
  choices.forEach((choice, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice";
    button.textContent = `${index + 1}. ${choice.text}`;
    button.addEventListener("click", () => onPick(choice.id));
    row.appendChild(button);
  });
  bar.classList.add("is-question");
}

export function clearChoices(bar) {
  const row = bar.querySelector(".choices");
  row.innerHTML = "";
  bar.classList.remove("is-question");
}
