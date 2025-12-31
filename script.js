const gift = document.getElementById("gift");
const year = document.querySelector(".year");
const mascot = document.querySelector(".mascot");
const sparkleContainer = document.getElementById("sparkle-container");
const audio = new Audio('happy-new-year-386552.mp3');

const emojis = ["*", "*", "*", "*", "*", "*"];

function createSparkle(x, y) {
  const sparkle = document.createElement("span");
  sparkle.classList.add("sparkle");
  sparkle.textContent = emojis[Math.floor(Math.random() * emojis.length)];

  sparkle.style.left = `${x + (Math.random() * 120 - 60)}px`;
  sparkle.style.top = `${y + (Math.random() * 120 - 60)}px`;

  sparkleContainer.appendChild(sparkle);

  setTimeout(() => sparkle.remove(), 2500);
}
gift.addEventListener("click", () => {

  gift.style.display = "none";

  year.classList.remove("hidden");

  mascot.classList.remove("hidden");

  audio.play();

  // Burst sparkles

  for (let i = 0; i < 30; i++) {

    createSparkle(window.innerWidth / 2, window.innerHeight / 2);

  }

  // Continuous sparkles

  setInterval(() => {

    createSparkle(

      Math.random() * window.innerWidth,

      window.innerHeight

    );

  }, 450);

});
