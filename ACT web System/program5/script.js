function randomBg() {
  const colors = ["peachpuff", "lightblue", "lightgreen", "lavender", "lightpink"];
  const random = colors[Math.floor(Math.random() * colors.length)];
  document.body.style.backgroundColor = random;
}