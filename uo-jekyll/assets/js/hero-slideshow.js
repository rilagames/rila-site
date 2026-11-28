(() => {
  "use strict";
  const root = document.querySelector("[data-hero-slideshow]");
  if (!root) return;
  const slides = [...root.querySelectorAll(".hero-slide")];
  const dots = [...root.querySelectorAll("[data-hero-dot]")];
  const controls = root.querySelector(".hero-controls");
  const pause = root.querySelector("[data-hero-pause]");
  const playLabel = pause?.dataset.playLabel || "Play slideshow";
  const pauseLabel = pause?.dataset.pauseLabel || "Pause slideshow";
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (slides.length < 2 || !controls || !pause) return;
  let index = 0, timer = null, paused = reduced.matches;
  const show = value => {
    index = (value + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle("is-active", i === index));
    dots.forEach((dot, i) => dot.setAttribute("aria-pressed", String(i === index)));
  };
  const schedule = () => {
    if (timer !== null) window.clearInterval(timer);
    timer = null;
    pause.textContent = paused ? playLabel : pauseLabel;
    pause.setAttribute("aria-pressed", String(paused));
    if (!paused && !document.hidden) timer = window.setInterval(() => show(index + 1), 6500);
  };
  const choose = value => { show(value); schedule(); };
  root.querySelector("[data-hero-prev]").addEventListener("click", () => choose(index - 1));
  root.querySelector("[data-hero-next]").addEventListener("click", () => choose(index + 1));
  dots.forEach((dot, i) => dot.addEventListener("click", () => choose(i)));
  pause.addEventListener("click", () => { paused = !paused; schedule(); });
  document.addEventListener("visibilitychange", schedule);
  reduced.addEventListener("change", event => { paused = event.matches; schedule(); });
  controls.hidden = false;
  show(0);
  schedule();
})();
