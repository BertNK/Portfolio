function renderHalloween(overlay) {
  for (const side of ["left", "right"]) {
    const web = document.createElement("span");
    web.className = `halloween-web halloween-web-${side}`;
    overlay.append(web);
  }

  for (let index = 0; index < 4; index++) {
    const bat = document.createElement("span");
    bat.className = "halloween-bat";
    bat.style.top = `${18 + index * 19}%`;
    bat.style.animationDuration = `${13 + index * 3}s`;
    bat.style.animationDelay = `-${index * 6}s`;
    overlay.append(bat);
  }
}
