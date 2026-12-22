import { products, extras } from "./catalog.js";
import { calculateConfiguration, configurationKey } from "./personalization.js";
import { orderBag } from "./order-bag.js";
import { openPersonalize, confirmG2P } from "./personalize-ui.js";

const money = value => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value / 100);
const node = (tag, text, cls) => { const element = document.createElement(tag); if (text != null) element.textContent = text; if (cls) element.className = cls; return element; };
const button = (text, action, label) => { const b = node("button", text); b.type = "button"; if (label) b.setAttribute("aria-label", label); b.addEventListener("click", action); return b; };
function summary(item) {
  const parts = [];
  if (item.removed.length) parts.push(`Sem ${item.removed.join(", ")}`);
  for (const [id, count] of Object.entries(item.extras)) parts.push(`${count}× ${extras.find(extra => extra.id === id).name}`);
  if (item.variant) parts.push(item.variant);
  if (item.preferences.length) parts.push(item.preferences.join(", "));
  for (const [ingredient, replacement] of Object.entries(item.substitutions)) parts.push(`${ingredient}: ${replacement}`);
  if (item.notes) parts.push(`Observações: ${item.notes}`);
  return parts.length ? parts.join(" · ") : "Original";
}
function focusTrap(dialog) {
  dialog.addEventListener("keydown", event => {
    if (event.key !== "Tab") return;
    const elements = [...dialog.querySelectorAll('button:not(:disabled),a[href]')].filter(item => item.getClientRects().length);
    if (!elements.length) { event.preventDefault(); return; }
    if (event.shiftKey && document.activeElement === elements[0]) { event.preventDefault(); elements.at(-1).focus(); }
    else if (!event.shiftKey && document.activeElement === elements.at(-1)) { event.preventDefault(); elements[0].focus(); }
  });
}
export function openOrderBag(source, options = {}) {
  if (document.querySelector('.order-bag[open]')) return;
  const dialog = node('dialog', null, 'order-bag');
  dialog.setAttribute('aria-labelledby', 'order-bag-title');
  dialog.innerHTML = '<header><div class="order-bag-header-actions"><button type="button" data-close aria-label="Voltar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m7-7-7 7 7 7"/></svg></button><button type="button" data-close aria-label="Fechar sacola"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><div class="order-bag-heading"><h2 id="order-bag-title">G2P Order Bag</h2><p>Sua experiência, suas escolhas.</p></div></header><div class="order-bag-content"></div><footer><div><span>Total do pedido</span><strong></strong></div><button type="button" data-finish>FINALIZAR PEDIDO</button><p class="order-bag-status" role="status" aria-live="polite"></p></footer>';
  const content = dialog.querySelector('.order-bag-content');
  const status = dialog.querySelector('.order-bag-status');
  const finish = dialog.querySelector('[data-finish]');
  let unsubscribe;
  let nextStep = null;
  const oldOverflow = document.documentElement.style.overflow;
  function report(message) { status.textContent = message; }
  function chooseMore() { nextStep = () => openQuickOrder(source, options); dialog.close(); }
  function render() {
    const state = orderBag.snapshot();
    content.replaceChildren();
    dialog.querySelector('footer strong').textContent = money(state.totalCents);
    finish.disabled = !state.items.length;
    if (!state.items.length) {
      const empty = node('div', null, 'order-bag-empty'); empty.append(node('h3', 'Sua sacola está vazia'), node('p', 'Explore o cardápio e escolha seus favoritos.'));
      const link = node('a', 'EXPLORAR CARDÁPIO'); link.href = 'cardapio.html'; empty.append(link, button('Escolha rápida', chooseMore)); content.append(empty); return;
    }
    state.items.forEach(item => {
      const product = products.find(p => p.id === item.productId); const key = configurationKey(item);
      const card = node('article', null, 'order-bag-item'); const row = node('div', null, 'order-bag-item-info');
      if (product.image) { const img = node('img'); img.src = product.image; img.alt = ''; row.append(img); }
      const info = node('div'); info.append(node('h3', product.name), node('p', `${item.quantity} un. · ${summary(item)}`), node('strong', money(calculateConfiguration(item).subtotalCents))); row.append(info); card.append(row);
      const actions = node('div', null, 'order-bag-actions');
      const edit = button('Editar', () => {
        nextStep = () => openPersonalize(item.productId, source, item, {
          onSave(config) {
            const current = orderBag.snapshot().items.find(entry => configurationKey(entry) === key);
            if (!current || JSON.stringify(current) !== JSON.stringify(item)) throw new Error('Este item mudou em outra aba. Volte à sacola e tente novamente.');
            orderBag.edit(key, config);
          },
          onClose() { openOrderBag(source, options); },
        });
        dialog.close();
      }, `Editar ${product.name}`);
      const remove = button('Remover', async () => {
        if (await confirmG2P({ title: 'Remover produto?', description: `Remover ${product.name} da sacola?`, confirmLabel: 'Remover', source: remove })) {
          try { if (!matchMedia('(prefers-reduced-motion: reduce)').matches) { card.classList.add('is-removing'); await new Promise(resolve => setTimeout(resolve, 250)); } const current = orderBag.snapshot().items.find(entry => configurationKey(entry) === key); if (!current || JSON.stringify(current) !== JSON.stringify(item)) throw new Error('Item alterado'); orderBag.remove(key); dialog.querySelector('[data-close]').focus(); report('Produto removido da sacola.'); } catch { card.classList.remove('is-removing'); report('Este item já foi alterado.'); }
        }
      }, `Remover ${product.name}`);
      actions.append(edit, remove); card.append(actions); content.append(card);
    });
    const clear = button('Esvaziar sacola', async () => {
      const before = JSON.stringify(orderBag.snapshot().items); if (await confirmG2P({ title: 'Esvaziar sacola?', description: 'Todos os produtos serão removidos.', confirmLabel: 'Esvaziar', source: clear })) { if (before !== JSON.stringify(orderBag.snapshot().items)) { report('A sacola mudou. Revise os itens antes de esvaziar.'); return; } orderBag.clear(); dialog.querySelector('[data-close]').focus(); report('Sacola esvaziada.'); }
    }); clear.className = 'order-bag-clear'; content.append(button('Continuar escolhendo', chooseMore), clear);
  }
  finish.addEventListener('click', async () => {
    const state = orderBag.snapshot(); if (!state.items.length) return;
    const lines = state.items.map(item => `${item.quantity}× ${products.find(p => p.id === item.productId).name} — ${money(calculateConfiguration(item).subtotalCents)}`);
    const accepted = await confirmG2P({ title: 'Confirmar simulação?', description: `${lines.join('\n')}\nTotal: ${money(state.totalCents)}\n\nEsta é uma demonstração acadêmica. Não haverá cobrança, envio ou processamento comercial real.`, confirmLabel: 'Confirmar simulação', source: finish });
    if (!accepted) return;
    if (JSON.stringify(orderBag.snapshot().items) !== JSON.stringify(state.items)) { report('A sacola mudou. Revise os itens antes de confirmar.'); return; }
    orderBag.clear();
    content.replaceChildren(); const success = node('div', null, 'order-bag-success'); success.append(node('h3', 'Pedido simulado com sucesso!'), node('p', 'Sua escolha foi registrada apenas nesta demonstração. Nenhum pedido foi enviado.')); content.append(success); report('Simulação concluída.'); dialog.querySelector('[data-close]').focus();
  });
  dialog.querySelectorAll('[data-close]').forEach(control => control.addEventListener('click', () => dialog.close()));
  dialog.addEventListener('click', event => { if (event.target === dialog && matchMedia('(min-width: 768px)').matches) dialog.close(); });
  dialog.addEventListener('close', () => { unsubscribe(); document.documentElement.style.overflow = oldOverflow; dialog.remove(); if (nextStep) nextStep(); else { source?.focus(); options.onClose?.(); } });
  focusTrap(dialog); document.body.append(dialog); unsubscribe = orderBag.subscribe(render); render(); document.documentElement.style.overflow = 'hidden'; dialog.showModal(); dialog.querySelector('[data-close]').focus();
}
// Categorias de escolha rápida: agrupamento visual, sem duplicar o catálogo comercial.
export const quickCategories = [
  ['Favoritos', p => p.category === 'favoritos'],
  ['Hambúrgueres', p => ['premium', 'classica', 'essencial'].includes(p.category)],
  ['Acomp. e combos', p => p.category === 'acompanhamentos'],
  ['Bebidas', p => p.category === 'bebidas'],
  ['Milkshakes', p => p.category === 'cervejas-shakes' && p.id.endsWith('-shake')],
  ['Cervejas', p => p.category === 'cervejas-shakes' && !p.id.endsWith('-shake')],
  ['Sweet Collection', p => p.category === 'sweet'],
  ['Golden Signature', p => p.category === 'signature'],
];

