import { setupMotionControl } from "./motion-control.js";

export function initHero(hero) {
  const video = hero.querySelector("video");
  const control = hero.querySelector(".hero-playback");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let manuallyPaused = false;
  setupMotionControl(control);

  function updateControl() {
    const playing = !video.paused && !video.error;
    hero.toggleAttribute("data-playing", playing);
    control.setAttribute("aria-pressed", String(!playing));
    control.setAttribute("aria-label", playing
      ? "Pausar vídeo da apresentação"
      : "Reproduzir vídeo da apresentação");
  }

  function play() {
    if (!video.hasAttribute("src")) {
      video.src = video.dataset.src;
    } else if (video.error) {
      video.load();
    }
    video.play().catch(updateControl);
  }

  function applyPreference() {
    const reduce = reducedMotion.matches;
    if (reduce && document.activeElement === control) {
      hero.querySelector("h1").focus();
    }
    control.hidden = reduce;
    video.autoplay = !reduce && !manuallyPaused;

    if (reduce) {
      hero.removeAttribute("data-video-frame");
      video.pause();
      if (video.hasAttribute("src")) {
        video.removeAttribute("src");
        video.load();
      }
      updateControl();
    } else if (!manuallyPaused) {
      play();
    }
  }

  control.addEventListener("click", () => {
    manuallyPaused = !video.paused && !video.error;
    video.autoplay = false;
    if (manuallyPaused) {
      video.pause();
    } else {
      play();
    }
  });

  video.addEventListener("playing", () => {
    if (!reducedMotion.matches) {
      hero.setAttribute("data-video-frame", "");
    }
    updateControl();
  });

  for (const event of ["error", "emptied"]) {
    video.addEventListener(event, () => {
      hero.removeAttribute("data-video-frame");
      updateControl();
    });
  }
  for (const event of ["pause", "ended"]) {
    video.addEventListener(event, updateControl);
  }
  reducedMotion.addEventListener("change", applyPreference);
  applyPreference();
}
