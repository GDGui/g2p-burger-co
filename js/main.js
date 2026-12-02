import { initHero } from "./hero.js";
import { initInspiration } from "./inspiration.js";
import { initFavorites } from "./favorites.js";
import { initFooter } from "./footer.js";
import { initSpace } from "./space.js";
import { initMotion } from "./motion.js";
import { initNavigation } from "./navigation.js";

const header = document.querySelector(".site-header");

if (header) {
  initNavigation(header);
  initMotion(header);
}

const hero = document.querySelector(".hero");

if (hero) {
  initHero(hero);
}

const inspiration = document.querySelector(".inspiration");

if (inspiration) {
  initInspiration(inspiration);
}

const favorites = document.querySelector(".favorites");

if (favorites) {
  initFavorites(favorites);
}

const space = document.querySelector(".space");

if (space) {
  initSpace(space);
}

const footer = document.querySelector(".site-footer");

if (footer) {
  initFooter(footer);
}
