import { orderBag } from "./order-bag.js";
import { products, extras } from "./catalog.js";
import { personalization, originalConfiguration, normalizeConfiguration, calculateConfiguration, configurationKey } from "./personalization.js";

const money = n => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(n / 100);
const icon = name => ({ back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m7-7-7 7 7 7"/></svg>', close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>', lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/></svg>' })[name];
const el = (tag, text, className) => { const node = document.createElement(tag); if (text != null) node.textContent = text; if (className) node.className = className; return node; };
function trap(dialog) {
  dialog.addEventListener("keydown", event => {
    if (event.key !== "Tab") return;
    const nodes = [...dialog.querySelectorAll('button:not(:disabled), select:not(:disabled), textarea:not(:disabled), input:not(:disabled), a[href]')].filter(node => node.getClientRects().length);
    if (!nodes.length) { event.preventDefault(); return; }
    if (event.shiftKey && (document.activeElement === nodes[0] || !dialog.contains(document.activeElement))) { event.preventDefault(); nodes.at(-1).focus(); }
    else if (!event.shiftKey && document.activeElement === nodes.at(-1)) { event.preventDefault(); nodes[0].focus(); }
  });
}

// Reusable confirmation: resolves only after the modal has closed and focus has returned.
export function confirmG2P({ title, description, confirmLabel, source }) {
  return new Promise(resolve => {
    const dialog = el("dialog", null, "g2p-confirm");
    const heading = el("h2", title); heading.id = "g2p-confirm-title";
    const descriptionNode = el("p", description); descriptionNode.id = "g2p-confirm-description";
    dialog.setAttribute("aria-labelledby", heading.id); dialog.setAttribute("aria-describedby", descriptionNode.id);
    const actions = el("div", null, "g2p-confirm-actions");
    const cancel = el("button", "Cancelar"); cancel.type = "button";
    const confirm = el("button", confirmLabel, "g2p-confirm-primary"); confirm.type = "button";
    actions.append(cancel, confirm); dialog.append(heading, descriptionNode, actions);
    cancel.addEventListener("click", () => dialog.close("cancel")); confirm.addEventListener("click", () => dialog.close("confirm"));
    dialog.addEventListener("keydown", event => {
      if (event.key === "Escape") { event.preventDefault(); event.stopPropagation(); dialog.close("cancel"); }
    });
    dialog.addEventListener("close", () => { const accepted = dialog.returnValue === "confirm"; dialog.remove(); if (source?.isConnected) source.focus(); resolve(accepted); });
    trap(dialog); document.body.append(dialog); dialog.showModal(); cancel.focus();
  });
}

export function openPersonalize(id, source, existing, options = {}) {
  const product = products.find(p => p.id === id);
  if (!product) throw new Error("Produto inválido");
  const rule = personalization[id];
  let config = existing ? normalizeConfiguration(existing) : originalConfiguration(id);
  if (config.productId !== id) throw new Error("Configuração incompatível");
  const initial = originalConfiguration(id);
  const dialog = el("dialog", null, "personalize-dialog");
  dialog.setAttribute("aria-labelledby", "personalize-title");
  dialog.innerHTML = `<header><button type="button" data-close aria-label="Voltar">${icon("back")}</button><div><h2 id="personalize-title">G2P Personalize</h2><p>Cada detalhe, do seu jeito.</p></div><button type="button" data-close aria-label="Fechar">${icon("close")}</button></header><div class="personalize-content"></div><footer><div>Subtotal <strong aria-live="polite"></strong></div><button type="button" data-submit>${existing ? "SALVAR ALTERAÇÕES" : "ADICIONAR À SACOLA"}</button><small class="personalize-error" role="status"></small></footer>`;
  const content = dialog.querySelector(".personalize-content");
  const subtotal = dialog.querySelector("footer strong");
  let restore;
  function update() { subtotal.textContent = money(calculateConfiguration(config).subtotalCents); restore.disabled = configurationKey(config) === configurationKey(initial) && config.quantity === 1; }
  function section(title) { const s = el("section"); s.append(el("h3", title)); content.append(s); return s; }
  function counter(label, value, min, max, change) {
    const box = el("div", null, "personalize-counter");
    const minus = el("button", "−"); const number = el("output", String(value)); const plus = el("button", "+");
    minus.type = plus.type = "button"; minus.setAttribute("aria-label", `Diminuir ${label}`); plus.setAttribute("aria-label", `Aumentar ${label}`);
    number.setAttribute("aria-label", `Quantidade de ${label}`);
    function sync() { number.textContent = String(value); minus.disabled = value <= min; plus.disabled = value >= max; }
    function adjust(delta) { value += delta; change(value); sync(); update(); if (document.activeElement.disabled) (delta > 0 ? minus : plus).focus(); }
    minus.addEventListener("click", () => adjust(-1)); plus.addEventListener("click", () => adjust(1)); sync(); box.append(minus, number, plus); return box;
  }
  function render() {
    content.replaceChildren();
    const info = el("section", null, "personalize-product");
    if (product.image) { const img = el("img", null, "personalize-image"); img.src = product.image; img.alt = ""; info.append(img); }
    const details = el("div"); details.append(el("h3", product.name)); if (product.description) details.append(el("p", product.description)); if (product.measure) details.append(el("p", product.measure)); details.append(el("strong", money(product.priceCents))); info.append(details); content.append(info);
    if (rule.essential.length || rule.removable.length) {
      const s = section("Ingredientes originais");
      if (rule.essential.length) s.append(el("p", "Ingredientes essenciais não podem ser removidos.", "personalize-help"));
      rule.essential.forEach(name => { const row = el("div", null, "personalize-essential"); const mark = el("span"); mark.innerHTML = icon("lock"); row.append(mark, el("span", name), el("small", "Essencial")); s.append(row); });
      rule.removable.forEach(name => { const label = el("label", null, "personalize-choice"); const input = el("input"); input.type = "checkbox"; input.checked = !config.removed.includes(name); const mark = el("span", null, "personalize-check"); mark.setAttribute("aria-hidden", "true"); const text = el("span", name); const state = el("small", input.checked ? "Incluído" : "Retirado"); input.addEventListener("change", () => { config.removed = input.checked ? config.removed.filter(x => x !== name) : [...config.removed, name]; state.textContent = input.checked ? "Incluído" : "Retirado"; update(); }); label.append(input, mark, text, state); s.append(label); });
      s.append(el("p", "Remoções não geram desconto.", "personalize-help"));
    }
    if (rule.extras.length) { const s = section("Deixe ainda mais especial"); rule.extras.forEach(extraId => { const extra = extras.find(x => x.id === extraId); const row = el("div", null, "personalize-row"); const text = el("div", null, "personalize-row-label"); text.append(el("span", extra.name), el("small", `+ ${money(extra.priceCents)}`)); row.append(text, counter(extra.name, config.extras[extraId] || 0, 0, 4, count => { config.extras[extraId] = count; })); s.append(row); }); }
    if (rule.variants.length) { const s = section("Variante"); const select = el("select"); select.setAttribute("aria-label", "Variante"); rule.variants.forEach(v => { const opt = el("option", v); opt.value = v; opt.selected = v === config.variant; select.append(opt); }); select.addEventListener("change", () => { config.variant = select.value; update(); }); s.append(select); }
    if (rule.preferences.length) { const s = section("Preferências"); rule.preferences.forEach(p => { const label = el("label", null, "personalize-choice"); const input = el("input"); input.type = "checkbox"; input.checked = config.preferences.includes(p); const mark = el("span", null, "personalize-check"); mark.setAttribute("aria-hidden", "true"); input.addEventListener("change", () => { config.preferences = input.checked ? [...config.preferences, p] : config.preferences.filter(x => x !== p); update(); }); label.append(input, mark, el("span", p)); s.append(label); }); }
    const other = section("Observações e quantidade"); const notes = el("textarea"); notes.maxLength = 500; notes.value = config.notes; notes.placeholder = "Alguma observação?"; notes.setAttribute("aria-label", "Observações"); notes.addEventListener("input", () => { config.notes = notes.value; update(); }); other.append(notes);
    const row = el("div", null, "personalize-row"); row.append(el("span", "Quantidade", "personalize-row-label"), counter("produto", config.quantity, 1, Number.MAX_SAFE_INTEGER, count => { config.quantity = count; })); other.append(row);
    restore = el("button", "Restaurar configuração", "personalize-restore"); restore.type = "button"; restore.addEventListener("click", async () => { if (await confirmG2P({ title: "Restaurar configuração?", description: "Suas escolhas serão substituídas pela configuração original.", confirmLabel: "Restaurar", source: restore })) { config = originalConfiguration(id); render(); dialog.querySelector("[data-close]").focus(); } }); other.append(restore); update();
  }
  let saved = false;
  const previousOverflow = document.documentElement.style.overflow;
  dialog.addEventListener("close", () => { document.documentElement.style.overflow = previousOverflow; dialog.remove(); if (options.onClose) options.onClose(saved); else source?.focus(); });
  dialog.addEventListener("click", e => { if (e.target.closest("[data-close]") || (e.target === dialog && matchMedia("(min-width: 768px)").matches)) dialog.close(); });
  dialog.querySelector("[data-submit]").addEventListener("click", () => { try { const normalized = normalizeConfiguration(config); if (options.onSave) options.onSave(normalized); else orderBag.add(normalized); saved = true; dialog.close(); } catch (error) { dialog.querySelector(".personalize-error").textContent = `Não foi possível salvar: ${error.message}`; } });
  trap(dialog); document.body.append(dialog); render(); document.documentElement.style.overflow = "hidden"; dialog.showModal(); dialog.querySelector("[data-close]").focus();
}
