import { categories, products } from "./catalog.js";
import { openPersonalize } from "./personalize-ui.js";

const navigation = document.querySelector("#category-navigation");
const container = document.querySelector("#catalog-sections");
const categoryMenu = document.querySelector(".menu-index");
const categoryToggle = categoryMenu.querySelector("[data-category-toggle]");
const editorial = { premium: "Ingredientes selecionados. Combinações extraordinárias.", classica: "Sabores que nunca saem de cena.", essencial: "A essência de um bom hambúrguer.", acompanhamentos: "Monte sua experiência. Escolha seu hambúrguer favorito e complete sua refeição do seu jeito. Sugestões do Chef. Combinações selecionadas para uma experiência completa.", sweet: "Um final à altura.", signature: "Uma experiência reservada aos melhores momentos." };
const money = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const groups = {
  acompanhamentos: [
    ["Acompanhamentos", ["batatas", "golden-fries", "onion-rings", "molho-g2p"], "menu-list"],
    ["Sugestões do Chef", ["combo-classique", "combo-double", "combo-essencial"], "combo-collection"],
  ],
  bebidas: [
    ["", ["golden-fresh"], "signature-group"],
    ["Sucos naturais", ["limonada", "suco-laranja", "suco-maracuja"], "menu-list"],
    ["Águas", ["agua-sem-gas", "agua-com-gas"], "menu-list"],
    ["Refrigerantes", ["coca-cola", "guarana", "sprite"], "menu-list"],
  ],
  "cervejas-shakes": [
    ["Milkshakes", ["golden-shake"], "signature-group"],
    ["", ["vanilla-shake", "chocolate-shake"], "menu-list"],
    ["Cervejas", ["heineken", "corona", "stella", "ipa"], "menu-list"],
  ],
  sweet: [
    ["", ["petit-gateau", "dulce-pancakes", "hazelnut"], "product-grid"],
    ["", ["berry", "cookie", "churros"], "menu-list"],
  ],
};

for (const category of categories) {
  const link = document.createElement("a");
  link.href = `#categoria-${category.id}`;
  link.textContent = category.name;
  navigation.append(link);
  const section = document.createElement("section");
  section.className = "menu-category";
  section.dataset.category = category.id;
  section.id = `categoria-${category.id}`;
  const heading = document.createElement("h2");
  heading.textContent = category.name;
  section.append(heading);
  if (editorial[category.id]) { const intro = document.createElement("p"); intro.textContent = editorial[category.id]; section.append(intro); }
  const categoryProducts = products.filter(item => item.category === category.id);
  const categoryGroups = groups[category.id] || [["", categoryProducts.map(item => item.id), category.id === "signature" ? "signature-group" : "product-grid"]];
  for (const [label, ids, pattern] of categoryGroups) {
    if (label) { const subheading = document.createElement("h3"); subheading.className = "menu-group-title"; subheading.textContent = label; section.append(subheading); }
    const list = document.createElement("ul"); list.className = `menu-products ${pattern}`;
    for (const product of ids.map(id => categoryProducts.find(item => item.id === id)).filter(Boolean)) {
    const item = document.createElement("li"); item.className = `menu-product ${product.image ? "has-photo" : "text-only"}`;
    item.dataset.product = product.id;
    if (product.id.startsWith("combo-")) item.classList.add("combo-card");
    if (["golden-fresh", "golden-shake", "golden-signature"].includes(product.id)) item.classList.add("signature-showcase");
    if (product.image) { const figure = document.createElement("figure"); const img = document.createElement("img"); img.src = product.image; img.alt = ""; img.loading = "lazy"; figure.append(img); item.append(figure); }
    const content = document.createElement("div"); content.className = "menu-product-content";
    if (["truffle", "golden-fresh", "golden-shake", "golden-signature"].includes(product.id)) {
      const badge = document.createElement("span");
      const circular = product.id === "golden-signature";
      badge.className = `signature-badge ${circular ? "signature-badge-circular" : "signature-badge-horizontal"}`;
      badge.setAttribute("aria-hidden", "true");
      for (const [state, file] of (circular
        ? [["base", "circular-default"], ["detail", "circular-shine"]]
        : [["base", "horizontal-uncropped"]])) {
        const image = document.createElement("img"); image.className = `signature-badge-${state}`;
        image.src = `assets/images/brand/signature-${file}.svg`; image.alt = ""; badge.append(image);
      }
      if (!circular) { const reflection = document.createElement("span"); reflection.className = "signature-reflection"; badge.append(reflection); }
      content.append(badge);
    }
    const title = document.createElement("h3"); title.textContent = product.name; content.append(title);
    if (product.measure) { const measure = document.createElement("p"); measure.textContent = product.measure; content.append(measure); }
    if (product.description) { const description = document.createElement("p"); description.textContent = product.description; content.append(description); }
    const price = document.createElement("strong"); price.textContent = money.format(product.priceCents / 100); content.append(price);
    const action = document.createElement("button"); action.type = "button"; action.className = "g2p-personalize-button"; action.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 17h16M8 4v6m8 4v6"/></svg><span>PERSONALIZAR PEDIDO</span>'; action.addEventListener("click", () => openPersonalize(product.id, action)); content.append(action); item.append(content); list.append(item);
    }
    section.append(list);
  }
  container.append(section);
}