export function openQuickOrder(source, options = {}, selected = 0) {
  if (document.querySelector('.quick-order[open]')) return;
  const dialog = node('dialog', null, 'quick-order');
  dialog.setAttribute('aria-labelledby', 'quick-order-title');
  dialog.innerHTML = '<header><button type="button" data-back aria-label="Voltar à sacola">←</button><div><h2 id="quick-order-title">Escolha seu pedido</h2><p>Sua experiência, suas escolhas.</p></div><button type="button" data-close aria-label="Fechar">×</button></header><div class="quick-order-content"><h3>O que você deseja pedir?</h3><a class="quick-menu-link" href="cardapio.html">Ver cardápio completo ↗</a><div class="quick-categories" role="group" aria-label="Categorias"></div><div class="quick-list-heading"><h3></h3><span aria-live="polite"></span></div><div class="quick-list"></div></div><footer><button type="button" data-bag><span>Minha sacola</span><strong></strong></button></footer>';
  const categories = dialog.querySelector('.quick-categories');
  const list = dialog.querySelector('.quick-list');
  const previousOverflow = document.documentElement.style.overflow;
  let onward = null;
  function go(action) { onward = action; dialog.close(); }
  function render() {
    const [label, includes] = quickCategories[selected];
    const matches = products.filter(includes);
    [...categories.children].forEach((control, i) => control.setAttribute('aria-pressed', String(i === selected)));
    dialog.querySelector('.quick-list-heading h3').textContent = label;
    dialog.querySelector('.quick-list-heading span').textContent = matches.length + (matches.length === 1 ? ' opção' : ' opções');
    list.replaceChildren();
    matches.forEach(product => {
      const item = button('', () => go(() => openPersonalize(product.id, source, undefined, {
        onClose(saved) {
          if (saved) openOrderBag(source, options);
          else openQuickOrder(source, options, selected);
        },
      })));
      item.className = 'quick-product';
      const info = node('span'); info.append(node('strong', product.name), node('small', [money(product.priceCents), product.measure].filter(Boolean).join(' · ')));
      const arrow = node('span', '›'); arrow.setAttribute('aria-hidden', 'true');
      item.append(info, arrow); list.append(item);
    });
  }
  quickCategories.forEach(([label], i) => categories.append(button(label, () => { selected = i; render(); })));
  const showBag = () => go(() => openOrderBag(source, options));
  dialog.querySelector('[data-back]').addEventListener('click', showBag);
  dialog.querySelector('[data-bag]').addEventListener('click', showBag);
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog && matchMedia('(min-width: 768px)').matches) dialog.close(); });
  const updateTotal = state => { dialog.querySelector('footer strong').textContent = money(state.totalCents); };
  const unsubscribe = orderBag.subscribe(updateTotal);
  dialog.addEventListener('close', () => { unsubscribe(); document.documentElement.style.overflow = previousOverflow; dialog.remove(); if (onward) onward(); else { source?.focus(); options.onClose?.(); } });
  focusTrap(dialog); document.body.append(dialog); render(); updateTotal(orderBag.snapshot()); document.documentElement.style.overflow = 'hidden'; dialog.showModal(); dialog.querySelector('[data-back]').focus();
}

export function initOrderBag(header) {
  const trigger = header.querySelector('.header-bag');
  trigger.addEventListener('click', () => openOrderBag(trigger));
  const announcement = node('span', '', 'visually-hidden'); announcement.setAttribute('role', 'status'); announcement.setAttribute('aria-live', 'polite'); header.append(announcement);
  let previous = -1;
  const update = state => { const badge = trigger.querySelector('.header-bag-count'); badge.hidden = !state.count; badge.textContent = state.count; trigger.setAttribute('aria-label', `Abrir sacola, ${state.count} ${state.count === 1 ? 'item' : 'itens'}`); if (previous >= 0 && previous !== state.count) { badge.classList.remove('pulse'); if (state.count > previous) { void badge.offsetWidth; badge.classList.add('pulse'); } announcement.textContent = `Sacola atualizada: ${state.count} ${state.count === 1 ? 'item' : 'itens'}.`; } previous = state.count; };
  orderBag.subscribe(update); update(orderBag.snapshot()); trigger.dataset.ready = 'true';
}
