const music = document.getElementById("bgMusic");
const splash = document.getElementById("splash");
const main = document.getElementById("mainContent");

document.body.addEventListener("click", () => {
  music.play();
});

// After splash fades, show main site
setTimeout(() => {
  splash.style.display = "none";
  main.classList.remove("hidden");
}, 3000);