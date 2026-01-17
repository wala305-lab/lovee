const words = document.querySelectorAll(".word");
const bars = document.querySelectorAll(".bar");
const heart = document.querySelector(".heart");

function showBars() {
  bars.forEach(bar => bar.classList.add("show"));
}

function hideBars() {
  bars.forEach(bar => bar.classList.remove("show"));
}

async function animate() {
  showBars();

  for (let i = 0; i < words.length; i++) {
    await delay(700);
    words[i].classList.add("show");
  }

  await delay(1200);
  heart.classList.add("explode");

  await delay(600);
  words.forEach(w => w.classList.remove("show"));
  heart.classList.remove("explode");

  hideBars();

  await delay(1500);
  animate();
}

function delay(ms) {
  return new Promise(res => setTimeout(res, ms));
}

animate();
