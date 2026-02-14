let smashCount = 0;

function addSmash() {
  smashCount++;
  document.getElementById("count").innerText = smashCount;

  let sound = document.getElementById("smashSound");
  sound.currentTime = 0; // restart sound
  sound.play();
}

function showFact() {
  document.getElementById("fact").innerText =
    "Badminton is the fastest racket sport in the world!";
}

function toggleRules() {
  let list = document.querySelector("ul");
  if (list.style.display === "none") {
    list.style.display = "block";
  } else {
    list.style.display = "none";
  }
}