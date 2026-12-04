(() => {
  "use strict";
  const root = document.querySelector("[data-hero-slideshow]");
  if (!root) return;
  const slides = [...root.querySelectorAll(".hero-slide")];
  const dots = [...root.querySelectorAll("[data-hero-dot]")];
  const controls = root.querySelector(".hero-controls");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (slides.length < 2 || !controls) return;
  let index = 0, timer = null;
  const show = value => {
    index = (value + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle("is-active", i === index));
    dots.forEach((dot, i) => dot.setAttribute("aria-pressed", String(i === index)));
  };
  const schedule = () => {
    if (timer !== null) window.clearInterval(timer);
    timer = null;
    if (!reduced.matches && !document.hidden) timer = window.setInterval(() => show(index + 1), 6500);
  };
  const choose = value => { show(value); schedule(); };
  dots.forEach((dot, i) => dot.addEventListener("click", () => choose(i)));
  document.addEventListener("visibilitychange", schedule);
  reduced.addEventListener("change", schedule);
  controls.hidden = false;
  show(0);
  schedule();
})();
