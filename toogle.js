const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".navbar-menu");
const closeMenu = document.querySelector(".close-menu img");
const navLinks = document.querySelectorAll(".nav-link");

// Klik hamburger → buka menu
hamburger.addEventListener("click", () => {
  navMenu.classList.add("show");
});

// Klik tombol X → tutup menu
closeMenu.addEventListener("click", () => {
  navMenu.classList.remove("show");
});

// Klik salah satu menu (Home, About Us, dll) → otomatis tutup juga
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("show");
  });
});

// (Opsional) Klik di luar menu juga bisa nutup
document.addEventListener("click", (e) => {
  if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
    navMenu.classList.remove("show");
  }
});
