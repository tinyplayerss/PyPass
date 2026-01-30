// Navbar Scroll Effect
window.addEventListener("scroll", () => {
  const nav = document.getElementById("navbar");
  if (window.scrollY > 30) {
    nav.style.background = "rgba(10, 10, 10, 0.8)";
    nav.style.backdropFilter = "blur(15px)";
    nav.style.padding = "15px 10%";
    nav.style.boxShadow = "0 10px 30px rgba(0,0,0,0.5)";
  } else {
    nav.style.background = "transparent";
    nav.style.backdropFilter = "none";
    nav.style.padding = "25px 10%";
    nav.style.boxShadow = "none";
  }
});

// Simple Fade-in Observer for Cards
const observerOptions = { threshold: 0.1 };
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

document.querySelectorAll(".card").forEach((card) => {
  card.style.opacity = "0";
  card.style.transform = "translateY(30px)";
  card.style.transition = "all 0.6s ease-out";
  observer.observe(card);
});
