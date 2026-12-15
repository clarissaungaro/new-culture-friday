// =========================================================
// NEW CULTURE FRIDAY — carousel.js
// Self-rotating carousel with manual controls
// =========================================================

document.addEventListener("DOMContentLoaded", function () {

  const carousel = document.getElementById("weekly-carousel");

  if (!carousel) return;

  const viewport = carousel.querySelector(".carousel-viewport");
  const track = carousel.querySelector(".carousel-track");
  const cards = track.querySelectorAll("article");

  const prevButton = document.getElementById("carousel-prev");
  const nextButton = document.getElementById("carousel-next");
  const toggleButton = document.getElementById("carousel-toggle");
  const counter = document.getElementById("carousel-counter");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  let currentIndex = 0;
  let timer = null;
  let isPlaying = !reducedMotion.matches;

  // ---------- 1. RESPONSIVE LAYOUT ----------

  function visibleCards() {
    if (window.innerWidth <= 600) return 1;
    if (window.innerWidth <= 900) return 2;
    return 3;
  }

  function maxIndex() {
    return Math.max(0, cards.length - visibleCards());
  }

  // ---------- 2. UPDATE CAROUSEL POSITION ----------

  function updateCarousel() {

    const cardWidth = cards[0].getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;

    const distance = currentIndex * (cardWidth + gap);

    track.style.transform = `translateX(-${distance}px)`;

    const first = String(currentIndex + 1).padStart(2, "0");
    const last = String(
      Math.min(currentIndex + visibleCards(), cards.length)
    ).padStart(2, "0");

    const total = String(cards.length).padStart(2, "0");

    counter.textContent = first === last
      ? `${first} / ${total}`
      : `${first}–${last} / ${total}`;
  }

  // ---------- 3. NEXT AND PREVIOUS ----------

  function nextSlide() {

    currentIndex++;

    if (currentIndex > maxIndex()) {
      currentIndex = 0;
    }

    updateCarousel();
  }

  function previousSlide() {

    currentIndex--;

    if (currentIndex < 0) {
      currentIndex = maxIndex();
    }

    updateCarousel();
  }

  // ---------- 4. AUTOMATIC ROTATION ----------

  function stopRotation() {

    clearInterval(timer);
    timer = null;
  }

  function startRotation() {

    stopRotation();

    if (isPlaying && !document.hidden) {
      timer = setInterval(nextSlide, 5000);
    }
  }

  // ---------- 5. BILINGUAL PLAY / PAUSE ----------

  function updateToggleButton() {

    toggleButton.dataset.en = isPlaying ? "Pause" : "Play";
    toggleButton.dataset.it = isPlaying ? "Pausa" : "Avvia";

    const lang = document.documentElement.lang === "it"
      ? "it"
      : "en";

    toggleButton.textContent = toggleButton.dataset[lang];
  }

  function pauseCarousel() {

    isPlaying = false;
    stopRotation();
    updateToggleButton();
  }

  // ---------- 6. MANUAL CONTROLS ----------

  nextButton.addEventListener("click", function () {
    pauseCarousel();
    nextSlide();
  });

  prevButton.addEventListener("click", function () {
    pauseCarousel();
    previousSlide();
  });

  toggleButton.addEventListener("click", function () {

    isPlaying = !isPlaying;

    if (isPlaying) {
      startRotation();
    } else {
      stopRotation();
    }

    updateToggleButton();
  });

  // ---------- 7. USER COMFORT ----------

  viewport.addEventListener("mouseenter", function () {
    stopRotation();
  });

  viewport.addEventListener("mouseleave", function () {
    startRotation();
  });

  carousel.addEventListener("focusin", function () {
    pauseCarousel();
  });

  reducedMotion.addEventListener("change", function (event) {
    if (event.matches) {
      pauseCarousel();
    }
  });

  document.addEventListener("visibilitychange", function () {

    if (document.hidden) {
      stopRotation();
    } else {
      startRotation();
    }
  });

  // ---------- 8. RESPONSIVE RESIZE ----------

  window.addEventListener("resize", function () {

    currentIndex = Math.min(currentIndex, maxIndex());

    updateCarousel();
  });

  // ---------- 9. INITIALIZATION ----------

  updateCarousel();
  updateToggleButton();
  startRotation();

});
s