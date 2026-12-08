import { setupMotionControl } from "./motion-control.js";

export function initInspiration(section) {
  const video = section.querySelector("video");
  const frame = section.querySelector(".inspiration-video");
  const control = section.querySelector(".inspiration-playback");
  const mediaName = section.dataset.mediaName || "Nossa Inspiração";
  let manuallyPaused = false;
  let visible = false;
  setupMotionControl(control);

  function syncControl() {
    const playing = !video.paused && !video.error;
    control.setAttribute("aria-pressed", String(!playing));
    control.setAttribute("aria-label", `${playing ? "Pausar" : "Retomar"} vídeo de ${mediaName}`);
  }

  function play() {
    if (manuallyPaused || reducedMotion.matches || !visible) return;
    if (!video.hasAttribute("src")) video.src = video.dataset.src;
    if (video.error) video.load();
    video.play().catch(() => {
      frame.removeAttribute("data-playing-frame");
      syncControl();
    });
  }
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const desktop = matchMedia("(min-width: 68em)");
  const revealItems = section.querySelectorAll("[data-editorial-reveal], [data-cinematic-reveal]");
  let observer;
  let videoObserver;
  control.addEventListener("click", () => {
    manuallyPaused = !video.paused && !video.error;
    if (manuallyPaused) video.pause();
    else play();
  });
  video.addEventListener("playing", () => {
    if (reducedMotion.matches || !visible) { video.pause(); return; }
    frame.setAttribute("data-playing-frame", "");
    syncControl();
  });
  video.addEventListener("pause", syncControl);
  video.addEventListener("error", () => {
    frame.removeAttribute("data-playing-frame");
    syncControl();
  });

  function revealAll() {
    for (const item of revealItems) {
      item.classList.add("is-visible");
    }
  }

  function updateMotion() {
    control.hidden = reducedMotion.matches;
    if (observer) {
      observer.disconnect();
      observer = undefined;
    }
    if (videoObserver) {
      videoObserver.disconnect();
      videoObserver = undefined;
    }

    if (reducedMotion.matches) {
      section.removeAttribute("data-motion");
      video.pause();
      frame.removeAttribute("data-playing-frame");
      revealAll();
      return;
    }

    section.setAttribute("data-motion", "ready");

    if (!("IntersectionObserver" in window)) {
      visible = true;
      play();
      revealAll();
      return;
    }

    const revealOptions = desktop.matches
      ? { rootMargin: "0px 0px -15% 0px", threshold: 0.15 }
      : { threshold: 0.15 };

    observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    }, revealOptions);

    for (const item of revealItems) {
      observer.observe(item);
    }

    videoObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (entry.isIntersecting) {
        play();
      } else {
        video.pause();
      }
    }, { threshold: 0.15 });
    videoObserver.observe(frame);
  }

  reducedMotion.addEventListener("change", updateMotion);
  desktop.addEventListener("change", updateMotion);
  updateMotion();
}
