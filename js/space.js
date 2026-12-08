import { setupMotionControl } from "./motion-control.js";

export function initSpace(section) {
  const gallery = section.querySelector(".space-gallery");
  const track = section.querySelector(".space-gallery-track");
  const previous = section.querySelector("[data-gallery-previous]");
  const next = section.querySelector("[data-gallery-next]");
  const toggle = section.querySelector("[data-gallery-toggle]");
  const pagination = section.querySelector(".space-gallery-pagination");
  const goldenLine = section.querySelector(".space-golden-line");
  const slides = [...track.children];
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const desktop = matchMedia("(min-width: 68em)");
  const revealItems = section.querySelectorAll("[data-editorial-reveal], [data-cinematic-reveal]");
  let activeIndex = 0;
  let autoplayId;
  let transition;
  let revealObserver;
  let visibilityObserver;
  let pointerStart;
  let manuallyPaused = false;
  let visible = false;
  setupMotionControl(toggle);

  gallery.setAttribute("data-enhanced", "");
  section.querySelector(".space-gallery-controls").hidden = false;
  goldenLine.addEventListener("animationend", () => {
    goldenLine.setAttribute("data-revealed", "");
  }, { once: true });

  const controls = slides.map((slide, index) => {
    const control = document.createElement("button");
    control.type = "button";
    control.setAttribute("aria-label", `Mostrar foto ${index + 1}`);
    control.addEventListener("click", () => showSlide(index));
    pagination.append(control);
    return control;
  });

  function setActive(index) {
    activeIndex = Math.max(0, Math.min(index, slides.length - 1));
    controls.forEach((control, controlIndex) => {
      control.setAttribute("aria-current", String(controlIndex === activeIndex));
    });
  }

  function stopAutoplay() {
    if (autoplayId) {
      clearTimeout(autoplayId);
      autoplayId = undefined;
    }
  }

  function startAutoplay() {
    stopAutoplay();
    if (reducedMotion.matches || manuallyPaused || !visible || transition || pointerStart) {
      return;
    }
    autoplayId = setTimeout(() => {
      showSlide(activeIndex + 1, 1);
    }, 4000);
  }

  function settle() {
    const animations = transition;
    transition = undefined;
    slides.forEach((slide, index) => {
      slide.hidden = index !== activeIndex;
      slide.removeAttribute("aria-hidden");
      slide.style.removeProperty("z-index");
    });
    animations?.forEach((animation) => animation.cancel());
  }

  function showSlide(index, direction = Math.sign(index - activeIndex)) {
    const targetIndex = (index + slides.length) % slides.length;
    if (transition || targetIndex === activeIndex) {
      startAutoplay();
      return;
    }

    stopAutoplay();
    const fromIndex = activeIndex;
    const outgoing = slides[fromIndex];
    const incoming = slides[targetIndex];
    setActive(targetIndex);
    if (reducedMotion.matches || !incoming.animate) {
      settle();
      startAutoplay();
      return;
    }

    outgoing.setAttribute("aria-hidden", "true");
    incoming.hidden = false;
    incoming.style.zIndex = "1";
    const duration = desktop.matches ? (fromIndex === 0 && targetIndex === 1 ? 3000 : 4000) : 600;
    const options = { duration, easing: "ease-in-out", fill: "both" };
    const animations = desktop.matches
      ? [
          outgoing.animate([{ transform: "translateX(0)" }, { transform: `translateX(${-direction * 100}%)` }], options),
          incoming.animate([{ transform: `translateX(${direction * 100}%)` }, { transform: "translateX(0)" }], options),
        ]
      : [incoming.animate([{ opacity: 0 }, { opacity: 1 }], options)];
    transition = animations;
    animations[animations.length - 1].onfinish = () => {
      if (transition === animations) {
        settle();
        startAutoplay();
      }
    };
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
      stopAutoplay();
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

  previous.addEventListener("click", () => showSlide(activeIndex - 1, -1));
  next.addEventListener("click", () => showSlide(activeIndex + 1, 1));
  toggle.addEventListener("click", () => {
    manuallyPaused = !manuallyPaused;
    toggle.setAttribute("aria-pressed", String(manuallyPaused));
    toggle.setAttribute("aria-label", manuallyPaused ? "Retomar galeria" : "Pausar galeria");
    startAutoplay();
  });

  track.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "touch" && event.isPrimary) {
      pointerStart = { x: event.clientX, y: event.clientY };
      stopAutoplay();
    }
  });
  track.addEventListener("pointerup", (event) => {
    if (!pointerStart || event.pointerType !== "touch") {
      return;
    }
    const deltaX = event.clientX - pointerStart.x;
    const deltaY = event.clientY - pointerStart.y;
    pointerStart = undefined;
    if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
      const direction = deltaX < 0 ? 1 : -1;
      showSlide(activeIndex + direction, direction);
    } else {
      startAutoplay();
    }
  });
  track.addEventListener("pointercancel", () => {
    pointerStart = undefined;
    startAutoplay();
  });
  track.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      showSlide(activeIndex + 1, 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      showSlide(activeIndex - 1, -1);
    } else if (event.key === "Home") {
      event.preventDefault();
      showSlide(0);
    } else if (event.key === "End") {
      event.preventDefault();
      showSlide(slides.length - 1);
    }
  });

  if ("IntersectionObserver" in window) {
    visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible && transition) {
        settle();
      }
      startAutoplay();
    }, { threshold: 0.15 });
    visibilityObserver.observe(gallery);
  } else {
    visible = true;
  }

  reducedMotion.addEventListener("change", () => {
    if (transition) {
      settle();
    }
    if (reducedMotion.matches && document.activeElement === toggle) {
      track.focus({ preventScroll: true });
    }
    toggle.hidden = reducedMotion.matches;
    updateMotion();
    startAutoplay();
  });
  desktop.addEventListener("change", updateMotion);
  setActive(0);
  settle();
  toggle.hidden = reducedMotion.matches;
  updateMotion();
  startAutoplay();
}
