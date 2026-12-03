{
  const picker = document.querySelector("#season-picker");
  const trigger = picker.querySelector("summary");
  const options = [...picker.querySelectorAll("input")];
  const overlay = document.querySelector("#season-overlay");
  const storageKey = "bert-portfolio-season";
  const renderers = new Map([
    ["christmas", renderChristmas],
    ["halloween", renderHalloween],
    ["sakura", renderSakura],
  ]);

  function applySeason(value) {
    const season = renderers.has(value) ? value : "none";
    document.documentElement.dataset.season = season;
    for (const option of options) option.checked = option.value === season;
    overlay.replaceChildren();
    renderers.get(season)?.(overlay);
  }

  let savedSeason;
  try { savedSeason = localStorage.getItem(storageKey); } catch {}
  applySeason(savedSeason);

  picker.addEventListener("change", (event) => {
    const value = event.target.value;
    applySeason(value);
    try { localStorage.setItem(storageKey, value); } catch {}
  });

  picker.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !picker.open) return;
    event.preventDefault();
    event.stopPropagation();
    picker.open = false;
    trigger.focus();
  });

  function closeFromOutside(event) {
    if (!picker.contains(event.target)) picker.open = false;
  }

  document.addEventListener("click", closeFromOutside);
  document.addEventListener("focusin", closeFromOutside);
}
