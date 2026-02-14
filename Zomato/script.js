document.querySelector(".scroll-down").addEventListener("click", function (e) {
  e.preventDefault();
  document.querySelector("#better-food").scrollIntoView({
    behavior: "smooth",
  });
});

const betterFoodSection = document.querySelector("#better-food");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      betterFoodSection.classList.add("section-visible");
    }
  });
}, { threshold: 0.3 });

observer.observe(betterFoodSection);

const goldSection = document.querySelector("#gold-section");

const observerGold = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      goldSection.classList.add("section-visible");
    }
  });
}, { threshold: 0.3 });

observerGold.observe(goldSection);
