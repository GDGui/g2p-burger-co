import { setupMotionControl } from "./motion-control.js";

export function initMotion(header) {
  const flow = header.querySelector(".golden-flow");
  const toggle = header.querySelector(".motion-toggle");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let paused = false;
  let maskReady = false;
  const maskSupported = CSS.supports("mask-image", "url('x')") || CSS.supports("-webkit-mask-image", "url('x')");
  setupMotionControl(toggle);

  function updateMotion() {
    const active = maskReady && !reducedMotion.matches;
    if (!active && document.activeElement === toggle) {
      header.querySelector(".menu-toggle:not([hidden]), .header-navigation a")?.focus();
    }
    toggle.hidden = !active;
    toggle.setAttribute("aria-pressed", String(paused));
    toggle.setAttribute("aria-label", paused ? "Retomar animação do logotipo" : "Pausar animação do logotipo");
    header.toggleAttribute("data-flow", active);
    flow.style.animationPlayState = paused ? "paused" : "running";
    flow.classList.toggle("is-paused", paused);
  }

  toggle.addEventListener("click", () => {
    paused = !paused;
    updateMotion();
  });
  reducedMotion.addEventListener("change", updateMotion);
  const mask = new Image();
  mask.onload = () => { maskReady = maskSupported; updateMotion(); };
  mask.onerror = () => { console.error("[G2P] motion: falha ao carregar máscara do Golden Flow"); };
  mask.src = "assets/images/brand/logo-header-circular-mask.png";
  updateMotion();
}
