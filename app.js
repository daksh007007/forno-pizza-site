const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  nav.classList.toggle("is-open", !isOpen);
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

const filterButtons = document.querySelectorAll(".filter-button");
const pizzaCards = document.querySelectorAll(".pizza-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });
    pizzaCards.forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.region !== filter;
    });
  });
});

let cartCount = 0;
let toastTimeout;
const toast = document.querySelector("#toast");
const cartCountElement = document.querySelector("#cart-count");
const cartButton = document.querySelector(".cart-button");

document.querySelectorAll(".add-button").forEach((button) => {
  button.addEventListener("click", () => {
    cartCount += 1;
    cartCountElement.textContent = String(cartCount);
    cartButton.setAttribute("aria-label", `Your order: ${cartCount} ${cartCount === 1 ? "item" : "items"}`);
    toast.textContent = `${button.dataset.name} added to your table.`;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
  });
});

if (window.gsap) {
  if (window.ScrollTrigger) window.gsap.registerPlugin(window.ScrollTrigger);
  window.gsap.from(".hero-copy > *", {
    opacity: 0,
    y: 18,
    duration: 0.75,
    stagger: 0.09,
    ease: "power2.out",
    delay: 0.1
  });
  window.gsap.from(".hero-art", {
    opacity: 0,
    scale: 0.93,
    duration: 1,
    ease: "power2.out",
    delay: 0.2
  });
  if (window.ScrollTrigger) {
    window.gsap.utils.toArray(".pizza-card, .story-copy, .spice-copy, .spice-board").forEach((element) => {
      window.gsap.from(element, {
        opacity: 0,
        y: 24,
        duration: 0.65,
        ease: "power2.out",
        scrollTrigger: { trigger: element, start: "top 88%", once: true }
      });
    });
  }
}
