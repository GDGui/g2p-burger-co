import { setupMotionControl } from "./motion-control.js";

export function initMotion(header) {
  const logo = header.querySelector(".header-logo");
  const flow = header.querySelector(".golden-flow");
  const animation = flow.querySelector("animateTransform");
  const toggle = header.querySelector(".motion-toggle");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  setupMotionControl(toggle);

  if (typeof animation.beginElement !== "function" ||
      typeof flow.pauseAnimations !== "function") {
    return;
  }

  let started = false;
  let paused = false;
  let artworkRequested = false;
  let artworkReady = false;

  function updateMotion() {
    const reduce = reducedMotion.matches;
    const active = !reduce && artworkReady;

    if (!reduce && !artworkRequested) {
      artworkRequested = true;
      const image = new Image(796, 300);
      image.className = "header-logo-motion";
      image.alt = logo.querySelector("img").alt;
      image.src = "assets/images/brand/logo-header-golden-flow.png";
      image.decode().then(() => {
        logo.insertBefore(image, flow);
        artworkReady = true;
        updateMotion();
      }, () => {
        // Keep the static PNG when the animated artwork is unavailable.
      });
    }

    if (!active && document.activeElement === toggle) {
      header.querySelector(".menu-toggle:not([hidden]), .header-navigation a").focus();
    }
    toggle.hidden = !active;
    toggle.setAttribute("aria-label", paused ? "Retomar animação do logotipo" : "Pausar animação do logotipo");
    header.toggleAttribute("data-flow", active);

    if (active && !started) {
      animation.beginElement();
      started = true;
    }

    if (!active || paused) {
      flow.pauseAnimations();
    } else {
      flow.unpauseAnimations();
    }
  }

  toggle.addEventListener("click", () => {
    paused = !paused;
    toggle.setAttribute("aria-pressed", String(paused));
    updateMotion();
  });

  reducedMotion.addEventListener("change", updateMotion);
  updateMotion();
}
