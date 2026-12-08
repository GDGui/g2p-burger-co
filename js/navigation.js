export function initNavigation(header) {
  const toggle = header.querySelector(".menu-toggle");
  const navigation = header.querySelector(".header-navigation");
  const menuLinks = navigation.querySelectorAll("a");
  const desktop = matchMedia("(min-width: 68em)");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

  function scrollToTarget(target, link) {
    const destination = Math.max(0, target.getBoundingClientRect().top + window.scrollY - header.getBoundingClientRect().height);

    if (reducedMotion.matches) {
      window.scrollTo(0, destination);
      return;
    }

    const start = window.scrollY;
    const distance = destination - start;
    const desktopDuration = Number(link?.dataset.scrollDuration) || 1800;
    const mobileDuration = Number(link?.dataset.scrollMobileDuration) || desktopDuration;
    const duration = desktop.matches ? desktopDuration : mobileDuration;
    const startedAt = performance.now();
    let cancelled = false;
    const cancel = () => {
      cancelled = true;
    };

    window.addEventListener("wheel", cancel, { once: true, passive: true });
    window.addEventListener("touchstart", cancel, { once: true, passive: true });
    window.addEventListener("keydown", cancel, { once: true });

    function step(now) {
      if (cancelled) {
        return;
      }

      const progress = Math.min((now - startedAt) / duration, 1);
      const eased = progress < 0.5
        ? 4 * progress * progress * progress
        : 1 - ((-2 * progress + 2) ** 3) / 2;
      window.scrollTo(0, start + distance * eased);

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  }

  function setOpen(open) {
    header.dataset.menu = open ? "open" : "closed";
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    navigation.inert = !desktop.matches && !open;
  }

  function resetMenu() {
    const focused = document.activeElement;
    toggle.hidden = desktop.matches;

    if (desktop.matches && focused === toggle) {
      navigation.inert = false;
      menuLinks[0].focus();
    } else if (!desktop.matches && navigation.contains(focused)) {
      toggle.focus();
    }

    setOpen(false);
  }

  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  header.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && header.dataset.menu === "open") {
      event.preventDefault();
      toggle.focus();
      setOpen(false);
    }
  });

  for (const link of menuLinks) {
    link.addEventListener("click", (event) => {
      if (!desktop.matches) {
        toggle.focus();
        setOpen(false);
      }

      if (link.hash && link.origin === location.origin && link.pathname === location.pathname && !event.metaKey && !event.ctrlKey && !event.shiftKey) {
        const target = document.querySelector(link.hash);
        if (target) {
          event.preventDefault();
          scrollToTarget(target, link);
        }
      }
    });
  }

  for (const link of document.querySelectorAll('a[href^="#"]')) {
    if (navigation.contains(link) || link.closest("#category-navigation") || link.classList.contains("header-order")) {
      continue;
    }

    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey) {
        return;
      }

      const target = document.querySelector(link.hash);
      if (target) {
        event.preventDefault();
        scrollToTarget(target, link);
      }
    });
  }

  desktop.addEventListener("change", resetMenu);
  resetMenu();
}
