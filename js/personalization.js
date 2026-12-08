import { products, extras } from "./catalog.js";

const definitions = {
  classique: { essential: ["blend"], removable: ["queijo", "alface", "molho"], extras: ["bacon", "cheddar", "blend", "molho"] },
  "double-smash": { essential: ["blend"], removable: ["queijo", "alface", "tomate", "cebola", "molho"], extras: ["bacon", "cheddar", "blend", "molho"] },
  "rustic-brie": { essential: ["blend"], removable: ["brie", "bacon", "presunto", "batata palha", "maionese"], extras: ["brie", "bacon", "blend"] },
  truffle: { essential: ["blend"], removable: ["cheddar", "bacon", "cebola crispy", "maionese trufada"], extras: ["blend", "cheddar", "bacon", "cebola"] },
  "golden-bacon": { essential: ["blend"], removable: ["cheddar", "bacon", "cebola crispy", "barbecue"], extras: ["blend", "cheddar", "bacon", "cebola"] },
  mushroom: { essential: ["blend"], removable: ["cogumelos", "cheddar", "molho"], extras: ["blend", "cheddar", "cogumelos"] },
  "classic-cheese": { essential: ["blend"], removable: ["cheddar", "alface", "tomate", "cebola", "molho"], extras: ["blend", "cheddar", "molho"] },
  "bacon-classic": { essential: ["blend"], removable: ["cheddar", "bacon", "alface", "tomate", "maionese"], extras: ["blend", "cheddar", "bacon"] },
  "smash-original": { essential: ["blend"], removable: ["cheddar", "bacon", "chips", "molho"], extras: ["blend", "cheddar", "bacon", "molho"] },
  "cheese-salad": { essential: ["blend"], removable: ["cheddar", "alface", "tomate", "cebola", "molho"], extras: ["blend", "cheddar", "molho"] },
  batatas: {}, "golden-fries": { removable: ["cheddar", "bacon"], extras: ["cheddar", "bacon"] }, "onion-rings": {}, "molho-g2p": {},
  "combo-classique": { essential: ["classique", "batatas", "refrigerante"], burger: "classique", variants: ["Coca-Cola", "Zero", "Guaraná Antarctica", "Sprite"] },
  "combo-double": { essential: ["double-smash", "batatas", "refrigerante"], burger: "double-smash", variants: ["Coca-Cola", "Zero", "Guaraná Antarctica", "Sprite"] },
  "combo-essencial": { essential: ["smash-original", "batatas", "refrigerante"], burger: "smash-original", variants: ["Coca-Cola", "Zero", "Guaraná Antarctica", "Sprite"] },
  "golden-fresh": { essential: ["maracujá", "laranja"], removable: ["hortelã"], preferences: ["sem gelo"] },
  limonada: { preferences: ["sem gelo"] }, "suco-laranja": { preferences: ["sem gelo"] }, "suco-maracuja": { preferences: ["sem gelo"] }, "agua-sem-gas": {}, "agua-com-gas": {},
  "coca-cola": { variants: ["Coca-Cola", "Zero"] }, guarana: {}, sprite: {},
  "golden-shake": { essential: ["baunilha"], removable: ["caramelo", "crocante caramelizado"] },
  "vanilla-shake": {}, "chocolate-shake": {}, heineken: {}, corona: {}, stella: {}, ipa: {},
  "petit-gateau": { essential: ["petit gâteau"], removable: ["sorvete", "framboesas", "açúcar"], extras: ["sorvete", "frutas"] },
  "dulce-pancakes": { essential: ["panquecas"], removable: ["morangos", "mirtilos", "calda"], extras: ["calda", "frutas"] },
  hazelnut: { essential: ["brownie"], removable: ["sorvete", "calda", "morangos", "decoração de chocolate"], extras: ["sorvete", "calda", "frutas"] },
  berry: { essential: ["cheesecake"], removable: ["calda de frutas vermelhas"], extras: ["frutas"] },
  cookie: { essential: ["cookie"], removable: ["sorvete"], extras: ["sorvete"] },
  churros: { essential: ["churros"], removable: ["açúcar", "canela", "doce de leite"] },
  "golden-signature": { essential: ["brownie"], removable: ["picolé", "creme", "calda"], extras: ["calda"] },
};

