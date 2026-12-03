function renderChristmas(overlay) {
  const lights = document.createElement("div");
  lights.className = "christmas-lights";
  for (let index = 0; index < 24; index++) lights.append(document.createElement("span"));
  overlay.append(lights);

  for (let index = 0; index < 20; index++) {
    const flake = document.createElement("span");
    flake.className = "christmas-flake";
    flake.textContent = index % 4 === 0 ? "❄" : "•";
    flake.style.left = `${(index * 37) % 97}%`;
    flake.style.animationDuration = `${9 + index % 7}s`;
    flake.style.animationDelay = `-${index * 1.3}s`;
    overlay.append(flake);
  }
}
