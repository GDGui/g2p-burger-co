const sections = [
  ["order-bag", ".site-header", () => import("./order-bag-ui.js"), "initOrderBag"],
  ["navigation", ".site-header", () => import("./navigation.js"), "initNavigation"],
  ["motion", ".site-header", () => import("./motion.js"), "initMotion"],
  ["hero", ".hero", () => import("./hero.js"), "initHero"],
  ["inspiration", ".inspiration", () => import("./inspiration.js"), "initInspiration"],
  ["proposal", ".menu-proposal", () => import("./inspiration.js"), "initInspiration"],
  ["favorites", ".favorites", () => import("./favorites.js"), "initFavorites"],
  ["space", ".space", () => import("./space.js"), "initSpace"],
  ["footer", ".site-footer", () => import("./footer.js"), "initFooter"],
];

async function initialize() {
  for (const [name, selector, load, entry] of sections) {
    const element = document.querySelector(selector);
    if (!element) continue;
    let module;
    try {
      module = await load();
    } catch (error) {
      console.error(`[G2P] ${name}: falha na importação`, error);
      continue;
    }
    try {
      module[entry](element);
    } catch (error) {
      element.removeAttribute("data-motion");
      console.error(`[G2P] ${name}: falha na inicialização`, error);
    }
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initialize, { once: true });
} else {
  initialize();
}
