// Typing animation
const text = "Hi, I’m Shohely Muntaha Drishty 👋";
let index = 0;

function typeEffect() {
  if (index < text.length) {
    document.getElementById("typing-text").innerHTML += text.charAt(index);
    index++;
    setTimeout(typeEffect, 60);
  }
}
typeEffect();

// Scroll button
function scrollToSection() {
  document.getElementById("about").scrollIntoView({ behavior: "smooth" });
}

// Dark mode toggle
const darkBtn = document.getElementById("darkModeBtn");
darkBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});
