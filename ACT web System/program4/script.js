function toggleVisibility() {
  const img = document.getElementById("flower");
  if (img.style.display === "none") {
    img.style.display = "block";
    document.body.style.backgroundColor = "lightcoral";
  } else {
    img.style.display = "none";
    document.body.style.backgroundColor = "lightgray";
  }
}