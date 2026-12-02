import { setupMotionControl } from "./motion-control.js";

export function initFooter(footer) {
  const signature = footer.querySelector("[data-signature-steam]");
  const video = signature.querySelector("video");
  const control = signature.querySelector(".footer-signature-toggle");
  const finale = footer.querySelector(".gran-finale");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const desktop = matchMedia("(min-width: 68em)");
  let isVisible = false;
  let manuallyPaused = false;
  let pulseTimeout;
  setupMotionControl(control);

  function setSignatureReady(ready) {
    signature.toggleAttribute("data-signature-ready", ready);
    control.hidden = !ready || reducedMotion.matches;
  }

  function updateControl() {
    const paused = video.paused || Boolean(video.error);
    control.setAttribute("aria-pressed", String(paused));
    control.setAttribute("aria-label", paused ? "Retomar animação da marca" : "Pausar animação da marca");
  }

  function play() {
    if (reducedMotion.matches || manuallyPaused || !isVisible) {
      return;
    }
    if (!video.hasAttribute("src")) {
      video.src = video.dataset.src;
    }
    video.play().catch(() => {
      control.hidden = reducedMotion.matches;
      updateControl();
    });
  }

  function applyMotionPreference() {
    if (reducedMotion.matches) {
      if (document.activeElement === control) {
        finale.focus();
      }
      video.pause();
      setSignatureReady(false);
    } else {
      if (manuallyPaused && video.readyState >= 2) {
        setSignatureReady(true);
      }
      play();
    }
  }

  control.addEventListener("click", () => {
    manuallyPaused = !video.paused && !video.error;
    if (manuallyPaused) {
      video.pause();
    } else {
      play();
    }
    updateControl();
  });

  video.addEventListener("playing", () => {
    if (reducedMotion.matches || !isVisible) {
      video.pause();
      return;
    }
    setSignatureReady(true);
    updateControl();
  });
  video.addEventListener("pause", updateControl);
  video.addEventListener("error", () => {
    setSignatureReady(false);
    updateControl();
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible) {
        play();
      } else {
        video.pause();
      }
    }, { threshold: 0.01 });
    observer.observe(signature);
  } else {
    isVisible = true;
    play();
  }

  function clearPulse() {
    window.clearTimeout(pulseTimeout);
    finale.classList.remove("is-pulsing");
  }

  finale.addEventListener("click", () => {
    if (desktop.matches || reducedMotion.matches) {
      return;
    }
    clearPulse();
    finale.classList.add("is-pulsing");
    pulseTimeout = window.setTimeout(clearPulse, 2300);
  });

  desktop.addEventListener("change", clearPulse);
  reducedMotion.addEventListener("change", () => {
    clearPulse();
    applyMotionPreference();
  });
  applyMotionPreference();
}
