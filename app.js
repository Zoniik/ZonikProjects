// TOGGLE
const toggle = document.getElementById("toggle");
toggle.onclick = () => {
  document.body.classList.toggle("dark");
};

// NAVBAR SCROLL
window.addEventListener("scroll", () => {
  const nav = document.querySelector(".navbar");
  nav.classList.toggle("scrolled", window.scrollY > 20);
});

// SECCIONES DINÁMICAS
const sections = document.querySelectorAll(".section");

window.addEventListener("scroll", () => {
  sections.forEach(sec => {
    const top = sec.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      sec.classList.add("visible");
    }
  });
});

// PARALLAX
window.addEventListener("scroll", () => {
  const p = document.querySelector(".parallax");
  p.style.transform = "translateY(" + window.scrollY * 0.3 + "px)";
});

// CURSOR
const cursor = document.querySelector(".cursor");
document.addEventListener("mousemove", (e) => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});
