import { products } from "../js/catalog.js";
import { personalization, originalConfiguration, normalizeConfiguration, calculateConfiguration, configurationKey } from "../js/personalization.js";

let passed = 0;
const failures = [];
function check(name, fn) { try { if (!fn()) throw new Error("resultado incorreto"); passed++; } catch (error) { failures.push(`${name}: ${error.message}`); } }
function rejects(fn) { try { fn(); return false; } catch { return true; } }
const change = (id, props) => ({ ...originalConfiguration(id), ...props });
check("40 IDs e cobertura exata", () => products.length === 40 && new Set(products.map(p => p.id)).size === 40 && Object.keys(personalization).length === 40 && products.every(p => Object.hasOwn(personalization, p.id)));
check("preços originais", () => products.every(p => calculateConfiguration(originalConfiguration(p.id)).unitCents === p.priceCents));
check("Classique com bacon", () => calculateConfiguration(change("classique", { extras: { bacon: 1 } })).subtotalCents === 4300);
check("Brownie com sorvete", () => calculateConfiguration(change("hazelnut", { extras: { sorvete: 1 }, quantity: 2 })).subtotalCents === 8180);
check("Golden Fresh", () => calculateConfiguration(originalConfiguration("golden-fresh")).subtotalCents === 1890);
check("total combinado", () => 4300 + 8180 + 1890 === 14370);
check("Brownie personalizado", () => calculateConfiguration(change("hazelnut", { extras: { sorvete: 2, calda: 1, frutas: 2 }, quantity: 3 })).subtotalCents === 17370);
check("remoção sem desconto", () => calculateConfiguration(change("classique", { removed: ["alface"] })).unitCents === 3800);
check("ingrediente essencial", () => rejects(() => normalizeConfiguration(change("classique", { removed: ["blend"] }))));
check("adicional incompatível", () => rejects(() => normalizeConfiguration(change("agua-sem-gas", { extras: { bacon: 1 } }))));
check("limite", () => rejects(() => normalizeConfiguration(change("classique", { extras: { bacon: 5 } }))));
check("quantidade inválida", () => rejects(() => normalizeConfiguration(change("classique", { quantity: 0 }))));
check("produto inválido", () => rejects(() => originalConfiguration("inexistente")));
check("variante Zero", () => normalizeConfiguration(change("coca-cola", { variant: "Zero" })).variant === "Zero");
check("variante inválida", () => rejects(() => normalizeConfiguration(change("coca-cola", { variant: "Sprite" }))));
check("combo refrigerante", () => normalizeConfiguration(change("combo-classique", { variant: "Sprite" })).variant === "Sprite");
check("restauração original", () => originalConfiguration("classique").quantity === 1 && !Object.keys(originalConfiguration("classique").extras).length);
check("normalização equivalente", () => configurationKey(change("classique", { quantity: 2, extras: { bacon: 1, cheddar: 0 } })) === configurationKey(change("classique", { extras: { bacon: 1 } })));
check("configurações distintas", () => configurationKey(originalConfiguration("classique")) !== configurationKey(change("classique", { extras: { bacon: 1 } })));
check("hambúrguer nos três combos", () => [["combo-classique", "classique"], ["combo-double", "double-smash"], ["combo-essencial", "smash-original"]].every(([combo, burger]) => personalization[combo].burger === burger && personalization[burger].removable.every(i => personalization[combo].removable.includes(i)) && personalization[burger].extras.every(i => personalization[combo].extras.includes(i))));
check("combo preserva preço e soma adicional", () => calculateConfiguration(change("combo-classique", { removed: ["alface"], extras: { bacon: 1 } })).subtotalCents === 5990);
check("preferência válida", () => normalizeConfiguration(change("golden-fresh", { preferences: ["sem gelo"] })).preferences[0] === "sem gelo");
check("preferência incompatível", () => rejects(() => normalizeConfiguration(change("classique", { preferences: ["sem gelo"] }))));
check("substituição não autorizada", () => rejects(() => normalizeConfiguration(change("classique", { substitutions: { queijo: "brie" } }))));
check("industrializados sem extras", () => ["agua-sem-gas", "coca-cola", "heineken"].every(id => rejects(() => normalizeConfiguration(change(id, { extras: { bacon: 1 } })))));
check("restauração de variantes e preferências", () => originalConfiguration("coca-cola").variant === "Coca-Cola" && originalConfiguration("golden-fresh").preferences.length === 0);
check("preferências distinguem", () => configurationKey(originalConfiguration("golden-fresh")) !== configurationKey(change("golden-fresh", { preferences: ["sem gelo"] })));
check("preferências equivalentes normalizadas", () => configurationKey(change("golden-fresh", { preferences: ["sem gelo"], notes: "  teste  " })) === configurationKey(change("golden-fresh", { preferences: ["sem gelo"], notes: "teste" })));
document.querySelector("#result").textContent = JSON.stringify({ passed, failures });
