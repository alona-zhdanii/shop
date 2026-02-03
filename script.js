// ===== Smooth scroll for SHOP NOW =====
const shopBtn = document.querySelector(".shop-btn");
const productsSection = document.querySelector("#shop");

shopBtn.addEventListener("click", () => {
  productsSection.scrollIntoView({ behavior: "smooth" });
});


// ===== Quick View Modal =====
const cards = document.querySelectorAll(".card");
const modal = document.querySelector(".modal");
const modalImg = document.querySelector(".modal-img");
const modalTitle = document.querySelector(".modal-title");
const modalPrice = document.querySelector(".modal-price");
const closeBtn = document.querySelector(".close");

cards.forEach(card => {
  card.addEventListener("click", () => {
    modalImg.src = card.querySelector("img").src;
    modalTitle.textContent = card.querySelector("h3").textContent;
    modalPrice.textContent = card.querySelector("span").textContent;

    modal.classList.remove("hidden");
  });
});

closeBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
});

// click outside modal-content -> close
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.add("hidden");
});


// ===== Scroll animation for cards =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.2 });

cards.forEach(card => observer.observe(card));

const heroImage = document.querySelector(".hero-image img");

document.addEventListener("mousemove", (e) => {
  const x = (window.innerWidth / 2 - e.clientX) / 40;
  const y = (window.innerHeight / 2 - e.clientY) / 40;

  heroImage.style.transform = `rotateY(${x}deg) rotateX(${y}deg) scale(1.03)`;
});
