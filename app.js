const grid = document.getElementById("grid");
const counter = document.getElementById("counter");
const status = document.getElementById("status");

const TOTAL_DAYS = 30;
const unlocked = Object.keys(GAMES).map(Number).filter((n) => n >= 1 && n <= TOTAL_DAYS);
const nextDay = Math.min(TOTAL_DAYS, Math.max(1, ...unlocked) + (unlocked.length ? 1 : 0));

if (unlocked.length > 0) {
  status.innerHTML = `<span class="dot"></span><strong>day ${unlocked.length} of ${TOTAL_DAYS} live</strong>`;
}

counter.textContent = `${unlocked.length} / ${TOTAL_DAYS} unlocked`;

for (let day = 1; day <= TOTAL_DAYS; day++) {
  const game = GAMES[day];
  const slot = document.createElement(game ? "a" : "div");
  slot.className = "slot" + (game ? " unlocked" : day === nextDay ? " next" : "");
  if (game) {
    slot.href = game.file;
    slot.title = game.title;
  }
  slot.innerHTML = `<span class="num">${String(day).padStart(2, "0")}</span><span class="tag">${game ? game.title : day === nextDay ? "tomorrow" : "locked"}</span>`;
  grid.appendChild(slot);
}
