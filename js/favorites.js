import { setupMotionControl } from "./motion-control.js";
import { products } from "./catalog.js";
import { openPersonalize } from "./personalize-ui.js";

export function initFavorites(section) {
  const featured = products.filter((product) => product.category === "favoritos");
  section.querySelectorAll(".favorite-card").forEach((card, index) => {
    const product = featured[index];
    if (!product) return;
    card.querySelector("h3").textContent = product.name;
    card.querySelector(".favorite-description").textContent = product.description;
    card.querySelector(".favorite-price").textContent = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(product.priceCents / 100);
  });
  const track = section.querySelector(".favorites-track");
  const controls = section.querySelectorAll(".favorites-pagination button");
  const dialog = section.querySelector(".favorite-dialog");
  const closeDialog = section.querySelector("[data-favorites-close]");
  const addButtons = section.querySelectorAll("[data-favorite-add]");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const desktop = matchMedia("(min-width: 68em)");
  const revealItems = section.querySelectorAll("[data-editorial-reveal], [data-cinematic-reveal]");
  let activeIndex = 0;
  let animationFrame;
  let revealObserver;
  let dialogSource;
  let pointerStart;
  let slideFrame;
  let autoplayId;
  let visible = false;
  let manuallyPaused = false;
  let dragging = false;
  let sliding = false;
  const toggle = section.querySelector("[data-favorites-toggle]");
  setupMotionControl(toggle);
  toggle.hidden = reducedMotion.matches;

  function scheduleAutoplay() {
    clearTimeout(autoplayId);
    if (reducedMotion.matches || manuallyPaused || !visible || document.hidden || dragging || sliding || dialog.open || document.querySelector(".personalize-dialog[open]")) return;
    autoplayId = setTimeout(() => scrollToIndex((activeIndex + 1) % controls.length), 4000);
  }

  toggle.addEventListener("click", () => {
    manuallyPaused = !manuallyPaused;
    toggle.setAttribute("aria-pressed", String(manuallyPaused));
    toggle.setAttribute("aria-label", manuallyPaused ? "Retomar favoritos" : "Pausar favoritos");
    scheduleAutoplay();
  });

  function cancelSlide() {
    cancelAnimationFrame(slideFrame);
    sliding = false;
    track.style.removeProperty("scroll-snap-type");
  }

  section.setAttribute("data-enhanced", "");

  function setActive(index) {
    activeIndex = Math.max(0, Math.min(index, controls.length - 1));
    controls.forEach((control, controlIndex) => {
      control.setAttribute("aria-current", String(controlIndex === activeIndex));
    });
  }

  function scrollToIndex(index) {
    cancelSlide();
    clearTimeout(autoplayId);
    const destination = Math.max(0, Math.min(index, controls.length - 1)) * track.clientWidth;
    const start = track.scrollLeft;

    if (reducedMotion.matches) {
      track.scrollLeft = destination;
      setActive(index);
      scheduleAutoplay();
      return;
    }

    const startedAt = performance.now();
    const duration = desktop.matches ? 800 : 200;
    track.style.scrollSnapType = "none";
    sliding = true;

    function step(now) {
      const progress = Math.min((now - startedAt) / duration, 1);
      const eased = progress < 0.5
        ? 4 * progress * progress * progress
        : 1 - ((-2 * progress + 2) ** 3) / 2;
      track.scrollLeft = start + (destination - start) * eased;

      if (progress < 1) {
        slideFrame = requestAnimationFrame(step);
      } else {
        track.style.removeProperty("scroll-snap-type");
        setActive(index);
        sliding = false;
        scheduleAutoplay();
      }
    }

    slideFrame = requestAnimationFrame(step);
  }

  function updateFromScroll() {
    cancelAnimationFrame(animationFrame);
    animationFrame = requestAnimationFrame(() => {
      setActive(Math.round(track.scrollLeft / track.clientWidth));
    });
  }

  function revealAll() {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  function updateMotion() {
    if (revealObserver) {
      revealObserver.disconnect();
      revealObserver = undefined;
    }

    if (reducedMotion.matches) {
      section.removeAttribute("data-motion");
      revealAll();
      return;
    }

    section.setAttribute("data-motion", "ready");
    if (!("IntersectionObserver" in window)) {
      revealAll();
      return;
    }

    const options = desktop.matches
      ? { rootMargin: "0px 0px -15% 0px", threshold: 0.15 }
      : { threshold: 0.15 };
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, options);
    revealItems.forEach((item) => revealObserver.observe(item));
  }

  controls.forEach((control, index) => {
    control.addEventListener("click", () => scrollToIndex(index));
  });

  track.addEventListener("scroll", updateFromScroll, { passive: true });
  track.addEventListener("pointerdown", (event) => {
    dragging = true;
    clearTimeout(autoplayId);
    cancelSlide();
    if (event.pointerType === "touch" && event.isPrimary) {
      pointerStart = { x: event.clientX, y: event.clientY };
    }
  });
  track.addEventListener("pointerup", (event) => {
    dragging = false;
    if (!pointerStart || event.pointerType !== "touch") {
      scheduleAutoplay();
      return;
    }

    const deltaX = event.clientX - pointerStart.x;
    const deltaY = event.clientY - pointerStart.y;
    pointerStart = undefined;
    if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
      scrollToIndex(activeIndex + (deltaX < 0 ? 1 : -1));
    } else {
      scheduleAutoplay();
    }
  });
  track.addEventListener("pointercancel", () => {
    dragging = false;
    pointerStart = undefined;
    scheduleAutoplay();
  });
  track.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollToIndex(activeIndex + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollToIndex(activeIndex - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      scrollToIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      scrollToIndex(controls.length - 1);
    }
  });

  addButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
      openPersonalize(featured[index].id, button);
      scheduleAutoplay();
      document.querySelector(".personalize-dialog").addEventListener("close", scheduleAutoplay, { once: true });
    });
  });

  closeDialog.addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => { dialogSource?.focus(); scheduleAutoplay(); });
  reducedMotion.addEventListener("change", () => { toggle.hidden = reducedMotion.matches; updateMotion(); scheduleAutoplay(); });
  desktop.addEventListener("change", updateMotion);
  setActive(0);
  updateMotion();
  document.addEventListener("visibilitychange", scheduleAutoplay);
  if ("IntersectionObserver" in window) {
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      scheduleAutoplay();
    }, { threshold: 0.15 });
    visibilityObserver.observe(section);
  } else {
    visible = true;
    scheduleAutoplay();
  }
}
