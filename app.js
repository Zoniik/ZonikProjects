// ===== TOGGLE DARK/LIGHT =====
const toggle = document.getElementById("toggle");

toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  toggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

// ===== NAVBAR SCROLL =====
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 30);
});

// ===== SECCIONES ANIMADAS =====
const sections = document.querySelectorAll(".section");

function reveal() {
  sections.forEach(sec => {
    const top = sec.getBoundingClientRect().top;
    if (top < window.innerHeight - 120) {
      sec.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal);

// ===== PARALLAX =====
const parallax = document.querySelector(".parallax");

window.addEventListener("scroll", () => {
  parallax.style.transform = "translateY(" + window.scrollY * 0.25 + "px)";
});

// ===== CURSOR =====
const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", e => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});
