import { normalizeConfiguration, calculateConfiguration, configurationKey } from "./personalization.js";

export const BAG_STORAGE_KEY = "g2p-order-bag-v1";
const clone = value => JSON.parse(JSON.stringify(value));

// All operations are transactional: invalid quantities or totals never replace the current bag.
export function createOrderBag(storage = null) {
  let items = [];
  const listeners = new Set();
  function checked(input) {
    const result = [];
    for (const item of input) {
      const config = normalizeConfiguration(item);
      calculateConfiguration(config);
      const key = configurationKey(config);
      const match = result.find(entry => configurationKey(entry) === key);
      if (match) { match.quantity += config.quantity; calculateConfiguration(match); }
      else result.push(config);
    }
    const count = result.reduce((sum, item) => sum + item.quantity, 0);
    const total = result.reduce((sum, item) => sum + calculateConfiguration(item).subtotalCents, 0);
    if (!Number.isSafeInteger(count) || !Number.isSafeInteger(total)) throw new Error("Quantidade ou total excede o limite seguro");
    return result;
  }
  function notify() { for (const listener of listeners) listener(snapshot()); }
  function persist() { try { storage?.setItem(BAG_STORAGE_KEY, JSON.stringify({ version: 1, items })); } catch { /* bag remains usable in memory */ } }
  function commit(next) { items = checked(next); persist(); notify(); }
  function snapshot() { return { items: clone(items), count: items.reduce((sum, item) => sum + item.quantity, 0), totalCents: items.reduce((sum, item) => sum + calculateConfiguration(item).subtotalCents, 0) }; }
  function decode(raw) {
    if (raw === null) return [];
    const data = JSON.parse(raw);
    if (!data || data.version !== 1 || !Array.isArray(data.items)) throw new Error("Sacola incompatível");
    return checked(data.items);
  }
  try { items = decode(storage?.getItem(BAG_STORAGE_KEY) ?? null); } catch { items = []; }
  return {
    snapshot,
    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    add(config) { commit([...items, config]); },
    edit(key, config) { const index = items.findIndex(item => configurationKey(item) === key); if (index < 0) throw new Error("Item não encontrado"); const next = [...items]; next.splice(index, 1, config); commit(next); },
    remove(key) { const next = items.filter(item => configurationKey(item) !== key); if (next.length === items.length) throw new Error("Item não encontrado"); commit(next); },
    clear() { commit([]); },
    sync(raw) { try { items = decode(raw); notify(); return true; } catch { return false; } },
  };
}
let storage = null;
try { storage = window.localStorage; } catch { /* storage may be blocked */ }
export const orderBag = createOrderBag(storage);
window.addEventListener("storage", event => { if (event.storageArea === storage && (event.key === BAG_STORAGE_KEY || event.key === null)) orderBag.sync(event.key === null ? null : event.newValue); });