navigation.addEventListener("click", (event) => {
  const link = event.target.closest("a[href^='#']");
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const target = document.getElementById(link.hash.slice(1));
  if (!target) return;
  categoryMenu.classList.remove("is-open");
  categoryToggle.setAttribute("aria-expanded", "false");
  event.preventDefault();
  event.stopPropagation();
  const start = window.scrollY;
  const destination = Math.max(0, target.getBoundingClientRect().top + start - document.querySelector(".site-header").getBoundingClientRect().height - document.querySelector(".menu-index").getBoundingClientRect().height);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { window.scrollTo(0, destination); return; }
  const duration = matchMedia("(min-width: 68em)").matches ? 750 : 600;
  const started = performance.now();
  const step = (now) => { const p = Math.min(1, (now - started) / duration); window.scrollTo(0, start + (destination - start) * (1 - (1 - p) ** 3)); if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
});

categoryToggle.addEventListener("click", () => {
  const open = categoryMenu.classList.toggle("is-open");
  categoryToggle.setAttribute("aria-expanded", String(open));
});
categoryMenu.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && categoryMenu.classList.contains("is-open")) {
    categoryMenu.classList.remove("is-open"); categoryToggle.setAttribute("aria-expanded", "false"); categoryToggle.focus();
  }
});
for (const [selector, step] of [["[data-category-previous]", -1], ["[data-category-next]", 1]]) {
  categoryMenu.querySelector(selector).addEventListener("click", () => {
    const links = [...navigation.querySelectorAll("a")];
    const current = links.findIndex(link => link.hasAttribute("aria-current"));
    links[(Math.max(0, current) + step + links.length) % links.length].click();
  });
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      navigation.querySelectorAll("a").forEach((link) => {
        if (link.hash === `#${entry.target.id}`) { link.setAttribute("aria-current", "location"); categoryToggle.textContent = link.textContent; }
        else link.removeAttribute("aria-current");
      });
    }
  }, { rootMargin: "-35% 0px -55% 0px" });
  container.querySelectorAll(".menu-category").forEach((section) => observer.observe(section));
}

if ("IntersectionObserver" in window) {
  const badgeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => entry.target.classList.toggle("is-in-view", entry.isIntersecting));
  }, { threshold: 0.01 });
  container.querySelectorAll(".signature-badge").forEach((badge) => badgeObserver.observe(badge));
}

const signature = document.querySelector(".editorial-signature");
if (signature && "IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  signature.classList.add("motion-ready");
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) { signature.classList.add("is-visible"); observer.disconnect(); }
  }, { threshold: 0.15 });
  observer.observe(signature);
  matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", (event) => {
    if (event.matches) { signature.classList.remove("motion-ready"); observer.disconnect(); }
  });
}
