const colors = ["#E81CFF", "#40C9FF", "#FF1B68"];
//const colors = ["#b2e7a1", "#51ff1c", "#31a30e", "#215a0e"];

document.addEventListener("mousemove", function (e) {
  const trail = document.createElement("div");
  trail.className = "trail";

  const color = colors[Math.floor(Math.random() * colors.length)];
  trail.style.background = color;

  const spread = 20;
  const offsetX = (Math.random() - 0.5) * spread;
  const offsetY = (Math.random() - 0.5) * spread;

  trail.style.left = e.clientX + offsetX + "px";
  trail.style.top = e.clientY + offsetY + "px";

  document.body.appendChild(trail);

  setTimeout(() => {
    trail.remove();
  }, 2000);
});
