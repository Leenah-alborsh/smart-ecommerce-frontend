// ===== HEADER SCROLL EFFECT =====
const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 40) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

window.addEventListener("load", () => {
  document.querySelector(".hero").classList.add("show");
});

// ===== MOBILE MENU =====
const menuBtn = document.querySelector(".menu-btn");
const mobileMenu = document.querySelector(".mobile-menu");
const closeMenu = document.querySelector(".close-menu");

menuBtn.addEventListener("click", () => {
  mobileMenu.classList.add("active");
});

closeMenu.addEventListener("click", () => {
  mobileMenu.classList.remove("active");
});

const mobileLinks = document.querySelectorAll(".mobile-nav a");

mobileLinks.forEach(link => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
  });
});

// ===== SEARCH OVERLAY =====
const searchBtn = document.querySelector(".search-btn");
const searchOverlay = document.querySelector(".search-overlay");
const closeSearch = document.querySelector(".close-search");

searchBtn.addEventListener("click", () => {
  searchOverlay.classList.add("active");
});

closeSearch.addEventListener("click", () => {
  searchOverlay.classList.remove("active");
});

// ===== HERO IMAGE SLIDER =====
const images = document.querySelectorAll(".hero-img");
let current = 0;

setInterval(() => {
  const currentImg = images[current];
  const nextIndex = (current + 1) % images.length;
  const nextImg = images[nextIndex];

  // رجّع الحالية للخلف
  currentImg.classList.remove("active");
  currentImg.classList.add("prev");

  // فعّل الجديدة
  nextImg.classList.add("active");

  // تنظيف
  setTimeout(() => {
    currentImg.classList.remove("prev");
  }, 1200);

  current = nextIndex;
}, 5000);

// ===== Recommended Horizontal Scroll =====
const productsGrid = document.querySelector(".products-grid");
const scrollLeftBtn = document.querySelector(".scroll-btn.left");
const scrollRightBtn = document.querySelector(".scroll-btn.right");

const scrollAmount2 = 300; // مقدار التحريك

scrollRightBtn.addEventListener("click", () => {
  productsGrid.scrollBy({
    left: scrollAmount2,
    behavior: "smooth",
  });
});

scrollLeftBtn.addEventListener("click", () => {
  productsGrid.scrollBy({
    left: -scrollAmount2,
    behavior: "smooth",
  });
});

// horizontal scroll buttons for best sellers section
// ===== BEST SELLERS SCROLL =====
const bestSection = document.querySelector(".best-sellers");
const bestGrid = bestSection.querySelector(".best-grid");
const bestLeftBtn = bestSection.querySelector(".scroll-btn.left");
const bestRightBtn = bestSection.querySelector(".scroll-btn.right");

const bestScrollAmount = 360;

bestRightBtn.addEventListener("click", () => {
  bestGrid.scrollBy({ left: bestScrollAmount, behavior: "smooth" });
});

bestLeftBtn.addEventListener("click", () => {
  bestGrid.scrollBy({ left: -bestScrollAmount, behavior: "smooth" });
});