export const personalization = Object.fromEntries(Object.entries(definitions).map(([id, value]) => [id, {
  essential: value.essential || [], removable: value.burger ? definitions[value.burger].removable : value.removable || [], extras: value.burger ? definitions[value.burger].extras : value.extras || [],
  variants: value.variants || [], substitutions: value.substitutions || {}, preferences: value.preferences || [], burger: value.burger || null,
}]));

export function originalConfiguration(productId) {
  const rule = personalization[productId];
  if (!Object.hasOwn(personalization, productId) || !rule) throw new Error("Produto inválido");
  return { productId, quantity: 1, removed: [], extras: {}, variant: rule.variants[0] || null, substitutions: {}, preferences: [], notes: "" };
}

export function normalizeConfiguration(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) throw new Error("Configuração inválida");
  const base = originalConfiguration(input.productId);
  const rule = personalization[base.productId];
  const quantity = input.quantity ?? 1;
  if (!Number.isSafeInteger(quantity) || quantity < 1) throw new Error("Quantidade inválida");
  const removed = input.removed ?? [];
  if (!Array.isArray(removed) || removed.some(item => !rule.removable.includes(item)) || new Set(removed).size !== removed.length) throw new Error("Remoção inválida");
  const selected = input.extras ?? {};
  if (!selected || typeof selected !== "object" || Array.isArray(selected)) throw new Error("Adicionais inválidos");
  const normalizedExtras = {};
  for (const [id, count] of Object.entries(selected).sort(([a], [b]) => a.localeCompare(b))) {
    if (!rule.extras.includes(id) || !extras.some(extra => extra.id === id) || !Number.isInteger(count) || count < 0 || count > 4) throw new Error("Adicional inválido");
    if (count) normalizedExtras[id] = count;
  }
  const variant = input.variant === undefined ? base.variant : input.variant;
  if (rule.variants.length ? !rule.variants.includes(variant) : variant !== null) throw new Error("Variante inválida");
  const substitutions = input.substitutions ?? {};
  if (!substitutions || typeof substitutions !== "object" || Array.isArray(substitutions)) throw new Error("Substituição inválida");
  const normalizedSubstitutions = {};
  for (const [ingredient, replacement] of Object.entries(substitutions).sort(([a], [b]) => a.localeCompare(b))) {
    if (!Object.hasOwn(rule.substitutions, ingredient) || !rule.substitutions[ingredient].includes(replacement)) throw new Error("Substituição inválida");
    normalizedSubstitutions[ingredient] = replacement;
  }
  const preferences = input.preferences ?? [];
  if (!Array.isArray(preferences) || preferences.some(option => !rule.preferences.includes(option)) || new Set(preferences).size !== preferences.length) throw new Error("Preferência inválida");
  const notes = input.notes ?? "";
  if (typeof notes !== "string" || notes.length > 500) throw new Error("Observação inválida");
  return { ...base, quantity, removed: [...removed].sort(), extras: normalizedExtras, variant, substitutions: normalizedSubstitutions, preferences: [...preferences].sort(), notes: notes.trim() };
}

export function calculateConfiguration(input) {
  const config = normalizeConfiguration(input);
  const product = products.find(item => item.id === config.productId);
  const unitCents = product.priceCents + Object.entries(config.extras).reduce((sum, [id, count]) => sum + extras.find(extra => extra.id === id).priceCents * count, 0);
  if (!Number.isSafeInteger(unitCents * config.quantity)) throw new Error("Subtotal fora do limite seguro");
  return { unitCents, subtotalCents: unitCents * config.quantity };
}

export function configurationKey(input) {
  const { quantity, ...configuration } = normalizeConfiguration(input);
  return JSON.stringify(configuration);
}
