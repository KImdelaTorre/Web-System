let count = 0;
function increase() {
  count++;
  document.getElementById("counter").innerText = count;
  document.body.style.backgroundColor =
    count % 2 === 0 ? "lavender" : "lightyellow";
}