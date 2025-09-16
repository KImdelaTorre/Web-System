function toggleImage() {
  const img = document.getElementById("myImg");
  if (img.src.includes("light.png")) {
    img.src = "C:\Users\Kifuu\Downloads\solid-black-background-srcn8no7hw41ok5z.jpg";
    document.body.style.backgroundColor = "black";
  } else {
    img.src = "light.png";
    document.body.style.backgroundColor = "beige";
  }
}