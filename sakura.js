function renderSakura(overlay) {
  for (let index = 0; index < 18; index++) {
    const petal = document.createElement("span");
    petal.className = "sakura-petal";
    petal.style.left = `${(index * 37) % 97}%`;
    petal.style.animationDuration = `${11 + index % 8}s`;
    petal.style.animationDelay = `-${index * 1.7}s`;
    overlay.append(petal);
  }
}
