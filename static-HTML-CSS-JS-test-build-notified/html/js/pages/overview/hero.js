
export function initHero() {
  const hero = document.querySelector(".hero");
  if (!hero) return;

  const slides = [...hero.querySelectorAll("[data-slide]")];
  if (slides.length === 0) return;

  const dots = [...hero.querySelectorAll(".slide-dot")];
  const playToggle = hero.querySelector(".play-toggle");
  const playIcon = hero.querySelector(".play-icon");
  const pauseIcon = hero.querySelector(".pause-icon");

  let currentSlide = 0;
  let isPlaying = true;
  let slideTimer = null;

  function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;

    slides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === currentSlide;

      slide.classList.toggle("is-active", isActive);
      slide.setAttribute("aria-hidden", String(!isActive));

      dots[slideIndex]?.classList.toggle("is-active", isActive);
      dots[slideIndex]?.setAttribute("aria-current", String(isActive));
    });
  }


  function updatePlaybackIcon() {
    if (!playToggle) return;

    playToggle.setAttribute(
      "aria-label",
      isPlaying ? "Pause slideshow" : "Play slideshow"
    );

    playToggle.setAttribute("aria-pressed", String(!isPlaying));

    if (playIcon) {
      playIcon.style.display = isPlaying ? "block" : "none";
    }

    if (pauseIcon) {
      pauseIcon.style.display = isPlaying ? "none" : "block";
    }
  }


  function startAutoplay() {
    // Prevent multiple autoplay timers.
    if (slideTimer !== null) {
      clearInterval(slideTimer);
      slideTimer = null;
    }

    isPlaying = true;

    slideTimer = setInterval(() => {
      showSlide(currentSlide + 1);
    }, 10000);

    updatePlaybackIcon();
  }

  function pauseAutoplay() {
    if (slideTimer !== null) {
      clearInterval(slideTimer);
      slideTimer = null;
    }

    isPlaying = false;
    updatePlaybackIcon();
  }

  // Navigation dots.
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      showSlide(index);
    });
  });

  // Play / Pause button.
  if (playToggle) {
    playToggle.addEventListener("click", () => {
      if (isPlaying) {
        pauseAutoplay();
      } else {
        startAutoplay();
      }
    });
  }

  // Initialize slideshow and start autoplay.
  showSlide(0);
  startAutoplay();

}
